import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { EnvironmentError, until } from '../host.mjs'
import { startRelay } from '../phone-relay.mjs'
import { channel } from '../cases/WORK-BOARD.mjs'
import { groupFixture } from './GROUP-ROUTING.mjs'

export default async function check({ makeHost, candidate, reportDir, scratch, note }) {
  const app = process.env.GODBOT_ANDROID_E2E
  if (!app || !process.env.ANDROID_SERIAL?.startsWith('emulator-')) throw new EnvironmentError('Select a disposable emulator and set GODBOT_ANDROID_E2E.')
  const ui = await import(pathToFileURL(join(app, 'e2e/adb.mjs')))
  if (ui.shell('getprop ro.kernel.qemu').trim() !== '1') throw new EnvironmentError('Select a disposable emulator.')
  const relay = await startRelay(scratch, note)
  const port = new URL(relay.url).port
  const tap = async (...names) => ui.tap(await ui.waitFor(nodes => ui.find(nodes, ...names), names[0]))
  const byId = key => nodes => nodes.find(n => n.id.endsWith(key))
  const shot = file => writeFile(join(reportDir, file + '.png'), ui.adb(['exec-out', 'screencap', '-p'], { binary: true }))
  try {
    const host = await makeHost()
    const { main, room, picker, members, received, decisions, current } = await groupFixture(host, candidate)
    const { page } = host
    await channel(host, 'phone-set', { server: relay.url, on: true })
    await until(async () => (await channel(host, 'phone-set')).status === 'online', 'connected to test relay')
    const { pairing } = await channel(host, 'phone-pair')
    ui.install(process.env.GODBOT_E2E_APK ?? join(app, 'android/app/build/outputs/apk/release/app-release.apk'))
    ui.shell('pm clear ' + ui.PACKAGE)
    ui.shell('pm grant ' + ui.PACKAGE + ' android.permission.POST_NOTIFICATIONS')
    ui.adb(['reverse', 'tcp:' + port, 'tcp:' + port])
    ui.openUrl(pairing.uri)
    await tap('Pair', '配对')
    await ui.waitFor(nodes => nodes.some(n => n.cls.endsWith('EditText')), 'Android chat', { timeout: 65000 })
    await tap('Open team list', '打开团队列表')
    ui.tap(await ui.waitFor(nodes => nodes.find(n => n.clickable && n.desc.startsWith(room.name + ','))
      ?? nodes.find(n => n.text === room.name && n.bounds.y1 > 330), 'group on phone'))
    const field = nodes => nodes.find(n => n.cls.endsWith('EditText') && (n.desc + n.hint + n.text).includes(room.name))
    ui.tap(await ui.waitFor(field, 'group composer'))
    ui.typeText('phone-routing')
    await ui.hideKeyboard()
    ui.tap(await ui.waitFor(byId('group-preview'), 'preview from Android'))
    // A synchronous UIAutomator dump can outlast the router timeout. Let the
    // fixture model serve this inference before polling the emulator again.
    await until(() => decisions() === 1, 'phone requested one classification')
    await ui.sleep(250)
    await ui.waitFor(nodes => ui.find(nodes, /Builder · Reviewer/), 'both proposed recipients')
    ui.tap(await ui.waitFor(byId('group-recipients'), 'adjust recipients'))
    await tap('Builder')
    await shot('android-recipients')
    await tap('Done', '完成')
    await tap('Send', '发送')
    await received('phone-routing', [members[1].id], 'manual')
    assert.equal(decisions(), 1)
    await page.getByText('phone-routing', { exact: true }).first().waitFor()
    const history = await channel(host, 'room-chat', { roomId: room.id })
    const reply = history.items.find(item => item.botId === members[1].id && item.groupSeq)
    assert.ok(reply)
    ui.longPress(await ui.waitFor(nodes => ui.find(nodes, /Checked by the team/), 'delivered reply'))
    await tap('Reply', '回复')
    const quote = await ui.waitFor(nodes => nodes.find(n => n.cls.endsWith('EditText') && n.text.startsWith('↪ #' + reply.groupSeq)), 'Android reply to original member')
    ui.tap(quote)
    ui.typeText('details')
    await ui.hideKeyboard()
    await tap('Send', '发送')
    await until(async () => {
      const { messages } = await host.bot('group-search', { roomId: room.id, discussion: true })
      const item = messages.find(m => m.parent === reply.groupSeq && !m.botId)
      return item?.groupRoute?.reason === 'reply' && item.delivery[members[1].id] === 'posted' && Object.keys(item.delivery).length === 1
    }, 'quoted @all did not trigger a broadcast')
    assert.equal(decisions(), 1)
    ui.tap(await ui.waitFor(nodes => nodes.find(n => n.text === room.name && n.bounds.y2 < 320), 'phone group header'))
    await tap('Manage members', '管理成员')
    ui.tap(await ui.scrollTo(byId('room-mode-mentions'), 'mentions only'))
    await until(async () => (await current()).mode === 'mentions', 'Android write read back on Web')
    await picker.getByText(/Record only|仅记录/).waitFor()
    await shot('android-mentions')
    await page.locator('.bt-pill').filter({ hasText: room.name }).first().click()
    await page.locator('[data-info-row="settings"]').click()
    await page.getByRole('button', { name: /^(智能分发|Smart routing)$/u }).click()
    await until(async () => (await current()).mode === 'smart', 'Web writes smart routing')
    await ui.waitFor(nodes => byId('room-mode-smart')(nodes)?.checked, 'Web write read back on Android')
    await shot('android-smart')
    assert.equal((await current()).admin, main)
    assert.deepEqual((await current()).members, [main, ...members.map(m => m.id)])
    note('paired-group-routing', { version: candidate.version, buildId: candidate.buildId, main, roomId: room.id,
      decisions: decisions(), delivered: members[1].id, androidWrite: 'mentions', webWrite: 'smart' })
  } finally {
    ui.adb(['reverse', '--remove', 'tcp:' + port], { timeout: 5000 })
    await relay.close()
  }
}
