import assert from 'node:assert/strict'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { until } from '../host.mjs'
import { openFullTeam } from '../native-ui.mjs'

export async function groupFixture(host, candidate) {
  await host.install(candidate)
  await host.start()
  const main = await openFullTeam(host)
  const members = []
  for (const [name, role] of [['Builder', 'Build'], ['Reviewer', 'Review']]) {
    const bot = await host.bot('create-bot', { name, role, model: 'deepseek-official/deepseek-flash' })
    await until(async () => (await host.bot('chat', { botId: bot.id })).items.some(item => item.kind === 'bot'), name + ' greeting')
    members.push(bot)
  }
  await host.bot('set-prefs', { defaultBotModel: 'deepseek-official/deepseek-v4-pro' })
  const room = await host.bot('create-room', { name: 'Routing studio', members: [main, ...members.map(m => m.id)], admin: main, mode: 'smart' })
  const current = async () => (await host.bot('state')).rooms.find(r => r.id === room.id)
  const discussion = async () => (await host.bot('group-search', { roomId: room.id, discussion: true })).messages
  const received = (text, ids, reason) => until(async () => {
    const item = (await discussion()).find(m => m.text === text && !m.botId)
    if (!item || ids.some(id => item.delivery[id] !== 'posted')) return
    assert.equal(item.groupRoute?.reason, reason)
    assert.deepEqual(Object.keys(item.delivery).sort(), [...ids].sort(), text)
    assert.deepEqual(item.groupRoute.ids, ids)
    return item
  }, 'group delivery for ' + text)
  let decisions = 0
  host.model.reply = body => {
    if (JSON.stringify(body.system).includes('Godbot room routing.')) {
      decisions++
      assert.equal(body.tools?.length ?? 0, 0)
      const text = JSON.stringify(body.messages)
      if (text.includes('only-log')) return JSON.stringify({ action: 'none', confidence: 0.99 })
      return JSON.stringify({ action: 'members', ids: members.map(m => m.id), confidence: 0.96 })
    }
    return 'Checked by the team. Reference only: @all @Builder'
  }
  const { page } = host
  await page.locator('[data-room-id="' + room.id + '"]').click()
  const composer = page.locator('[data-composer-card]')
  const picker = composer.locator('[data-group-recipients]')
  await picker.waitFor()
  return { main, room, members, decisions: () => decisions, current, discussion, received, composer, picker }
}

export default async function check({ makeHost, candidate, note, reportDir }) {
  const host = await makeHost()
  const { room, members, decisions, current, discussion, received, composer, picker } = await groupFixture(host, candidate)
  const { page } = host
  const [builder, reviewer] = members
  const input = composer.locator('[role="textbox"]')
  const send = () => composer.getByRole('button', { name: /^(发送消息|Send message)$/u }).click()
  const preview = picker.getByRole('button', { name: /^(预览收件人|Preview recipients)$/u })
  const summary = picker.locator('.gb-recipient-toggle')
  await input.fill('build and review')
  await preview.waitFor()
  assert.equal(decisions(), 0)
  await preview.click()
  await picker.getByText(/Builder · Reviewer/).waitFor()
  await summary.click()
  await picker.getByRole('button', { name: 'Builder', exact: true }).click()
  assert.ok(!(await summary.innerText()).includes('Builder'))
  await composer.screenshot({ path: join(reportDir, 'recipient-selection.png') })
  await send()
  await received('build and review', [reviewer.id], 'manual')
  assert.equal(decisions(), 1, 'a confirmed preview must not cause another classification')
  await input.fill('continue')
  await send()
  await received('continue', [reviewer.id], 'followup')
  const reply = (await discussion()).find(m => m.botId === reviewer.id)
  const response = page.locator('.bt-group-msg[data-bot-id="' + reviewer.id + '"]').last()
  await response.locator('.bt-msg').last().hover()
  await response.getByRole('button', { name: /^(回复|Reply)$/u }).last().click()
  await until(async () => (await input.innerText()).startsWith('↪ #' + reply.seq), 'quoted reply has group ledger sequence')
  await page.keyboard.insertText('details')
  const quoted = (await input.innerText()).trim()
  await send()
  await received(quoted, [reviewer.id], 'reply')
  assert.equal(decisions(), 1)
  await input.fill('two independent reviews')
  await send()
  await received('two independent reviews', [builder.id, reviewer.id], 'smart')
  assert.equal(decisions(), 2)
  const retry = { sessionId: room.id, text: 'one request over two connections', requestId: randomUUID() }
  await Promise.all([host.bot('send', retry), host.bot('send', retry)])
  await received(retry.text, [builder.id, reviewer.id], 'smart')
  await host.bot('send', retry)
  assert.equal(decisions(), 3, 'concurrent and late retries reuse the original route')
  assert.equal((await discussion()).filter(m => m.text === retry.text && !m.botId).length, 1)
  await input.fill('only-log')
  await send()
  await received('only-log', [], 'silent')
  await page.locator('.bt-pill').filter({ hasText: room.name }).first().click()
  await page.locator('[data-info-row="settings"]').click()
  await page.getByRole('button', { name: /^(仅 @ 响应|Mentions only)$/u }).click()
  await until(async () => (await current()).mode === 'mentions', 'mode stored')
  await page.keyboard.press('Escape')
  await host.bot('send', { sessionId: room.id, text: 'for your records' })
  await received('for your records', [], 'mentions')
  await host.bot('send', { sessionId: room.id, text: '@Builder named' })
  await received('@Builder named', [builder.id], 'mention')
  assert.equal(decisions(), 4)
  note('group-routing', { buildId: candidate.buildId, roomId: room.id, decisions: decisions(), delivered: (await discussion()).filter(m => !m.botId).map(m => m.delivery) })
}
