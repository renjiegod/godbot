// Isolated Compose project, ephemeral loopback ports and a project-local Caddy CA.
// Requires Docker Compose >= 2.24.4 (ports: !override) and Node 24.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { randomBytes, randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { request } from 'node:https'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { WebSocket } from 'ws'

const cwd = new URL('../../../deploy/', import.meta.url)
const project = 'relay-test-' + randomUUID()
const scratch = mkdtempSync(join(tmpdir(), 'relay-https-'))
const override = join(scratch, 'ports.yaml')
const caFile = join(scratch, 'root.crt')
const env = { ...process.env, GODBOT_DOMAIN: 'localhost' }
const compose = (files, ...args) => execFileSync('docker', ['compose', '--project-name', project,
  ...files.flatMap(file => ['-f', file]), ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim()
const local = (...args) => compose(['compose.local.yaml', override], ...args)
const tls = (...args) => compose(['compose.yaml', override], ...args)
const http = (cmd, path) => fetch('http://' + cmd('port', 'relay', '8787') + path, { signal: AbortSignal.timeout(5000) })

try {
  const basic = JSON.parse(compose(['compose.local.yaml'], 'config', '--format', 'json')).services
  assert.deepEqual(Object.keys(basic), ['relay'])
  assert.equal(basic.relay.ports.length, 1)
  assert.equal(basic.relay.ports[0].host_ip, '127.0.0.1')
  const standard = JSON.parse(compose(['compose.yaml'], 'config', '--format', 'json')).services
  assert.equal(standard.relay.ports, undefined)
  assert.deepEqual(standard.caddy.ports.map(p => p.target).sort((a, b) => a - b), [80, 443])
  writeFileSync(override, 'services:\n  relay:\n    ports: !override ["127.0.0.1::8787"]\n')
  local('up', '--wait', '--wait-timeout', '120', '--build')
  assert.equal(await (await http(local, '/healthz')).text(), 'ok\n')
  for (const path of ['/metrics', '/admin/', '/app/latest.json', '/download/latest']) {
    assert.equal((await http(local, path)).status, 404, path)
  }
  local('down')
  console.log('PASS standalone relay on loopback, operations and downloads off by default')

  // Prove Caddy blocks the routes even if they are live on the upstream.
  writeFileSync(override, `services:
  relay:
    ports: !override ["127.0.0.1::8787"]
    environment:
      GODBOT_RELAY_METRICS: "1"
      GODBOT_RELAY_ADMIN_TOKEN_SHA256: "${randomBytes(32).toString('hex')}"
  caddy:
    ports: !override ["127.0.0.1::443"]
`)
  tls('up', '--wait', '--wait-timeout', '120', '--no-build')
  for (const path of ['/admin/', '/metrics']) assert.equal((await http(tls, path)).status, 200, path)
  // Compose can report a running container before Caddy's local CA is ready.
  const rootCert = '/data/caddy/pki/authorities/local/root.crt'
  for (let tries = 0; ; tries++) {
    try {
      tls('exec', '-T', 'caddy', 'test', '-s', rootCert)
      break
    } catch (error) {
      if (tries >= 30) throw error
      await sleep(500)
    }
  }
  tls('cp', 'caddy:' + rootCert, caFile)
  const ca = readFileSync(caFile)
  const port = Number(tls('port', 'caddy', '443').split(':').at(-1))
  function query(path, data) {
    return new Promise((resolve, reject) => {
      const req = request({ hostname: 'localhost', family: 4, port, ca, path, signal: AbortSignal.timeout(5000),
        method: data ? 'POST' : 'GET', headers: data ? { 'Content-Type': 'application/json' } : {} }, res => {
        let body = ''
        res.setEncoding('utf8').on('data', chunk => { body += chunk })
        res.on('end', () => resolve({ status: res.statusCode, body })).on('error', reject)
      })
      req.on('error', reject)
      req.end(data ? JSON.stringify(data) : undefined)
    })
  }
  assert.deepEqual(await query('/healthz'), { status: 200, body: 'ok\n' })
  for (const path of ['/admin', '/admin/', '/admin/api/login', '/metrics', '/metrics?format=text', '/unknown']) {
    assert.equal((await query(path)).status, 404, path)
  }
  const login = { username: 'test-' + randomUUID(), loginProof: randomBytes(32).toString('base64url'),
    accountKey: randomBytes(32).toString('base64url'), name: 'Desktop' }
  const registered = await query('/v1/account/register', login)
  assert.equal(registered.status, 200)
  const socket = new WebSocket('wss://localhost:' + port + '/v1/link', { ca, family: 4, handshakeTimeout: 5000 })
  try {
    await once(socket, 'open')
    const ack = once(socket, 'message', { signal: AbortSignal.timeout(5000) })
    socket.send(JSON.stringify({ v: 1, id: 'test', type: 'hello', timestamp: Date.now(), payload: {
      role: 'client', deviceId: 'd-Zmh6rfhivXdsj8GLjp-OIA', identityKey: 'A'.repeat(43),
      accessToken: randomBytes(32).toString('base64url'), protocols: [1], capabilities: ['transport.relay'],
    } }))
    assert.equal(JSON.parse((await ack)[0]).type, 'hello.ack')
  } finally { socket.terminate() }
  console.log('PASS trusted HTTPS, account registration, WSS hello and private operations routes')
  tls('up', '--wait', '--wait-timeout', '120', '--no-build', '--force-recreate', 'relay')
  // A recreated backend may have a new container address. Retry only the
  // read-only readiness check, never the device registration or login.
  for (let tries = 0; ; tries++) {
    if ((await query('/healthz').catch(() => null))?.status === 200) break
    if (tries >= 30) throw new Error('Caddy could not reach the recreated relay')
    await sleep(500)
  }
  const device = await query('/v1/account/login', { ...login, name: 'Phone' })
  assert.equal(device.status, 200)
  assert.equal(JSON.parse(device.body).accountId, JSON.parse(registered.body).accountId)
  console.log('PASS account persisted after replacing the relay container')
} finally {
  try { compose(['compose.yaml'], 'down', '--volumes', '--remove-orphans', '--rmi', 'local') }
  finally { rmSync(scratch, { recursive: true, force: true }) }
}
