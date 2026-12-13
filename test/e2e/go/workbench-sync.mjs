import assert from 'node:assert/strict'
import { until } from '../host.mjs'
import { greeted, idle, send } from './g2.mjs'
import { parseWorkbenchLocation } from '../../../web/src/shell/workbench-location.js'

const syncCapability = 'workbench-sync-v1'
const stateOptions = { liveStatus: true, display: true, controls: true }
const jsonBytes = value => Buffer.byteLength(JSON.stringify(value))

export async function verifyPairedSync({ owner, controller, remote, note }) {
  const { page } = controller
  const { peerId } = parseWorkbenchLocation(page.url())
  assert.ok(peerId, 'the browser is on a paired workbench')
  const call = (endpoint, payload) => controller.rpc('workbench', { action: 'call', id: peerId, endpoint, payload })
  const bot = await owner.bot('create-bot', { name: 'Paired sync probe', model: 'deepseek-official/deepseek-flash' })
  const part = bot.sessionId ?? bot.id
  await greeted(owner, bot)

  const stableText = 'Context retained during sync. '.repeat(80).trim()
  await send(owner, part, stableText)
  await until(async () => (await owner.bot('chat', { botId: bot.id })).items
    .some(item => item.kind === 'user' && item.text === stableText), 'the sync probe has a transcript')
  await idle(owner, part)

  const tailOptions = { botId: bot.id, threadHead: part, timeline: true, full: true }
  const state = await call('state', { ...stateOptions, sync: {} })
  assert.ok(state.capabilities.includes(syncCapability))
  const quietState = await call('state', { ...stateOptions, sync: { token: state.sync.token } })
  assert.deepEqual(quietState, { sync: { token: state.sync.token, unchanged: true } })
  const tail = await call('chat', { ...tailOptions, sync: {} })
  assert.equal(tail.sync.rows.length, tail.items.length)
  assert.ok(tail.items.some(item => item.text === stableText))
  const quietTail = await call('chat', { ...tailOptions, sync: { token: tail.sync.token } })
  assert.deepEqual(quietTail, { sync: { token: tail.sync.token, unchanged: true } })
  const legacy = await call('chat', tailOptions)
  assert.equal(legacy.sync, undefined)
  assert.deepEqual(legacy.items, tail.items)

  const pendingRead = page.waitForRequest(request => {
    if (!request.url().endsWith('/api/godbot/rpc/workbench') || request.method() !== 'POST') return false
    const { endpoint, payload } = request.postDataJSON()
    return endpoint === 'chat' && payload?.botId === bot.id && payload.sync?.wait === true
  })
  await page.locator('.bt-leftcol').getByRole('button', { name: /Paired sync probe/u }).click()
  const transcript = remote.locator(`[data-session-id="${part}"] [data-chat-flow]`)
  await transcript.locator('.bt-ububble').filter({ hasText: stableText.slice(0, 80) }).waitFor()
  await pendingRead

  const message = 'A new line delivered to the other workbench.'
  await send(owner, part, message)
  await transcript.locator('.bt-ububble').filter({ hasText: message }).waitFor({ timeout: 8000 })
  await idle(owner, part)
  const delta = await call('chat', { ...tailOptions, sync: { token: tail.sync.token, rows: tail.sync.rows } })
  assert.equal(delta.sync.delta, true, 'the old tail only needs the changed rows')
  assert.ok(delta.items.some(item => item.text === message))
  assert.ok(!delta.items.some(item => item.text === stableText))
  const fresh = await call('chat', tailOptions)
  const rows = new Map(tail.sync.rows.map((key, index) => [key, tail.items[index]]))
  for (const [index, position] of delta.sync.changed.entries()) {
    rows.set(delta.sync.rows[position], delta.items[index])
  }
  assert.deepEqual(delta.sync.rows.map(key => rows.get(key)), fresh.items)
  assert.equal(await transcript.locator('.bt-ububble').filter({ hasText: message }).count(), 1)
  note('paired-workbench-sync', {
    stateBytes: jsonBytes(state), unchangedStateBytes: jsonBytes(quietState), tailBytes: jsonBytes(legacy),
    unchangedTailBytes: jsonBytes(quietTail), deltaTailBytes: jsonBytes(delta), changedRows: delta.items.length,
  })
}
