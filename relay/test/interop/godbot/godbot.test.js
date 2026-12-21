// Godbot's shared TypeScript link against the Go relay, using its host and phone APIs.
// GODBOT_LINK_BUNDLE can point to another TypeScript entry point or JavaScript bundle.
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { startRelayServer } from '../support/relay.ts'
import { startFakeGoogle } from './fake-google.js'

const linkEntry = process.env.GODBOT_LINK_BUNDLE
  ? pathToFileURL(resolve(process.env.GODBOT_LINK_BUNDLE))
  : new URL('../fixtures/godbot-link/index.ts', import.meta.url)
const link = await import(linkEntry.href)
const {
  DeviceRegistry, HostLink, RelayTransport, RpcClient, SecureTransport,
  deviceIdFor, generateKeyPair, pairingUri, parsePairingUri, randomToken,
} = link

function identity() {
  const keys = generateKeyPair()
  return { deviceId: deviceIdFor(keys.publicKey), ...keys }
}

/** A TypeScript host with a registry of paired phones. */
async function computer(url, extra = {}) {
  const self = identity()
  const registry = new DeviceRegistry()
  const calls = []
  const host = new HostLink({
    url,
    identity: self,
    accessToken: randomToken(),
    name: 'Desk',
    admits: (deviceId, key) => registry.admits(deviceId, key),
    authorize: (deviceId, key, hello) => registry.authorize(deviceId, key, hello),
    handle: async (method, params, request) => {
      calls.push({ method, params, deviceId: request.deviceId })
      if (method !== 'bot') throw Object.assign(new Error(`Unknown method ${method}`), { code: 'METHOD_NOT_FOUND' })
      return { ok: true, value: { endpoint: params.endpoint, echo: params.payload } }
    },
    retryMs: [50, 200],
    ...extra,
  })
  host.start()
  after(() => host.stop())
  await host.waitOnline()
  return { host, self, registry, calls }
}

function phone(url, desk, hello = {}, self = identity(), token = randomToken(), extra = {}) {
  const relay = new RelayTransport(url, {
    deviceId: self.deviceId,
    identityKey: self.publicKey,
    accessToken: token,
    targetDeviceId: desk.deviceId,
    ...extra,
  })
  const secure = new SecureTransport(relay, self, { deviceId: desk.deviceId, identityKey: desk.publicKey }, { hello, handshakeTimeoutMs: 3_000 })
  const client = new RpcClient(secure, 10_000)
  after(() => client.close())
  return { client, relay, secure, self, token }
}

describe('Godbot phone link over the Go relay', () => {
  let server
  before(async () => { server = await startRelayServer() })
  after(() => server.close())

  test('pairing from the QR code, RPC with a 300 KB parameter, and coming back without the code', async () => {
    const desk = await computer(server.url)
    assert.equal(desk.host.pushAvailable, false, 'push is not offered when the relay has no FCM')
    const { code } = desk.registry.openPairing()
    const uri = pairingUri({ server: server.url, hostDeviceId: desk.self.deviceId, hostKey: desk.self.publicKey, code, name: 'Desk' })
    assert.match(uri, /^(godbot|dsbot):\/\/pair\?/)
    const offer = parsePairingUri(uri)
    assert.equal(offer.server, server.url)

    const first = phone(server.url, { deviceId: offer.hostDeviceId, publicKey: offer.hostKey }, { pairingCode: offer.code, name: 'Pixel' })
    await first.client.connect()
    assert.equal(first.secure.hostHello()?.name, 'Desk')
    assert.deepEqual(await first.client.rpc('bot', { endpoint: 'state', payload: { since: 0 } }), { ok: true, value: { endpoint: 'state', echo: { since: 0 } } })
    const big = 'g'.repeat(300_000)
    assert.deepEqual(await first.client.rpc('bot', { endpoint: 'send', payload: { text: big } }), { ok: true, value: { endpoint: 'send', echo: { text: big } } })
    assert.deepEqual(desk.registry.list().map(device => [device.deviceId, device.name]), [[first.self.deviceId, 'Pixel']])
    assert.equal(desk.registry.pairingOpen(), false)
    await first.client.close()

    const again = phone(server.url, desk.self, {}, first.self, first.token)
    await again.client.connect()
    assert.deepEqual(await again.client.rpc('bot', { endpoint: 'hello', payload: { api: [1] } }), { ok: true, value: { endpoint: 'hello', echo: { api: [1] } } })
    await assert.rejects(again.client.rpc('push.key', {}), { code: 'METHOD_NOT_FOUND' })
    assert.ok(desk.calls.every(call => call.deviceId === first.self.deviceId))
  })

  test('mobile workbench RPCs survive switching computers without sharing a desktop or a second phone', async () => {
    const install = name => {
      const bots = new Map()
      return computer(server.url, {
        async handle(method, { endpoint, payload }, peer) {
          if (method === 'bot') return { ok: true, value: endpoint === 'hello' ? { capabilities: ['mobile-workbench-v1'] } : ['desktop'] }
          const list = bots.get(peer.deviceId) ?? []
          if (method === 'mobile.control.info') return { bots: list }
          assert.equal(method, 'mobile.bot')
          if (endpoint === 'hello') return { ok: true, value: { boot: name } }
          if (endpoint === 'create-bot') bots.set(peer.deviceId, [...list, payload.name])
          return { ok: true, value: bots.get(peer.deviceId) ?? [] }
        },
      })
    }
    const a = await install('A'), b = await install('B')
    const self = identity(), token = randomToken()
    const visit = async (desk, name, pair, create, expected, other = false) => {
      const link = phone(server.url, desk.self, pair ? { pairingCode: desk.registry.openPairing().code } : {},
        other ? identity() : self, other ? randomToken() : token)
      await link.client.connect()
      const rpc = async (method, endpoint, payload) => (await link.client.rpc(method, { endpoint, payload })).value
      assert.deepEqual((await rpc('bot', 'hello')).capabilities, ['mobile-workbench-v1'])
      assert.equal((await rpc('mobile.bot', 'hello')).boot, name)
      if (create) await rpc('mobile.bot', 'create-bot', { name: create, model: 'local-codex-cli/default' })
      assert.deepEqual(await rpc('mobile.bot', 'state'), expected)
      assert.deepEqual(await link.client.rpc('mobile.control.info', {}), { bots: expected })
      assert.deepEqual(await rpc('bot', 'state'), ['desktop'])
      await link.client.close()
    }
    await visit(a, 'A', true, 'one', ['one'])
    await visit(b, 'B', true, 'two', ['two'])
    await visit(a, 'A', true, null, [], true)
    await visit(a, 'A', false, null, ['one'])
  })

  test('control.next shares a tunnel with chat and returns a chunked visual receipt only to the paired endpoint', { timeout: 20_000 }, async () => {
    const waiting = Promise.withResolvers()
    const ready = Promise.withResolvers()
    let target, receipt
    const desk = await computer(server.url, {
      async handle(method, params, peer) {
        if (method === 'bot') return { ok: true, value: params.endpoint }
        if (peer.deviceId !== target || params.grantId !== 'grant') throw Object.assign(new Error('Wrong device'), { code: 'CONTROL_ENDED' })
        if (method === 'control.next') {
          ready.resolve()
          return waiting.promise
        }
        if (method === 'control.check') return { ok: true, ttlMs: 7500 }
        assert.equal(method, 'control.result')
        receipt = params
        return { ok: true }
      },
    })
    const first = phone(server.url, desk.self, { pairingCode: desk.registry.openPairing().code })
    target = first.self.deviceId
    await first.client.connect()
    const other = phone(server.url, desk.self, { pairingCode: desk.registry.openPairing().code })
    await other.client.connect()
    const next = first.client.rpc('control.next', { grantId: 'grant' })
    await Promise.race([ready.promise, next.then(() => assert.fail('command returned before the poll started'))])
    await assert.rejects(other.client.rpc('control.next', { grantId: 'grant' }), { code: 'CONTROL_ENDED' })
    assert.deepEqual(await first.client.rpc('bot', { endpoint: 'state' }), { ok: true, value: 'state' })
    const command = { id: 'cmd', action: 'screenshot', args: {}, ttlMs: 8000 }
    waiting.resolve({ paused: false, command })
    assert.deepEqual((await next).command, command)
    const confirmation = { grantId: 'grant', id: command.id }
    await assert.rejects(other.client.rpc('control.check', confirmation), { code: 'CONTROL_ENDED' })
    assert.deepEqual(await first.client.rpc('control.check', confirmation), { ok: true, ttlMs: 7500 })
    const result = { ...confirmation, ok: true, result: { png: 'a'.repeat(950_000) } }
    assert.deepEqual(await first.client.rpc('control.result', result), { ok: true })
    assert.deepEqual(receipt, result)
  })

  test('a removed phone is cut off and cannot come back', async () => {
    const desk = await computer(server.url)
    const { code } = desk.registry.openPairing()
    const link1 = phone(server.url, desk.self, { pairingCode: code })
    await link1.client.connect()
    const closed = new Promise(resolve => link1.client.onClose(resolve))
    desk.registry.revoke(link1.self.deviceId)
    desk.host.disconnect(link1.self.deviceId)
    await closed
    await assert.rejects(phone(server.url, desk.self, {}, link1.self, link1.token).client.connect(), { code: 'NOT_PAIRED' })
  })

  test('a wrong pairing code is refused, and the relay says when the computer is offline', async () => {
    const desk = await computer(server.url)
    desk.registry.openPairing()
    await assert.rejects(phone(server.url, desk.self, { pairingCode: 'wrong' }).client.connect(), { code: 'NOT_PAIRED' })
    await desk.host.stop()
    await assert.rejects(phone(server.url, desk.self).client.connect(), { code: 'HOST_OFFLINE' })
  })
})

describe('push.fcm.v1 between Godbot and the Go relay', () => {
  let google
  let server
  let dir
  before(async () => {
    dir = mkdtempSync(join(tmpdir(), 'godbot-push-'))
    google = await startFakeGoogle()
    server = await startRelayServer({
      env: {
        GODBOT_RELAY_FCM_CREDENTIALS: google.credentials(dir),
        GODBOT_RELAY_FCM_ENDPOINT: google.url,
      },
    })
  })
  after(async () => {
    await server.close()
    await google.close()
    rmSync(dir, { recursive: true, force: true })
  })

  test('the phone registers, the computer pushes ciphertext, the phone decrypts it', async t => {
    if (typeof link.encryptPush !== 'function') return t.skip('this bundle has no push support')
    const { encryptPush, decryptPush, generatePushKey, PUSH_CAPABILITY } = link
    assert.equal(PUSH_CAPABILITY, 'push.fcm.v1')
    const availability = []
    const desk = await computer(server.url, { push: true, onPushAvailable: available => availability.push(available) })
    assert.equal(desk.host.pushAvailable, true)
    assert.deepEqual(availability.at(-1), true)

    const { code } = desk.registry.openPairing()
    const mobile = phone(server.url, desk.self, { pairingCode: code }, undefined, undefined, { push: true })
    await mobile.client.connect()
    assert.equal(mobile.relay.pushAvailable, true)
    assert.deepEqual(await mobile.relay.registerPush('fcm-token-1', [desk.self.deviceId]), { ok: true })

    const key = generatePushKey()
    const note = { v: 1, kind: 'approval', title: 'GodBot 请你审批', body: 'Run `npm test`?', botId: 'b1', sessionId: 's1', seq: 7, time: Date.now() }
    const ciphertext = encryptPush(key, desk.self.deviceId, note)
    assert.deepEqual(await desk.host.sendPush(mobile.self.deviceId, ciphertext, { collapseKey: 'approval:b1', ttlSeconds: 600 }), { ok: true })

    const sent = google.messages.at(-1)
    assert.equal(sent.project, 'godbot-interop')
    assert.equal(sent.token, 'fcm-token-1')
    assert.deepEqual(sent.android, { priority: 'HIGH', ttl: '600s', collapse_key: 'approval:b1' })
    assert.deepEqual(Object.keys(sent.data).sort(), ['c', 'h', 'v'])
    assert.equal(sent.data.v, '1')
    assert.equal(sent.data.h, desk.self.deviceId)
    assert.equal(sent.notification, undefined, 'data-only message')
    assert.deepEqual(decryptPush(key, sent.data.h, sent.data.c), note)
    assert.throws(() => decryptPush(generatePushKey(), sent.data.h, sent.data.c))

    // Another computer the phone did not list may not push to it.
    const stranger = await computer(server.url, { push: true })
    assert.deepEqual(await stranger.host.sendPush(mobile.self.deviceId, ciphertext), { ok: false, code: 'PUSH_NOT_ALLOWED' })
    // A token FCM no longer knows is dropped.
    google.gone.add('fcm-token-1')
    assert.deepEqual(await desk.host.sendPush(mobile.self.deviceId, ciphertext), { ok: false, code: 'PUSH_TOKEN_UNKNOWN' })
    assert.deepEqual(await desk.host.sendPush(mobile.self.deviceId, ciphertext), { ok: false, code: 'PUSH_TOKEN_UNKNOWN' })
    // Re-registering works, and unregistering stops pushes.
    assert.deepEqual(await mobile.relay.registerPush('fcm-token-2', [desk.self.deviceId]), { ok: true })
    assert.deepEqual(await desk.host.sendPush(mobile.self.deviceId, ciphertext), { ok: true })
    assert.deepEqual(await mobile.relay.registerPush(null, []), { ok: true })
    assert.deepEqual(await desk.host.sendPush(mobile.self.deviceId, ciphertext), { ok: false, code: 'PUSH_TOKEN_UNKNOWN' })
    // The encrypted link keeps working alongside push frames.
    assert.deepEqual(await mobile.client.rpc('bot', { endpoint: 'state', payload: null }), { ok: true, value: { endpoint: 'state', echo: null } })
  })

  test('a phone without push still links to a computer with push', async () => {
    const desk = await computer(server.url, { push: true })
    const { code } = desk.registry.openPairing()
    const plain = phone(server.url, desk.self, { pairingCode: code })
    await plain.client.connect()
    assert.equal(plain.relay.pushAvailable, false)
    assert.deepEqual(await plain.client.rpc('bot', { endpoint: 'state', payload: 1 }), { ok: true, value: { endpoint: 'state', echo: 1 } })
  })
})
