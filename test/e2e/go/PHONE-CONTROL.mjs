import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'
import { ticketEnvironment, member } from '../tickets.mjs'
import { startRelay } from '../phone-relay.mjs'
import { until } from '../host.mjs'
import { greeted, send } from './g2.mjs'
import { RelayTransport, RpcClient, SecureTransport, deviceIdFor, generateKeyPair, parsePairingUri, randomToken } from '../../../src/link/index.ts'

async function pair(host) {
  const offer = parsePairingUri((await host.bot('phone-pair')).pairing.uri)
  const keys = generateKeyPair()
  const self = { ...keys, deviceId: deviceIdFor(keys.publicKey) }
  const transport = new RelayTransport(offer.server, {
    deviceId: self.deviceId, identityKey: self.publicKey, accessToken: randomToken(), targetDeviceId: offer.hostDeviceId,
  })
  const secure = new SecureTransport(transport, self, { deviceId: offer.hostDeviceId, identityKey: offer.hostKey },
    { hello: { name: 'Control fixture', pairingCode: offer.code } })
  const client = new RpcClient(secure)
  await client.connect()
  const hello = await client.rpc('bot', { endpoint: 'hello', payload: { api: [1] } })
  assert.ok(hello.value.capabilities.includes('phone-control-v1'))
  assert.ok(hello.value.capabilities.includes('mobile-workbench-v1'))
  const info = await client.rpc('control.info', { name: 'Android' })
  assert.equal(info.deviceId, self.deviceId)
  return { client, id: info.deviceId }
}

async function mobileWorkbench(host, client, other, note, controller) {
  const rpc = (peer, endpoint, payload = {}) => peer.rpc('mobile.bot', { endpoint, payload })
  const mobile = { bot: async (endpoint, payload) => {
    const reply = await rpc(client, endpoint, payload)
    assert.ok(reply.ok, endpoint + ': ' + reply.error?.message)
    return reply.value
  } }
  const hello = await mobile.bot('hello', { api: [1] })
  assert.ok(hello.capabilities.includes('phone-plan-v1'))
  assert.notEqual(hello.boot, (await host.bot('hello')).boot)
  assert.ok((await rpc(other, 'hello', { api: [1] })).ok)
  assert.deepEqual((await mobile.bot('state')).bots, [])
  const catalog = await mobile.bot('local-agents')
  assert.ok(catalog.detected.some(row => row.route === 'local-codex-cli'))
  assert.ok(catalog.detected.every(row => !row.path && !row.command && !row.args && !row.sandbox))
  assert.equal((await rpc(client, 'create-bot', { name: 'Misrouted', model: 'remote-agent/default' })).ok, false)
  assert.equal((await rpc(client, 'local-agent-add', {})).ok, false)
  const events = [], elsewhere = []
  client.onEvent(({ event }) => events.push(event))
  other.onEvent(({ event, data }) => elsewhere.push({ event, data }))
  const bot = await member(mobile, 'Phone only', 'local-codex-cli/default')
  await greeted(mobile, bot)
  assert.ok(!(await host.bot('state')).bots.some(row => row.id === bot.id))
  assert.deepEqual((await rpc(other, 'state', { deviceId: 'forged' })).value.bots, [])
  assert.ok(events.includes('mobile.revision'))
  assert.ok(!JSON.stringify(elsewhere).includes(bot.id))
  const chat = async () => {
    const page = await mobile.bot('chat', { botId: bot.id })
    const error = page.items.find(row => row.kind === 'bot' && row.text?.startsWith('FIXTURE_ERROR'))
    assert.equal(error?.text, undefined)
    return page
  }
  await send(mobile, bot.id, 'GODBOT-WORKBENCH-TEST off Unregistered ' + randomUUID())
  await until(async () => (await chat()).items.some(row => row.text === 'Phone status only'), 'status without control registration')
  const info = await client.rpc('mobile.control.info', { name: 'Android' })
  assert.equal(info.bots[0].botId, bot.id)
  assert.deepEqual((await client.rpc('control.info', { name: 'Android' })).bots, [])
  const options = { botId: bot.id, mode: 'control', apps: ['test.notes'] }
  await assert.rejects(client.rpc('control.start', options), { code: 'CONTROL_DENIED' })
  await other.rpc('mobile.control.info', { name: 'Android' })
  await assert.rejects(other.rpc('mobile.control.start', options), { code: 'CONTROL_DENIED' })
  await send(mobile, bot.id, 'GODBOT-WORKBENCH-TEST off Registered ' + randomUUID())
  await until(async () => (await chat()).items.filter(row => row.text === 'Phone status only').length === 2, 'no implicit grant after registration')
  const text = '打开小红书，然后查看手机当前页面'
  const original = { botId: bot.id, sessionId: bot.id, target: 'auto', requestId: randomUUID(), text }
  const plan = await client.rpc('mobile.control.plan', original)
  assert.equal(plan.action, 'open')
  assert.equal(plan.query, '小红书')
  assert.equal(plan.active, false)
  const { grantId } = await client.rpc('mobile.control.start', { ...options, planId: plan.planId })
  const marker = randomUUID()
  const confirmation = { phonePlanId: plan.planId, phonePackage: 'test.notes' }
  await send(mobile, bot.id, text, confirmation)
  for (const action of ['open', 'screen']) {
    const { command } = await client.rpc('mobile.control.next', { grantId })
    assert.equal(command?.action, action)
    if (action === 'open') assert.equal(command.args.package, 'test.notes')
    const receipt = { grantId, id: command.id }
    await client.rpc('mobile.control.check', receipt)
    const result = action === 'open' ? { opened: 'test.notes', foreground: true } : { nodes: [{ label: marker }] }
    await client.rpc('mobile.control.result', { ...receipt, ok: true, result })
  }
  await until(async () => (await chat()).items.some(row => row.kind === 'bot' && row.text.includes(marker) && row.text.includes('小红书')), 'mobile Bot verified the foreground and read visible controls')
  assert.equal((await rpc(client, 'send', { sessionId: bot.id, text, ...confirmation, requestId: randomUUID() })).ok, false)
  await send(mobile, bot.id, 'GODBOT-WORKBENCH-TEST off Granted ' + randomUUID())
  await until(async () => (await chat()).items.filter(row => row.text === 'Phone status only').length === 3, 'computer tasks cannot borrow the phone grant')
  const { pairing } = await host.bot('phone-pair', { scope: 'workbench' })
  const peer = await controller.rpc('workbench', { action: 'pair', offer: pairing.uri })
  const remote = (endpoint, payload) => controller.rpc('workbench', { action: 'phone', id: peer.id, endpoint, payload })
  const { workspace } = (await host.bot('phone-bots')).bots.find(row => row.id === bot.id)
  const call = (endpoint, payload) => remote('phone-workbench', { workspace, endpoint, payload })
  await assert.rejects(remote('phone-bots'), /not granted/)
  await assert.rejects(call('state', {}), /not granted/)
  const access = await host.bot('phone-bot-access', { workspace })
  const target = access.targets.find(row => !row.account).id
  await host.bot('phone-bot-access', { workspace, target, allow: true })
  const list = await remote('phone-bots')
  assert.deepEqual(list.bots.map(row => row.id), [bot.id])
  assert.equal(list.bots[0].phoneControl, undefined)
  const status = await call('phone-status', { sessionId: bot.id })
  assert.deepEqual(status, { online: true, active: true, paused: false, mode: 'control' })
  await assert.rejects(call('phone-control', { action: 'stop', botId: bot.id }))
  await assert.rejects(remote('phone-bot-access', { workspace, target, allow: true }))
  const input = { sessionId: bot.id, requestId: randomUUID(), text: 'GODBOT-WORKBENCH-TEST off Desktop ' + randomUUID() }
  await call('send', input)
  await call('send', input)
  await until(async () => (await chat()).items.filter(row => row.text === 'Phone status only').length === 4,
    'a remote workbench can chat but cannot use an active Android grant')
  assert.equal((await chat()).items.filter(row => row.text === input.text).length, 1)
  const receipt = await call('chat-input-status', { sessionId: bot.id, requestId: input.requestId })
  assert.equal(receipt.requestId, input.requestId)
  assert.notEqual(receipt.status, 'unknown')
  assert.ok(receipt.roundTripMs >= 0)
  await host.bot('phone-bot-access', { workspace, target, allow: false })
  await assert.rejects(call('chat', { botId: bot.id }), /not granted/)
  await assert.rejects(call('send', { ...input, requestId: randomUUID() }), /not granted/)
  note('remote-phone-bots', { scoped: true, deduplicated: true, receipt: true, isolatedGrant: true, revoked: true })
  await client.rpc('mobile.control.stop', { grantId })
  await assert.rejects(client.rpc('mobile.control.next', { grantId }), { code: 'CONTROL_ENDED' })
  const claude = await member(mobile, 'Phone Claude', 'local-claude-code/default')
  await greeted(mobile, claude)
  await send(mobile, claude.id, 'GODBOT-WORKBENCH-TEST off Registered ' + randomUUID())
  await until(async () => (await mobile.bot('chat', { botId: claude.id })).items.some(row => row.text === 'Phone status only'), 'Claude can check status without a grant')
  // Only the desktop owner can register commands. The phone picks a route
  // without receiving executable paths or arguments and opts into memory.
  const custom = await host.bot('local-agent-add', {
    name: 'Synthetic ACP', command: process.execPath,
    args: [fileURLToPath(new URL('../../external/fixtures/fake-acp.mjs', import.meta.url)), 'acp'],
  })
  const view = (await mobile.bot('local-agents')).custom.find(agent => agent.route === custom.route)
  assert.deepEqual(view, { name: custom.name, route: custom.route, requiresNativeMemory: true })
  const spec = { name: 'Mobile ACP', model: custom.route + '/default' }
  assert.equal((await rpc(client, 'create-bot', spec)).ok, false)
  const acp = await mobile.bot('create-bot', { ...spec, memoryMode: 'auto' })
  await greeted(mobile, acp)
  const state = await mobile.bot('state', { modelsKey: '' })
  assert.equal(state.models.find(row => row.ref === spec.model)?.providerName, custom.name)
  assert.ok((await mobile.bot('chat', { botId: acp.id })).items.some(item => item.kind === 'bot' && item.text.includes('ok')))
  await mobile.bot('delete-bot', { id: acp.id })
  await host.bot('local-agent-remove', { id: custom.id })
  assert.equal((await rpc(client, 'create-bot', { ...spec, memoryMode: 'auto' })).ok, false)
  note('mobile-workbench', { isolated: true, localAgent: bot.model, customACP: true, implicitGrant: false, revoked: true })
}

export default async function check(context) {
  const relay = await startRelay(context.scratch, context.note)
  const { host, tickets } = await ticketEnvironment(context)
  const phones = []
  try {
    await host.bot('phone-set', { server: relay.url, on: true })
    await until(async () => (await host.bot('phone-set')).status === 'online', 'online test relay')
    phones.push(await pair(host), await pair(host))
    const [{ client, id: deviceId }, other] = phones
    const controller = await context.makeHost()
    await controller.install(context.candidate)
    await controller.start()
    await mobileWorkbench(host, client, other.client, context.note, controller)
    for (const [name, route] of [['Codex', 'local-codex-cli/default'], ['Claude', 'local-claude-code/default']]) {
      const bot = await member(host, 'Phone ' + name, route)
      await greeted(host, bot)
      const botId = bot.id
      const settings = (action, extra = {}) => host.bot('phone-control', { action, botId, ...extra })
      const args = { botId, mode: 'control', visual: true, apps: ['test.notes'] }
      await assert.rejects(client.rpc('control.start', args), { code: 'CONTROL_DENIED' })
      await settings('configure', { mode: 'control', deviceId })
      await assert.rejects(other.client.rpc('control.start', args), { code: 'CONTROL_DENIED' })
      const { grantId } = await client.rpc('control.start', args)
      await assert.rejects(other.client.rpc('control.next', { grantId }), { code: 'CONTROL_ENDED' })
      const next = () => client.rpc('control.next', { grantId })
      const chat = () => host.bot('chat', { botId })
      const askFrom = async (phone, text) => {
        const result = await phone.rpc('bot', { endpoint: 'send', payload: { sessionId: bot.sessionId, text, requestId: randomUUID() } })
        assert.ok(result.ok)
      }
      // A second paired phone can chat with the same Bot but cannot use
      // the first phone's grant, even while the owner keeps the session open.
      await askFrom(other.client, 'GODBOT-PHONE-TEST off ' + randomUUID())
      const offCount = async () => (await chat()).items.filter(row => row.text === 'Phone tools off 0').length
      await until(async () => await offCount() === 1, name + ' did not lend the first phone to another owner')
      const waiting = next()
      assert.ok((await client.rpc('bot', { endpoint: 'state', payload: {} })).ok)
      const marker = randomUUID()
      const request = 'GODBOT-PHONE-TEST active ' + marker
      if (name === 'Claude') await askFrom(client, request)
      else await send(host, bot.sessionId, request)
      const png = PNG.sync.write(new PNG({ width: 5, height: 5 })).toString('base64')
      for (const action of ['screen', 'screenshot']) {
        const { command } = await (action === 'screen' ? waiting : next())
        if (!command) throw new Error('No ' + action + ' command. ' + (await chat()).items.at(-1)?.text)
        assert.equal(command.action, action)
        const receipt = { grantId, id: command.id }
        const confirmed = await client.rpc('control.check', receipt)
        assert.ok(confirmed.ok && confirmed.ttlMs > 0 && confirmed.ttlMs <= command.ttlMs)
        await assert.rejects(client.rpc('control.check', receipt), { code: 'STALE_COMMAND' })
        await client.rpc('control.result', { ...receipt, ok: true, result: action === 'screen' ? { marker } : { png } })
      }
      await until(async () => (await chat()).items.some(row => row.text === 'Phone result ' + marker), name + ' read the phone and received the image')
      assert.ok(!JSON.stringify(await chat()).includes(png))
      await settings('configure', { mode: 'off' })
      await assert.rejects(next(), { code: 'CONTROL_ENDED' })
      await send(host, bot.sessionId, 'GODBOT-PHONE-TEST off ' + randomUUID())
      await until(async () => await offCount() === 2, name + ' lost phone tools on revocation')
      context.note('phone-control-mcp', { route, visual: true, revoked: true })
    }
  } finally {
    for (const phone of phones) await phone.client.close()
    await tickets.close()
    await relay.close()
  }
}
