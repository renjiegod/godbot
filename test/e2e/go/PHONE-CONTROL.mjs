import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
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
  const info = await client.rpc('control.info', { name: 'Android' })
  assert.equal(info.deviceId, self.deviceId)
  return { client, id: info.deviceId }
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
