import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { readFile, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { workspaceChatHash } from '../../../src/team/workspace-routes.js'
import { remoteWorkbenchHash } from '../../../web/src/shell/workbench-location.js'
import { until } from '../host.mjs'
import remoteComputers from '../cases/REMOTE-COMPUTERS.mjs'
import { openBotChat, openFullTeam } from '../native-ui.mjs'
import { createRemoteWorkItem } from '../remote-work-item.mjs'
import { startRelay } from '../phone-relay.mjs'
import { greeted, idle, lastUser, replied, send } from './g2.mjs'
import { openInvitedWorkbench, verifyPairedSessionOperations } from './workbench-session-operations.mjs'
import { verifyPairedRollover } from './workbench-rollover.mjs'
import { verifyPairedSync } from './workbench-sync.mjs'

const before = 'Codex fixture progress before the command.'
const during = 'Codex fixture progress while the command runs.'
const earlierMessage = 'Earlier release checklist'
const toolDetails = /^(View tool details|查看工具详情)$/u
const workingDirectoryField = 'h4:text-is("工作目录") + pre'
const avatar = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
const exec = promisify(execFile)

export default async function remoteComputerChecks(context) {
  await remoteComputers(context)
  await pairedWorkbench(context)
}

export async function pairedWorkbench({ makeHost, candidate, scratch, reportDir, note }) {
  const [owner, controller] = await Promise.all([makeHost(), makeHost()])
  const fixture = new URL('../../external/fixtures/fake-codex.mjs', import.meta.url)
  const codexLog = join(owner.workspace, 'paired-codex.jsonl')
  await writeFile(join(owner.bin, 'codex'), `#!/usr/bin/env node
process.env.GODBOT_E2E_GATE_DIR = ${JSON.stringify(owner.workspace)}
process.argv.push('--record', ${JSON.stringify(codexLog)})
if (process.argv.includes('--version')) console.log('codex-cli 0.172.0 fixture')
else if (process.argv.includes('status')) console.log('Logged in using ChatGPT')
else await import(${JSON.stringify(fixture.href)})
`, { mode: 0o700 })
  const relay = await startRelay(scratch, note)
  const release = () => writeFile(join(owner.workspace, 'codex-execution-trace-release'), '')
  try {
    for (const host of [owner, controller]) {
      await host.install(candidate)
      await host.start()
      await openFullTeam(host)
    }
    await owner.bot('phone-set', { on: true, server: relay.url })
    const offer = await owner.bot('phone-pair', { scope: 'workbench' })
    const peer = await controller.rpc('workbench', { action: 'pair', offer: offer.pairing.uri })

    const sender = await owner.bot('create-bot', { name: 'Release requester', model: 'deepseek-official/deepseek-flash', workDir: owner.workspace })
    const worker = await owner.bot('create-bot', { name: 'Release Bot', model: 'local-codex-cli/gpt-5.1-codex', avatar: { image: avatar } })
    await Promise.all([greeted(owner, sender), greeted(owner, worker)])
    const firstSession = worker.sessionId ?? worker.id
    await send(owner, firstSession, earlierMessage)
    await until(async () => {
      const { items } = await owner.bot('chat', { botId: worker.id })
      const index = items.findIndex(row => row.kind === 'user' && row.text === earlierMessage)
      return index >= 0 && items.slice(index + 1).some(row => row.kind === 'bot')
    }, 'the first conversation has a reply')
    await idle(owner, firstSession)
    assert.ok(await owner.bot('bot-new-part', { botId: worker.id }))
    const sessionId = await until(async () => {
      const bot = (await owner.bot('state')).bots.find(row => row.id === worker.id)
      return bot?.sessionId && bot.sessionId !== firstSession && bot.sessionId
    }, 'the second conversation is active')

    const request = 'Check the release on the target workbench.'
    const title = 'Release verification'
    const message = title + '\nGODBOT-CODEX-EXECUTION-TRACE ' + randomUUID() + ' GODBOT-DELEGATED-TOOL-DETAILS GODBOT-PAIRED-FILE-CHANGE'
    owner.model.reply = body => JSON.stringify(body.messages.at(-1)?.content).includes(request)
      ? [{ type: 'tool_use', name: 'message_bot', input: { to: worker.name, conversation: sessionId, when: 'queue', message, title } }]
      : 'Release request sent.'
    await send(owner, sender.sessionId ?? sender.id, request)
    await until(async () => (await owner.bot('state')).work.delegated?.[sessionId]?.tool === 'Shell', 'a delegated Shell call on the target')
    await openBotChat(owner, worker)

    const source = owner.page
    const page = controller.page
    const remote = page.locator('[data-godbot-remote-workbench]')
    const flow = root => root.locator('[data-chat-flow]')
    const visibleProgress = async root => {
      const transcript = flow(root)
      for (const text of [before, during]) await transcript.getByText(text, { exact: true }).first().waitFor()
      await until(() => transcript.evaluate((element, [before, during]) => {
        const messages = [...element.querySelectorAll('.gb-markdown')]
        const first = messages.find(node => node.textContent.trim() === before)
        const second = messages.find(node => node.textContent.trim() === during)
        return first && second && [...element.querySelectorAll('[data-gb-tool-group], [data-gb-execution-tool]')].some(tool =>
          (first.compareDocumentPosition(tool) & Node.DOCUMENT_POSITION_FOLLOWING) &&
          (tool.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING))
      }, [before, during]), 'the running tool is between the two progress messages')
    }
    await visibleProgress(source)
    const ownerDetails = source.locator('.bt-delegated-progress').getByRole('button', { name: toolDetails })
    await ownerDetails.waitFor()
    await source.screenshot({ path: join(reportDir, 'paired-workbench-owner-live.png') })
    await ownerDetails.click()
    const ownerDialog = source.getByRole('dialog', { name: /^(Tool details|工具详情)$/u })
    await ownerDialog.locator('details[open] pre').filter({ hasText: 'Live fixture output' }).waitFor()
    const targetDirectory = await ownerDialog.locator(`details[open] ${workingDirectoryField}`).innerText()
    const inputField = 'h4:text-is("输入") + pre'
    const targetInput = ownerDialog.locator(`details[open] ${inputField}`)
    await targetInput.filter({ hasText: 'cat fixture-trace.txt' }).waitFor()
    const input = await targetInput.innerText()
    assert.ok(targetDirectory.trim())
    await source.keyboard.press('Escape')
    await openInvitedWorkbench(page)
    await page.locator('.bt-leftcol').getByRole('button', { name: /Release Bot/u }).click()
    await remote.locator(`[data-session-id="${sessionId}"]`).waitFor()
    try {
      await visibleProgress(remote)
      for (const root of [source, remote]) {
        assert.equal(await root.locator('.gb-chat-title-text').innerText(), title)
        const mark = root.locator('.gb-chat-bar .bt-pill img.bt-mark-img')
        await mark.waitFor()
        await until(() => mark.evaluate(image => image.complete && image.naturalWidth > 0), 'the Bot photo loads')
        assert.equal(await mark.getAttribute('src'), avatar, 'both workbenches render the target Bot’s custom avatar')
      }
    } finally {
      await page.screenshot({ path: join(reportDir, 'paired-workbench-remote-live.png') })
    }
    await page.reload()
    await visibleProgress(remote)
    const details = remote.locator('.bt-delegated-progress').getByRole('button', { name: toolDetails })
    await details.click()
    const dialog = page.getByRole('dialog', { name: /^(Tool details|工具详情)$/u })
    const tool = dialog.locator('[data-gb-execution-tool]').filter({ has: page.getByText('Shell', { exact: true }) })
    await tool.locator('summary').waitFor()
    assert.equal(await tool.getAttribute('data-status'), 'running')
    if (await tool.getAttribute('open') === null) await tool.locator('summary').click()
    for (const text of ['cat fixture-trace.txt', 'Live fixture output']) {
      await tool.locator('pre').filter({ hasText: text }).first().waitFor()
    }
    assert.equal(await tool.locator(workingDirectoryField).innerText(), targetDirectory, 'tool working directory matches the target')
    assert.equal(await tool.locator(inputField).innerText(), input, 'tool input matches the target')
    assert.doesNotMatch(await dialog.innerText(), /GODBOT-CODEX-EXECUTION-TRACE/u, 'the execution drawer keeps the delegated prompt out of tool detail')
    await page.screenshot({ path: join(reportDir, 'paired-workbench-remote-tool.png') })
    await release()
    await dialog.getByText(/^(This turn has ended|这一轮已结束)$/u).waitFor()
    await until(async () => await tool.getAttribute('data-status') === 'completed', 'the remote tool status reaches completed')
    const readFileChange = async detail => {
      const edit = detail.locator('[data-gb-execution-tool="trace-edit"]')
      await edit.locator('summary').waitFor()
      if (await edit.getAttribute('open') === null) await edit.locator('summary').click()
      const patch = edit.locator('h4:text-is("文件变更") + div pre')
      await patch.filter({ hasText: '+verified' }).waitFor()
      await edit.getByText('diff · paired-checklist.txt', { exact: true }).waitFor()
      return patch.innerText()
    }
    const pairedPatch = await readFileChange(dialog)
    await page.keyboard.press('Escape')
    await idle(owner, sessionId)
    await source.locator('[data-gb-delegated-turn]').click()
    assert.equal(await readFileChange(ownerDialog), pairedPatch, 'tool file changes match the target')
    await source.keyboard.press('Escape')
    const saved = remote.locator('.gb-turn-duration [data-gb-delegated-turn]')
    await saved.waitFor()
    assert.equal(await saved.count(), 1, 'the finished task has one saved tool receipt')
    note('paired-workbench-delegated-turn', { liveMessages: 2, liveTools: 1, command: true, workingDirectory: true, input: true, output: true, fileChanges: true,
      avatar: true, restoredAfterReload: true, savedReceipts: 1 })
    await verifyPairedExchange({ owner, controller, remote, sender, worker, message, note })

    await send(owner, sessionId, 'GODBOT-PAIRED-STREAM')
    const reply = root => flow(root).locator('.gb-markdown').filter({ hasText: 'Paired release report' })
    for (const root of [source, remote]) await reply(root).first().waitFor()
    await writeFile(join(owner.workspace, 'paired-stream-continue'), '')
    for (const root of [source, remote]) {
      const link = reply(root).getByRole('link', { name: 'Read the report', exact: true })
      await link.waitFor()
      assert.equal(await link.getAttribute('href'), 'https://example.test/release-report')
      assert.equal(await reply(root).count(), 1, 'one Markdown reply before completion')
    }
    assert.ok((await owner.bot('state')).partsRunning?.[sessionId], 'the Markdown is visible while the turn is running')
    await page.reload()
    await reply(remote).getByRole('link', { name: 'Read the report', exact: true }).waitFor()
    await writeFile(join(owner.workspace, 'paired-stream-finish'), '')
    await idle(owner, sessionId)
    await until(async () => (await owner.bot('chat', { botId: worker.id })).items.some(row =>
      row.kind === 'bot' && !row.live && row.text?.includes('Paired release report')), 'the durable final reply')
    await page.reload()
    await reply(remote).getByRole('link', { name: 'Read the report', exact: true }).waitFor()
    assert.equal(await reply(remote).count(), 1, 'one durable Markdown reply on refresh')
    note('paired-workbench-stream', { partial: true, markdownWhileRunning: true, durableReplies: 1 })
    const geometry = await Promise.all([source, page].map(headerGeometry))
    note('paired-workbench-header-geometry', { target: geometry[0], paired: geometry[1] })
    assert.deepEqual(geometry[0].viewport, geometry[1].viewport)
    assert.ok(geometry.every(page => page.width >= 0.85), 'both desktop headers span the center column')
    for (const [metric, tolerance] of Object.entries({ width: 0.03, nameLeft: 0.03, titleCenter: 0.05, toolsRight: 0.03, sessionRight: 0.05, middleY: 3, composerCenter: 0.02, composerWidth: 8, composerHeight: 4 })) {
      assert.ok(Math.abs(geometry[0][metric] - geometry[1][metric]) <= tolerance,
        `the paired header's ${metric} matches the target (${geometry[1][metric]} vs ${geometry[0][metric]})`)
    }
    for (const [view, screenshot] of [[source, 'owner'], [page, 'remote']]) {
      await view.setViewportSize({ width: 390, height: 844 })
      try {
        await view.waitForFunction(() => {
          const column = document.querySelector('.gb_centerCol')
          const sidebar = document.querySelector('.bt-leftcol')
          return innerWidth === 390 && column && sidebar &&
            Math.abs(column.getBoundingClientRect().left - sidebar.getBoundingClientRect().right) < 1 &&
            [column, sidebar].every(node => node.getAnimations().every(animation => animation.playState !== 'running'))
        })
        const bar = view.locator('.gb-chat-bar')
        for (const [selector, text] of [['.bt-pill-name', worker.name], ['.gb-chat-title-text', title]]) {
          const label = bar.locator(selector).filter({ hasText: text })
          await label.waitFor()
          const geometry = await label.evaluate(element => {
            const bounds = element.getBoundingClientRect()
            return { left: bounds.left, right: bounds.right, width: bounds.width, scrollWidth: element.scrollWidth }
          })
          assert.ok(geometry.width > 0 && geometry.left >= 0 && geometry.right <= 390 &&
            geometry.scrollWidth <= Math.ceil(geometry.width) + 1,
          `the full ${text} label fits in the ${screenshot} workbench at 390px (${JSON.stringify(geometry)})`)
        }
        assert.ok(await bar.locator('.bt-pill-name').evaluate((name, firstWord) => {
          const node = [...name.childNodes].find(child => child.nodeType === Node.TEXT_NODE && child.textContent.startsWith(firstWord))
          if (!node) return false
          const range = document.createRange()
          range.setStart(node, 0)
          range.setEnd(node, firstWord.length)
          return range.getClientRects().length === 1
        }, worker.name.split(' ')[0]), 'the narrow header keeps a Bot name word together')
        await view.screenshot({ path: join(reportDir, `paired-workbench-${screenshot}-390.png`), animations: 'disabled' })
      } catch (error) {
        await view.screenshot({ path: join(reportDir, `paired-workbench-${screenshot}-390-failed.png`) }).catch(() => {})
        throw error
      } finally {
        await view.setViewportSize({ width: 1440, height: 900 })
      }
    }
    await verifyPairedInteractionCards({ owner, controller, remote, sender, worker, sessionId, note })
    await verifySharedMenus({ owner, controller, remote, firstSession, worker })
    note('paired-workbench-navigation', { sessionMenu: true, targetBoard: true, localReturn: true })
    await verifyPairedSessionOperations({ owner, controller, remote, sender, worker, note })
    await verifyPairedRollover({ owner, controller, remote, relay, codexLog, note })
    await verifyPairedSync({ owner, controller, remote, note })
    await verifyPairedChatFiles({ owner, controller, peer, note, reportDir })
  } finally {
    await Promise.all(['codex-execution-trace-release', 'paired-stream-continue', 'paired-stream-finish', 'paired-rollover-release']
      .map(flag => writeFile(join(owner.workspace, flag), '')))
    await relay.close()
  }
}

async function verifyPairedChatFiles({ owner, controller, peer, note, reportDir }) {
  const original = Buffer.from(avatar.split(',')[1], 'base64')
  const source = join(owner.root, `paired-screenshot-${randomUUID()}.png`)
  await writeFile(source, original, { mode: 0o600 })
  const { stdout } = await exec(owner.artifact.path, ['publish-image', source], {
    env: { HOME: owner.home, GODBOT_HOME: owner.godbotHome, TMPDIR: owner.root },
  })
  await unlink(source)
  const url = stdout.trim()
  const label = 'Paired historical screenshot'
  const bot = await owner.bot('create-bot', { name: 'Screenshot fixture', model: 'deepseek-official/deepseek-flash', workDir: owner.workspace })
  await greeted(owner, bot)
  const part = bot.sessionId ?? bot.id
  const report = `Screenshot report\n\n![${label}](${url})`
  owner.model.reply = () => report
  await send(owner, part, 'Show the published screenshot.')
  await replied(owner, bot, report)
  await idle(owner, part)
  const checkImage = async (host, alt, src, expected) => {
    const image = await until(() => host.page.evaluate(async label => {
      const node = [...document.querySelectorAll('[data-chat-flow] .gb-markdown img')].find(node => node.alt === label)
      if (!node?.complete || !node.naturalWidth) return null
      return { src: node.getAttribute('src'), bytes: Array.from(new Uint8Array(await (await fetch(node.src)).arrayBuffer())) }
    }, alt), `the ${alt} image decodes`)
    assert.ok(image.src.startsWith(src))
    assert.deepEqual(Buffer.from(image.bytes), expected)
  }
  await owner.page.goto(owner.url + '/' + workspaceChatHash(bot.id))
  await checkImage(owner, label, url, original)

  // The controller has its own files with these names. Neither they nor the
  // controller's HTTP root should be consulted while reading a paired reply.
  const plan = '# Target plan\n\nRemote workspace only.'
  const preview = Buffer.from(await owner.page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 2
    canvas.height = 1
    canvas.getContext('2d').fillRect(0, 0, 1, 1)
    return canvas.toDataURL().split(',')[1]
  }), 'base64')
  await Promise.all([
    writeFile(join(owner.workspace, 'plan.md'), plan),
    writeFile(join(owner.workspace, 'preview.png'), preview),
    writeFile(join(controller.workspace, 'plan.md'), 'Controller copy'),
    writeFile(join(controller.workspace, 'preview.png'), original),
  ])
  const links = '[Plan](./plan.md) · [Missing](./missing.txt)\n\n![Preview](./preview.png)'
  const attachment = 'File from the paired conversation.'
  const file = await owner.bot('stage-file', { name: 'notes.txt', data: Buffer.from(attachment).toString('base64') })
  const image = await owner.bot('stage-image', { mediaType: 'image/png', data: original.toString('base64') })
  owner.model.reply = () => links
  await send(owner, part, 'Show the workspace plan and preview.', { files: [file.id], images: [image.id] })
  await replied(owner, bot, links)
  await idle(owner, part)
  assert.ok(await owner.bot('bot-new-part', { botId: bot.id }))
  const page = controller.page
  const localRequests = []
  const observe = request => {
    if ([controller.url + '/plan.md', controller.url + '/preview.png', controller.url + '/missing.txt'].includes(request.url())) localRequests.push(request.url())
  }
  page.on('request', observe)
  try {
    await page.goto(controller.url + '/' + remoteWorkbenchHash(peer.id, workspaceChatHash(bot.id, part)))
    await checkImage(controller, label, 'blob:', original)
    note('paired-workbench-published-image', { archivedPart: true, localAndRemoteBytesMatch: true, temporarySourceRemoved: true })
    await checkImage(controller, 'Preview', 'blob:', preview)
    await page.locator('[data-chat-flow]').getByRole('button', { name: 'Plan', exact: true }).click()
    const dialog = page.getByRole('dialog')
    assert.equal(await dialog.locator('pre').textContent(), plan)
    const pending = page.waitForEvent('download')
    await dialog.locator('a[download]').click()
    const download = await pending
    assert.equal(download.suggestedFilename(), 'plan.md')
    assert.equal(await readFile(await download.path(), 'utf8'), plan)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    const attachments = page.locator('[data-chat-flow] .gb-chat-files[data-user]')
    await attachments.getByRole('button', { name: 'notes.txt', exact: true }).click()
    assert.equal(await dialog.locator('pre').textContent(), attachment)
    await page.keyboard.press('Escape')
    await attachments.locator('img').click()
    assert.deepEqual(Buffer.from(await dialog.locator('img').evaluate(async img =>
      Array.from(new Uint8Array(await (await fetch(img.src)).arrayBuffer())))), original)
    await page.keyboard.press('Escape')
    await page.locator('[data-chat-flow]').getByRole('button', { name: 'Missing', exact: true }).click()
    await dialog.getByRole('alert').waitFor()
    await writeFile(join(owner.workspace, 'missing.txt'), 'Restored')
    await dialog.getByRole('button', { name: /^(Retry|重试)$/u }).click()
    assert.equal(await dialog.locator('pre').textContent(), 'Restored')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await page.screenshot({ path: join(reportDir, 'paired-chat-files.png'), animations: 'disabled' })
    assert.deepEqual(localRequests, [])
    note('paired-workbench-chat-files', { archivedPart: true, fileContent: true, imageBytes: true,
      downloaded: true, attachments: true, missingFileRetry: true, controllerRequests: 0 })
  } finally {
    page.off('request', observe)
  }
}

async function verifyPairedExchange({ owner, controller, remote, sender, worker, message, note }) {
  const targetEntries = await owner.bot('exchange', { a: worker.id, b: sender.id })
  assert.ok(targetEntries.some(entry => entry.from === sender.id && entry.to === worker.id && entry.text === message),
    'the delegated request belongs to the target Bots’ exchange')
  for (const [view, root] of [[owner.page, owner.page], [controller.page, remote]]) {
    await root.locator('[data-chat-flow] .bt-event-whole').filter({ hasText: sender.name }).first().click()
    const exchange = view.getByRole('dialog', { name: /^(Bot exchange|Bot 间对话)$/u })
    const transcript = exchange.getByRole('log', { name: /^(Bot exchange transcript|Bot 间对话记录)$/u })
    for (const line of message.split('\n')) await transcript.getByText(line, { exact: false }).waitFor()
    await transcript.getByRole('heading', { name: 'Fixture verification report', exact: true }).waitFor()
    await view.keyboard.press('Escape')
    await exchange.waitFor({ state: 'hidden' })
  }
  note('paired-workbench-exchange', { matchedTargetLedger: true, visibleFromBothBrowsers: true })
}

async function verifyPairedInteractionCards({ owner, controller, remote, sender, worker, sessionId, note }) {
  const part = sender.sessionId ?? sender.id
  const question = 'Which checklist should run?'
  const answer = 'Run the release checklist'
  const acknowledgedQuestion = 'Paired question answer reached the target.'
  const widget = 'Paired release confirmation'
  const confirm = 'Confirm release checklist'
  const acknowledgedWidget = 'Paired view answer reached the target.'
  let asked = false
  let shown = false
  owner.model.reply = body => {
    const input = lastUser(body)
    if (input.includes('answer_to_pending_question') && input.includes(answer)) return acknowledgedQuestion
    if (input.includes('answer_to_pending_view') && input.includes('release-checklist') && input.includes('confirmed')) return acknowledgedWidget
    if (input.includes('GODBOT-PAIRED-QUESTION') && !asked) {
      asked = true
      return [{ type: 'tool_use', name: 'ask_user', input: { question, options: [{ label: answer }, { label: 'Defer' }] } }]
    }
    if (input.includes('GODBOT-PAIRED-WIDGET') && !shown) {
      shown = true
      return [{ type: 'tool_use', name: 'show_view', input: { title: widget,
        view: { type: 'confirm', id: 'release-checklist', confirmLabel: confirm, cancelLabel: 'Defer' } } }]
    }
    return 'Fixture acknowledged.'
  }
  const openRemote = async (bot, id) => {
    await controller.page.locator(`.bt-leftcol [data-bot-id="${bot.id}"]:visible`).click()
    await remote.locator(`[data-session-id="${id}"]`).waitFor()
  }
  await idle(owner, part)
  await openRemote(sender, part)
  await send(owner, part, 'GODBOT-PAIRED-QUESTION')
  await until(async () => (await owner.bot('state')).questions?.[part]?.question === question, 'the target holds the question')
  await remote.locator('form.bt-q').filter({ hasText: question }).getByRole('button', { name: answer, exact: true }).click()
  await replied(owner, sender, acknowledgedQuestion)
  assert.equal((await owner.bot('state')).questions?.[part], undefined)
  await idle(owner, part)
  await send(owner, part, 'GODBOT-PAIRED-WIDGET')
  await until(async () => (await owner.bot('state')).views?.[part]?.title === widget, 'the target holds the view')
  await remote.getByRole('button', { name: confirm, exact: true }).click()
  await replied(owner, sender, acknowledgedWidget)
  assert.equal((await owner.bot('state')).views?.[part], undefined)
  await idle(owner, part)

  const approvalReason = 'Confirm the isolated paired fixture write'
  const approvalPrompt = 'GODBOT-PAIRED-APPROVAL'
  const file = join(owner.workspace, 'paired-approval.txt')
  await owner.bot('update-bot', { id: sender.id, permission: 'workspace-write' })
  await writeFile(join(owner.godbotHome, 'test-approval-policy.json'), JSON.stringify({ rules: [
    { tool: 'bash', argPrefix: { command: 'echo GB428-APPROVAL' }, reason: approvalReason },
  ] }))
  let requested = false
  owner.model.reply = body => {
    if (lastUser(body).includes(approvalPrompt) && !requested) {
      requested = true
      return [{ type: 'tool_use', name: 'bash', input: {
        description: 'Write the paired approval receipt',
        command: 'echo GB428-APPROVAL >> paired-approval.txt',
      } }]
    }
    return 'Paired approval handled on the target.'
  }
  await send(owner, part, approvalPrompt)
  const approval = await until(async () => (await owner.bot('state')).work.approvals.find(item =>
    item.sessionId === part && item.reason === approvalReason), 'the target holds the approval')
  await assert.rejects(readFile(file), { code: 'ENOENT' })
  await remote.locator('[data-approval-dock] .bt-mw-card').filter({ hasText: approvalReason })
    .getByRole('button', { name: /^(Allow once|允许一次)$/u }).click()
  await replied(owner, sender, 'Paired approval handled on the target.')
  assert.equal(await readFile(file, 'utf8'), 'GB428-APPROVAL\n', 'the approved tool wrote once on the target')
  assert.ok(!(await owner.bot('state')).work.approvals.some(item => item.id === approval.id))
  await idle(owner, part)
  await openRemote(worker, sessionId)
  note('paired-workbench-cards', { question: true, view: true, approval: true, ownerReadback: true })
}

// Sidebar width is a browser preference. Compare horizontal placement inside
// each page's own center column so the check also works with a collapsed rail.
async function headerGeometry(page) {
  const bar = page.locator('.gb-chat-bar:visible')
  await bar.locator('.bt-smenu-btn').waitFor()
  return bar.evaluate(element => {
    const column = element.closest('.gb_centerCol').getBoundingClientRect()
    const rect = selector => element.querySelector(selector).getBoundingClientRect()
    const rel = x => (x - column.left) / column.width
    const header = element.getBoundingClientRect()
    const title = rect('.gb-chat-title-text')
    const composer = element.closest('.gb_centerCol').querySelector('[data-composer-card]').getBoundingClientRect()
    return {
      viewport: [innerWidth, innerHeight],
      width: header.width / column.width,
      nameLeft: rel(rect('.bt-pill').left),
      titleCenter: rel((title.left + title.right) / 2),
      toolsRight: rel(rect('.gb-chat-tools').right),
      sessionRight: rel(rect('.bt-smenu-btn').right),
      middleY: (header.top + header.bottom) / 2 - column.top,
      composerCenter: rel((composer.left + composer.right) / 2),
      composerWidth: composer.width,
      composerHeight: composer.height,
    }
  })
}

async function verifySharedMenus({ owner, controller, remote, firstSession, worker }) {
  const { page } = controller
  const ownerPhoneBots = '.gb-workspace-actions button[data-phone-bots]'
  await owner.page.locator(ownerPhoneBots).waitFor()
  assert.equal(await page.locator(ownerPhoneBots).count(), 0, 'Phone Bots is exclusive to the local owner')
  const actionLabels = view => view.locator('.gb-workspace-actions button:not([data-phone-bots])').evaluateAll(buttons =>
    buttons.map(button => button.getAttribute('aria-label') ?? button.title))
  const ownerLabels = await actionLabels(owner.page)
  assert.ok(ownerLabels.length >= 4)
  assert.deepEqual(await actionLabels(page), ownerLabels, 'the shared workspace action names and order match the target')
  const settings = /^(Settings|设置)$/u
  const footerSettings = view => view.locator('.bt-leftcol-foot').getByRole('button', { name: settings })
  await footerSettings(owner.page).waitFor()
  await footerSettings(page).click()
  const remoteSettings = page.getByRole('dialog', { name: settings })
  await remoteSettings.getByRole('button', { name: /^(Manage access|管理远程访问)$/u }).waitFor()
  await page.keyboard.press('Escape')
  await remoteSettings.waitFor({ state: 'hidden' })

  const titles = []
  for (const view of [owner.page, page]) {
    await view.getByRole('button', { name: /^(Switch session|切换会话)/u }).click()
    const menu = view.getByRole('menu', { name: /^(Sessions|会话)$/u })
    await menu.waitFor()
    assert.equal(await menu.getByRole('menuitemradio').count(), 2)
    titles.push(await menu.locator('.bt-smenu-title').allTextContents())
    if (view === owner.page) await view.keyboard.press('Escape')
    else await menu.getByRole('menuitemradio', { checked: false }).click()
  }
  assert.deepEqual(titles[1], titles[0], 'owner and paired menus list the same two conversations')
  await remote.locator(`[data-session-id="${firstSession}"]`).getByText(earlierMessage, { exact: true }).waitFor()
  await until(async () => (await owner.bot('state')).bots.find(bot => bot.id === worker.id)?.sessionId === firstSession,
    'the paired session selector reopened the target conversation')
  assert.equal(await remote.getByRole('link', { name: 'Read the report' }).count(), 0, 'switching parts isolates their transcripts')

  const title = 'Target release checklist ' + randomUUID()
  const boardButton = view => view.locator('.gb-workspace-actions').getByRole('button', { name: /^(Work board|工作看板)$/u })
  await boardButton(page).click()
  const card = await createRemoteWorkItem(remote, title)
  const id = await card.getAttribute('data-work-id')
  const target = await owner.bot('board-item', { id })
  assert.equal((target.item ?? target).title, title, 'the paired workbench created the card on the target')
  await page.getByRole('button', { name: /^(This device|本机)$/u }).click()
  await remote.waitFor({ state: 'hidden' })
  await page.locator('[data-chat-flow]').waitFor()
  assert.equal(await page.locator(`[data-bot-id="${worker.id}"]`).count(), 0, 'the target Bot is absent from the controller roster')
  await boardButton(page).click()
  await page.locator('.wb-shell .wb-head').waitFor()
  assert.equal(await page.locator('.wb-card').filter({ hasText: title }).count(), 0, 'the controller board is independent')
}
