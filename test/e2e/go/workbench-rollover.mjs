import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { workspaceChatHash } from '../../../src/team/workspace-routes.js'
import { parseWorkbenchLocation, remoteWorkbenchHash } from '../../../web/src/shell/workbench-location.js'
import { until } from '../host.mjs'
import { greeted, idle, replied, send } from './g2.mjs'

export async function verifyPairedRollover({ owner, controller, remote, relay, codexLog, note }) {
  const { page } = controller
  const bot = await owner.bot('create-bot', { name: 'Paired rollover', model: 'local-codex-cli/default' })
  await greeted(owner, bot)
  const oldPart = bot.sessionId ?? bot.id
  await page.locator(`.bt-leftcol [data-bot-id="${bot.id}"]:visible`).click()
  const oldChat = remote.locator(`[data-session-id="${oldPart}"]`)
  await oldChat.waitFor()
  const activeURL = page.url()
  const { peerId } = parseWorkbenchLocation(activeURL)
  assert.ok(peerId, 'the browser is viewing the paired target')
  const remoteCall = (endpoint, args) => controller.rpc('workbench', {
    action: 'call', id: peerId, endpoint, payload: args,
  })
  const historicalURL = new URL(activeURL)
  historicalURL.hash = remoteWorkbenchHash(peerId, workspaceChatHash(bot.id, oldPart))
  assert.notEqual(activeURL, historicalURL.href, 'ordinary sidebar navigation follows the conversation')
  await page.goto(historicalURL.href)
  await oldChat.waitFor()

  // A folder move after a tool result needs a handoff note. Native usage
  // alone must never move a conversation.
  const history = 'GODBOT-PAIRED-ROLLOVER-PREPARE'
  await send(owner, oldPart, history)
  await replied(owner, bot, 'Read the team roster.')
  await idle(owner, oldPart)
  const workDir = join(owner.root, 'paired-project')
  await mkdir(workDir)
  await writeFile(join(owner.workspace, 'paired-rollover-gate'), '')
  await owner.bot('update-bot', { id: bot.id, workDir })
  await send(owner, oldPart, 'Continue in the new folder')
  await until(async () => {
    await access(join(owner.workspace, 'paired-rollover-writing'))
    return true
  }, 'the target starts writing a handoff note')

  const text = 'Paired queued input ' + randomUUID()
  const isSend = request => {
    if (!request.url().endsWith('/api/godbot/rpc/workbench') || request.method() !== 'POST') return false
    const body = request.postDataJSON()
    return body?.endpoint === 'send' && body.payload?.text === text
  }
  const workbenchRPC = '**/api/godbot/rpc/workbench'
  let sendAttempts = 0
  let receiptDropped = false
  const dropReceipt = async route => {
    if (!isSend(route.request())) return route.fallback()
    sendAttempts++
    const ack = await route.fetch()
    receiptDropped = ack.ok() && (await ack.json()).ok
    await route.abort('connectionreset')
  }
  let payload
  let head
  let movingReceipt
  await page.route(workbenchRPC, dropReceipt)
  try {
    const composer = oldChat.locator('[data-composer-card]')
    await composer.getByRole('textbox').fill(text)
    const button = composer.getByRole('button', { name: /^(Queue message|排队发送|Send message|发送消息)$/u, exact: true })
    try {
      const lostSend = page.waitForEvent('requestfailed', { predicate: isSend })
      const [posted] = await Promise.all([lostSend, button.click()])
      payload = posted.postDataJSON().payload
      assert.equal(payload.sessionId, oldPart)
      assert.ok(payload.requestId, 'the composer identifies the input for recovery')

      movingReceipt = await until(async () => {
        const receipt = await remoteCall('chat-input-status', { sessionId: oldPart, requestId: payload.requestId })
        return receipt.status === 'moving' && receipt
      }, 'the target holds the same request during the rollover')
      assert.equal(movingReceipt.requestId, payload.requestId)
      assert.ok(movingReceipt.acceptedAt > 0 && Number.isFinite(movingReceipt.roundTripMs))
      await oldChat.locator('[data-delivery-status="moving"]').waitFor()
      assert.ok(receiptDropped, 'the browser found the moving request after the send acknowledgement was dropped')
      await relay.restart()
    } finally {
      await writeFile(join(owner.workspace, 'paired-rollover-release'), '')
    }
    head = await until(async () => {
      const row = (await owner.bot('state')).bots.find(item => item.id === bot.id)
      return row?.sessionId !== oldPart && row?.sessionId
    }, 'the original conversation has a new head')
    const chat = remote.locator(`[data-session-id="${head}"]`)
    await chat.locator('.bt-ububble').filter({ hasText: text }).waitFor({ timeout: 45_000 }).catch(async error => {
      const shown = await remote.locator('.gb-sv-root').evaluateAll((nodes, input) => nodes.map(node => ({
        part: node.dataset.sessionId,
        hasUser: [...node.querySelectorAll('.bt-ububble')].some(bubble => bubble.textContent.includes(input)),
        loading: !!node.querySelector('.gb-sv-status'),
      })), text)
      throw new Error(`Paired rollover expected ${head}; browser shows ${JSON.stringify(shown)} at ${new URL(page.url()).hash}`, { cause: error })
    })
  } finally {
    await page.unroute(workbenchRPC, dropReceipt)
  }
  const freshChat = remote.locator(`[data-session-id="${head}"]`)
  const reply = freshChat.locator('.gb-markdown').filter({ hasText: 'ok: ' + text })
  const message = freshChat.locator('.bt-ububble').filter({ hasText: text })
  await reply.waitFor()
  await freshChat.locator('[data-delivery-status]').waitFor({ state: 'hidden' })
  assert.equal(page.url(), activeURL, 'sending from an older link follows the active conversation through rollover and relay restart')
  assert.equal(sendAttempts, 1, 'the browser reconciles the original request without resending it')
  assert.equal(await message.count(), 1)
  assert.equal(await reply.count(), 1)

  const completed = await until(async () => {
    const receipt = await remoteCall('chat-input-status', { sessionId: oldPart, requestId: payload.requestId })
    return receipt.status === 'completed' && receipt
  }, 'the same receipt can be read using its original part')
  assert.equal(completed.sessionId, head)
  assert.equal(completed.acceptedAt, movingReceipt.acceptedAt)
  assert.ok(completed.firstOutputAt >= completed.startedAt && completed.startedAt >= completed.acceptedAt)
  for (const sessionId of [oldPart, head]) {
    await remoteCall('send', { ...payload, sessionId })
  }
  await assert.rejects(remoteCall('send', { ...payload, requestId: randomUUID() }), /conversation is no longer active/u,
    'the old part only acknowledges a known request and cannot accept a new one')
  const sentinel = 'Paired rollover check after replay'
  await send(owner, head, sentinel)
  const chat = () => owner.bot('chat', { botId: bot.id })
  const settled = await until(async () => {
    const result = await chat()
    return result.items.some(item => item.kind === 'bot' && item.text?.includes('ok: ' + sentinel)) && result
  }, 'the target processes a later request after both retries')
  await idle(owner, head)
  assert.equal(settled.items.filter(item => item.kind === 'user' && item.text === text).length, 1)
  assert.equal(settled.items.filter(item => item.kind === 'bot' && item.text?.includes('ok: ' + text)).length, 1)
  const codexTurns = (await readFile(codexLog, 'utf8')).trim().split('\n').map(line => JSON.parse(line))
    .filter(row => row.method === 'turn/start' && row.params.input?.some(block => block.type === 'text' && block.text.endsWith(text)))
  assert.equal(codexTurns.length, 1, 'replay across either part reached Codex only once')

  await page.goto(historicalURL.href)
  await oldChat.locator('.bt-ububble').filter({ hasText: history }).waitFor()
  await oldChat.locator('.gb-sv-archive-banner').waitFor()
  assert.equal(await oldChat.locator('.bt-ububble').filter({ hasText: text }).count(), 0, 'the historical address stays pinned')
  assert.equal(page.url(), historicalURL.href)
  await page.goBack()
  await reply.waitFor()
  assert.equal(page.url(), activeURL)
  note('paired-workbench-rollover', { followedHead: true, displayedMoving: true, receiptDropped, relayRestarted: true,
    retainedHistoryLink: true, hostReplies: 1, codexTurns: codexTurns.length })
}
