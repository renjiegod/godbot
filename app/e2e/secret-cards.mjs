// Run only on a disposable gb902 emulator with the test screen lock
// from pages.mjs. This resets the test app, never the device lock.
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { adb, focusedWindow, PACKAGE, shell, sleep, typeText } from './adb.mjs'
import { withAndroidBotChat } from '../../test/e2e/android-chat.mjs'
import { openBrowser, until } from '../../test/e2e/host.mjs'
import { buildGoHost, goHostDriver } from '../../test/e2e/go-host.mjs'
import { openBotChat } from '../../test/e2e/native-ui.mjs'
import { idle, replied, send } from '../../test/e2e/go/g2.mjs'
import { makeSecretBots } from '../../test/e2e/go/PRIVATE-SECRETS.mjs'

assert.match(process.env.ANDROID_SERIAL ?? '', /^emulator-\d+$/)
assert.equal(shell('getprop ro.kernel.qemu').trim(), '1')
assert.match(adb(['emu', 'avd', 'name']).split(/\r?\n/)[0], /^gb902(-secrets)?$/)
assert.ok(process.env.GODBOT_RELAY_BIN)
process.env.GODBOT_ANDROID_E2E = fileURLToPath(new URL('../', import.meta.url))
const apk = process.env.GODBOT_E2E_APK ??= join(process.env.GODBOT_ANDROID_E2E, 'android/app/build/outputs/apk/release/app-release.apk')
const apkSha256 = createHash('sha256').update(await readFile(apk)).digest('hex')
const scratch = await mkdtemp(join(tmpdir(), 'godbot-secret-cards-'))
const candidate = await buildGoHost(scratch)
const { browser } = await openBrowser()
const note = () => {}
let host
try {
  host = await goHostDriver.createHost({ scratch, browser, reportDir: scratch, note })
  const { a, b } = await makeSecretBots(host, candidate)
  const part = a.sessionId ?? a.id
  const cards = async () => (await host.bot('state')).secretRequests?.[a.id] ?? []
  const ask = async () => {
    await send(host, part, 'GODBOT-SECRET ask')
    await until(async () => (await cards()).at(-1)?.status === 'pending', 'pending card on Web')
    await idle(host, part)
  }
  await openBotChat(host, a)
  if (shell('pm list packages ' + PACKAGE).includes(PACKAGE)) shell('pm clear ' + PACKAGE)
  await withAndroidBotChat({ scratch, note }, host, a, async ui => {
    const action = (...names) => ui.waitFor(nodes => ui.find(nodes, ...names), names[0])
    const skip = ['Skip and continue', '跳过并继续']
    for (const [command, reply, name] of [
      ['generate', 'Resumed with generated key', 'FIXTURE_BOT_KEY'],
      ['issue', 'Resumed with issued token', 'FIXTURE_BOT_TOKEN']
    ]) {
      await send(host, part, 'GODBOT-SECRET ' + command)
      await replied(host, a, reply)
      await idle(host, part)
      await ui.waitFor(nodes => ui.find(nodes, new RegExp(reply)) && !ui.find(nodes, ...skip), 'automatic resume on Android')
      assert.equal((await cards()).length, 0)
      const row = (await host.bot('state')).secrets.find(s => s.name === name)
      assert.deepEqual(row?.scope, [a.id])
      assert.ok(row.botCreated && !('value' in row))
    }
    await send(host, part, 'GODBOT-SECRET check')
    await replied(host, a, 'Continued without key')
    assert.equal((await cards()).length, 0)
    await ask()
    await action('Private chat fixture')
    assert.ok((await action('Only Requester', '只给 Requester')).checked)
    assert.ok(!(await action('All Bots', '所有 Bot')).checked)
    await writeFile(join(scratch, 'fill.png'), adb(['exec-out', 'screencap', '-p'], { binary: true }))
    ui.tap(await action(...skip))
    await replied(host, a, 'Canceled key')
    await idle(host, part)
    assert.equal((await cards()).at(-1).status, 'canceled')
    await ask()
    await action('Only Requester', '只给 Requester')
    const name = 'FIXTURE_ACCESS'
    const value = randomUUID()
    await host.bot('secret-set', { name, value, scope: [b.id] })
    const allow = await action('Allow saved key', '授权使用已存密钥')
    assert.equal(ui.dumpUi().nodes.filter(n => n.cls.endsWith('EditText')).length, 1, 'only the composer remains')
    await writeFile(join(scratch, 'allow.png'), adb(['exec-out', 'screencap', '-p'], { binary: true }))
    ui.tap(allow)
    await until(() => /BiometricPrompt/.test(focusedWindow()), 'Android asks for screen unlock')
    assert.equal((await cards()).at(-1).status, 'pending')
    await sleep(700)
    typeText('1234')
    shell('input keyevent 66')
    await replied(host, a, 'Verified key [REDACTED] [REDACTED] [REDACTED]')
    await idle(host, part)
    assert.deepEqual((await cards()).map(c => c.status), ['canceled', 'allowed'])
    assert.deepEqual((await cards()).at(-1).scope.toSorted(), [a.id, b.id].toSorted())
    await host.page.locator('.bt-secret[data-kind]').waitFor({ state: 'hidden' })
    await ui.waitFor(nodes => ui.find(nodes, /Verified key/) && !ui.find(nodes, ...skip), 'resumed reply on Android')
    await send(host, part, 'GODBOT-SECRET reuse')
    await replied(host, a, 'Reused key')
    assert.equal((await cards()).length, 2)
    assert.ok(!JSON.stringify([await host.bot('state'), await host.bot('chat', { botId: a.id })]).includes(value))
  })
  await writeFile(join(scratch, 'report.json'), JSON.stringify({ version: candidate.version, buildId: candidate.buildId, apkSha256,
    automaticGenerate: true, automaticIssue: true, check: true, skip: true, settingsToAllow: true, gatedAccess: true, resumed: true, reuse: true }, null, 2))
  console.log('Secret card checks passed')
} finally {
  await Promise.allSettled([host?.close(), browser.close()])
  console.log('Evidence:', scratch)
}
