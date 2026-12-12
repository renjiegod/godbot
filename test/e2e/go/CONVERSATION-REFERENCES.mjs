import assert from 'node:assert/strict'
import { until } from '../host.mjs'
import { openBotChat, openFullTeam } from '../native-ui.mjs'

export default async function conversationReferences({ makeHost, candidate, note }) {
  const host = await makeHost()
  host.model.reply = ({ messages }) => {
    const input = JSON.stringify(messages.findLast(message => message.role === 'user')?.content ?? [])
    if (input.includes('review the plan')) return input.includes('plan code 617') ? 'Read selected context' : 'Missing context'
    if (input.includes('Orchard project')) return 'plan code 617'
    return 'Ready'
  }
  await host.install(candidate)
  await host.start()
  const recipient = await openFullTeam(host)
  const { page } = host
  const bot = await host.bot('create-bot', { name: 'Planner', model: 'deepseek-official/deepseek-flash' })
  const answered = (botId, text) => until(async () =>
    (await host.bot('chat', { botId })).items.some(row => row.kind === 'bot' && row.text === text), text)
  await answered(bot.id, 'Ready')
  await host.bot('send', { sessionId: bot.id, text: 'Orchard project' })
  await answered(bot.id, 'plan code 617')
  const lead = (await host.bot('state')).bots.find(row => row.id === recipient)
  await openBotChat(host, lead)
  const composer = page.locator('[data-composer-card]').first()
  const box = composer.locator('[contenteditable=true]')
  const tab = composer.locator('.gb-cmp-modes button').last()
  const search = composer.getByRole('combobox')
  const chip = composer.locator('.gb-cmp-refs .gb-cmp-command')
  await box.click()
  await page.keyboard.type('@Plan')
  await composer.getByRole('option').filter({ hasText: 'Planner' }).waitFor()
  await tab.click()
  await search.fill('No such chat')
  await composer.locator('.gb-cmp-options [role=status]').waitFor()
  await search.fill('planner orchard')
  const choice = composer.getByRole('option').filter({ hasText: 'Orchard project' })
  await choice.waitFor()
  await host.capture('conversation-reference-search')
  await search.press('Enter')
  await chip.waitFor()
  await openBotChat(host, bot)
  assert.equal(await chip.count(), 0)
  await openBotChat(host, lead)
  await chip.locator('button').click()
  await chip.waitFor({ state: 'hidden' })
  await page.setViewportSize({ width: 360, height: 660 })
  await box.click()
  await page.keyboard.type('review the plan @')
  await box.press('Shift+Tab')
  await choice.waitFor()
  assert.ok(await choice.evaluate(row => {
    const rect = row.getBoundingClientRect()
    return rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight
  }))
  await host.capture('conversation-reference-narrow')
  await choice.click()
  await chip.waitFor()
  await host.capture('conversation-reference-draft')
  const count = host.model.calls.length
  await box.press('Enter')
  await answered(recipient, 'Read selected context')
  await chip.waitFor({ state: 'hidden' })
  assert.equal(host.model.calls.length, count + 1, 'reading the excerpt did not wake the source')
  const chat = await host.bot('chat', { botId: recipient })
  const submitted = chat.items.find(row => row.kind === 'user' && row.text.includes('review the plan'))
  assert.ok(submitted.text.includes('↳ Planner · Orchard project'))
  assert.ok(!submitted.text.includes('plan code 617'))
  note('conversation-reference', { narrow: true, search: true, draft: true, recipient: true })
}
