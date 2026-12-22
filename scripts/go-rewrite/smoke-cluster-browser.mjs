import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createRemoteWorkItem } from '../../test/e2e/remote-work-item.mjs'
import { chromium } from 'playwright-core'
import { existsSync } from 'node:fs'
import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const button = (view, name) => view.getByRole('button', { name, exact: true })
const field = (view, name) => view.getByLabel(name, { exact: true })
const select = (view, name) => view.getByRole('combobox', { name, exact: true })
const dialog = (page, name) => page.getByRole('dialog', { name, exact: true })
const workspace = page => page.locator('[data-godbot-remote-workbench]')
const screenshots = process.env.GODBOT_E2E_SCREENSHOTS

async function capture(page, name) {
  if (!screenshots) return
  await mkdir(screenshots, { recursive: true })
  await page.screenshot({ path: join(screenshots, name + '.png'), animations: 'disabled' })
}

async function assertDialogFits(dialog, message) {
  assert.ok(await dialog.evaluate(element => {
    const box = element.getBoundingClientRect()
    const body = element.querySelector('.gb-modal-body')
    return box.left >= 0 && box.right <= innerWidth && body.scrollWidth <= body.clientWidth
  }), message)
}

async function expectActiveWorkbench(page, picker) {
  const remote = workspace(page)
  await picker.waitFor({ state: 'hidden' })
  // The lazy workspace can suspend again while the selected conversation loads.
  await page.waitForFunction(() => {
    const frame = document.querySelector('[data-godbot-remote-workbench]')
    const center = frame?.querySelector(':scope > main.gb_centerCol')
    const sidebar = document.querySelector('.bt-leftcol')
    if (!center || !sidebar) return false
    const centerBox = center.getBoundingClientRect()
    const sidebarBox = sidebar.getBoundingClientRect()
    return centerBox.width > 0 && sidebarBox.width > 0 && centerBox.left >= sidebarBox.right - 1
  }, null, { timeout: 15000 })
  assert.ok(await remote.evaluate(element =>
    element.matches('.gb_frame') && !element.closest('dialog, [role="dialog"]') &&
    element.querySelector(':scope > main.gb_centerCol > header.gb_header') !== null),
  'the remote workbench must use the shared standalone frame outside any dialog')
  return remote
}

export async function startBrowser() {
  const bundled = chromium.executablePath()
  const executablePath = process.env.GODBOT_E2E_CHROMIUM || (existsSync(bundled) ? bundled : '')
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    headless: true, args: ['--no-proxy-server', '--proxy-bypass-list=*'],
  })

  async function open(host, width, locale = 'en-US') {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 900 }, locale,
      permissions: ['clipboard-read', 'clipboard-write'],
    })
    const separator = host.cookie.indexOf('=')
    await context.addCookies([{
      url: host.origin, name: host.cookie.slice(0, separator), value: host.cookie.slice(separator + 1), httpOnly: true,
    }])
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    await page.goto(host.origin + '/', { waitUntil: 'domcontentloaded' })
    const label = locale === 'zh-CN' ? '远程访问' : 'Remote Access'
    const launcher = button(page, label)
    await launcher.locator('svg').waitFor()
    assert.equal(await launcher.getAttribute('aria-label'), label)
    assert.equal((await launcher.innerText()).trim(), '', 'Remote Access should be icon-only at ' + width + 'px')
    await launcher.click()
    return page
  }

  async function verifyBotDetails(controller, target, peer) {
    const name = 'Workbench editor'
    const local = await controller.team('create-bot', { name })
    const folder = join(await realpath(target.home), '..', 'bot-folder')
    await mkdir(folder)
    const remote = await target.team('create-bot', { name })
    const skillDir = join(target.home, 'skills', 'bots', remote.id, 'detail-fixture')
    await mkdir(skillDir, { recursive: true })
    await writeFile(join(skillDir, 'SKILL.md'), '---\nname: detail-fixture\ndescription: Check this Bot only\n---\nFixture\n')
    const saved = async () => (await target.team('state')).bots.find(row => row.id === remote.id)
    const page = await open(controller, 1440)
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    const drawer = page.locator('aside.bt-panel')
    const openDrawer = async () => {
      await button(workspace(page), 'View conversation details').click()
      await field(drawer, 'Label').waitFor()
    }
    try {
      const picker = dialog(page, 'Remote Access')
      await button(picker, 'Open workbench: ' + peer.name).click()
      const frame = await expectActiveWorkbench(page, picker)
      const row = page.locator('.gb-wb-sidebar [data-bot-id="' + remote.id + '"]:visible').first()
      await row.click()
      await button(frame, 'View conversation details').filter({ hasText: name }).waitFor()
      await openDrawer()
      await button(drawer, 'Configure routing').waitFor()
      await button(drawer, 'Refresh skills').waitFor()
      await drawer.getByRole('tab', { name: 'Phone', exact: true }).waitFor()
      await capture(page, 'remote-bot-details')
      const { mainBotId: primary, bots } = await target.team('state')
      await page.locator('.gb-wb-sidebar [data-bot-id="' + primary + '"]:visible').first().click()
      await button(drawer, 'Rename ' + bots.find(bot => bot.id === primary).name).waitFor()
      await row.click()
      await button(drawer, 'Rename ' + name).waitFor()
      await button(drawer, 'Edit Bot avatar').click()
      await button(drawer, 'Moon').click()
      await drawer.locator('.bt-shape[aria-label="Moon"][aria-pressed="true"]').waitFor()
      await page.keyboard.press('Escape')
      await dialog(page, 'Avatar editor').waitFor({ state: 'hidden' })
      await button(drawer, 'Rename ' + name).click()
      await field(drawer, 'Bot name').fill('GodBot')
      await field(drawer, 'Bot name').press('Enter')
      await drawer.locator('.bt-drawer-error').waitFor()
      assert.equal((await saved()).name, name)
      await button(drawer, 'Rename ' + name).click()
      await field(drawer, 'Bot name').fill('Target editor')
      await field(drawer, 'Bot name').press('Enter')
      await button(drawer, 'Rename Target editor').waitFor()
      await drawer.locator('.bt-drawer-error').waitFor({ state: 'hidden' })
      await button(drawer, 'Work history').click()
      await drawer.locator('.bt-work-history').getByText('No results').waitFor()
      await button(drawer, 'Work history').click()
      await drawer.locator('.bt-model-inline .bt-model-trigger').first().click()
      const model = drawer.locator('[role="menuitemradio"][title="deepseek-official/deepseek-flash"]')
      await model.waitFor()
      await model.click()
      await drawer.locator('.bt-model-inline .bt-model-provider').first().waitFor()
      assert.equal((await saved()).model, 'deepseek-official/deepseek-flash')
      await drawer.getByRole('switch', { name: 'detail-fixture', exact: true }).click()
      await drawer.getByRole('switch', { name: 'detail-fixture', checked: false }).waitFor()
      assert.deepEqual((await saved()).disabledSkills, ['detail-fixture'])
      await drawer.locator('summary').filter({ hasText: '连接器工具' }).click()
      await drawer.getByText('尚未连接应用。').waitFor()
      await drawer.locator('summary').filter({ hasText: '连接器工具' }).click()
      await button(drawer, 'Working folder: Team workspace').click()
      await page.getByRole('menuitem', { name: 'Browse folders…' }).click()
      await page.locator('.bt-folder-here').waitFor()
      await page.getByRole('menuitem', { name: 'Up one level' }).click()
      await page.getByRole('menuitem', { name: 'bot-folder' }).click()
      await page.locator('.bt-folder-here').filter({ hasText: folder }).waitFor()
      await button(page, 'Use this folder').click()
      await drawer.getByText(folder, { exact: true }).waitFor()
      await button(drawer, 'Change').first().click()
      await drawer.locator('.bt-cli').filter({ hasText: 'Claude Code' }).waitFor()
      await button(drawer, 'Cancel').first().click()
      await button(drawer, "Manage Target editor's memory").click()
      const memory = dialog(page, "Target editor's memory")
      await memory.getByRole('combobox').selectOption('auto')
      await memory.locator('select:enabled option[value="auto"]:checked').waitFor({ state: 'attached' })
      await button(memory, 'Close memory').click()
      await button(drawer, 'View automations for this Bot').click()
      const schedules = dialog(page, 'Conversation schedules')
      await schedules.waitFor()
      await button(schedules, 'Close').click()
      await drawer.getByRole('switch', { name: 'Pin', exact: true }).click()
      await drawer.getByRole('switch', { name: 'Pin', checked: true }).waitFor()
      await button(drawer, 'More').click()
      await page.getByRole('menuitem', { name: 'Side chat', exact: true }).click()
      await field(drawer, 'Ask about the work so far').waitFor()
      await drawer.locator('.bt-ptab-bot').click()
      await field(drawer, 'Label').waitFor()
      await field(drawer, 'Label').fill('Remote owner')
      await field(drawer, 'Label').press('Enter')
      await page.waitForFunction(() => document.querySelector('.bt-drawer-role-input')?.value === 'Remote owner')
      await field(drawer, 'Instructions').fill('Work on the selected computer.')
      await field(drawer, 'Instructions').blur()
      await drawer.getByText('Work on the selected computer.', { exact: true }).waitFor()
      await button(drawer, 'Read only').click()
      await select(drawer, 'Godbot web search').selectOption('off')
      await drawer.locator('select[aria-label="Godbot web search"] option[value="off"]:checked').waitFor({ state: 'attached' })
      await button(drawer, 'Configure routing').click()
      await drawer.getByText('Agent profiles', { exact: true }).waitFor()
      await button(drawer, 'Cancel').first().click()
      await drawer.getByRole('tab', { name: 'Computer', exact: true }).click()
      await drawer.getByText('Manage system permissions and desktop control on ' + peer.name + '.', { exact: true }).waitFor()
      assert.equal(await button(drawer, 'Take over the computer').count(), 0)
      await select(drawer, 'Computer use level').waitFor()
      await drawer.getByRole('tab', { name: 'Phone', exact: true }).click()
      await select(drawer, 'Phone access level').waitFor()
      await drawer.getByRole('tab', { name: 'Details', exact: true }).click()
      const edited = await saved()
      assert.equal(edited.name, 'Target editor')
      assert.equal(edited.avatar.shape, 'moon')
      assert.equal(edited.memoryMode, 'auto')
      assert.equal(edited.pinned, true)
      assert.equal(edited.workDir, folder)
      assert.equal(edited.role, 'Remote owner')
      assert.equal(edited.instructions, 'Work on the selected computer.')
      assert.equal(edited.permission, 'read-only')
      assert.equal(edited.webSearchMode, 'off')
      const untouched = (await controller.team('state')).bots.find(row => row.id === local.id)
      assert.equal(untouched.name, name)
      assert.notEqual(untouched.role, edited.role)
      assert.notEqual(untouched.instructions, edited.instructions)
      assert.notEqual(untouched.webSearchMode, edited.webSearchMode)
      await page.keyboard.press('Escape')
      await drawer.waitFor({ state: 'hidden' })
      await row.click({ button: 'right' })
      await page.getByRole('menuitem', { name: 'Details', exact: true }).click()
      await field(drawer, 'Label').waitFor()
      assert.equal(await field(drawer, 'Label').inputValue(), edited.role)
      await target.team('update-bot', { id: remote.id, role: 'Changed on target' })
      await page.waitForFunction(() => document.querySelector('.bt-drawer-role-input')?.value === 'Changed on target')
      await page.setViewportSize({ width: 390, height: 844 })
      await page.locator('.bt-panel[data-overlay]').waitFor()
      await page.waitForFunction(() => document.querySelector('.bt-panel')?.getBoundingClientRect().width === innerWidth)
      await capture(page, 'remote-bot-details-narrow')
      await drawer.locator('.bt-ptab-close').click()
      await page.reload()
      await openDrawer()
      assert.equal(await field(drawer, 'Label').inputValue(), 'Changed on target')
      assert.equal(await select(drawer, 'Godbot web search').inputValue(), 'off')
      await drawer.getByRole('switch', { name: 'Main Bot', exact: true }).click()
      await drawer.getByRole('switch', { name: 'Main Bot', checked: true }).waitFor()
      assert.ok((await target.team('state')).mainBotIds.includes(remote.id))
      await drawer.getByRole('switch', { name: 'Main Bot', exact: true }).click()
      await drawer.getByRole('switch', { name: 'Main Bot', checked: false }).waitFor()
      await drawer.getByRole('switch', { name: 'Private', exact: true }).click()
      await drawer.getByRole('switch', { name: 'Private', checked: true }).waitFor()
      await drawer.getByRole('switch', { name: 'Private', exact: true }).click()
      await drawer.getByRole('switch', { name: 'Private', checked: false }).waitFor()
      const beforeCopy = (await target.team('state')).bots.map(bot => bot.id)
      await drawer.getByRole('button', { name: /^Duplicate/ }).click()
      await drawer.waitFor({ state: 'hidden' })
      const copy = (await target.team('state')).bots.find(bot => !beforeCopy.includes(bot.id))
      assert.ok(copy?.id && copy.id !== remote.id)
      await page.waitForURL(url => url.hash.includes(copy.id))
      await button(frame, 'View conversation details').filter({ hasText: copy.name }).waitFor()
      await openDrawer()
      await drawer.getByRole('button', { name: /^Delete Bot/ }).click()
      await drawer.getByRole('button', { name: /^Delete .*\?/ }).click()
      await drawer.waitFor({ state: 'hidden' })
      await page.waitForURL(url => !url.hash.includes(copy.id))
      assert.ok(!(await target.team('state')).bots.some(bot => bot.id === copy.id))
      await row.click()
      await button(frame, 'View conversation details').filter({ hasText: 'Target editor' }).waitFor()
      await openDrawer()
      await button(drawer, 'View Bot work').click()
      await page.waitForURL(url => url.hash.includes('owner=' + remote.id))
      await drawer.waitFor({ state: 'hidden' })
      assert.deepEqual(errors, [])
      console.log('PASS remote Bot drawer editing, host readback, isolation, sidebar, narrow layout and scoped board')
    } catch (error) {
      await capture(page, 'remote-bot-details-failed')
      if (errors.length) console.error('Bot drawer errors', errors)
      console.error('Visible errors', await page.getByRole('alert').allTextContents())
      throw error
    } finally { await page.context().close() }
  }

  async function createRemoteCard(controller, title, first, second) {
    const localBot = await controller.team('create-bot', { name: 'Local workbench fixture' })
    const page = await open(controller, 1440)
    try {
      const picker = dialog(page, 'Remote Access')
      const localRow = page.locator(`[data-bot-id="${localBot.id}"]:visible`).first()
      const localSelection = page.locator(`[data-bot-id="${localBot.id}"][aria-current="page"]:visible`).first()
      await button(picker, 'Close').click()
      await localRow.click()
      await localSelection.waitFor()
      await page.locator('[data-chat-flow]').waitFor()
      await capture(page, 'desktop-local-workbench')
      await button(page, 'Remote Access').click()
      const workbenches = picker.locator('.gb-wb-saved')
      const firstPeer = button(workbenches, 'Open workbench: ' + first.name)
      await firstPeer.waitFor()
      await capture(page, 'desktop-remote-access')
      await firstPeer.click()
      const remote = await expectActiveWorkbench(page, picker)
      await localSelection.waitFor({ state: 'hidden' })
      await remote.locator('[data-chat-flow]').waitFor()
      await remote.locator('[data-composer-card]').waitFor()
      await capture(page, 'desktop-remote-workbench')

      await button(page, 'Work board').click()
      const card = await createRemoteWorkItem(remote, title)
      await capture(page, 'desktop-remote-board')

      await button(page.locator('.gb-workspace-actions'), 'Remote Access').click()
      await button(workbenches, 'Open workbench: ' + second.name).click()
      await expectActiveWorkbench(page, picker)
      const switcher = select(page, 'Switch workbench')
      await switcher.waitFor()
      assert.equal(await switcher.inputValue(), second.id)
      await button(page, 'Work board').click()
      await remote.locator('.wb-shell .wb-empty-state').waitFor()

      await switcher.selectOption(first.id)
      await expectActiveWorkbench(page, picker)
      await remote.locator('[data-chat-flow]').waitFor()
      assert.equal(await switcher.inputValue(), first.id)
      await button(page, 'Work board').click()
      await card.waitFor()
      await button(page, 'This device').click()
      await remote.waitFor({ state: 'hidden' })
      await localSelection.waitFor()
      const composer = page.locator('[data-composer-card][data-writable]')
      await composer.getByRole('textbox').waitFor()
      await capture(page, 'desktop-local-workbench-return')
      const geometry = await composer.evaluate(card => {
        const editor = card.querySelector('.gb-cmp-box').getBoundingClientRect()
        const toolbar = card.querySelector('.gb-cmp-row').getBoundingClientRect()
        const send = card.querySelector('.gb-cmp-send').getBoundingClientRect()
        return {
          editorBottom: editor.bottom, toolbarTop: toolbar.top, editorRight: editor.right, sendRight: send.right,
          conversationLayout: document.body.hasAttribute('data-gb-conversation'),
        }
      })
      assert.ok(
        geometry.conversationLayout && geometry.editorBottom <= geometry.toolbarTop + 1 &&
          Math.abs(geometry.sendRight - geometry.editorRight) <= 1,
        'Returning to the local conversation must restore its layout and keep the editor above the toolbar: ' + JSON.stringify(geometry),
      )
      await button(page, 'Remote Access').waitFor()
      await button(page, 'Work board').click()
      await page.locator('.wb-shell:not([data-embedded]) .wb-head').waitFor()
      await capture(page, 'desktop-local-board')
      console.log('PASS desktop shared chat and board, switching between account workbenches, isolated work items, and local conversation layout after Return')
    } finally {
      await page.context().close()
    }
  }

  async function verifyRunningConversation(controller, { kind, name, sessionId, member, prompt, answer, complete }) {
    const page = await open(controller, kind === 'bot' ? 1440 : 390)
    try {
      const picker = dialog(page, 'Remote Access')
      const remote = workspace(page)
      const sidebar = page.locator('.bt-leftcol .gb-wb-sidebar')
      const working = button(sidebar, `${name}, Working`)
      const conversation = remote.locator(`[data-session-id="${sessionId}"][data-session-kind="${kind}"]`)
      const activity = conversation.locator('[data-chat-activity]').getByRole('status')
      const openRunning = async () => {
        await picker.getByRole('button', { name: /^Open workbench:/ }).click()
        await expectActiveWorkbench(page, picker)
        await working.waitFor()
        await working.click()
        await conversation.getByText(prompt, { exact: true }).waitFor()
        await activity.waitFor()
      }
      await openRunning()
      if (kind === 'room') {
        await activity.getByText(member, { exact: true }).waitFor()
        assert.ok(await remote.locator('.bt-pill-name').filter({ hasText: name }).evaluate(heading =>
          heading.scrollWidth <= heading.clientWidth), 'the chat title should remain readable at 390px')
        await capture(page, 'narrow-remote-running-group')
        await button(page, 'This device').click()
        await remote.waitFor({ state: 'hidden' })
        assert.equal(await page.getByText(prompt, { exact: true }).count(), 0, 'remote activity must disappear on the local workbench')
        await button(page, 'Remote Access').click()
        await openRunning()
      } else {
        await capture(page, 'desktop-remote-running-turn')
        await page.setViewportSize({ width: 390, height: 844 })
        await page.locator('.bt-leftcol[data-left="rail"] .gb-wb-sidebar').waitFor()
        await working.waitFor()
        await activity.waitFor()
        await capture(page, 'narrow-remote-running-turn')
      }

      complete()
      await conversation.getByText(answer, { exact: true }).waitFor()
      await activity.waitFor({ state: 'hidden' })
      await working.waitFor({ state: 'hidden' })
      await button(sidebar, name).waitFor()
      if (kind === 'room') {
        await button(remote, 'Search this group').click()
        const search = dialog(page, 'Search this group')
        await field(search, 'Search this group').fill(prompt)
        await search.locator('.bt-gs-row').filter({ hasText: prompt }).click()
        await search.locator('.bt-gs-full').filter({ hasText: prompt }).waitFor()
        await search.locator('.bt-gs-context').filter({ hasText: answer }).waitFor()
        await capture(page, 'narrow-remote-group-search')
        await page.keyboard.press('Escape')
        await search.waitFor({ state: 'hidden' })
        console.log('PASS narrow group search shows a message and its context from the paired host')
      }
      console.log(`PASS paired workbench shows live ${kind} activity and clears it when the target reply arrives`)
    } catch (error) {
      await capture(page, `remote-running-${kind}-failure`).catch(() => {})
      throw error
    } finally {
      await page.context().close()
    }
  }

  async function verifyNarrowNative(page, controller, target, peerId, request) {
    await page.setViewportSize({ width: 390, height: 844 })
    await target.machineHost({ action: 'workbench-enable' })
    const owner = await open(target, 390)
    try {
      const access = dialog(owner, 'Remote Access')
      await access.getByText('Terminal & desktop on this device', { exact: true }).click()
      await button(workspace(page), '原生 Agent').click()
      await page.getByRole('menuitem', { name: '原生对话', exact: true }).click()
      const item = access.locator('.gb-wb-host-item').filter({ hasText: 'Native terminal' })
      await button(item, 'Approve session').waitFor()
      await assertDialogFits(access, 'Target approval must fit a 390px viewport')
      assert.equal((await target.terminalStatus(request)).active, false)
      await item.scrollIntoViewIfNeeded()
      await capture(owner, 'narrow-target-approval')
      await button(item, 'Approve session').click()
      const panel = page.locator('.gb-terminal-panel[data-phase="live"]')
      await panel.locator('[data-native-output]').filter({ hasText: 'Native folder accepted' }).waitFor()
      const [session] = await target.machineHost({ action: 'workbench-sessions' })
      assert.equal(session.mode, 'native')
      await assert.rejects(controller.workbench({ action: 'machine', id: peerId, viewId: randomUUID(),
        method: 'session.renew', payload: { sessionId: session.sessionId } }), /Unknown session/)
      await capture(page, 'narrow-remote-native-conversation')
      await button(panel, '原生终端').click()
      const close = button(panel, '关闭远程原生 Agent')
      await close.click()
      await button(panel, '继续使用').click()
      assert.equal((await target.terminalStatus(request)).active, true)
      const input = panel.locator('.xterm-helper-textarea')
      await input.pressSequentially('continued')
      await input.press('Enter')
      await panel.locator('.xterm-rows').filter({ hasText: 'Fixture reply: continued' }).waitFor()
      await close.click()
      await capture(page, 'narrow-remote-native-handback')
      await button(panel, '结束并交还').click()
      await page.locator('.gb-terminal-panel').waitFor({ state: 'hidden' })
      await access.getByText('No remote sessions', { exact: true }).waitFor()
      assert.equal((await target.terminalStatus(request)).active, false)
      await button(access, 'Enable unattended access').click()
      await access.getByText('Unattended access is on', { exact: true }).waitFor()
      console.log('PASS narrow native chat, explicit target approval, page isolation, cancel close, continue in terminal, and handback')
    } finally {
      await owner.context().close()
    }
  }

  async function verifyAgentTools(controller, target, { peerId, botId, sessionId, prompt, usage }) {
    const page = await open(controller, 390)
    const request = { botId, sessionId }
    try {
      const picker = dialog(page, 'Remote Access')
      await picker.getByRole('button', { name: /^Open workbench:/ }).click()
      const remote = await expectActiveWorkbench(page, picker)
      await page.locator(`.gb-wb-sidebar [data-bot-id="${botId}"]`).click()
      await remote.locator(`[data-session-id="${sessionId}"]`).getByText(prompt, { exact: true }).waitFor()
      const tools = remote.locator('.gb-chat-tools')
      await tools.locator('.gb-usage-button').click()
      const view = page.locator(`[data-godbot-bot-usage="${botId}"]`)
      await view.locator('[data-bot-agent="local-claude-code"]').waitFor()
      const usageDialog = page.getByRole('dialog').filter({ has: view })
      await assertDialogFits(usageDialog, 'Bot usage must fit a 390px viewport')
      for (const period of ['week', 'today', 'month']) {
        await view.locator(`[data-usage-period="${period}"]`).click()
        const total = view.locator(`[data-bot-usage-total="${period}"]`)
        assert.equal(await total.innerText(), new Intl.NumberFormat('zh-CN').format(usage.totals[period].tokens) + ' token')
      }
      await view.locator('[data-usage-action="refresh"]').click()
      await view.locator('[data-usage-action="refresh"]:enabled').waitFor()
      assert.equal(await view.getByRole('alert').count(), 0)
      await capture(page, 'narrow-remote-bot-usage')
      await button(usageDialog, 'Close').click()
      await usageDialog.waitFor({ state: 'hidden' })
      console.log('PASS narrow toolbar shows and refreshes the selected target Bot’s measured usage for all three periods')

      await page.setViewportSize({ width: 1440, height: 900 })
      await button(tools, '原生 Agent').click()
      await page.getByRole('menuitem', { name: '原生终端', exact: true }).click()
      const panel = page.locator('.gb-terminal-panel[data-phase="live"]')
      await panel.locator('.xterm-rows').filter({ hasText: 'Native folder accepted' }).waitFor()
      assert.equal((await target.terminalStatus(request)).active, true)
      assert.equal((await controller.terminalStatus(request)).active, false)
      const keyboard = panel.locator('.xterm-helper-textarea')
      await keyboard.pressSequentially('from-terminal')
      await keyboard.press('Enter')
      await panel.locator('.xterm-rows').filter({ hasText: 'Fixture reply: from-terminal' }).waitFor()
      await capture(page, 'remote-native-terminal')
      await button(panel, '原生对话').click()
      await panel.locator('.gb-native-history').getByText(prompt, { exact: true }).waitFor()
      const output = panel.locator('[data-native-output]')
      await output.filter({ hasText: 'Fixture reply: from-terminal' }).waitFor()
      const composer = field(panel, '原生对话输入')
      await composer.fill('from-chat')
      await composer.press('Enter')
      await output.filter({ hasText: 'Fixture reply: from-chat' }).waitFor()
      await capture(page, 'remote-native-conversation')
      await button(panel, '交还聊天').click()
      await button(panel, '结束并交还').click()
      await page.locator('.gb-terminal-panel').waitFor({ state: 'hidden' })
      assert.equal((await target.terminalStatus(request)).active, false)
      console.log('PASS paired native terminal, bound Bot history, bidirectional PTY in both views, and handback on the target')

      await verifyNarrowNative(page, controller, target, peerId, request)
      await button(tools, '打开网页浏览器').click()
      const viewer = page.getByRole('dialog').filter({ has: field(page, '浏览器执行环境') })
      await field(viewer, '浏览器执行环境').selectOption('local')
      await button(viewer, '打开执行环境').click()
      const image = page.getByRole('img', { name: '实时浏览器画面' })
      await image.waitFor()
      await image.evaluate(node => node.decode())
      assert.equal((await target.browserStatus(request)).open, true)
      await button(page, '接管网页').click()
      await page.locator('.gb-browser-frame[data-controllable]').waitFor()
      // The target browser has a separate profile. Navigate it to the test
      // host's public login page without transferring any sign-in state.
      await field(page, '网页地址').fill(target.origin + '/')
      await button(page, '打开地址').click()
      await page.locator('.gb-browser-title').filter({ hasText: 'Godbot' }).waitFor()
      await image.evaluate(node => node.decode())
      await capture(page, 'remote-bot-browser')
      await button(page, '交还给 Bot').click()
      await button(page, '接管网页').waitFor()
      await button(page, '关闭执行环境').click()
      await image.waitFor({ state: 'hidden' })
      assert.equal((await target.browserStatus(request)).open, false)
      await button(viewer, '关闭面板').click()
      await viewer.waitFor({ state: 'hidden' })
      await button(page, 'This device').click()
      await remote.waitFor({ state: 'hidden' })
      assert.equal(await page.getByText(prompt, { exact: true }).count(), 0)
      console.log('PASS remote Bot browser opens an isolated Chromium, delivers frames, grants and releases control, and closes')
    } catch (error) {
      await capture(page, 'remote-bot-tools-failure').catch(() => {})
      throw error
    } finally {
      await page.context().close()
    }
  }

  async function verifyWorkbenchTerminal(controller, target) {
    const source = await open(controller, 1440)
    const picker = dialog(source, 'Remote Access')
    let owner = await open(target, 390)
    try {
      const ownerWorkbench = dialog(owner, 'Remote Access')
      const workbenches = ownerWorkbench.locator('.gb-wb-saved')
      const tools = ownerWorkbench.locator('.gb-wb-actions')
      await workbenches.getByRole('button', { name: /^Open workbench:/ }).waitFor()
      await button(tools, 'Standalone devices').waitFor()
      await button(tools, 'Worker cluster').waitFor()
      assert.equal(await ownerWorkbench.getByText('Pair another workbench', { exact: true }).count(), 0)
      assert.equal(await ownerWorkbench.getByText('Access to this workbench', { exact: true }).count(), 0)
      await assertDialogFits(ownerWorkbench, 'Remote Access must fit a 390px viewport')
      await capture(owner, 'narrow-remote-access')
      await tools.getByText('Terminal & desktop on this device', { exact: true }).click()
      await button(tools, 'Enable unattended access').click()
      await ownerWorkbench.getByText('Unattended access is on', { exact: true }).waitFor()
      await assertDialogFits(ownerWorkbench, 'Expanded session controls must fit a 390px viewport')
      await owner.context().close()
      await picker.getByRole('button', { name: /^Open workbench:/ }).click()
      await expectActiveWorkbench(source, picker)
      await button(source, 'Work board').click()
      await button(source, 'Terminal & desktop').click()
      const session = dialog(source, 'Terminal & desktop')
      assert.equal(await button(session, 'Pair device').count(), 0)
      await button(session, 'Open terminal').click()
      await button(source.getByRole('alertdialog'), 'Continue').click()
      const input = session.locator('.xterm-helper-textarea')
      await input.waitFor({ state: 'attached' })
      await source.waitForFunction(() => document.activeElement?.matches('.xterm-helper-textarea'))
      await source.keyboard.insertText("printf 'WORKBENCH_%s_OK\\n' 283")
      await source.keyboard.press('Enter')
      await session.getByText('WORKBENCH_283_OK', { exact: true }).waitFor()
      await capture(source, 'remote-workbench-terminal')
      await button(session, 'Back to Remote Workbench').click()
      await button(source.getByRole('alertdialog'), 'Continue').click()
      await session.waitFor({ state: 'hidden' })
      assert.equal(await button(source, 'Work board').getAttribute('aria-pressed'), 'true')
      owner = await open(target, 390)
      const reopened = dialog(owner, 'Remote Access')
      await reopened.getByText('Terminal & desktop on this device', { exact: true }).click()
      await reopened.getByText('No remote sessions', { exact: true }).waitFor()
      console.log('PASS account workbench opens a real PTY with the target browser closed and returns to its board')
    } finally {
      await source.context().close()
      await owner.context().close()
    }
  }

  async function verifyWorkbenchDesktop(controller, target) {
    const source = await open(controller, 1440)
    let owner
    try {
      const picker = dialog(source, 'Remote Access')
      await picker.getByRole('button', { name: /^Open workbench:/ }).click()
      await expectActiveWorkbench(source, picker)
      await button(source, 'Terminal & desktop').click()
      const session = dialog(source, 'Terminal & desktop')
      await button(session, 'View desktop').click()
      const image = session.getByRole('img', { name: 'Remote desktop' })
      await session.getByText('Live desktop', { exact: true }).waitFor()
      assert.ok(await image.evaluate(node => node.naturalWidth > 0 && node.naturalHeight > 0))
      await session.getByText('View only', { exact: true }).waitFor()
      await button(session, 'Request control').click()
      await session.getByText('You have control', { exact: true }).waitFor()
      owner = await open(target, 390)
      const ownerWorkbench = dialog(owner, 'Remote Access')
      await ownerWorkbench.getByText('Terminal & desktop on this device', { exact: true }).click()
      await button(ownerWorkbench, 'Revoke control').click()
      await session.getByText('View only', { exact: true }).waitFor()
      await button(ownerWorkbench, 'Turn off unattended access').click()
      await image.waitFor({ state: 'detached' })
      await button(ownerWorkbench, 'Enable unattended access').waitFor()
      console.log('PASS account workbench opens desktop frames and control with the target browser closed, and the target can revoke control and turn access off')
    } finally {
      await source.context().close()
      await owner?.context().close()
    }
  }

  async function clusterControls(coordinator) {
    const page = await open(coordinator, 390)
    const picker = dialog(page, 'Remote Access')
    await button(picker, 'Worker cluster').click()
    const cluster = dialog(page, 'Worker cluster')
    await button(cluster, 'Back to Remote Access').click()
    await button(picker, 'Worker cluster').click()
    const checkWidth = () => assertDialogFits(cluster, 'Worker cluster must fit a 390px viewport')
    async function invite(relay) {
      await button(cluster, 'Workers').click()
      const add = button(cluster, 'Add worker')
      if (!await field(cluster, 'Relay address').isVisible()) await add.click()
      await field(cluster, 'Relay address').fill(relay)
      await button(cluster, 'Create invitation').click()
      await button(cluster, 'Copy invitation').click()
      await button(cluster, 'Copied').waitFor()
      const invitation = await page.evaluate(() => navigator.clipboard.readText())
      assert.ok(invitation.startsWith('godbot'), 'clipboard must contain a worker invitation')
      await checkWidth()
      return invitation
    }
    async function grant(name, capability) {
      const worker = cluster.getByRole('article').filter({ has: page.getByText(name, { exact: true }) })
      await button(worker, 'Grant access').click()
      await field(cluster, 'Allowed local actions').fill(capability)
      await button(cluster, 'Save grant').click()
      await button(worker, 'Manage access').waitFor()
    }
    async function queue({ title, parentId, criteria, capability, workerId }) {
      await button(cluster, 'Dispatch').click()
      await field(cluster, 'New card title').fill(title)
      await field(cluster, 'Parent card ID (optional)').fill(parentId)
      await field(cluster, 'Acceptance criteria').fill(criteria)
      await select(cluster, 'Local action').selectOption(capability)
      await select(cluster, 'Worker').selectOption(workerId)
      await checkWidth()
      const [response] = await Promise.all([
        page.waitForResponse(res => res.url().endsWith('/api/godbot/clusterManage') &&
          res.request().postDataJSON()?.request?.action === 'queue'),
        button(cluster, 'Queue task').click(),
      ])
      const reply = await response.json()
      assert.equal(reply.ok, true, reply.error?.message)
      await cluster.getByRole('link', { name: new RegExp(title + '$') }).waitFor()
      return reply.value
    }
    async function verifyResults(jobs) {
      await button(cluster, 'Jobs').click()
      await cluster.getByRole('button', { name: 'Download result.txt', exact: true }).nth(jobs.length - 1).waitFor()
      assert.equal(await cluster.getByRole('button', { name: 'Download result.txt', exact: true }).count(), jobs.length)
      await checkWidth()
      await capture(page, 'narrow-cluster-jobs')
      const [download] = await Promise.all([
        page.waitForEvent('download'), button(cluster, 'Download result.txt').first().click(),
      ])
      assert.equal(download.suggestedFilename(), 'result.txt')
      assert.equal(await readFile(await download.path(), 'utf8'), 'fixture passed\n')
      console.log('PASS narrow cluster controls, clipboard invitation, worker grants, queue and artifact download')
    }
    async function verifyCardDispatch(cardId) {
      await button(cluster, 'Close').click()
      await page.goto(coordinator.origin + '/#/godbot/work/' + cardId)
      await button(dialog(page, 'Work item ' + cardId), 'Dispatch to worker').click()
      assert.equal(await field(cluster, 'Existing card ID').inputValue(), cardId)
      await checkWidth()
      await capture(page, 'narrow-card-dispatch')
      console.log('PASS narrow board card opens worker dispatch with the current card selected')
    }
    return { invite, grant, queue, verifyResults, verifyCardDispatch }
  }

  async function verifyChineseAccess(host, cardId) {
    const page = await open(host, 390, 'zh-CN')
    try {
      const picker = dialog(page, '远程访问')
      await assertDialogFits(picker, 'Chinese Remote Access must fit a 390px viewport')
      await picker.getByRole('button', { name: /^打开工作台/ }).first().click()
      const remote = await expectActiveWorkbench(page, picker)
      await capture(page, 'narrow-remote-workbench-zh')
      await button(page, '终端与桌面').click()
      const session = dialog(page, '终端与桌面')
      await button(session, '返回远程工作台').click()
      await session.waitFor({ state: 'hidden' })
      await button(page.locator('.gb-workspace-actions'), '远程访问').click()
      await button(picker, '工作节点').click()
      await button(dialog(page, '工作节点'), '关闭').click()
      await picker.waitFor({ state: 'hidden' })
      await button(page, '本机').click()
      await remote.waitFor({ state: 'hidden' })
      await page.goto(host.origin + '/#/godbot/work/' + cardId)
      await button(dialog(page, '工作项 ' + cardId), '派给节点').click()
      assert.equal(await field(dialog(page, '工作节点'), '已有卡号').inputValue(), cardId)
      await capture(page, 'narrow-card-dispatch-zh')
      console.log('PASS Chinese Remote Access navigation, terminal return, worker cluster, and dispatch labels')
    } finally {
      await page.context().close()
    }
  }

  return { createRemoteCard, verifyBotDetails, verifyRunningConversation, verifyAgentTools, verifyWorkbenchTerminal, verifyWorkbenchDesktop, clusterControls, verifyChineseAccess, close: () => browser.close() }
}
