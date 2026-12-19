// Disposable emulator only. Uses the actual Go workbench/browser driver,
// the local Go relay, and a separate offline fixture app. See docs/development.md.
import { hostSource } from './host-source.mjs'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import * as ui from './adb.mjs'

assert.match(process.env.ANDROID_SERIAL ?? '', /^emulator-\d+$/)
assert.equal(ui.shell('getprop ro.kernel.qemu').trim(), '1')
const sdk = Number(ui.shell('getprop ro.build.version.sdk').trim())
assert.ok([32, 35, 36].includes(sdk))
assert.equal(ui.adb(['emu', 'avd', 'name']).split(/\r?\n/)[0], 'gb666-api' + sdk)
const viewOnly = process.argv.includes('--view-only')
const visualAccess = sdk >= 34 && !viewOnly
const target = 'test.godbot.notebook'
assert.ok(ui.shell('pm path ' + target).includes('package:'))
const load = path => import(pathToFileURL(join(hostSource, 'test/e2e', path)))
const { createHost, openBrowser, until } = await load('host.mjs')
const { goHostDriver, buildGoHost } = await load('go-host.mjs')
const { startRelay } = await load('phone-relay.mjs')
const { openFullTeam } = await load('native-ui.mjs')
const { send, replied, lastUser } = await load('go/g2.mjs')
const scratch = await mkdtemp(join(tmpdir(), 'godbot-control-'))
const reportDir = join(scratch, 'report')
await mkdir(reportDir)
const note = (event, data) => { if (event === 'started') console.log(event, data) }
const candidate = await buildGoHost(scratch)
const { browser } = await openBrowser()
const relay = await startRelay(scratch, note)
const host = await createHost({ scratch, browser, reportDir, note }, { phoneRelay: relay.url }, goHostDriver)
const port = 'tcp:' + new URL(relay.url).port
const { page } = host
const find = (...what) => nodes => ui.find(nodes, ...what)
const wait = (...what) => ui.waitFor(find(...what), String(what[0]), { timeout: 13000 })
const tap = async (...what) => ui.tap(await wait(...what))
const scroll = what => ui.scrollTo(find(what), String(what))
const status = id => host.bot('phone-control', { action: 'view', botId: id })
const delay = ui.sleep
const shot = async name => {
  await page.screenshot({ path: join(reportDir, name + '-web.png') })
  ui.screenshot('phone-control-' + name)
}
console.log('Report', reportDir)
try {
  ui.shell('am force-stop ' + target)
  await host.install(candidate)
  await host.start()
  const botId = await openFullTeam(host)
  const team = await host.bot('state')
  const bot = team.bots.find(b => b.id === botId)
  const sid = bot.sessionId ?? bot.id
  const tool = page.getByRole('button', { name: /^(Phone control|手机操控)$/ })
  await tool.click({ timeout: 8000 })
  const panel = page.locator('section.bt-phone-control')
  await panel.locator('select').first().waitFor({ timeout: 7000 })
  assert.equal((await status(botId)).policy.mode, 'off')
  await host.bot('phone-set', { server: relay.url, on: true })
  await until(async () => (await host.bot('phone-set')).status === 'online', 'phone relay')
  ui.adb(['reverse', port, port])
  ui.openUrl((await host.bot('phone-pair')).pairing.uri)
  await tap('Pair')
  await tap('Chat tools')
  const conversation = bot.conversations?.find(row => row.current)?.id ?? sid
  await wait(conversation)
  await tap('Phone control')
  const device = await until(async () => (await status(botId)).devices[0], 'connected phone', 9000)
  const select = panel.locator('select')
  await select.nth(0).selectOption(device.deviceId)
  await select.nth(1).selectOption('control')
  await panel.getByRole('button', { name: /^(Save|保存)$/ }).click()
  await until(async () => (await status(botId)).policy.mode === 'control', 'Web access level')
  await tap(/Refresh/)
  await wait(/Allow control/)
  console.log('Web → Android', bot.name, team.bots.length, team.rooms?.length, team.sections?.length)
  await shot('settings')
  const toggle = label => nodes => nodes.find(n => n.cls.endsWith('Switch') && n.desc === label)
  const app = await ui.scrollTo(toggle('Test Notebook'), 'Test Notebook')
  ui.tap(app)
  if (sdk >= 34) {
    const displayTest = await scroll(/Test a private display/)
    await delay(900) // UIAutomator temporarily suspends accessibility services during a dump.
    ui.tap(displayTest)
    await delay(1800)
    const probe = await scroll(/Verified via accessibility|Verified inside Godbot only|Display test unavailable/)
    console.log('Independent display', ui.label(probe), ui.label(await wait(/Display released/)))
    await shot('display')
    assert.match(ui.label(probe), /Verified/)
  }
  const { width, height } = ui.screenSize()
  for (let i = 0; i < 2; i++) {
    ui.shell(`input swipe ${width / 2} ${Math.round(height * .27)} ${width / 2} ${Math.round(height * .8)} 200`)
    await delay(650)
  }
  if (sdk < 34) {
    await wait('Requires Android 14 or later.')
    assert.equal(toggle('Window images and OCR')(ui.dumpUi().nodes), undefined)
  }
  const options = viewOnly ? [] : ['Allow control']
  if (visualAccess) options.push('Window images and OCR')
  for (const option of options) {
    const hit = await ui.scrollTo(toggle(option), option)
    if (!hit.checked) ui.tap(hit)
  }
  await shot('grant')
  ui.tap(await scroll('Start phone control (1)'))
  const allow = await wait(/Allow once/i)
  await delay(900)
  ui.tap(allow)
  await until(() => /BiometricPrompt/.test(ui.focusedWindow()), 'emulator confirmation', 6000)
  await delay(700)
  ui.typeText('1234')
  ui.shell('input keyevent 66')
  await until(async () => (await status(botId)).active, 'Android grant', 9000)
  await until(async () => /Expires at|到期/.test(await panel.innerText()), 'grant visible on Web')
  const view = await status(botId)
  assert.equal(view.mode, viewOnly ? 'view' : 'control')
  assert.equal(view.visual, visualAccess)
  console.log('Android → Web', view.mode, 'visual', view.visual)
  // UIAutomator dumps suspend the service. The test AVD has a fixed Pixel 6
  // display, so exercise the native overlay without suspending it.
  assert.equal(width, 1080)
  assert.equal(height, 2400)
  async function bar(op) {
    // The older system image positions the overlay above the display cutout inset.
    const y = sdk === 32 ? 110 : 226
    ui.shell('input tap ' + (op === 'stop' ? 740 : 615) + ' ' + y)
    await until(async () => {
      const current = await status(botId)
      return op === 'stop' ? !current.active : current.active && current.paused === (op === 'pause')
    }, 'overlay ' + op, 4000)
    console.log('✓ floating bar', op)
  }
  await shot('active')
  let sequence = 0
  async function invoke(name, input, match) {
    const token = 'phone-test-' + ++sequence
    const marker = 'done-' + sequence
    let output, listed
    const start = performance.now()
    host.model.reply = body => {
      const latest = lastUser(body)
      if (latest.includes(token)) {
        listed = body.tools?.map(t => t.name)
        return [{ type: 'tool_use', name, input }]
      }
      if (latest.includes('tool_result')) output = latest
      return marker
    }
    await send(host, sid, token)
    await replied(host, bot, marker)
    assert.ok(listed?.includes(name), 'offered ' + name)
    if (!visualAccess) assert.ok(!listed.includes('phone_screenshot'))
    if (viewOnly) {
      assert.deepEqual(listed.filter(t => t.startsWith('phone_')).sort(),
        ['phone_apps', 'phone_handoff', 'phone_screen', 'phone_status'])
    }
    assert.match(output ?? '', match)
    console.log('✓', name, Math.round(performance.now() - start), 'ms')
    return output
  }
  await invoke('phone_status', {}, /active/)
  await invoke('phone_apps', {}, /test.godbot.notebook/)
  if (viewOnly) {
    // An explicit user action in the fixture places the target in front.
    ui.shell('am start -W -n ' + target + '/.Notebook')
    await until(() => ui.focusedWindow().includes(target), 'fixture visible')
    await delay(650)
    await invoke('phone_screen', {}, /Ready/)
    await invoke('phone_screen', { ocr: true }, /visual access/)
    await relay.restart()
    await until(async () => !(await status(botId)).active, 'disconnect revoked grant', 7000)
    await until(async () => (await host.bot('phone-set')).status === 'online', 'relay reconnected')
    await delay(1800)
    assert.equal((await status(botId)).active, false)
    console.log('✓ text-only tools, OCR denial, disconnect without restored consent')
  } else {
    await invoke('phone_open', { package: 'test.denied' }, /not allowed/)
    const opened = await invoke('phone_open', { package: target }, /opened/)
    assert.match(opened, /foreground[^a-z]*true/)
    assert.match(opened, /test\.godbot\.notebook/)
    await until(() => ui.focusedWindow().includes(target), 'the fixture in front')
    await delay(800)
    await bar('pause')
    await bar('resume')
    await invoke('phone_run', { steps: [{ action: 'tap', target: 'Mark' }, { action: 'open', package: 'test.denied' }] }, /not allowed/)
    const initial = await invoke('phone_screen', {}, /Ready/)
    assert.doesNotMatch(initial, /Marked|PINE|台北/)
    const beforeEdit = initial.match(/#[a-f0-9]{16}-\d+/)?.[0]
    assert.ok(beforeEdit, 'per-page control ID')
    await invoke('phone_run', { steps: [
      { action: 'type', target: 'Note', text: 'Hello' },
      { action: 'tap', target: 'Mark' },
      { action: 'screen' },
    ] }, /Marked Hello/)
    await shot('marked')
    await invoke('phone_tap', { target: beforeEdit }, /stale/)
    if (visualAccess) {
      const ocr = await invoke('phone_screen', { ocr: true }, /PINE\s*729/i)
      assert.match(ocr.replace(/\s/g, ''), /台北车站/)
      // Keep the two independent frame requests apart on loaded emulators.
      await delay(1500)
      const visual = await invoke('phone_screenshot', {}, /Approved phone window/)
      const png = visual.match(/iVBORw0KGgo[A-Za-z0-9+/=]+/)?.[0]
      assert.ok(png, 'the window PNG reached the model')
      const bytes = Buffer.from(png, 'base64')
      assert.ok(bytes.length <= 1_000_000 && bytes.readUInt32BE(16) <= 1200 && bytes.readUInt32BE(20) <= 1200)
      assert.ok(!JSON.stringify(await host.bot('chat', { botId })).includes(png.slice(0, 90)), 'image omitted from history')
      console.log('✓ Chinese + Latin OCR and private PNG', bytes.readUInt32BE(16), '×', bytes.readUInt32BE(20), bytes.length, 'bytes')
    } else {
      await invoke('phone_screen', { ocr: true }, /visual access/)
      console.log('✓ foreground text control only on API', sdk)
    }
    await invoke('phone_tap', { target: 'Private form' }, /sent/)
    await delay(450)
    const refused = await invoke('phone_screen', {}, /private|sensitive|hand control|takeover/i)
    assert.doesNotMatch(refused, /Password|Marked Hello/)
    await until(async () => (await status(botId)).paused, 'sensitive field handoff')
    ui.shell('am force-stop ' + target)
    await delay(650)
    await bar('resume')
    await invoke('phone_open', { package: target }, /foreground[^a-z]*true/)
    await delay(700)
    await invoke('phone_swipe', { direction: 'up' }, /sent/)
    await delay(750)
    const scrolled = await invoke('phone_screen', {}, /Row 1/)
    assert.doesNotMatch(scrolled, /Ready/)
    await invoke('phone_back', {}, /sent/)
    await invoke('phone_handoff', {}, /paused/)
    assert.ok((await status(botId)).paused)
    if (process.argv.includes('--stop-on-phone')) {
      await bar('stop')
    } else if (process.argv.includes('--lock')) {
      await bar('resume')
      ui.shell('input keyevent KEYCODE_SLEEP')
      await until(async () => !(await status(botId)).active, 'screen lock revocation', 5000)
      console.log('✓ lock revoked access')
    } else {
      await panel.getByRole('button', { name: /Stop phone control|停止手机操控/ }).click()
      await until(async () => !(await status(botId)).active, 'revoked')
      console.log('✓ handoff and Web revocation')
    }
  }
} catch (err) {
  await page.screenshot({ path: join(reportDir, 'failure.png') }).catch(() => {})
  console.error('Phone UI', ui.dumpUi().nodes.map(ui.label).filter(Boolean).filter(s => !s.includes('godbot://')).slice(0, 24).join(' | ').slice(0, 810))
  throw err
} finally {
  try { ui.adb(['reverse', '--remove', port]) } catch {}
  await host.close()
  await relay.close()
  await browser.close()
}
