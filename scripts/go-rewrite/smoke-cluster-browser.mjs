import assert from 'node:assert/strict'
import { createRemoteWorkItem } from '../../test/e2e/remote-work-item.mjs'
import { chromium } from 'playwright-core'
import { existsSync } from 'node:fs'
import { mkdir, readFile } from 'node:fs/promises'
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
  await remote.waitFor()
  await picker.waitFor({ state: 'hidden' })
  assert.ok(await remote.evaluate(element =>
    element.matches('.gb_frame') && !element.closest('dialog, [role="dialog"]') &&
    element.querySelector(':scope > main.gb_centerCol > header.gb_header') !== null),
  'the remote workbench must use the shared standalone frame outside any dialog')
  assert.ok(await remote.evaluate(element => {
    const sidebar = document.querySelector('.bt-leftcol')
    const center = element.querySelector('.gb_centerCol')
    return sidebar && center.getBoundingClientRect().left >= sidebar.getBoundingClientRect().right - 1
  }), 'the shared center column must not sit underneath the sidebar')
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

  async function createRemoteCard(controller, title, firstPeerId, secondInvitation) {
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
      const firstPeer = workbenches.getByRole('button', { name: /^Open workbench:/ })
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
      await workbenches.getByText('Pair another workbench', { exact: true }).click()
      const invitation = field(workbenches, 'Workbench invitation')
      await invitation.waitFor()
      await invitation.fill(secondInvitation).catch(() => { throw Error('Could not fill the remote workbench invitation') })
      await button(picker, 'Check invitation').click()
      await button(picker, 'Confirm pairing').click()
      await expectActiveWorkbench(page, picker)
      const switcher = select(page, 'Switch workbench')
      await switcher.waitFor()
      assert.notEqual(await switcher.inputValue(), firstPeerId)
      await button(page, 'Work board').click()
      await remote.locator('.wb-shell .wb-empty-state').waitFor()

      await switcher.selectOption(firstPeerId)
      await expectActiveWorkbench(page, picker)
      await remote.locator('[data-chat-flow]').waitFor()
      assert.equal(await switcher.inputValue(), firstPeerId)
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
      console.log('PASS desktop shared chat and board, second pairing, isolated work items, and local conversation layout after Return')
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
      console.log(`PASS paired workbench shows live ${kind} activity and clears it when the target reply arrives`)
    } catch (error) {
      await capture(page, `remote-running-${kind}-failure`).catch(() => {})
      throw error
    } finally {
      await page.context().close()
    }
  }

  async function verifyWorkbenchTerminal(controller, target) {
    const source = await open(controller, 1440)
    const picker = dialog(source, 'Remote Access')
    const owner = await open(target, 390)
    try {
      const ownerWorkbench = dialog(owner, 'Remote Access')
      const workbenches = ownerWorkbench.locator('.gb-wb-saved')
      const tools = ownerWorkbench.locator('.gb-wb-actions')
      await workbenches.getByRole('button', { name: /^Open workbench:/ }).waitFor()
      await tools.getByText('Access to this workbench', { exact: true }).waitFor()
      await button(tools, 'Standalone devices').waitFor()
      await button(tools, 'Worker cluster').waitFor()
      await assertDialogFits(ownerWorkbench, 'Remote Access must fit a 390px viewport')
      await capture(owner, 'narrow-remote-access')
      const pairing = workbenches.getByText('Pair another workbench', { exact: true })
      await pairing.click()
      await field(workbenches, 'Workbench invitation').waitFor()
      await assertDialogFits(ownerWorkbench, 'Expanded workbench pairing must fit a 390px viewport')
      await pairing.click()
      await tools.getByText('Terminal & desktop on this device', { exact: true }).click()
      const enable = button(tools, 'Accept session requests from paired workbenches')
      await enable.click()
      await button(ownerWorkbench, 'Stop accepting session requests').waitFor()
      await assertDialogFits(ownerWorkbench, 'Expanded session controls must fit a 390px viewport')
      await picker.getByRole('button', { name: /^Open workbench:/ }).click()
      const remote = await expectActiveWorkbench(source, picker)
      await button(source, 'Work board').click()
      await button(source, 'Terminal & desktop').click()
      const session = dialog(source, 'Terminal & desktop')
      assert.equal(await button(session, 'Pair device').count(), 0)
      await button(session, 'Open terminal').click()
      await button(source.getByRole('alertdialog'), 'Continue').click()
      await session.getByText(/^Waiting for approval on /).waitFor()
      await button(ownerWorkbench, 'Approve session').click()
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
      await ownerWorkbench.getByText('No remote sessions', { exact: true }).waitFor()
      console.log('PASS selected workbench opens a real approved PTY using its existing pairing and returns to its board')
    } finally {
      await source.context().close()
      await owner.context().close()
    }
  }

  async function verifyWorkbenchDesktop(controller, target) {
    const source = await open(controller, 1440)
    const owner = await open(target, 390)
    try {
    const picker = dialog(source, 'Remote Access')
      const ownerWorkbench = dialog(owner, 'Remote Access')
      await ownerWorkbench.getByText('Terminal & desktop on this device', { exact: true }).click()
      await button(ownerWorkbench, 'Stop accepting session requests').waitFor()
      await picker.getByRole('button', { name: /^Open workbench:/ }).click()
      const remote = await expectActiveWorkbench(source, picker)
      await button(source, 'Terminal & desktop').click()
      const session = dialog(source, 'Terminal & desktop')
      await button(session, 'View desktop').click()
      await session.getByText(/^Waiting for approval on /).waitFor()
      const image = session.getByRole('img', { name: 'Remote desktop' })
      assert.equal(await image.count(), 0, 'a pending request must not show a frame')
      await button(ownerWorkbench, 'Share primary display').click()
      await session.getByText('Live desktop', { exact: true }).waitFor()
      assert.ok(await image.evaluate(node => node.naturalWidth > 0 && node.naturalHeight > 0))
      await session.getByText('View only', { exact: true }).waitFor()
      await button(session, 'Request control').click()
      await button(ownerWorkbench, 'Deny control').click()
      await session.getByText('Control declined on the computer. You can keep viewing.', { exact: true }).waitFor()
      await button(session, 'Request control').click()
      await button(ownerWorkbench, 'Approve keyboard and pointer').click()
      await session.getByText('You have control', { exact: true }).waitFor()
      await button(ownerWorkbench, 'Revoke control').click()
      await session.getByText('View only', { exact: true }).waitFor()
      await button(ownerWorkbench, 'Disconnect').click()
      await image.waitFor({ state: 'detached' })
      await ownerWorkbench.getByText('No remote sessions', { exact: true }).waitFor()
      console.log('PASS existing workbench pairing, rendered desktop frames, separate control consent and revocation, and owner disconnect')
    } finally {
      await source.context().close()
      await owner.context().close()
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

  return { createRemoteCard, verifyRunningConversation, verifyWorkbenchTerminal, verifyWorkbenchDesktop, clusterControls, verifyChineseAccess, close: () => browser.close() }
}
