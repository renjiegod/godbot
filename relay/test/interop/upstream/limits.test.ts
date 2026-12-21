// Ported from DS Bot link/test/limits.test.ts (https://github.com/Fei2411/DS-Bot, revision 5e9b7da,
// Apache License 2.0). Modified for godbot-server: the tests start the Go relay binary
// (support/relay.ts) instead of the Node Server, and the DeviceStore unit test became a
// black-box test of the binary's SQLite database.
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { after, test } from 'node:test'
import { WebSocket as WsClient } from 'ws'
import { PROTOCOL_VERSION, createControlFrame, deviceIdFor, generateKeyPair, randomToken } from '../link/index.ts'
import { startRelayServer, type RelayServerOptions } from '../support/relay.ts'

async function relay(options: RelayServerOptions) {
  const server = await startRelayServer(options)
  after(() => server.close())
  return server
}

function device() {
  const keys = generateKeyPair()
  return { deviceId: deviceIdFor(keys.publicKey), publicKey: keys.publicKey, token: randomToken() }
}

async function open(url: string, headers: Record<string, string> = {}): Promise<WsClient | number> {
  const ws = new WsClient(url, { headers })
  return new Promise(resolve => {
    ws.once('open', () => { after(() => ws.close()); resolve(ws) })
    ws.once('unexpected-response', (_req, res) => resolve(res.statusCode ?? 0))
  })
}

async function hello(url: string, self = device(), headers: Record<string, string> = {}): Promise<string> {
  const ws = await open(url, headers)
  if (typeof ws === 'number') return String(ws)
  ws.send(JSON.stringify(createControlFrame('hello', {
    role: 'client',
    deviceId: self.deviceId,
    identityKey: self.publicKey,
    accessToken: self.token,
    protocols: [PROTOCOL_VERSION],
    capabilities: ['transport.relay'],
  })))
  const reply = JSON.parse(String(await new Promise(resolve => ws.once('message', resolve)))) as { type: string; payload: { code?: string } }
  ws.close()
  return reply.type === 'error' ? reply.payload.code ?? 'error' : reply.type
}

test('one address may hold only so many sockets, and gets a slot back when one closes', async () => {
  const server = await relay({ maxSocketsPerAddress: 2 })
  const first = await open(server.url)
  const second = await open(server.url)
  assert.equal(await open(server.url), 429)
  assert.ok(first instanceof WsClient && second instanceof WsClient)
  await new Promise(resolve => { first.once('close', resolve); first.close() })
  await new Promise(resolve => setTimeout(resolve, 50))
  assert.ok((await open(server.url)) instanceof WsClient)
})

test('one address may register only so many new devices an hour, but known devices still come back', async () => {
  const server = await relay({ maxNewDevicesPerHour: 2 })
  const known = device()
  assert.equal(await hello(server.url, known), 'hello.ack')
  assert.equal(await hello(server.url), 'hello.ack')
  assert.equal(await hello(server.url), 'RATE_LIMITED')
  assert.equal(await hello(server.url, known), 'hello.ack')
})

test('behind a trusted proxy, limits apply to the forwarded address only', async () => {
  const server = await relay({ maxNewDevicesPerHour: 1, trustProxy: true })
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '203.0.113.9, 198.51.100.1' }), 'hello.ack')
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '198.51.100.1' }), 'RATE_LIMITED')
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '198.51.100.2' }), 'hello.ack')
})

test('the forwarded header is ignored unless the proxy is trusted', async () => {
  const server = await relay({ maxNewDevicesPerHour: 1 })
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '198.51.100.3' }), 'hello.ack')
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '198.51.100.4' }), 'RATE_LIMITED')
})

test('one address may send only so many bytes an hour across reconnects', async () => {
  const server = await relay({ maxBytesPerHour: 450, trustProxy: true })
  const self = device()
  assert.equal(await hello(server.url, self, { 'x-forwarded-for': '198.51.100.9' }), 'hello.ack')
  assert.equal(await hello(server.url, self, { 'x-forwarded-for': '198.51.100.9' }), 'RATE_LIMITED')
  assert.equal(await hello(server.url, device(), { 'x-forwarded-for': '198.51.100.10' }), 'hello.ack')
})

test('devices not seen for a long time are forgotten, and the database keeps the rest', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'link-store-'))
  after(() => rmSync(dir, { recursive: true, force: true }))
  const file = join(dir, 'relay.db')
  const day = 86_400_000
  // The relay creates its schema on first start; seed two devices into it.
  await (await startRelayServer({ dataFile: file })).close()
  const now = Date.now()
  const seed = new DatabaseSync(file)
  const insert = seed.prepare('INSERT INTO devices (device_id, role, identity_key, token_hash, first_seen, last_seen) VALUES (?, ?, ?, ?, ?, ?)')
  insert.run('old', 'client', 'k', 'h', now - 200 * day, now - 200 * day)
  insert.run('recent', 'client', 'k', 'h', now - day, now - day)
  seed.close()
  // Pruning runs at startup; stopping writes the result.
  await (await startRelayServer({ dataFile: file, deviceTtlMs: 180 * day })).close()
  const db = new DatabaseSync(file)
  const rows = db.prepare('SELECT device_id FROM devices ORDER BY device_id').all() as { device_id: string }[]
  db.close()
  assert.deepEqual(rows.map(row => row.device_id), ['recent'])
})
