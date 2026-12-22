// Real Go hosts, relay, Android app and two distinct local CLI fixtures.
// Clears only this app on a disposable emulator selected by ANDROID_SERIAL.
import { hostSource } from './host-source.mjs'
import assert from 'node:assert/strict'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { mkdir, mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as ui from './adb.mjs'
import { notebookGoal, notebookFollowUp, notebookAnswer, followUpAnswer } from './phone-agent-codex.mjs'
import { mobileTarget } from '../src/team/mobile-workbench.ts'
import { makeBoardViewLink } from '../src/team/work-board-link.ts'

const src = hostSource
assert.ok(process.env.GODBOT_RELAY_BIN, 'Set GODBOT_RELAY_BIN')
assert.match(process.env.ANDROID_SERIAL ?? '', /^emulator-\d+$/, 'Select a disposable emulator')
assert.equal(ui.shell('getprop ro.kernel.qemu').trim(), '1')
const apk = process.env.GODBOT_E2E_APK ?? fileURLToPath(new URL('../android/app/build/outputs/apk/release/app-release.apk', import.meta.url))
const load = name => import(pathToFileURL(resolve(src, 'test/e2e', name)))
const { openBrowser, until } = await load('host.mjs')
const { buildGoHost, goHostDriver } = await load('go-host.mjs')
const { startRelay } = await load('phone-relay.mjs')
const scratch = await mkdtemp(join(tmpdir(), 'mobile-workbench-'))
const evidence = []
const note = (name, value) => evidence.push({ name, value })
const step = name => { console.log('✓', name); note('step', name) }
const candidate = await buildGoHost(scratch)
note('build', { version: candidate.version, build: candidate.buildId, host: candidate.sha256, apk: createHash('sha256').update(await readFile(apk)).digest('hex') })
console.log('Evidence', scratch, candidate.buildId)
const { browser } = await openBrowser()
const hosts = []
const paired = new Map()
const account = process.argv.includes('--account')
const remote = process.argv.includes('--remote')
const doctor = process.argv.includes('--doctor')
const doctorIDs = new Map()
assert.ok(!doctor || account, '--doctor exercises a verified account. Add --account.')
const grant = process.argv.includes('--grant')
const skillUnlock = process.argv.includes('--skill-unlock')
const agentTest = process.argv.includes('--agent')
assert.ok(!agentTest || grant, '--agent requires --grant on a disposable notebook emulator')
const atlasMessage = agentTest ? new RegExp(followUpAnswer) : /GODBOT-WORKBENCH-TEST off Atlas/
const legacy = process.argv.includes('--legacy')
if (skillUnlock) {
  // Explicit opt-in on the tester's disposable Godbot AVD, with the same
  // fixture screen lock as pages.mjs. Do not set or replace a device PIN.
  assert.match(ui.adb(['emu', 'avd', 'name']).split(/\r?\n/)[0], /^gb[0-9]+[a-z0-9-]*$/)
}
if (grant) {
  // This optional test uses a disposable AVD whose lock and accessibility
  // service were configured by the tester, never a personal device.
  assert.match(ui.adb(['emu','avd','name']).split(/\r?\n/)[0], /^gb683[a-z0-9-]*$/)
  assert.match(ui.shell('pm path test.godbot.notebook'), /package:/)
}
const login = { username: 'mobilefixture', password: randomBytes(16).toString('hex') }
const wait = (...patterns) => ui.waitFor(nodes => ui.find(nodes, ...patterns), String(patterns[0]), { timeout: 28_000 })
const tap = async (...patterns) => ui.tap(await wait(...patterns))
const shot = async name => writeFile(join(scratch, name + '.png'), ui.adb(['exec-out', 'screencap', '-p'], { binary: true }))
const back = () => ui.shell('input keyevent 4')
const write = async (node, text) => {
  ui.tap(node)
  await ui.sleep(500)
  ui.typeText(text)
  await ui.sleep(350)
  await ui.hideKeyboard()
}
const installAgent = async (host, binary) => {
  const fixture = pathToFileURL(resolve(src, 'test/external/fixtures/fake-' + binary + '.mjs')).href
  const isolated = new URL('./phone-agent-codex.mjs', import.meta.url).href
  await writeFile(join(host.bin, binary), [
    '#!/usr/bin/env node',
    'process.env.GODBOT_E2E_GATE_DIR = ' + JSON.stringify(host.workspace),
    'if (process.argv.includes("--version")) console.log("1.0 fixture")',
    'else if (process.argv.includes("status")) console.log(JSON.stringify({loggedIn:true}))',
    ...(agentTest && binary === 'codex' ? [
      'else if (process.argv.includes("shell_tool") && process.argv.includes("hooks")) import(' + JSON.stringify(isolated) + ').then(m => m.serve())',
    ] : []),
    'else import(' + JSON.stringify(fixture) + ')',
  ].join('\n'), { mode: 0o700 })
}
const start = async (binary, name) => {
  const host = await goHostDriver.createHost({ scratch, browser, reportDir: scratch, note })
  hosts.push(host)
  await installAgent(host, binary)
  // Offer a second, signed-in Agent on the same computer for the details picker.
  if (name === 'Birch') await installAgent(host, 'codex')
  await host.install(candidate)
  await host.start()
  if (account) {
    const result = await host.rpc('godbot/account', { action: hosts.length === 1 ? 'register' : 'login', name, server: relay.url, ...login })
    assert.equal(result.username, login.username)
    return host
  }
  await host.bot('phone-set', { server: relay.url, on: true })
  await until(async () => (await host.bot('phone-set')).status === 'online', name + ' online')
  const url = new URL((await host.bot('phone-pair')).pairing.uri)
  paired.set(host, { name, server: url.searchParams.get('server'), hostDeviceId: url.searchParams.get('host'), hostKey: url.searchParams.get('key') })
  url.searchParams.set('name', name)
  ui.openUrl(url.href)
  await tap('Pair', '配对')
  return host
}

async function loginPhone() {
  await tap('Sign in to relay account', '登录中继账号')
  const input = (...patterns) => ui.waitFor(nodes => ui.field(nodes, ...patterns), 'relay input')
  const server = await input('Relay server', '中继服务器')
  ui.tap(server)
  await ui.sleep(500)
  ui.clearFocused()
  ui.typeText(relay.url)
  await ui.hideKeyboard()
  assert.equal((await input('Relay server', '中继服务器')).text, relay.url)
  await write(await input('Account name', '账号名称'), login.username)
  await write(await input('Password', '密码'), login.password)
  await tap('Sign in', '登录')
  await wait(/^Atlas/)
  await wait(/^Birch/)
  step('same-account Agent targets discovered without QR or desktop settings')
}

// A hierarchy dump would suspend accessibility and invalidate this grant.
// Reuse the composer controls measured before authorizing Test Notebook.
async function notebookAgent(db, composer, send) {
  // Back on Android can keep the previous root activity alive. Make the
  // heading change depend on the Agent's own tap, not the earlier script.
  ui.shell('am force-stop test.godbot.notebook')
  const replies = db.prepare("select line from session_events where type='assistant/message' and instr(line, ?) > 0")
  for (const [goal, answer] of [[notebookGoal, notebookAnswer], [notebookFollowUp, followUpAnswer]]) {
    assert.ok(ui.focusedWindow().includes(ui.PACKAGE))
    await write(composer, goal)
    ui.tap(send)
    await until(() => ui.focusedWindow().includes('test.godbot.notebook'), 'Agent opened the approved notebook', 22000)
    await until(() => replies.get(answer), 'Agent verified the notebook: ' + answer, 30000)
    const results = replies.all(answer)
    assert.equal(results.length, 1)
    assert.match(results[0].line, /phone-result/)
    await shot(goal === notebookGoal ? 'agent-notebook' : 'agent-followup')
    back()
    await ui.sleep(1200)
  }
  assert.ok(ui.focusedWindow().includes(ui.PACKAGE))
  const route = db.prepare(`
    select count(*) as inputs, count(distinct session_id) as sessions,
           count(distinct json_extract(line, '$.data.source.principal.phoneScope')) as grants
    from session_events where type='user/message'
      and json_extract(line, '$.data.source.principal.phoneTask')='agent'
      and json_extract(line, '$.data.content[0].text') in (?, ?)
  `).get(notebookGoal, notebookFollowUp)
  assert.deepEqual({ ...route }, { inputs: 2, sessions: 1, grants: 1 })
  await shot('agent-chat')
  step('isolated Codex fixture chose a tap, verified the changed page and continued in the same app from an automatic follow-up')
}

async function unlockTestPhone() {
  await until(() => /BiometricPrompt/.test(ui.focusedWindow()), 'system unlock', 8000)
  await ui.sleep(700)
  ui.typeText('1234')
  ui.shell('input keyevent 66')
  await ui.sleep(1600)
  assert.ok(!/BiometricPrompt/.test(ui.focusedWindow()))
}

async function notebook(host, bot, home) {
  const prompt = 'Open Test Notebook, then read screen, then check screen for Ready, then type hello into Note, then tap Mark, then read screen'
  const composer = await ui.waitFor(nodes => ui.field(nodes, new RegExp(bot)), 'composer')
  const send = agentTest && await wait('Send', '发送')
  await write(composer, prompt)
  await tap('Send', '发送')
  const confirm = await wait('Allow and continue', '允许并继续')
  assert.ok(ui.find(ui.dumpUi().nodes, /Test Notebook/))
  await shot('phone-confirmation')
  ui.tap(confirm)
  await unlockTestPhone()
  // UIAutomator suspends the accessibility service on every hierarchy
  // dump. Verify the foreground through the window manager and host events.
  await shot('phone-granted')
  const parent = join(host.godbotHome, 'mobile-workbenches')
  const db = new DatabaseSync(join(parent, (await readdir(parent))[0], 'godbot.db'), { readOnly: true })
  try {
    const has = text => db.prepare('select 1 from session_events where instr(line, ?) > 0 limit 1').get(text)
    await until(() => ui.focusedWindow().includes('test.godbot.notebook'), 'opened selected foreground notebook', 22000)
    await until(() => has('Marked hello'), 'read, type, tap and verify the new page', 22000)
    const output = db.prepare("select line from session_events where type='assistant/message' and instr(line, 'Marked hello') > 0").all()
    assert.equal(output.length, 1)
    assert.match(output[0].line, /Ready/)
    assert.match(output[0].line, /phone-result/)
    await shot('phone-notebook')
    back()
    await ui.sleep(1200)
    assert.ok(ui.focusedWindow().includes(ui.PACKAGE))
    if (agentTest) await notebookAgent(db, composer, send)
    assert.ok(!has('phonePlanId') && !has('grantId'))
    ui.tap(home)
    await ui.sleep(800)
    await tap(new RegExp(bot + '.*Atlas'))
    await wait(agentTest ? atlasMessage : /Marked hello/)
    await tap('Chat tools')
    await tap('Phone control')
    await wait(/Session ended\./)
    await wait(/No access granted\./)
    assert.ok(!ui.find(ui.dumpUi().nodes, 'Stop phone control'), 'leaving the phone workbench revoked access')
    step('in-chat confirmation, foreground, read, type, tap, readback and revocation')
  } finally { db.close() }
}

async function create(host, bot, computer, agent, model) {
  const choice = await wait(agent)
  ui.tap(choice)
  await ui.waitFor(nodes => nodes.find(node => agent.test(node.desc) && /Selected|已选/.test(node.desc)), 'selected Agent')
  const permission = computer === 'Atlas' ? 'workspace-write' : 'read-only'
  await wait('Computer permissions', '电脑执行权限')
  if (permission === 'read-only') await tap('Read only', '仅可查看')
  await shot(computer + '-create')
  await tap('Create', '创建')
  const input = await ui.waitFor(nodes => ui.field(nodes, new RegExp(bot)), 'mobile Bot chat')
  await write(input, 'GODBOT-WORKBENCH-TEST off ' + computer)
  await tap('Send', '发送')
  await wait(/Phone status only/)
  await shot(computer + '-chat')
  const desktop = await host.bot('state')
  assert.ok(!desktop.bots.some(row => row.name === bot), 'desktop roster unchanged')
  const parent = join(host.godbotHome, 'mobile-workbenches')
  const dirs = await readdir(parent)
  assert.equal(dirs.length, 1)
  const db = new DatabaseSync(join(parent, dirs[0], 'godbot.db'), { readOnly: true })
  try {
    const rows = db.prepare("select id,data from entities where kind='bots'").all()
    assert.equal(rows.length, 1)
    const saved = JSON.parse(rows[0].data)
    doctorIDs.set(computer, rows[0].id)
    assert.equal(saved.name, bot)
    assert.equal(saved.model, model)
    assert.equal(saved.permission, permission)
    if (computer === 'Atlas') {
      assert.equal(saved.avatar.shape, 'star')
      assert.equal(saved.color, 'cyan')
    }
    const history = db.prepare('select line from session_events where session_id=? order by seq').all(rows[0].id)
    assert.ok(history.some(row => row.line.includes('GODBOT-WORKBENCH-TEST off ' + computer)))
    assert.ok(history.some(row => row.line.includes('Phone status only')))
    note('verified', { name: bot, computer, model, permission, session: rows[0].id, events: history.length })
  } finally { db.close() }
  if (doctor && computer === 'Atlas') await checkPhoneDoctor(host)
  if (grant && computer === 'Atlas') {
    await notebook(host, bot, await wait('Mobile workbench'))
  } else {
    await tap('Chat tools', '聊天工具')
    await tap('Phone control', '手机操控')
    await wait(/Accessibility settings|无障碍设置/)
    const panel = ui.dumpUi().nodes.map(ui.label).join(' ')
    assert.ok(panel.includes(bot) && !/Choose this phone in Web|请在网页/.test(panel), 'no Web ceiling needed')
    await shot(computer + '-access')
  }
  back()
  await tap('Mobile workbench', '手机工作台')
  await wait(new RegExp(bot + '.*' + computer))
  step(computer + ' · ' + model + ' · verified history, isolated roster and no implicit phone access')
}

async function checkPhoneDoctor(host) {
  await tap('Chat tools', '聊天工具')
  await tap('Diagnostics', '诊断信息', '诊断')
  const sessionId = doctorIDs.get('Atlas')
  const input = await ui.waitFor(nodes => nodes.find(node => node.cls.endsWith('EditText')), 'diagnostics field')
  assert.equal(input.text, sessionId)
  await shot('doctor-android')
  await tap(/Share for 10 minutes|共享\s*10\s*分钟/)
  await tap(/Share for 10 minutes|共享\s*10\s*分钟/i)
  await wait(/Stop sharing diagnostics|停止共享诊断/)
  const targets = async () => (await host.bot('godbot-doctor')).targets.filter(row => row.kind === 'android')
  const shared = await until(async () => (await targets())[0], 'a shared Android phone')
  const report = await host.bot('godbot-doctor', { target: shared.id, limit: 30 })
  assert.equal(report.report?.kind, 'android', report.error)
  assert.ok(report.report.checks.some(c => c.name === 'connection' && c.code === 'online'))
  assert.ok(report.report.events.some(e => e.code === 'CONNECTED'))
  assert.ok(!JSON.stringify(report).includes(sessionId))
  await tap(/Stop sharing diagnostics|停止共享诊断/)
  await until(async () => (await targets()).length === 0, 'sharing withdrawn')
  assert.equal((await host.bot('godbot-doctor', { target: shared.id })).error, 'SHARE_ENDED')
  await tap(/Find session|查找会话/)
  await wait(/GODBOT-WORKBENCH-TEST off Atlas/)
  await shot('doctor-session')
  back()
  step('Android returned live metrics, revoked access and found the copied session in its own workspace')
}

async function checkRemoteDoctor() {
  const [atlas, birch] = hosts
  const id = doctorIDs.get('Birch')
  const devices = await atlas.bot('godbot-doctor')
  const computer = devices.targets.find(d => d.name === 'Birch')
  assert.ok(computer, 'same account device')
  const report = await atlas.bot('godbot-doctor', { target: computer.id, limit: 30 })
  assert.equal(report.report?.kind, 'host', report.error)
  assert.equal(report.report.buildId, (await birch.snapshot()).buildId)
  const { page } = atlas
  await page.goto(atlas.url + '/#/godbot/settings/feedback')
  await page.getByRole('textbox', { name: /Godbot session ID|Godbot 会话 ID/ }).fill(id)
  await page.getByRole('button', { name: /Find session|查找会话/ }).click()
  const result = page.locator('pre').filter({ hasText: 'GODBOT-WORKBENCH-TEST off Birch' })
  await result.waitFor()
  assert.ok((await result.textContent()).includes('Phone status only'))
  await atlas.capture('doctor-workbench')
  const bot = await atlas.bot('create-bot', { name: 'Doctor fixture', model: 'local-codex-cli/default' })
  await atlas.bot('send', { sessionId: bot.sessionId ?? bot.id, text: 'GODBOT-WORKBENCH-TEST diagnose ' + id })
  await until(async () => {
    const result = await atlas.bot('chat', { botId: bot.id })
    return result.items.some(row => row.kind === 'bot' && row.text === 'Verified remote phone history by session ID')
  }, 'the Codex fixture reads the other computer’s phone history through both MCP tools', 25000)
  await page.goto(atlas.url + '/#/godbot')
  step('Web and a local Codex MCP client on Atlas found the disconnected Birch phone workspace from its session ID alone')
}

async function checkOlderHost() {
  assert.ok(!account && !grant, '--legacy uses manual team pairing only')
  await tap('Create new Bot', '新建 Bot')
  await write(await wait('Bot name', 'Bot 名字'), 'NoFallback')
  const host = await start('codex', 'Older')
  await wait(/Update Godbot on this computer to use the mobile workbench|请升级这台电脑上的 Godbot/)
  await shot('unsupported')
  const roster = (await host.bot('state')).bots.map(row => row.id)
  await tap('Create', '创建')
  await wait(/Update Godbot on this computer to use the mobile workbench|请升级这台电脑上的 Godbot/)
  assert.deepEqual((await host.bot('state')).bots.map(row => row.id), roster)
  back()
  await tap(/^Older.*(existing|电脑)/)
  await wait('Open team list', '打开团队列表')
  assert.ok(!(await host.bot('state')).bots.some(row => row.name === 'NoFallback'))
  step('unsupported host shows an upgrade hint, keeps its desktop available and receives no fallback writes')
}

function phoneSessions(host, { id: botId, workspace }) {
  const call = (endpoint, payload) => host.bot('phone-workbench', { workspace, endpoint, payload })
  const bot = async () => {
    const state = await call('state', { controls: true, liveStatus: true, display: true })
    return state.bots.find(row => row.id === botId)
  }
  const chat = async threadHead => {
    const page = await call('chat', { timeline: true, full: true, botId, threadHead })
    assert.equal(page.sessionId, threadHead)
    return page.items
  }
  return { bot, chat }
}

const firstPrompt = 'GODBOT-WORKBENCH-TEST off Atlas'
const desktopPrompt = 'GODBOT-WORKBENCH-TEST off Desktop'
const followUp = 'GODBOT-WORKBENCH-TEST off Continue'
const answered = (items, prompt) => {
  const index = items.findIndex(item => item.kind === 'user' && item.text === prompt)
  return index >= 0 && items.slice(index + 1).some(item => item.kind === 'bot' && !item.live && item.text === 'Phone status only')
}

async function checkDesktopSessions(host, sessions, first) {
  const { page } = host
  const pane = page.locator('[data-godbot-phone-workbench]')
  const session = id => pane.locator(`[data-session-id="${id}"]`)
  const transcript = id => session(id).locator('[data-chat-flow]')
  await transcript(first).getByText(firstPrompt, { exact: true }).waitFor()
  if (remote) {
    const url = new URL(page.url())
    assert.match(url.hash, /^#\/godbot\/remote\/d-[\w-]{22}\/phone\/[a-f0-9]{64}\/chat\//)
    assert.ok(await pane.getAttribute('data-godbot-phone-peer'))
    await page.reload()
    await transcript(first).getByText(firstPrompt, { exact: true }).waitFor()
    assert.equal(new URL(page.url()).hash, url.hash)
  }
  await transcript(first).getByText('Phone status only', { exact: true }).waitFor()
  // LeftColumn portals the sidebar to document.body, outside the chat pane.
  const targetLabel = page.locator('[data-phone-target] [role=status]')
  await targetLabel.waitFor()
  await until(async () => /Android · (No grant|未授权)/u.test(await targetLabel.textContent()), 'Web shows the reconnected phone with no grant', 12000)
    .catch(async error => { throw new Error(error.message + ' (Web showed ' + await targetLabel.textContent() + ')') })
  await host.capture('phone-original-session')
  await pane.getByRole('button', { name: /^(New session|新会话)$/u }).click()
  const fresh = await until(async () => {
    const { sessionId } = await sessions.bot()
    return sessionId && sessionId !== first && sessionId
  }, 'Web opens a new session in the phone workspace')
  const composer = session(fresh).locator('[data-composer-card]')
  await composer.getByRole('textbox').fill(desktopPrompt)
  await composer.getByRole('button', { name: /^(Send message|发送消息)$/u }).click()
  await until(async () => answered(await sessions.chat(fresh), desktopPrompt), 'Web message and CLI reply committed to the new session')
  await wait(/GODBOT-WORKBENCH-TEST off Desktop/)
  await wait(/Phone status only/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /off Atlas/), 'the new Android session has no earlier messages')
  const phoneButton = id => ui.waitFor(nodes => nodes.find(node => node.id.endsWith(id)), id)
  ui.tap(await phoneButton('chat-sessions'))
  await phoneButton('session-' + fresh)
  const original = await phoneButton('session-' + first)
  assert.match(ui.label(original), /off Atlas/)
  await shot('phone-sessions')
  ui.tap(original)
  await until(async () => (await sessions.bot()).sessionId === first, 'Android reopened the original session on Web')
  await wait(atlasMessage)
  await write(await ui.waitFor(nodes => ui.field(nodes, /Beacon/), 'original session composer'), followUp)
  await tap('Send', '发送')
  await until(async () => answered(await sessions.chat(first), followUp), 'Android follow-up and CLI reply committed to the original session')
  assert.ok(!(await sessions.chat(fresh)).some(item => item.text === followUp))
  await pane.locator('.bt-smenu-btn').click()
  const entries = page.locator('.bt-smenu-pop [role="menuitemradio"]')
  await entries.filter({ hasText: desktopPrompt }).waitFor()
  await host.capture('phone-session-menu')
  await entries.filter({ hasText: firstPrompt }).click()
  await transcript(first).getByText(followUp, { exact: true }).waitFor()
  assert.equal(await transcript(first).getByText(desktopPrompt, { exact: true }).count(), 0)
  await host.capture('phone-session-resumed')
  if (remote) {
    const box = session(first).locator('[data-composer-card]')
    await box.getByRole('textbox').fill('GODBOT-PAIRED-STREAM')
    await box.getByRole('button', { name: /^(Send message|发送消息)$/u }).click()
    await transcript(first).getByText('Paired release report', { exact: true }).waitFor()
    await session(first).getByRole('button', { name: /^(Stop|停止)$/u }).click()
    await until(async () => (await sessions.chat(first)).some(row => row.kind === 'turn-status' && row.status === 'stopped'),
      'remote stop was recorded by the phone Bot on the execution host')
    assert.ok(!(await sessions.chat(fresh)).some(row => row.text === 'GODBOT-PAIRED-STREAM'))
    step('remote Stop interrupted the phone Bot in the selected session only')
  }
  await page.locator('[data-phone-back]').click()
  await pane.waitFor({ state: 'hidden' })
  if (remote) {
    await page.locator('[data-godbot-remote-workbench]').waitFor()
    assert.match(new URL(page.url()).hash, /^#\/godbot\/remote\/d-[\w-]{22}$/)
  }
  note('phone-session-history', { first, fresh, resumed: (await sessions.bot()).sessionId })
  step('Web opens the original phone chat and starts another, Android switches back and continues the original on both screens')
}

// Birch already has Quartz in its own mobile home. Every editor, chat and
// session operation below must use Orbit on Atlas, including after reload.
async function openRemotePhoneBots(atlas, birch) {
  const { page } = birch
  const { openFullTeam } = await load('native-ui.mjs')
  await openFullTeam(birch)
  if (account) {
    await page.getByRole('button', { name: /^(Remote Access|远程访问)$/u }).click()
    await page.locator('.gb-wb-peer-list li').filter({ hasText: 'Atlas' }).locator('.gb-wb-peer-open').click()
  } else {
    const { openInvitedWorkbench } = await load('go/workbench-session-operations.mjs')
    const { pairing } = await atlas.bot('phone-pair', { scope: 'workbench' })
    await birch.rpc('workbench', { action: 'pair', offer: pairing.uri })
    await openInvitedWorkbench(page)
  }
  await page.locator('[data-godbot-remote-workbench]').waitFor()
  await page.locator('button[data-phone-bots]').click()
  assert.equal(await page.locator('[data-phone-bot-access]').count(), 0)
  if (!account) {
    await page.getByRole('alert').filter({ hasText: /Phone Bots → Remote access|手机 Bot → 远程访问/ }).waitFor()
    assert.equal(await page.locator('[data-phone-bot-id]').count(), 0)
    await atlas.page.locator('button[data-phone-bots]').click()
    await atlas.page.locator('[data-phone-bot-access]').click()
    await atlas.page.locator('[data-phone-allow]').click()
    await atlas.page.locator('[data-phone-confirm]').click()
    await atlas.page.locator('[data-phone-revoke]').waitFor()
    await atlas.capture('phone-invitation-granted')
    await page.locator('[data-phone-bots-refresh]').click()
  }
  step('Birch opened the remote phone Bot list on Atlas via ' + (account ? 'a verified account' : 'a scoped invitation'))
}

async function checkDesktopEdit(atlas, birch) {
  // Leave the phone on its cached home screen. A computer restart must not
  // require the phone to reopen this workspace before the owner can edit it.
  // Restore the tunnel if adb reconnected during the cold-start checks.
  ui.adb(['reverse', port, port])
  await atlas.restart()
  const desktop = async host => (await host.bot('state')).bots.map(bot => bot.id)
  const roster = await desktop(atlas)
  const other = await birch.bot('phone-bots')
  assert.deepEqual(other.bots.map(bot => bot.name), ['Quartz'])
  const viewer = remote ? birch : atlas
  const { page } = viewer
  if (remote) await openRemotePhoneBots(atlas, birch)
  else await page.locator('button[data-phone-bots]').click()
  const rows = page.locator('button[data-phone-bot-id]')
  await rows.filter({ hasText: 'Orbit' }).waitFor()
  assert.equal(await rows.count(), 1)
  await viewer.capture('phone-bots-list')
  const edit = page.locator('button[data-phone-bot-edit-id]')
  await edit.click()
  const form = page.locator('form[data-phone-bot-edit]')
  const name = form.locator('input[name="name"]')
  const permission = form.locator('select[name="permission"]')
  assert.equal(await name.inputValue(), 'Orbit')
  assert.equal(await permission.inputValue(), 'workspace-write')
  const before = await atlas.bot('phone-bots')
  assert.deepEqual(before.bots.map(bot => bot.name), ['Orbit'])
  assert.ok(!roster.includes(before.bots[0].id))
  await name.fill('Beacon')
  await permission.selectOption('read-only')
  const model = form.locator('select[name="model"]')
  const effort = form.locator('select[name="effort"]')
  const choice = 'local-codex-cli/gpt-5.1-codex'
  await model.selectOption(choice)
  await effort.selectOption('medium')
  await viewer.capture('phone-bot-editor')
  await form.locator('button[type="submit"]').click()
  await rows.filter({ hasText: 'Beacon' }).waitFor()
  const { bots } = await atlas.bot('phone-bots')
  assert.deepEqual(bots.map(bot => [bot.id, bot.name, bot.permission, bot.model, bot.effort]),
    [[before.bots[0].id, 'Beacon', 'read-only', choice, 'medium']])
  const sessions = phoneSessions(atlas, bots[0])
  const first = (await sessions.bot()).sessionId
  assert.equal(first, bots[0].id)
  assert.ok(answered(await sessions.chat(first), firstPrompt), 'Web reads the original chat before Android reconnects')
  assert.deepEqual(await desktop(atlas), roster)
  assert.deepEqual((await birch.bot('phone-bots')).bots, other.bots)
  await tap('Refresh', '刷新')
  await wait(/Beacon.*Atlas/)
  await wait('Refresh', '刷新')
  await wait(/Quartz.*Birch/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /Orbit/))
  await tap(/Beacon.*Atlas/)
  await wait(atlasMessage)
  await wait(agentTest ? new RegExp(notebookFollowUp) : /Phone status only/)
  await tap(/Beacon.*Atlas/)
  await wait('Run on', '运行电脑')
  const selected = await ui.scrollTo(nodes => ui.find(nodes, 'Read only', '仅可查看'), 'phone Bot permission')
  assert.ok(selected.checked, 'Android shows the permission saved by the desktop owner')
  await shot('phone-bot-edited')
  ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Workspace', '工作区内修改'), 'restore workspace permission'))
  await until(async () => (await atlas.bot('phone-bots')).bots[0]?.permission === 'workspace-write', 'Web reads Android permission change')
  await page.locator('button[data-phone-bots-refresh]').click()
  await rows.filter({ hasText: 'Beacon' }).waitFor()
  await edit.click()
  assert.equal(await permission.inputValue(), 'workspace-write')
  assert.equal(await model.inputValue(), choice)
  assert.equal(await effort.inputValue(), 'medium')
  back()
  await wait(atlasMessage)
  await form.getByRole('button', { name: /^(Cancel|取消)$/u }).click()
  await rows.filter({ hasText: 'Beacon' }).click()
  await checkDesktopSessions(viewer, sessions, first)
  assert.deepEqual(await desktop(atlas), roster)
  assert.deepEqual((await birch.bot('phone-bots')).bots, other.bots)
  if (remote) {
    // Removing access also invalidates a saved link to an open conversation.
    await page.locator('button[data-phone-bots]').click()
    await rows.filter({ hasText: 'Beacon' }).click()
    await page.locator('[data-godbot-phone-workbench] [data-chat-flow]').waitFor()
    if (account) {
      await atlas.page.locator('button[data-phone-bots]').click()
      await atlas.page.locator('[data-phone-bot-access]').click()
    }
    await atlas.page.locator('[data-phone-revoke]').click()
    await atlas.page.locator('[data-phone-allow]').waitFor()
    await page.locator('[data-godbot-phone-workbench] [data-chat-flow]').waitFor({ state: 'detached' })
    await page.reload()
    await page.getByRole('alert').filter({ hasText: /Phone Bots → Remote access|手机 Bot → 远程访问/ }).waitFor()
    assert.equal(await page.locator('[data-chat-flow]').count(), 0)
    await viewer.capture('phone-remote-revoked')
    await page.locator('[data-phone-back]').click()
    await page.locator('[data-godbot-remote-workbench]').waitFor()
    step('revocation removed the remote conversation and rejected its saved address')
    if (account) {
      await atlas.page.locator('[data-phone-allow]').click()
      await atlas.page.locator('[data-phone-confirm]').click()
      await atlas.page.locator('[data-phone-revoke]').waitFor()
      await page.locator('button[data-phone-bots]').click()
      await rows.filter({ hasText: 'Beacon' }).waitFor()
      await page.keyboard.press('Escape')
    }
  }
  await tap('Mobile workbench', '手机工作台')
  await wait(/Beacon.*Atlas/)
  step('desktop edited the original mobile Bot after restart, Android retained history and both sides read back permissions')
}

let relay, port
try {
  relay = await startRelay(scratch, note)
  port = 'tcp:' + new URL(relay.url).port
  ui.adb(['reverse', port, port])
  ui.install(apk)
  ui.shell('pm clear ' + ui.PACKAGE)
  ui.shell('pm grant ' + ui.PACKAGE + ' android.permission.POST_NOTIFICATIONS')
  if (grant) {
    // --grant is gated above to the named disposable AVD and fixture.
    ui.shell('settings put secure enabled_accessibility_services ' + ui.PACKAGE + '/expo.modules.godbotnative.PhoneControlService')
    ui.shell('settings put secure accessibility_enabled 1')
    await until(() => ui.shell('settings get secure enabled_accessibility_services').includes('expo.modules.godbotnative.PhoneControlService'),
      'test accessibility service', 90000)
    await ui.sleep(2000)
  }
  if (Number(ui.shell('getprop ro.build.version.sdk')) >= 33) {
    ui.shell('cmd locale set-app-locales ' + ui.PACKAGE + ' --locales ' + (process.argv.includes('--zh') ? 'zh-CN' : 'en-US'))
  }
  ui.launch()
  await wait('Mobile workbench', '手机工作台')
  await shot('empty')
  step('unpaired phone owns the startup screen')
  if (doctor) {
    await tap('Diagnostics', '诊断信息', '诊断')
    await wait(/Android API/)
    await shot('doctor-offline')
    back()
    await wait('Mobile workbench', '手机工作台')
    step('Android can produce an offline report before pairing')
  }
  if (legacy) await checkOlderHost()
  else await checkMobileWorkbench()
} catch (error) {
  await shot('failure').catch(() => {})
  throw error
} finally {
  if (port) {
    try { ui.adb(['reverse', '--remove', port]) } catch { console.warn('Test relay forwarding already disconnected') }
  }
  await Promise.allSettled(hosts.map(host => host.close()))
  await Promise.allSettled([relay?.close(), browser.close()])
  await writeFile(join(scratch, 'results.json'), JSON.stringify(evidence, null, 2), { mode: 0o600 })
}

async function checkMobileBotDetails(host) {
  const folder = join(host.godbotHome, 'mobile-workbenches')
  const [home] = await readdir(folder)
  const db = new DatabaseSync(join(folder, home, 'godbot.db'), { readOnly: true })
  const bots = () => db.prepare("SELECT data FROM entities WHERE kind='bots'").all().map(row => JSON.parse(row.data))
  const source = () => bots().find(bot => bot.name === 'Quartz')
  const toggle = async (en, zh = en) => ui.tap(await ui.scrollTo(nodes =>
    ui.find(nodes.filter(node => node.clickable), en, zh), en))
  try {
    const first = source()
    assert.equal(first.permission, 'read-only')
    const skill = join(folder, home, 'skills', 'bots', first.id, 'phone-example')
    await mkdir(skill, { recursive: true })
    await writeFile(join(skill, 'SKILL.md'), '---\nname: phone-example\ndescription: A mobile test skill\n---\nExample\n')
    ui.longPress(await wait(/Quartz.*Birch/))
    await wait('Run on', '运行电脑')
    await ui.waitFor(nodes => nodes.find(node => node.id.endsWith('bot-session-copy')), 'mobile session ID')
    await shot('mobile-bot-details')
    await tap('Work history', '工作历史')
    await wait('No results', '没有结果')
    await tap(/Work history|工作历史/)
    await toggle('Use a separate Bot folder', '使用单独的 Bot 文件夹')
    await until(() => source().workDir?.endsWith('/workspace/bot-' + first.id), 'Bot folder on the target phone workspace')
    await toggle('Use a separate Bot folder', '使用单独的 Bot 文件夹')
    await until(() => !source().workDir, 'restore workspace folder')
    const skillSwitch = await ui.scrollTo(nodes => ui.find(nodes.filter(n => n.clickable), 'phone-example'), 'personal skill')
    assert.equal(skillSwitch.checked, true)
    if (skillUnlock) {
      ui.tap(skillSwitch)
      await unlockTestPhone()
      await until(() => source().disabledSkills?.includes('phone-example'), 'personal skill disabled on the computer')
      await toggle('phone-example')
      await unlockTestPhone()
      await until(() => !source().disabledSkills?.includes('phone-example'), 'personal skill enabled again')
      step('both personal skill writes required device unlock and were verified on the host')
    }
    await toggle('Pin', '置顶')
    await until(() => source().pinned === true, 'mobile pin saved on the target host')
    await shot('mobile-bot-management')
    back()
    await wait(/GODBOT-WORKBENCH-TEST off Birch/)
    await tap('Mobile workbench', '手机工作台')
    await wait(/Quartz.*Birch.*(Pinned|已置顶)/)
    await tap(/Quartz.*Birch/)
    await tap('Chat tools', '聊天工具')
    await tap('Bot details', 'Bot 详情')
    await wait('Run on', '运行电脑')
    await toggle('Pin', '置顶')
    await until(() => !source().pinned, 'mobile pin cleared')
    await toggle('Hide from My Bots', '从我的 Bot 隐藏')
    await until(() => source().hidden, 'mobile Bot hidden on the host')
    back()
    await tap('Mobile workbench', '手机工作台')
    await wait('Search', '搜索')
    assert.ok(!ui.find(ui.dumpUi().nodes, /Quartz.*Birch/))
    await tap('Search', '搜索')
    await write(await ui.waitFor(nodes => ui.field(nodes, /Search Bots|搜索 Bot|Bots, Agents|Bot、Agent/), 'directory search'), 'Quartz')
    ui.longPress(await wait(/Quartz.*Birch.*(Hidden|已隐藏)/))
    await wait('Run on', '运行电脑')
    await toggle('Hide from My Bots', '从我的 Bot 隐藏')
    await until(() => !source().hidden, 'hidden Bot restored from search')
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Duplicate', '复制一份'), 'duplicate a mobile Bot'))
    await until(() => bots().length === 2, 'duplicate listed on the execution host')
    const copy = bots().find(bot => bot.id !== first.id)
    assert.equal(copy.permission, 'read-only')
    assert.equal(copy.model, first.model)
    assert.equal(copy.workDir, undefined)
    await tap(/Quartz copy.*Birch/)
    await wait('Run on', '运行电脑')
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Change', '更换'), 'Agent picker'))
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, /^Codex( CLI)?\b/), 'second local Agent'))
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Change and start a new part', '更换并开新的一段'), 'change Agent'))
    ui.tap(await ui.waitFor(nodes => nodes.find(n => /Button/.test(n.cls) && /^(Change and start a new part|更换并开新的一段)$/i.test(n.text || n.desc)), 'confirm Agent change'))
    await until(() => bots().find(bot => bot.id === copy.id)?.model?.startsWith('local-codex-cli/'), 'copy uses Codex on Birch')
    assert.equal(source().model, first.model)
    assert.equal(bots().find(bot => bot.id === copy.id).permission, 'read-only')
    step('the copy switched from Claude Code to Codex on Birch without changing the original Bot')
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Delete Bot', '删除 Bot'), 'Delete the copy'))
    ui.tap(await ui.waitFor(nodes => nodes.find(n => /Button/.test(n.cls) && /^(Delete Bot|删除 Bot)$/i.test(n.text || n.desc)), 'confirm deletion'))
    await wait(/Orbit.*Atlas/)
    await wait(/Quartz.*Birch/)
    assert.equal(bots().length, 1)
    assert.equal(source().id, first.id)
    assert.ok(!(await host.bot('state')).bots.some(bot => bot.id === first.id || bot.id === copy.id))
    step('mobile details via long press and chat tools, history, personal skill list, folders, pin, hidden search and read-only duplicate with isolated deletion')
  } finally { db.close() }
}

async function checkMobileWorkbench() {
  const examples = [
    ['codex', 'Atlas', 'Orbit', /^Codex( CLI)?\b/, 'local-codex-cli/default'],
    ['claude', 'Birch', 'Quartz', /^Claude Code\b/, 'local-claude-code/default'],
  ]
  if (account) {
    for (const [binary, name] of examples) await start(binary, name)
    await loginPhone()
  }
  for (const [binary, name, bot, agent, model] of examples) {
    await tap('Create new Bot', '新建 Bot')
    await write(await wait('Bot name', 'Bot 名字'), bot)
    if (name === 'Atlas') {
      await tap('Appearance', '外观')
      await tap('Star', '星星')
      await tap('Cyan', '青')
      await ui.waitFor(nodes => ui.find(nodes, 'Cyan', '青')?.checked, 'selected character color')
      await shot('character')
      await tap('Appearance', '外观')
    }
    const host = account ? hosts[name === 'Atlas' ? 0 : 1] : await start(binary, name)
    if (account) await tap(new RegExp('^' + name))
    else await wait(new RegExp(name))
    await create(host, bot, name, agent, model)
  }
  const home = async () => {
    await wait(/Orbit.*Atlas/)
    await wait(/Quartz.*Birch/)
  }
  await home()
  await wait(/Quartz.*Birch.*(Last opened|上次打开)/)
  if (doctor) await checkRemoteDoctor()
  await shot('both')
  await tap('My Bots', '我的 Bot')
  await wait(/^Birch.*(existing|电脑)/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /Orbit|Quartz/))
  await tap('Search', '搜索')
  const field = () => ui.waitFor(nodes => ui.field(nodes, /Search Bots|搜索 Bot|Bots, Agents|Bot、Agent/), 'directory search')
  await write(await field(), 'codex')
  await wait(/Orbit.*Atlas/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /Quartz/))
  await shot('search')
  await tap('Clear search', '清除搜索')
  await write(await field(), 'zzz')
  await wait('No results', '没有结果')
  await tap('Search', '搜索')
  await wait(/^Birch.*(existing|电脑)/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /Orbit|Quartz/), 'closing search restores the collapsed roster')
  await tap('My Bots', '我的 Bot')
  await home()
  step('Agent search, no results and collapsed sections restore without losing either computer')
  ui.shell('am force-stop ' + ui.PACKAGE)
  if (account) ui.adb(['reverse', '--remove', port])
  ui.launch()
  await home()
  if (account) {
    const cached = await wait(/Orbit.*Atlas.*(Offline|离线)/i)
    await shot('cached')
    ui.tap(cached)
    await home()
    ui.adb(['reverse', port, port])
    await tap('Refresh', '刷新')
    await wait(/^Atlas.*(existing|电脑)/)
    step('cached account roster visible offline, usable only after authentication')
  }
  step('both Bots restored after cold launch')
  await tap('Refresh', '刷新')
  await wait('Refresh', '刷新')
  await home()
  await tap('Create new Bot', '新建 Bot')
  await tap(/^Atlas/)
  await tap(/^Codex( CLI)?\b/)
  await wait(/^Codex.*(Selected|已选)/)
  await tap(/^Birch/)
  await wait(/^Claude Code\b/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /^(Claude|Codex).*(Selected|已选)/), 'switching computer clears previous Agent')
  back()
  await home()
  await hosts[0].stop()
  await tap(/Orbit.*Atlas/)
  await wait(/not connected|offline|未连接|没有连上|离线/i)
  await shot('offline')
  await hosts[0].start()
  await wait(atlasMessage)
  assert.ok(!ui.find(ui.dumpUi().nodes, /off Birch/))
  await tap('Mobile workbench', '手机工作台')
  await tap(/Quartz.*Birch/)
  await wait(/GODBOT-WORKBENCH-TEST off Birch/)
  assert.ok(!ui.find(ui.dumpUi().nodes, /off Atlas/))
  await tap('Mobile workbench', '手机工作台')
  await home()
  step('offline, reconnect and cross-host history isolation')
  await tap(/^Atlas.*(existing|电脑)/)
  await tap('Open team list', '打开团队列表')
  await wait('Mobile workbench', '手机工作台')
  await shot('team-drawer')
  await tap('Mobile workbench', '手机工作台')
  await home()
  step('desktop team still accessible, return to mobile roster')
  if (!account) {
    const phone = (await hosts[1].bot('phone-set')).phones[0]
    const target = mobileTarget(paired.get(hosts[1]), phone.id)
    const openBoard = async (id, host) => {
      ui.openUrl(makeBoardViewLink(randomUUID(), id))
      await wait('New work item', '新建工作项')
      assert.ok((await host.bot('phone-set')).phones[0].connected)
    }
    ui.shell('am force-stop ' + ui.PACKAGE)
    await openBoard(target.hostDeviceId, hosts[1])
    back()
    await home()
    await openBoard(paired.get(hosts[0]).hostDeviceId, hosts[0])
    back()
    await tap('Open team list', '打开团队列表')
    await tap('Mobile workbench', '手机工作台')
    await home()
    step('cold phone board link and foreground desktop board link open only their own workspaces')
  }
  await checkMobileBotDetails(hosts[1])
  await checkDesktopEdit(hosts[0], hosts[1])
  if (account) {
    const status = await hosts[0].rpc('godbot/account', { action: 'status' })
    const phones = status.devices.filter(row => !row.workbenchId && !row.machineId)
    assert.equal(phones.length, 1)
    await tap('My Bots', '我的 Bot')
    await hosts[0].rpc('godbot/account', { action: 'revoke', deviceId: phones[0].id })
    await tap('Refresh', '刷新')
    await wait('Sign in to relay account', '登录中继账号')
    assert.ok(!ui.find(ui.dumpUi().nodes, /Beacon|Quartz/))
    if (remote) {
      const { page } = hosts[1]
      await page.locator('button[data-phone-bots]').click()
      await page.getByText(/No shared phone Bots|没有可访问的手机 Bot/).waitFor()
      assert.equal(await page.locator('button[data-phone-bot-id]').count(), 0)
    }
    step('revoking the phone hides the account roster')
  } else {
    await tap(/Quartz.*Birch/)
    await wait(/GODBOT-WORKBENCH-TEST off Birch/)
    await tap(/Quartz.*Birch/)
    await wait('Run on', '运行电脑')
    ui.tap(await ui.scrollTo(nodes => ui.find(nodes, 'Delete Bot', '删除 Bot'), 'Delete Bot'))
    const confirm = await ui.waitFor(nodes => nodes.find(n => /Button/.test(n.cls) && /^(Delete Bot|删除 Bot)$/i.test(n.text || n.desc)), 'confirm deletion')
    ui.tap(confirm)
    await wait(/Beacon.*Atlas/)
    assert.ok(!ui.find(ui.dumpUi().nodes, /Quartz/))
    assert.deepEqual((await hosts[1].bot('phone-bots')).bots, [])
    ui.shell('am force-stop ' + ui.PACKAGE)
    ui.launch()
    await wait(/Beacon.*Atlas/)
    await wait(/^Birch.*(existing|电脑)/)
    assert.ok(!ui.find(ui.dumpUi().nodes, /Quartz/))
    step('deletion confirmed on the host and removed from the mobile directory after restart')
  }
}
