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

async function mobileWorkbench(host, client, other, note) {
  const rpc = (peer, endpoint, payload = {}) => peer.rpc('mobile.bot', { endpoint, payload })
  const mobile = { bot: async (endpoint, payload) => {
    const reply = await rpc(client, endpoint, payload)
    assert.ok(reply.ok, endpoint + ': ' + reply.error?.message)
    return reply.value
  } }
  const hello = await mobile.bot('hello', { api: [1] })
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
  const info = await client.rpc('mobile.control.info', { name: 'Android' })
  assert.equal(info.bots[0].botId, bot.id)
  assert.deepEqual((await client.rpc('control.info', { name: 'Android' })).bots, [])
  const options = { botId: bot.id, mode: 'control', apps: ['test.notes'] }
  await assert.rejects(client.rpc('control.start', options), { code: 'CONTROL_DENIED' })
  await other.rpc('mobile.control.info', { name: 'Android' })
  await assert.rejects(other.rpc('mobile.control.start', options), { code: 'CONTROL_DENIED' })
  const chat = () => mobile.bot('chat', { botId: bot.id })
  await send(mobile, bot.id, 'GODBOT-PHONE-TEST off ' + randomUUID())
  await until(async () => (await chat()).items.some(row => row.text === 'Phone tools off 0'), 'no implicit grant at creation')
  const { grantId } = await client.rpc('mobile.control.start', { ...options, visual: true })
  const marker = randomUUID()
  await send(mobile, bot.id, 'GODBOT-PHONE-TEST active ' + marker)
  const png = PNG.sync.write(new PNG({ width: 4, height: 4 })).toString('base64')
  for (const action of ['screen', 'screenshot']) {
    const { command } = await client.rpc('mobile.control.next', { grantId })
    assert.equal(command?.action, action)
    const receipt = { grantId, id: command.id }
    await client.rpc('mobile.control.check', receipt)
    await client.rpc('mobile.control.result', { ...receipt, ok: true, result: action === 'screen' ? { marker } : { png } })
  }
  await until(async () => (await chat()).items.some(row => row.text === 'Phone result ' + marker), 'mobile Bot used its own phone grant')
  await client.rpc('mobile.control.stop', { grantId })
  await assert.rejects(client.rpc('mobile.control.next', { grantId }), { code: 'CONTROL_ENDED' })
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
    await mobileWorkbench(host, client, other.client, context.note)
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
