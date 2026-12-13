import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { until } from '../host.mjs'
import { openBotChat } from '../native-ui.mjs'
import { idle, send } from './g2.mjs'

const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')

export async function openInvitedWorkbench(page) {
  await page.getByRole('button', { name: /^(Remote Access|远程访问)$/u }).click()
  const heading = page.locator('summary').filter({ hasText: /^(Workbenches added by invitation|通过邀请添加的工作台)$/u })
  const invitations = page.locator('details').filter({ has: heading })
  if (await invitations.getAttribute('open') === null) await heading.click()
  await invitations.getByRole('button', { name: /^(Open workbench:|打开工作台)/u }).click()
}

export async function verifyPairedSessionOperations({ owner, controller, remote, sender, note }) {
  const { page } = controller
  // The preceding navigation checks return the controller to its local board.
  await openInvitedWorkbench(page)
  await page.locator(`.bt-leftcol [data-bot-id="${sender.id}"]:visible`).click()
  const sourceBot = async () => (await owner.bot('state')).bots.find(bot => bot.id === sender.id)
  const sessionId = (await sourceBot()).sessionId
  const original = remote.locator(`[data-session-id="${sessionId}"]`)
  await original.waitFor()
  await openBotChat(owner, sender)
  await idle(owner, sessionId)

  const reply = 'Quote this fixture reply from the paired workbench.'
  owner.model.reply = () => reply
  await send(owner, sessionId, 'Prepare the paired message actions.')
  const message = original.locator('.bt-msg').filter({ hasText: reply }).last()
  await message.waitFor()
  await idle(owner, sessionId)
  await message.hover()
  await message.getByRole('button', { name: /^(Add reaction|添加表情)$/u }).click()
  await page.getByRole('menuitem', { name: '👍', exact: true }).click()
  const reaction = message.getByRole('button', { name: /👍/u })
  await reaction.waitFor()
  await page.reload()
  await reaction.waitFor()
  await message.hover()
  await message.getByRole('button', { name: /^(Reply|回复)$/u, exact: true }).click()

  const composer = original.locator('[data-composer-card]')
  const box = composer.getByRole('textbox')
  await until(async () => (await box.innerText()).includes(`> ${reply}`), 'the remote reply is quoted into the composer')
  const text = 'Paired attachment ' + randomUUID()
  await page.keyboard.insertText(text)
  await composer.locator('input[type=file]').setInputFiles({ name: 'paired.png', mimeType: 'image/png', buffer: pixel })
  await composer.getByAltText('paired.png').waitFor()
  const callsBefore = owner.model.calls.length
  await composer.getByRole('button', { name: /^(Send message|发送消息)$/u, exact: true }).click()
  await until(() => owner.model.calls.slice(callsBefore).some(entry => {
    const input = JSON.stringify(entry.body.messages)
    return input.includes(reply) && input.includes(text) && /image/u.test(input) && input.includes(pixel.toString('base64').slice(0, 24))
  }), 'the target model received both the quoted message and attachment')
  await idle(owner, sessionId)

  const modelBefore = (await sourceBot()).model
  await remote.locator('[data-gb-bot-model]').click()
  await page.locator('.bt-model-trigger[aria-haspopup="menu"]').click()
  await page.getByRole('menuitemradio', { name: /DeepSeek-V4-Pro/u }).click()
  await until(async () => {
    const { model } = await sourceBot()
    return model === 'deepseek-official/deepseek-v4-pro' && model !== modelBefore
  }, 'the selected model is stored on the target')
  await page.keyboard.press('Escape')

  await remote.getByRole('button', { name: /^(New session|新会话)$/u }).click()
  const freshId = await until(async () => {
    const fresh = (await sourceBot()).sessionId
    return fresh && fresh !== sessionId && fresh
  }, 'the remote button opened a new target session')
  const fresh = remote.locator(`[data-session-id="${freshId}"]`)
  await fresh.waitFor()
  assert.equal(await fresh.getByText(reply, { exact: true }).count(), 0)

  await fresh.locator('[data-composer-card] .bt-plus').click()
  await page.getByRole('menuitem', { name: /^(定时任务|Scheduled task)$/u }).click()
  const panel = page.getByRole('dialog', { name: /^(会话定时任务|Conversation schedules)$/u })
  const form = panel.getByRole('form', { name: /^(新建自动化|New automation)$/u })
  const title = 'Paired conversation schedule'
  await form.getByLabel(/^(自动化名称|Automation name)$/u).fill(title)
  await form.getByLabel(/消息或执行指令|Message or instructions/u).fill('Check the fixture in the new conversation.')
  await form.getByRole('button', { name: /^(创建自动化|Create automation)$/u }).click()
  const row = panel.getByRole('article', { name: title })
  await row.waitFor()
  const schedule = (await owner.bot('schedules')).tasks.find(task => task.title === title)
  assert.equal(schedule?.sessionId, freshId, 'the schedule is stored under the new session on the target')
  await row.getByRole('button', { name: /^(编辑|Edit)$/u, exact: true }).click()
  const edit = panel.getByRole('form', { name: /^(编辑自动化|Edit automation)$/u })
  const editedTitle = 'Edited paired conversation schedule'
  await edit.getByLabel(/^(自动化名称|Automation name)$/u).fill(editedTitle)
  await edit.getByRole('button', { name: /^(保存更改|Save changes)$/u }).click()
  await panel.getByRole('article', { name: editedTitle }).waitFor()
  assert.equal((await owner.bot('schedules')).tasks.find(task => task.id === schedule.id)?.title, editedTitle)
  await panel.getByRole('button', { name: /^(关闭|Close)$/u }).click()

  const heldText = 'Hold this turn until the paired stop arrives.'
  let release
  let held = false
  const gate = new Promise(resolve => { release = resolve })
  owner.model.reply = async ({ messages }) => {
    if (JSON.stringify(messages.findLast(item => item.role === 'user')?.content).includes(heldText)) {
      held = true
      await gate
    }
    return 'Fixture completed.'
  }
  try {
    const freshBox = fresh.locator('[data-composer-card]').getByRole('textbox')
    await freshBox.fill(heldText)
    await fresh.locator('[data-composer-card]').getByRole('button', { name: /^(Send message|发送消息)$/u, exact: true }).click()
    await until(() => held, 'the target model is processing the message')
    const stop = fresh.getByRole('button', { name: /^(Stop|停止)$/u, exact: true })
    await stop.waitFor()
    await stop.click()
    await idle(owner, freshId)
    await until(async () => {
      const chat = await owner.bot('chat', { botId: sender.id, partId: freshId, turnStatuses: true })
      return chat.items.some(row => row.kind === 'turn-status' && row.status === 'stopped')
    }, 'the interrupted turn is recorded on the target')
  } finally {
    release()
  }
  note('paired-workbench-session-actions', {
    reactionAfterReload: true, quoteSent: true, attachmentReceived: true, modelSaved: true,
    newSession: freshId, schedule: schedule.id, scheduleEdited: true, stopped: true,
  })
}
