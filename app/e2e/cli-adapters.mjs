// Answer native questions and fork from both clients against one isolated host.
// Requires GODBOT_RELAY_BIN and a disposable ANDROID_SERIAL.
import { hostSource } from './host-source.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { adb, field, find, hideKeyboard, install, openUrl, PACKAGE, scrollTo, shell, tap, typeText, waitFor } from './adb.mjs'

const app = fileURLToPath(new URL('../', import.meta.url))
const apk = process.env.GODBOT_E2E_APK ?? join(app, 'android/app/build/outputs/apk/release/app-release.apk')
const source = hostSource
assert.ok(process.env.GODBOT_RELAY_BIN, 'Set GODBOT_RELAY_BIN to a local godbot-relay binary')
assert.ok(existsSync(apk), `No APK at ${apk}`)
assert.match(process.env.ANDROID_SERIAL ?? '', /^emulator-\d+$/, 'Select a disposable Android emulator with ANDROID_SERIAL')
assert.equal(shell('getprop ro.kernel.qemu').trim(), '1', 'Select a disposable Android emulator')

const hostFile = file => pathToFileURL(resolve(source, 'test/e2e', file)).href
const [{ openBrowser, until }, { buildGoHost, goHostDriver }, { openFullTeam, openBotChat }, { startRelay }] = await Promise.all([
  import(hostFile('host.mjs')),
  import(hostFile('go-host.mjs')),
  import(hostFile('native-ui.mjs')),
  import(hostFile('phone-relay.mjs')),
])

const scratch = await mkdtemp(join(tmpdir(), 'godbot-cli-adapters-'))
const evidence = []
const note = (event, detail = {}) => evidence.push({ event, ...detail })
// For release readback, pass the signed host manifest plus its independently
// trusted publisher key and install the downloaded phone APK.
const manifest = process.env.GODBOT_E2E_HOST_MANIFEST
const publicKey = process.env.GODBOT_E2E_HOST_PUBLIC_KEY
assert.equal(Boolean(manifest), Boolean(publicKey), 'provide both the manifest and publisher key')
let candidate
if (manifest) {
  const { verifyHostManifest } = await import(hostFile('../../scripts/go-rewrite/host-artifact.mjs'))
  const platform = process.platform + '-' + (process.arch === 'x64' ? 'amd64' : process.arch)
  const verified = await verifyHostManifest(resolve(manifest), await readFile(publicKey, 'utf8'), { destination: scratch, platform })
  const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: source, encoding: 'utf8' }).trim()
  assert.equal(verified.manifest.commit, revision, 'candidate commit differs from the test checkout')
  candidate = verified.artifact
} else {
  candidate = await buildGoHost(scratch)
}
const { browser } = await openBrowser()
const waitOnPhone = (what, check) => waitFor(check, what, { timeout: 45_000 })
const tapOnPhone = async (what, check) => tap(await waitOnPhone(what, check))
const phoneId = name => nodes => nodes.find(node => node.id.endsWith(name))
const shot = name => writeFile(join(scratch, name + '.png'), adb(['exec-out', 'screencap', '-p'], { binary: true }))


let host, relay, reversePort, failure
try {
  host = await goHostDriver.createHost({ scratch, browser, reportDir: scratch, note })
  const fixture = pathToFileURL(resolve(source, 'test/external/fixtures/fake-acp.mjs')).href
  const args = ['--native-forks', '--managed-mode', '--build-plan', '--state-file=' + join(host.root, 'fixture-sessions.json')]
  await writeFile(join(host.bin, 'opencode'), `#!/usr/bin/env node
if (process.argv.includes('--version')) console.log('2.6.1');
else if (process.argv.includes('auth')) console.log('Loopback fixture');
else { process.argv.push(...${JSON.stringify(args)}); import(${JSON.stringify(fixture)}) }
`, { mode: 0o700 })
  await host.install(candidate)
  await host.start()
  const main = await openFullTeam(host)
  const state = () => host.bot('state')
  relay = await startRelay(scratch, note)
  await host.bot('phone-set', { server: relay.url, on: true })
  await until(async () => (await host.bot('phone-set')).status === 'online', 'the isolated host connects to the relay')
  const { pairing } = await host.bot('phone-pair')
  install(apk)
  shell(`pm clear ${PACKAGE}`)
  const port = new URL(relay.url).port
  adb(['reverse', `tcp:${port}`, `tcp:${port}`])
  reversePort = port
  shell(`pm grant ${PACKAGE} android.permission.POST_NOTIFICATIONS`)
  openUrl(pairing.uri)
  await tapOnPhone('pair the test APK', nodes => find(nodes, 'Pair', '配对'))
  await tapOnPhone('open the paired team', nodes => find(nodes, 'Open team list', '打开团队列表'))

  // Create through the Android form so the first greeting and the transition
  // from the busy switch to the chat both run on the installed APK.
  const name = 'BranchFixture'
  await tapOnPhone('new conversation', nodes => find(nodes, 'New', '新建'))
  await tapOnPhone('new Bot', nodes => find(nodes, 'Create new Bot', '新建 Bot', '创建新 Bot'))
  await tapOnPhone('Bot name', nodes => field(nodes, 'New Bot', '新 Bot'))
  typeText(name)
  await hideKeyboard()
  tap(await scrollTo(nodes => nodes.find(n => n.clickable && /^OpenCode/.test(n.desc)), 'OpenCode'))
  const consent = nodes => nodes.find(n => n.clickable && /automatic memory selection|自动选择/i.test(n.desc))
  const toggle = await scrollTo(consent, 'native memory opt-in')
  assert.equal(toggle.checked, false)
  await tapOnPhone('disabled Create', nodes => find(nodes, 'Create', '创建'))
  assert.ok(!(await state()).bots.some(b => b.name === name))
  await tapOnPhone('allow native memory', consent)
  await waitOnPhone('memory opt-in selected', nodes => consent(nodes)?.checked)
  await shot('android-memory')
  await tapOnPhone('create the Bot', nodes => find(nodes, 'Create', '创建'))
  const bot = await until(async () => (await state()).bots.find(b => b.name === name), 'Android Bot on Web')
  assert.equal(bot.model, 'local-opencode/default')
  const chat = () => host.bot('chat', { botId: bot.id })
  const row = async () => (await state()).bots.find(b => b.id === bot.id)
  const current = async () => (await row()).sessionId || bot.id
  const original = await current()
  await until(async () => (await chat()).items.some(item => item.kind === 'bot'), 'the test Bot greeting')
  assert.equal((await host.bot('memory-view', { botId: bot.id })).context.mode, 'auto')
  assert.doesNotMatch(JSON.stringify((await chat()).items), /cannot disable native memory/i)
  await openBotChat(host, bot)
  note('fixture', { main, bot: bot.id, original, memoryMode: 'auto' })
  const phoneComposer = nodes => field(nodes, `Message ${bot.name}`, `发消息给 ${bot.name}`)
  await waitOnPhone('the test Bot chat', phoneComposer)


  const { page } = host
  const composer = page.locator('[data-composer-card] [role=textbox]')
  await composer.fill('ask-native-form')
  await composer.press('Enter')
  const question = async () => (await state()).questions?.[original]
  const first = await until(async () => {
    const q = await question()
    return q?.question === 'Select fruit' && q
  }, 'first owner question')
  await page.locator('.bt-q-title').filter({ hasText: 'Select fruit' }).first().waitFor()
  await waitOnPhone('first native field', nodes => find(nodes, /Select fruit/))
  await shot('android-multiple-choice')
  for (const fruit of ['Apple', 'Pear']) await tapOnPhone('select ' + fruit, nodes => find(nodes, new RegExp(fruit)))
  await tapOnPhone('submit both options', nodes => find(nodes, 'Submit', '提交'))
  const second = await until(async () => {
    const q = await question()
    return q?.question === 'Comments' && q
  }, 'Web sees next native field after phone submission')
  assert.notEqual(first.id, second.id)
  await waitOnPhone('second native field', nodes => find(nodes, /Comments/))
  const form = page.locator('form.bt-q:visible').filter({ hasText: 'Comments' }).first()
  await form.locator('.bt-q-input').fill('Accepted')
  await host.capture('web-next-question')
  await form.locator('.bt-q-submit').click()
  await until(async () => !await question() && !(await state()).partsRunning?.[original] && JSON.stringify((await chat()).items).includes('Accepted'), 'one completed native form')
  await waitOnPhone('Web answer visible on Android', nodes => find(nodes, /Accepted/))
  await shot('android-form-result')
  const transcript = JSON.stringify((await chat()).items)
  assert.ok(transcript.includes('flavors') && transcript.includes('Accepted'), 'typed reply is in host history')
  note('native-form', { distinctFields: true, android: 'multi', web: 'text' })

  await tapOnPhone('session sheet', phoneId('chat-sessions'))
  await waitOnPhone('native session fork', phoneId('session-fork-native'))
  await shot('android-fork-options')
  await tapOnPhone('fork native session', phoneId('session-fork-native'))
  const branch = await until(async () => {
    const id = await current()
    return id !== original && id
  }, 'Android native fork on Web')
  await waitOnPhone('close the Android session sheet', phoneComposer)
  await until(async () => (await state()).sessionForks?.[branch] === 'local-opencode', 'branch has confirmed native binding')
  await page.locator('.bt-smenu-btn:visible').first().click()
  const textFork = page.locator('.bt-smenu-fork[data-fork="text"]')
  await textFork.waitFor()
  await page.locator('.bt-smenu-title').filter({ hasText: /原生分叉|Native fork/ }).first().waitFor()
  await host.capture('web-fork-options')
  await textFork.click()
  const copy = await until(async () => {
    const id = await current()
    return id !== branch && id !== original && id
  }, 'Web text branch')
  await tapOnPhone('re-open sessions', phoneId('chat-sessions'))
  await waitOnPhone('phone sees new foreground without native binding', nodes => !phoneId('session-fork-native')(nodes) && find(nodes, /Sessions of|的会话/))
  await waitOnPhone('copy is distinct from the original', nodes => find(nodes, /文字副本|Text copy/))
  await shot('android-after-web-fork')
  note('session-forks', { original, branch, copy, mode: ['native', 'text'] })
  await tapOnPhone('close sheet', nodes => find(nodes, 'Close', '关闭'))
  await tapOnPhone('Bot details', nodes => nodes.find(n => n.clickable && (n.desc === bot.name || n.desc.startsWith(bot.name + ', '))))
  await waitOnPhone('Bot details', nodes => field(nodes, 'Bot name', 'Bot 名称'))
  const pin = nodes => nodes.find(n => n.clickable && ['Pin','置顶'].includes(n.desc))
  const before = await scrollTo(pin, 'Pin setting')
  tap(before)
  await until(async () => Boolean((await row()).pinned) !== before.checked, 'Web reads Android Pin setting')
  await host.bot('set-flags', { id: bot.id, pinned: before.checked })
  await waitOnPhone('phone reads Web Pin setting', nodes => pin(nodes)?.checked === before.checked)
  note('shared-settings', { androidWrite: !before.checked, webWrite: before.checked })
  await shot('android-settings')
} catch (error) {
  failure = error
  await shot('android-failure').catch(() => {})
  await host?.capture('web-failure').catch(() => {})
} finally {
  try {
    if (reversePort) adb(['reverse', '--remove', `tcp:${reversePort}`])
  } finally {
    await Promise.allSettled([host?.close(), relay?.close(), browser.close()])
    const apkSha256 = createHash('sha256').update(await readFile(apk)).digest('hex')
    await writeFile(join(scratch, 'cli-adapters.json'), JSON.stringify({ buildId: candidate.buildId, version: candidate.version, apkSha256,
      status: failure ? 'failed' : 'passed', ...(failure && { error: failure.message }), evidence }, null, 2) + '\n')
    console.log(`CLI adapters evidence: ${scratch}`)
  }
}
if (failure) throw failure
