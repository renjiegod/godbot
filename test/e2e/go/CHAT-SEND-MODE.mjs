import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { until } from '../host.mjs'
import { openBotChat, openFullTeam } from '../native-ui.mjs'
import { greeted } from './g2.mjs'

const sendName = /^(Send message|发送消息)$/u
const queueName = /^(Queue message|排队发送)$/u
const steerName = /^(Send to current turn|发给当前回合)$/u

export default async function chatSendMode({ makeHost, candidate, note }) {
  const host = await makeHost()
  const codexRecords = join(host.workspace, 'codex-turns.jsonl')
  const codexFixture = new URL('../../external/fixtures/fake-codex.mjs', import.meta.url)
  await writeFile(join(host.bin, 'codex'), `#!/usr/bin/env node
if (process.argv.includes('--version')) console.log('codex-cli 0.172.0 fixture')
else if (process.argv.includes('status')) console.log('Logged in using ChatGPT')
else {
  process.argv.push('--record', ${JSON.stringify(codexRecords)})
  await import(${JSON.stringify(codexFixture.href)})
}
`, { mode: 0o700 })
  const finishStep = Promise.withResolvers()
  const start = 'Chat send fixture start'
  const correction = 'Chat send fixture correction'
  const queued = ['Chat send fixture queued with button', 'Chat send fixture queued with shortcut']
  let modelRunning = false
  host.model.reply = async ({ messages }) => {
    const latest = JSON.stringify(messages.findLast(message => message.role === 'user')?.content ?? [])
    if (latest.includes(correction)) return 'Read the correction in the current turn.'
    if (latest.includes(start)) {
      modelRunning = true
      await finishStep.promise
    }
    return 'Fixture response.'
  }
  try {
    await host.install(candidate)
    await host.start()
    const botId = await openFullTeam(host)
    const { sessionId } = (await host.bot('state')).bots.find(bot => bot.id === botId)
    const { page } = host
    const composer = page.locator('[data-composer-card]')
    const box = composer.getByRole('textbox')
    const queueButton = composer.getByRole('button', { name: queueName })
    const steerButton = composer.getByRole('button', { name: steerName })
    const state = () => host.rpc('session/state', { request: { sessionId } })
    const chat = () => host.bot('chat', { botId, sessionId, turnStatuses: true })

    const viewport = page.viewportSize()
    await page.setViewportSize({ width: 320, height: 600 })
    try {
      await page.waitForFunction(() => {
        const card = document.querySelector('[data-composer-card]')
        return card?.clientWidth >= 190 && card.clientWidth < 320 &&
          document.querySelector('.gb_centerCol').getAnimations().every(a => a.playState !== 'running')
      })
      await box.fill('ni')
      const confirmComposition = () => box.evaluate(field => field.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter', code: 'Enter', keyCode: 13, isComposing: true, bubbles: true, cancelable: true,
      })))
      assert.equal(await confirmComposition(), true, 'IME confirmation must not submit the draft')
      assert.equal(await box.innerText(), 'ni')
      await box.fill('/')
      const menu = composer.getByRole('listbox')
      await menu.waitFor()
      assert.equal(await confirmComposition(), true, 'IME confirmation must not select a command')
      assert.ok(await menu.isVisible())
      assert.ok(await menu.locator('.gb-cmp-option-label').evaluateAll(labels =>
        labels.length > 0 && labels.every(label => label.scrollWidth <= label.clientWidth + 1)))
      await box.press('Escape')
      await menu.waitFor({ state: 'hidden' })
      assert.ok(await composer.locator('.gb-cmp-row').evaluate(row => {
        const buttons = [...row.querySelectorAll('button')].map(button => button.getBoundingClientRect())
        const bounds = row.getBoundingClientRect()
        return buttons.length >= 2 && buttons.every((a, i) => a.left >= bounds.left - 1 && a.right <= bounds.right + 1 &&
          buttons.slice(i + 1).every(b => a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom))
      }), 'narrow composer actions must fit without overlap')
    } finally {
      if (viewport) await page.setViewportSize(viewport)
    }
    await box.fill(start)
    await composer.getByRole('button', { name: sendName }).click()
    await until(() => modelRunning, 'the first message reached the fixture model')
    const current = await until(async () => {
      const snapshot = await state()
      return snapshot.canSendSteer === true && snapshot.turn
    }, 'the running turn accepts steering')

    await box.fill(queued[0])
    await steerButton.waitFor()
    await queueButton.waitFor()
    await host.capture('follow-up-actions')
    await queueButton.click()
    const queuedText = async () => (await state()).queue.nextTurn.map(message => message.content[0]?.text)
    await until(async () => (await queuedText()).includes(queued[0]), 'the Queue button waits for the next turn')

    await box.fill(queued[1])
    await box.press('Control+Enter')
    await until(async () => (await queuedText()).includes(queued[1]), 'the alternate send shortcut queues a follow-up')
    assert.deepEqual(await queuedText(), queued)
    assert.equal((await state()).turn, current)

    await box.fill(correction)
    await steerButton.waitFor()
    const sendReceipt = page.waitForResponse(response => {
      if (!response.url().endsWith('/api/godbot/team') || response.request().method() !== 'POST') return false
      const request = response.request().postDataJSON()
      return request?.endpoint === 'send' && request.payload?.text === correction
    })
    await box.press('Enter')
    const response = await sendReceipt
    const { payload } = response.request().postDataJSON()
    assert.equal(payload.mode, 'steer')
    assert.equal(payload.expectedTurn, current)
    assert.equal((await response.json()).ok, true)
    finishStep.resolve()

    const turns = await until(async () => {
      const rows = (await chat()).items
      const byText = new Map(rows.filter(item => item.kind === 'user').map(item => [item.text, item.turn]))
      return [start, correction, ...queued].every(text => byText.has(text)) && { byText, rows }
    }, 'the correction and queued messages reach the transcript')
    assert.equal(turns.byText.get(start), current)
    assert.equal(turns.byText.get(correction), current)
    assert.equal(turns.byText.get(queued[0]), current + 1)
    assert.equal(turns.byText.get(queued[1]), current + 2)
    assert.equal(turns.rows.filter(item => item.kind === 'user' && item.text === correction).length, 1)
    await page.getByText('Read the correction in the current turn.', { exact: true }).waitFor()
    note('chat-send-mode', { currentTurn: current, steeredTurn: turns.byText.get(correction), queuedTurns: queued.map(text => turns.byText.get(text)) })
    await verifyCodex(host, codexRecords, note)
  } finally {
    finishStep.resolve()
  }
}

async function verifyCodex(host, recordsPath, note) {
  const bot = await host.bot('create-bot', { name: 'Codex send fixture', model: 'local-codex-cli/gpt-5.1-codex' })
  const sessionId = bot.sessionId ?? bot.id
  await greeted(host, bot)
  await openBotChat(host, bot)
  const composer = host.page.locator('[data-composer-card]')
  const box = composer.getByRole('textbox')
  const start = 'hold the native chat send fixture'
  const correction = 'Apply the native correction'
  const chat = () => host.bot('chat', { botId: bot.id, sessionId, turnStatuses: true })
  const records = async () => (await readFile(recordsPath, 'utf8')).trim().split('\n').map(line => JSON.parse(line))

  await box.fill(start)
  await composer.getByRole('button', { name: sendName }).click()
  const current = await until(async () => {
    const snapshot = await host.rpc('session/state', { request: { sessionId } })
    return snapshot.canSendSteer === true && snapshot.turn
  }, 'Codex has acknowledged a steerable native turn')

  await box.fill(correction)
  await composer.getByRole('button', { name: steerName }).click()
  const applied = await until(async () => {
    const row = (await chat()).items.find(item => item.kind === 'bot' && item.text?.includes(`steered: ${correction}`))
    return row ?? false
  }, 'the native Codex fixture applied the steering update')
  assert.equal(applied.turn, current)
  const transcript = (await chat()).items.filter(item => item.kind === 'user' && item.text === correction)
  assert.deepEqual(transcript.map(item => item.turn), [current])
  const calls = (await records()).filter(row => JSON.stringify(row.params.input ?? []).includes(correction))
  assert.deepEqual(calls.map(row => row.method), ['turn/steer'])
  assert.match(calls[0].params.expectedTurnId, /^turn-/u)
  await host.bot('stop-chat', { botId: bot.id, sessionId })
  note('native-codex-chat-steer', { currentTurn: current, nativeTurn: calls[0].params.expectedTurnId })
}
