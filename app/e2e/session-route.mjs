// Run on a disposable emulator. Pair a clean APK, route from the phone, and
// verify both clients open the same target.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { adb, find, hideKeyboard, install, openUrl, PACKAGE, shell, tap, typeText, waitFor } from './adb.mjs'
import { openBrowser, until } from '../../test/e2e/host.mjs'
import { buildGoHost, goHostDriver } from '../../test/e2e/go-host.mjs'
import { openFullTeam } from '../../test/e2e/native-ui.mjs'
import { startRelay } from '../../test/e2e/phone-relay.mjs'
import { lastUser } from '../../test/e2e/go/g2.mjs'

assert.ok(process.env.GODBOT_RELAY_BIN, 'Build the test relay first')
assert.match(process.env.ANDROID_SERIAL ?? '', /^emulator-\d+$/, 'Choose a disposable emulator')
assert.equal(shell('getprop ro.kernel.qemu').trim(), '1')
const apk = process.env.GODBOT_E2E_APK ?? fileURLToPath(new URL('../android/app/build/outputs/apk/release/app-release.apk', import.meta.url))
const scratch = await mkdtemp(join(tmpdir(), 'godbot-session-route-'))
const candidate = await buildGoHost(scratch)
const { browser } = await openBrowser()
const note = () => {}
const button = /Transferred to .*Release queue|已转交至.*Release queue/u
const marker = 'route-android-' + Date.now()
const result = 'Verified ' + marker
let host, relay, port
try {
  host = await goHostDriver.createHost({ scratch, browser, reportDir: scratch, note })
  await host.install(candidate)
  await host.start()
  const botId = await openFullTeam(host)
  const state = () => host.bot('state')
  const current = async () => (await state()).bots.find(b => b.id === botId).sessionId ?? botId
  const source = await current()
  relay = await startRelay(scratch, note)
  await host.bot('phone-set', { server: relay.url, on: true })
  await until(async () => (await host.bot('phone-set')).status === 'online', 'test relay online')
  install(apk)
  shell('pm clear ' + PACKAGE)
  shell('pm grant ' + PACKAGE + ' android.permission.POST_NOTIFICATIONS')
  port = 'tcp:' + new URL(relay.url).port
  adb(['reverse', port, port])
  const { pairing } = await host.bot('phone-pair')
  openUrl(pairing.uri)
  tap(await waitFor(nodes => find(nodes, 'Pair', '配对'), 'pair the APK'))
  let routed = 0
  let opened = false
  let workItemId
  host.model.reply = body => {
    const input = lastUser(body)
    if (input.includes('[Already routed to godbot-release.') && input.includes(marker)) {
      routed++
      return [{ type: 'tool_use', name: 'work_context', input: {} }]
    }
    if (!opened && input.includes(marker)) {
      opened = true
      return [{ type: 'tool_use', name: 'work_open', input: { title: 'Release from Android', criteria: 'Confirm the package' } }]
    }
    if (opened && !workItemId && input.includes('workItemId')) {
      workItemId = input.match(/GB-\d+/u)?.[0]
      assert.ok(workItemId)
      return [{ type: 'tool_use', name: 'route_to_session', input: { key: 'godbot-release', title: 'Release queue' } }]
    }
    if (routed && input.includes('requirementsRevision') && input.includes('Confirm the package') && input.includes(workItemId)) {
      return [{ type: 'tool_use', name: 'work_submit', input: { id: workItemId, requirements_revision: 1, summary: result } }]
    }
    if (routed && input.includes('submitted') && input.includes(workItemId)) return result
    return 'Ready'
  }
  tap(await waitFor(nodes => nodes.find(n => n.cls.endsWith('EditText')), 'the main chat'))
  typeText(marker)
  tap(await waitFor(nodes => find(nodes, 'Send', '发送'), 'send the release request'))
  await hideKeyboard()
  const route = await until(async () => (await host.bot('chat', { botId, partId: source })).items
    .find(item => item.role === 'routed'), 'Android request on Web')
  assert.equal(route.botId, botId)
  assert.notEqual(route.targetSessionId, source)
  const open = await waitFor(nodes => find(nodes, button), 'transfer link on Android')
  tap(open)
  await waitFor(nodes => find(nodes, result), 'the named session on Android')
  await until(async () => await current() === route.targetSessionId, 'Android selected the execution session')
  const target = await host.bot('chat', { botId, partId: route.targetSessionId })
  assert.ok(target.items.some(item => item.kind === 'user' && item.text === marker), 'original request survives the transfer')
  const followUp = 'confirm-from-phone'
  tap(await waitFor(nodes => nodes.find(n => n.cls.endsWith('EditText')), 'the writable execution session'))
  typeText(followUp)
  tap(await waitFor(nodes => find(nodes, 'Send', '发送'), 'send follow-up in the execution session'))
  await until(async () => (await host.bot('chat', { botId, partId: route.targetSessionId })).items
    .some(item => item.kind === 'user' && item.text === followUp), 'follow-up in the right session')
  await host.bot('bot-open-part', { botId, sessionId: source })
  await host.page.getByRole('button', { name: button }).click()
  await host.page.getByText(result, { exact: true }).waitFor()
  await until(async () => await current() === route.targetSessionId, 'Web opened the same session')
  assert.equal(routed, 1)
  assert.ok(workItemId)
  const verification = { version: candidate.version, buildId: candidate.buildId, botId, workItemId, source, target: route.targetSessionId,
    apkSha256: createHash('sha256').update(await readFile(apk)).digest('hex'), executions: routed }
  await writeFile(join(scratch, 'verification.json'), JSON.stringify(verification, null, 2))
  console.log('Android session routing passed', join(scratch, 'verification.json'))
} finally {
  try {
    if (port) adb(['reverse', '--remove', port])
  } finally {
    await Promise.allSettled([host?.close(), relay?.close(), browser.close()])
  }
}
