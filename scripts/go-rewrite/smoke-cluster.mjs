// Run with the Godbot and relay binaries as positional arguments. Pass --browser
// after them to drive the cluster controls in Chromium. All accounts, signing
// identities, browser sessions, jobs and network listeners are temporary.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { randomUUID, createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { startModel } from '../../test/e2e/model.mjs'

const [godbotPath, relayPath, mode, ...extra] = process.argv.slice(2)
if (!godbotPath || !relayPath || (mode && mode !== '--browser') || extra.length) {
  throw Error('Usage: smoke-cluster.mjs GODBOT_BIN RELAY_BIN [--browser]')
}
const [godbot, relayBin] = [godbotPath, relayPath].map(p => resolve(p))
const root = await mkdtemp(join(tmpdir(), 'godbot-cluster-'))
const children = new Set()
let browser
let model

function launch(exe, args, home, env = {}) {
  const child = spawn(exe, args, {
    cwd: home, env: { HOME: home, GODBOT_HOME: home, TMPDIR: root, PATH: process.env.PATH,
      GODBOT_UPDATE_CHECK: '0', LANG: 'en_US.UTF-8', ...env }, stdio: 'pipe',
  })
  children.add(child)
  let stdout = '', stderr = ''
  child.stdout.on('data', data => { stdout = (stdout + data).slice(-4096) })
  child.stderr.on('data', data => { stderr = (stderr + data).slice(-4096) })
  const done = new Promise((ok, fail) => {
    child.once('error', fail)
    child.once('close', code => { children.delete(child); ok(code) })
  })
  return { child, done, stdout: () => stdout, stderr: () => stderr }
}

async function until(get, what, timeout = 25000) {
  const end = Date.now() + timeout
  do {
    const value = await get()
    if (value) return value
    await delay(120)
  } while (Date.now() < end)
  throw new Error('Timed out waiting for ' + what)
}

async function relay(port) {
  const proc = launch(relayBin, [], root, { GODBOT_RELAY_HOST: '127.0.0.1',
    GODBOT_RELAY_PORT: String(port), GODBOT_RELAY_DATA: join(root, 'relay.db') })
  const url = await until(() => proc.stdout().match(/ws:\/\/127\.0\.0\.1:\d+\/v1\/link/)?.[0], 'relay')
  return { ...proc, url }
}

async function host(label, env) {
  const home = join(root, label)
  await mkdir(home, { mode: 0o700 })
  const proc = launch(godbot, ['serve', '--writable', '--listen', '127.0.0.1:0', '--no-open'], home, env)
  const login = await until(() => proc.stdout().match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[\w-]+/)?.[0], 'host ' + label)
  const auth = await fetch(login, { redirect: 'manual' })
  assert.equal(auth.status, 303)
  const cookie = auth.headers.getSetCookie()[0].split(';')[0]
  const origin = new URL(login).origin
  const post = async (path, body) => {
    const resp = await fetch(origin + '/api/godbot/' + path, { method: 'POST',
      headers: { origin, cookie, 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const reply = await resp.json()
    if (!reply.ok) throw Error(path + ' ' + (body.action || body.endpoint || body.request?.action) + ': ' + reply.error?.message)
    return reply.value
  }
  return { home, name: label, origin, cookie, team: (endpoint, payload = {}) => post('team', { endpoint, payload }),
    account: (action, fields) => post('rpc/account', { action, ...fields }),
    machineHost: request => post('machineHost', { request }),
    terminalStatus: request => post('terminalStatus', { request }),
    browserStatus: request => post('dispatch', { request: { ...request, action: 'browser.status' } }),
    workbench: req => post('rpc/workbench', req), cluster: (action, args = {}) => post('clusterManage', { request: { action, ...args } }) }
}

async function workbenchInvitation(target, url) {
  await target.team('phone-set', { on: true, server: url })
  const state = await target.team('phone-pair', { scope: 'workbench' })
  return state.pairing.uri
}

async function pair(controller, target, url) {
  const offer = await workbenchInvitation(target, url)
  const peer = await controller.workbench({ action: 'pair', offer })
  return workbenchPeer(controller, peer)
}

function workbenchPeer(controller, peer) {
  return { ...peer, call: (endpoint, payload) => controller.workbench({ action: 'call', id: peer.id, endpoint, payload }) }
}

async function accountWorkbench(controller, target) {
  const peer = await until(async () => (await controller.workbench({ action: 'list' })).find(
    item => item.account && item.online && item.name === target.name), 'account workbench ' + target.name)
  await controller.workbench({ action: 'open', id: peer.id })
  return workbenchPeer(controller, peer)
}

// Only B has this CLI. Its normal chat uses the metered Claude fixture, and
// its interactive invocation uses the same PTY fixture as the local E2 test.
async function targetEnvironment(model) {
  const { chromium } = await import('playwright-core')
  const bin = join(root, 'cli')
  await mkdir(bin, { mode: 0o700 })
  const chat = new URL('../../test/external/fixtures/fake-claude.mjs', import.meta.url)
  const terminal = new URL('../../test/e2e/fixtures/claude-terminal.mjs', import.meta.url)
  await writeFile(join(bin, 'claude'), `#!/usr/bin/env node
if (process.argv.includes('--version')) console.log('1.0.0 fixture')
else if (process.argv.includes('status')) console.log(JSON.stringify({ loggedIn: true }))
else if (process.argv.includes('--print')) import(${JSON.stringify(chat.href)})
else import(${JSON.stringify(terminal.href)}).then(m => m.runClaudeTerminal(${JSON.stringify(join(root, 'terminal.json'))}))
`, { mode: 0o700 })
  return {
    DEEPSEEK_BASE_URL: model.url, DEEPSEEK_API_KEY: 'local-fixture-key', PATH: bin + ':' + process.env.PATH,
    GODBOT_TEST: '1', GODBOT_TEST_BROWSER: '1',
    GODBOT_BROWSER_EXECUTABLE: process.env.GODBOT_E2E_CHROMIUM || chromium.executablePath(),
  }
}

async function verifyRemoteAgentTools(controller, target, peerId) {
  const bot = await target.team('create-bot', { name: 'Remote Claude', model: 'local-claude-code/default' })
  const botId = bot.id, sessionId = bot.sessionId ?? bot.id
  const idle = async () => !(await target.team('state')).partsRunning?.[sessionId]
  await until(async () => (await target.team('chat', { botId })).items.some(row => row.kind === 'bot') && await idle(), 'CLI greeting')
  const prompt = 'Paired history ' + randomUUID()
  await target.team('send', { sessionId, text: prompt, requestId: randomUUID() })
  const usage = await until(async () => {
    const view = await target.team('local-agent-usage', { botId })
    return view.totals.week.reports >= 2 && view.totals.week.tokens > 0 && await idle() && view
  }, 'metered CLI replies on the target')
  await browser.verifyAgentTools(controller, target, { peerId, botId, sessionId, prompt, usage })
}

async function verifyRemoteRunningTurns(controller, target, model) {
  const bot = await target.team('create-bot', { name: 'Remote live Bot', model: 'deepseek-official/deepseek-flash' })
  const state = () => target.team('state')
  const { sessionId } = await until(async () => (await state()).bots.find(row => row.id === bot.id && row.sessionId), 'the live Bot session')
  await until(async () => (await target.team('chat', { botId: bot.id })).items.some(row => row.kind === 'bot') &&
    !(await state()).partsRunning?.[sessionId], 'the live Bot greeting')
  const { mainBotId } = await state()
  const room = await target.team('create-room', { name: 'Remote live group', members: [mainBotId, bot.id], admin: bot.id, greet: false })
  const group = (await state()).rooms.find(row => row.id === room.id)
  for (const scenario of [
    { kind: 'bot', name: bot.name, sessionId, livePart: snapshot => snapshot.partsRunning?.[sessionId] ? sessionId : '' },
    { kind: 'room', name: room.name, sessionId: group.sessionId, livePart: snapshot => snapshot.work?.rooms?.[room.id]?.find(row => row.botId === bot.id)?.sessionId },
  ]) {
    const { kind, name, sessionId, livePart } = scenario
    const prompt = 'Remote running turn ' + randomUUID()
    const answer = 'Remote completed turn ' + randomUUID()
    const completion = Promise.withResolvers()
    model.reply = body => JSON.stringify(body.messages).includes(prompt) ? completion.promise : 'Fixture greeting'
    try {
      await target.team('send', { sessionId, text: prompt, requestId: randomUUID() })
      await until(async () => {
        const part = livePart(await state())
        return part && model.calls.some(call => call.sessionId === part && JSON.stringify(call.body.messages).includes(prompt))
      }, 'the remote ' + kind + ' turn to enter the model')
      await browser.verifyRunningConversation(controller, { kind, name, sessionId, member: bot.name, prompt, answer, complete: () => completion.resolve(answer) })
      assert.ok(!livePart(await state()), 'the target host has finished the ' + kind + ' turn')
    } finally {
      completion.resolve(answer)
    }
  }
}

async function enroll(homeHost, worker, url, controls) {
  const invitation = controls ? await controls.invite(url) : (await homeHost.cluster('invite', { relay: url })).uri
  const p = launch(godbot, ['cluster', 'join', '--name', worker.name], worker.home)
  p.child.stdin.end(invitation + '\n')
  assert.equal(await p.done, 0, 'worker enrollment failed: ' + p.stderr())
  const id = p.stdout().trim()
  if (controls) await controls.grant(worker.name, 'fixture.test')
  else await homeHost.cluster('enroll', { workerId: id, name: worker.name, capabilities: ['fixture.test'] })
  const script = join(worker.home, 'check.mjs')
  await writeFile(script, [
    "import { appendFile, access, writeFile } from 'node:fs/promises'",
    "import { setTimeout as delay } from 'node:timers/promises'",
    "await appendFile('starts', 'run\\n')",
    "while (!await access('finish').then(() => true, () => false)) await delay(100)",
    "await writeFile('result.txt', 'fixture passed\\n')",
    "console.log('fixture passed')",
  ].join('\n'))
  const profiles = join(worker.home, 'profiles.json')
  await writeFile(profiles, JSON.stringify({ 'fixture.test': { argv: [process.execPath, script],
    workdir: worker.home, timeoutSeconds: 60, artifacts: ['result.txt'] } }), { mode: 0o600 })
  const daemon = launch(godbot, ['cluster', 'run', '--profiles', profiles], worker.home)
  return { id, daemon }
}

try {
  const link = await relay(0)
  if (mode === '--browser') model = await startModel()
  const fixture = model ? await targetEnvironment(model) : undefined
  const [a, b, c] = await Promise.all([host('A'), host('B', fixture), host('C')])
  let remoteA, remoteB
  const title = 'Cluster acceptance ' + randomUUID()
  if (mode === '--browser') {
    const credentials = { server: link.url, username: 'cluster-' + randomUUID(), password: randomUUID() }
    await a.account('register', { ...credentials, name: a.name })
    await b.account('login', { ...credentials, name: b.name })
    ;[remoteB, remoteA] = await Promise.all([accountWorkbench(a, b), accountWorkbench(b, a)])
    const { startBrowser } = await import('./smoke-cluster-browser.mjs')
    browser = await startBrowser()
    await browser.verifyWorkbenchTerminal(a, b)
    await verifyRemoteAgentTools(a, b, remoteB.id)
    if (process.env.GODBOT_E2E_WORKBENCH_DESKTOP === '1') await browser.verifyWorkbenchDesktop(a, b)
    await browser.verifyBotDetails(a, b, remoteB)
    await verifyRemoteRunningTurns(a, b, model)
    await c.account('login', { ...credentials, name: c.name })
    const remoteC = await accountWorkbench(a, c)
    await browser.createRemoteCard(a, title, remoteB, remoteC)
  } else {
    remoteB = await pair(a, b, link.url)
    remoteA = await pair(b, a, link.url)
    await remoteB.call('board-action', { op: 'create', title, requestId: randomUUID() })
  }
  const remoteBoard = await remoteB.call('board-view', {})
  const parent = remoteBoard.columns.flatMap(col => col.items).find(card => card.title === title)
  assert.ok(parent, 'remote card stored on B')
  assert.ok(!(await remoteA.call('board-view', {})).columns.flatMap(col => col.items).some(card => card.title === title))
  await assert.rejects(() => remoteB.call('phone-pair', {}))
  console.log('PASS reciprocal workbenches, remote write/read, independent boards, scoped grant')
  const controls = await browser?.clusterControls(b)
  const wb = await enroll(b, b, link.url, controls)
  const wc = await enroll(b, c, link.url, controls)
  const queue = (name, workerId) => ({ capability: 'fixture.test', workerId, parentId: parent.id, title: name,
    criteria: 'Return the fixture result', requestId: randomUUID() })
  const jb = queue('Test on B', wb.id), jc = queue('Test on C', '')
  const first = controls ? await controls.queue(jb) : await b.cluster('queue', jb)
  if (!controls) assert.equal((await b.cluster('queue', jb)).id, first.id)
  // B occupies its one slot. C must claim the unassigned sibling.
  await until(() => readFile(join(b.home, 'starts')).catch(() => null), 'first worker to start')
  const second = controls ? await controls.queue(jc) : await b.cluster('queue', jc)
  await until(() => readFile(join(c.home, 'starts')).catch(() => null), 'second worker to start')
  console.log('PASS targeted and automatic claims, two active sibling jobs' + (controls ? ' from the browser' : ', idempotent submission'))
  link.child.kill('SIGTERM')
  await link.done
  for (const worker of [b, c]) await writeFile(join(worker.home, 'finish'), 'ok')
  await Promise.all([b, c].map(w => until(() => readFile(join(w.home, 'result.txt')).catch(() => null), 'offline result')))
  await relay(new URL(link.url).port)
  const jobs = await until(async () => {
    const { jobs } = await b.cluster('list')
    if (jobs.some(job => job.state === 'failed')) throw Error('Cluster job failed: ' + jobs.find(job => job.state === 'failed').summary)
    return jobs.length === 2 && jobs.every(job => job.state === 'completed') && jobs
  }, 'both receipts after reconnect', 60000)
  for (const [worker, jobId] of [[b, first.id], [c, second.id]]) {
    const result = jobs.find(job => job.id === jobId)
    assert.equal(result.parentId, parent.id)
    assert.equal(result.sequence, 2)
    assert.match(result.summary, /fixture passed/)
    assert.equal(await readFile(join(worker.home, 'starts'), 'utf8'), 'run\n')
    const file = await b.cluster('artifact', { id: jobId, name: 'result.txt' })
    assert.deepEqual(Buffer.from(file.data, 'base64'), Buffer.from('fixture passed\n'))
    assert.equal(file.sha256, createHash('sha256').update('fixture passed\n').digest('hex'))
  }
  const itemView = await b.team('board-item', { id: parent.id })
  const item = itemView.item ?? itemView
  assert.deepEqual(item.planning.children.map(card => card.id).sort(), [first.cardId, second.cardId].sort())
  if (controls) {
    await controls.verifyResults(jobs)
    await controls.verifyCardDispatch(parent.id)
    await browser.verifyChineseAccess(b, parent.id)
  }
  await b.cluster('revoke', { workerId: wc.id })
  assert.ok(!(await b.cluster('members')).some(m => m.id === wc.id))
  await assert.rejects(() => b.cluster('queue', queue('Revoked', wc.id)))
  console.log('PASS replay after relay loss, one execution per child, two verified artifacts, worker revocation')
} finally {
  await browser?.close()
  await model?.close()
  for (const child of children) child.kill('SIGTERM')
  for (let i = 0; i < 50 && children.size; i++) await delay(100)
  for (const child of children) child.kill('SIGKILL')
  await rm(root, { recursive: true, force: true })
}
