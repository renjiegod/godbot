// Exercise offline delivery through real owner-authenticated hosts and a relay.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { createServer, request as upstream } from 'node:http'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { until } from '../../test/e2e/host.mjs'
import { startRelay } from '../../test/e2e/phone-relay.mjs'

const [hostPath, relayPath] = process.argv.slice(2)
if (!hostPath || !relayPath) throw Error('Usage: smoke-file-transfer.mjs GODBOT_BIN RELAY_BIN')
const bin = resolve(hostPath)
process.env.GODBOT_RELAY_BIN = resolve(relayPath)
const scratch = await mkdtemp(join(tmpdir(), 'godbot-file-transfer-'))
const hosts = new Set()
let relay
let proxy

async function relayProxy(relayURL) {
  let interrupted
  let registrations = 0
  const attempts = []
  const server = createServer((incoming, outgoing) => {
    const chunk = incoming.url.match(/^\/v1\/transfers\/([\w-]+)\/chunks\/(\d+)$/)
    if (chunk) {
      const [, id, index] = chunk
      attempts.push([incoming.method, id, Number(index)])
      if (interrupted?.method === incoming.method && interrupted.id === id && interrupted.index === Number(index)) {
        interrupted = undefined
        incoming.resume()
        outgoing.writeHead(503).end()
        return
      }
    }
    const target = new URL(incoming.url, relayURL)
    target.protocol = 'http:'
    const request = upstream(target, { method: incoming.method, headers: { ...incoming.headers, host: target.host } }, response => {
      if (incoming.method === 'PUT' && target.pathname === '/v1/transfers/device' && response.statusCode === 204) {
        registrations++
      }
      outgoing.writeHead(response.statusCode, response.headers)
      response.pipe(outgoing)
    })
    request.on('error', () => outgoing.writeHead(502).end())
    incoming.pipe(request)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  return {
    url: `ws://127.0.0.1:${server.address().port}/v1/link`,
    registrations: () => registrations,
    failNext: (method, id, index) => { interrupted = { method, id, index } },
    chunks: (method, id) => attempts.filter(row => row[0] === method && row[1] === id).map(row => row[2]),
    close: () => new Promise(resolve => server.close(resolve)),
  }
}

async function startHost(name) {
  const home = join(scratch, name)
  await mkdir(home, { recursive: true, mode: 0o700 })
  const child = spawn(bin, ['serve', '--writable', '--listen', '127.0.0.1:0', '--no-open'], {
    cwd: home, env: { HOME: home, GODBOT_HOME: home, TMPDIR: scratch, PATH: process.env.PATH, GODBOT_UPDATE_CHECK: '0' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  child.stdout.setEncoding('utf8').on('data', data => { output = (output + data).slice(-4096) })
  child.stderr.resume()
  const exited = new Promise(resolve => child.once('close', resolve))
  const stop = async () => {
    child.kill('SIGTERM')
    const graceful = await Promise.race([exited.then(() => true), delay(3000).then(() => false)])
    if (!graceful) { child.kill('SIGKILL'); await exited }
    hosts.delete(stop)
  }
  hosts.add(stop)
  const login = await until(() => {
    if (child.exitCode != null) throw Error('An isolated Godbot host exited')
    return output.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[\w-]+/)?.[0]
  }, name + ' login')
  const origin = new URL(login).origin
  const auth = await fetch(login, { redirect: 'manual' })
  assert.equal(auth.status, 303)
  const cookie = auth.headers.getSetCookie()[0].split(';')[0]
  const request = (path, { method = 'GET', data, type = 'application/json', headers = {} } = {}) =>
    fetch(origin + '/api/godbot/' + path, {
      method, headers: { origin, cookie, 'content-type': type, ...headers },
      body: data === undefined || type !== 'application/json' ? data : JSON.stringify(data),
      signal: AbortSignal.timeout(30_000),
    })
  const result = async (path, options, status) => {
    const response = await request(path, options)
    const value = await response.json()
    assert.equal(response.status, status, JSON.stringify(value))
    return value
  }
  return {
    stop, origin, request,
    account: async (action, data) => {
      const reply = await result('rpc/account', { method: 'POST', data: { action, ...data } }, 200)
      assert.equal(reply.ok, true, JSON.stringify(reply.error))
      return reply.value
    },
    transfer: (path, options, status = 200) => result('transfers/' + path, options, status),
  }
}

const post = data => ({ method: 'POST', data })
const block = data => ({ method: 'PUT', type: 'application/octet-stream', data })
const chunkSize = 1 << 20
const list = host => host.transfer('items')
const find = (response, id) => response.items.find(item => item.id === id)
const awaitItem = (host, id, predicate, message) => until(async () => {
  const item = find(await list(host), id)
  return item && predicate(item) ? item : null
}, message, 90_000)

async function sendSmall(host, target, kind, name, data) {
  const row = await host.transfer('uploads', post({ kind, name, size: data.length, targets: [target] }), 201)
  if (data.length) await host.transfer(`uploads/${row.id}/chunks/0`, block(data))
  await host.transfer(`uploads/${row.id}/commit`, post(), 202)
  return awaitItem(host, row.id, item => item.committedAt > 0, kind + ' commit')
}

try {
  relay = await startRelay(scratch, () => {})
  proxy = await relayProxy(relay.url)
  let a = await startHost('sender')
  let b = await startHost('receiver')
  const c = await startHost('other-account')
  assert.equal((await fetch(a.origin + '/api/godbot/transfers/state')).status, 401)
  const identity = { server: proxy.url, username: 'smoke-' + randomUUID(), password: randomUUID() }
  const senderAccount = await a.account('register', { ...identity, name: 'Sender' })
  await until(() => proxy.registrations() >= 1, 'sender registers on sign-in before any transfer request')
  const recipient = await b.account('login', { ...identity, name: 'Receiver' })
  await until(() => proxy.registrations() >= 2, 'receiver registers on sign-in before any transfer request')
  const other = await c.account('register', { ...identity, username: 'other-' + randomUUID(), name: 'Other account' })
  await until(() => proxy.registrations() >= 3, 'other account registers on sign-in')
  const sender = await a.transfer('state')
  assert.equal(sender.deviceId, senderAccount.deviceId)
  assert.equal(sender.retentionDays, 7)
  assert.equal(Object.hasOwn(sender, 'code'), false)
  assert.deepEqual(new Set(sender.devices.map(device => device.deviceId)), new Set([sender.deviceId, recipient.deviceId]))
  const foreign = await c.transfer('state')
  assert.notEqual(foreign.accountId, sender.accountId)
  assert.deepEqual(foreign.devices.map(device => device.deviceId), [other.deviceId])
  await a.transfer('uploads', post({ kind: 'text', size: 1, targets: [other.deviceId] }), 403)
  await a.transfer('settings', { method: 'PATCH', data: { retentionDays: 9 } })
  await b.stop()

  const parts = 105
  const size = parts * chunkSize + 713
  const content = index => Buffer.alloc(index < parts ? chunkSize : 713, index % 256)
  const request = { kind: 'file', name: '跨端传输.bin', mime: 'application/octet-stream', size, targets: [recipient.deviceId] }
  const row = await a.transfer('uploads', post(request), 201)
  const chunk = (host, i, data = content(i), status) => host.transfer(`uploads/${row.id}/chunks/${i}`, block(data), status)
  await chunk(a, 0)
  assert.equal((await chunk(a, 0)).nextChunk, 1)
  await chunk(a, 0, Buffer.alloc(chunkSize, 7), 400)
  await chunk(a, 1)
  await a.stop()
  a = await startHost('sender')
  assert.equal((await list(a)).uploads.find(item => item.id === row.id)?.nextChunk, 2)
  const sha = createHash('sha256').update(content(0)).update(content(1))
  for (let i = 2; i <= parts; i++) {
    const part = content(i)
    sha.update(part)
    assert.equal((await chunk(a, i, part)).nextChunk, i + 1)
  }
  proxy.failNext('PUT', row.id, 3)
  await a.transfer(`uploads/${row.id}/commit`, post(), 202)
  await until(async () => (await list(a)).uploads.some(job => job.id === row.id && job.status === 'error'), 'interrupted relay upload')
  await a.transfer(`uploads/${row.id}/retry`, post(), 202)
  const uploaded = await awaitItem(a, row.id, item => item.committedAt > 0, 'offline file commit')
  assert.deepEqual(proxy.chunks('PUT', row.id).slice(0, 6), [0, 1, 2, 3, 3, 4])
  assert.equal(uploaded.expiresAt - uploaded.committedAt, 9 * 86_400_000)
  assert.deepEqual(uploaded.receivedBy ?? {}, {})
  assert.deepEqual((await list(c)).items, [])
  await c.transfer(`items/${row.id}/receive`, post(), 404)
  await a.transfer('settings', { method: 'PATCH', data: { retentionDays: 11 } })
  const text = '跨设备内容 https://example.com/一'
  const sentText = await sendSmall(a, recipient.deviceId, 'text', '', Buffer.from(text))
  const empty = await sendSmall(a, recipient.deviceId, 'file', 'empty.txt', Buffer.alloc(0))
  assert.equal(sentText.expiresAt - sentText.committedAt, 11 * 86_400_000)
  await a.stop()
  await relay.restart()

  b = await startHost('receiver')
  const files = await list(b)
  const received = find(files, row.id)
  assert.equal(received.name, request.name)
  assert.equal(received.size, size)
  assert.equal(received.expiresAt, uploaded.expiresAt)
  assert.equal(received.senderId, sender.deviceId)
  assert.equal((await awaitItem(b, sentText.id, item => item.localStatus === 'received', 'text receive')).text, text)
  assert.equal((await b.transfer('state')).retentionDays, 11)
  assert.equal((await b.request(`transfers/items/${row.id}/download`)).status, 404)
  proxy.failNext('GET', row.id, 5)
  await b.transfer(`items/${row.id}/receive`, post(), 202)
  await awaitItem(b, row.id, item => item.localStatus === 'error', 'interrupted relay download')
  await b.transfer(`items/${row.id}/receive`, post(), 202)
  await awaitItem(b, row.id, item => item.localStatus === 'received', 'file receive')
  assert.deepEqual(proxy.chunks('GET', row.id).slice(0, 8), [0, 1, 2, 3, 4, 5, 5, 6])
  const saved = await b.request(`transfers/items/${row.id}/download`)
  assert.equal(saved.status, 200)
  const readback = createHash('sha256')
  for await (const bytes of saved.body) readback.update(bytes)
  assert.equal(readback.digest('hex'), sha.digest('hex'))
  const range = await b.request(`transfers/items/${row.id}/download`, { headers: { range: 'bytes=0-7' } })
  assert.equal(range.status, 206)
  assert.deepEqual(Buffer.from(await range.arrayBuffer()), Buffer.alloc(8))
  await b.transfer(`items/${empty.id}/receive`, post(), 202)
  await awaitItem(b, empty.id, item => item.localStatus === 'received', 'empty file receive')
  assert.equal((await (await b.request(`transfers/items/${empty.id}/download`)).arrayBuffer()).byteLength, 0)
  a = await startHost('sender')
  await awaitItem(a, row.id, item => item.receivedBy?.[recipient.deviceId] > 0, 'sender receipt')
  const reply = '收到文件了'
  const sentReply = await sendSmall(b, sender.deviceId, 'text', '', Buffer.from(reply))
  assert.equal((await awaitItem(a, sentReply.id, item => item.localStatus === 'received', 'reply receive')).text, reply)
  await a.account('revoke', { deviceId: recipient.deviceId })
  assert.ok([401, 403].includes((await b.request('transfers/state')).status))
  assert.ok([401, 403].includes((await b.request('transfers/items')).status))
  assert.equal((await a.transfer('state')).devices.some(device => device.deviceId === recipient.deviceId), false)
  await a.transfer('uploads', post({ kind: 'text', size: 1, targets: [recipient.deviceId] }), 403)
  console.log('PASS automatic device registration, two-way text without codes, offline 105+ MiB and empty files, restarts, retention, resume, receipt, account isolation and revocation')
} finally {
  await Promise.all([...hosts].map(close => close()))
  await proxy?.close()
  await relay?.close()
  await rm(scratch, { recursive: true, force: true })
}
