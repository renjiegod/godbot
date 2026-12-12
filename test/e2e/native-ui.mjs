import assert from 'node:assert/strict'
import { parseWorkspaceHash } from '../../src/team/workspace-routes.js'
import { until } from './host.mjs'

const onSettingsRoute = page => !!parseWorkspaceHash(new URL(page.url()).hash).settings

export async function openFullTeam(host) {
  const { page } = host
  const leavingSettings = onSettingsRoute(page)
  await page.goto(host.url + '/#/godbot')
  await page.locator('.bt-head .bt-pill').waitFor()
  const settings = page.locator('button.bt-settings-close:visible')
  const { workspaceRuntime } = await host.snapshot()
  if (leavingSettings && workspaceRuntime.rawMode === 'standalone') await settings.waitFor({ state: 'hidden' })
  else if (await settings.count()) await settings.click()
  assert.equal(workspaceRuntime.mode, 'embedded')
  const state = await host.bot('state')
  assert.ok(state.mainBotId && state.bots.some(bot => bot.id === state.mainBotId), 'full team loaded its GodBot')
  return state.mainBotId
}

export async function openSettingsPage(host, name) {
  const { page } = host
  const nav = page.locator('.bt-settings-layer:not([data-leaving]) .bt-settings-nav')
  const launchers = page.locator('button.bt-account[aria-haspopup], button.bt-settings-trigger')
  const entry = await until(async () => {
    if (onSettingsRoute(page) || await nav.isVisible()) return { settings: true }
    return launchers.evaluateAll(buttons => {
      for (const [index, button] of buttons.entries()) {
        const box = button.getBoundingClientRect()
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        if (hit && button.contains(hit)) return { index, menu: button.getAttribute('aria-haspopup') === 'menu' }
      }
      return null
    })
  }, 'settings navigation or its workbench launcher')
  if (!entry.settings && !(await nav.isVisible())) {
    await launchers.nth(entry.index).click()
    if (entry.menu) await page.getByRole('menuitem', { name: /^(设置|Settings)$/u }).click()
  }
  await nav.getByRole('button', { name }).click()
}

export async function openTaskBoard(host) {
  await openSettingsPage(host, /^(任务板|Task board)$/u)
  const board = host.page.locator('.gb-task-settings')
  await board.getByText('分配任务', { exact: true }).waitFor()
  return board
}

export async function openBotChat(host, bot) {
  const { page } = host
  await page.locator(`[data-bot-id="${bot.id}"]`).click()
  await page.locator('.bt-head .bt-pill-name').filter({ hasText: bot.name }).waitFor()
}

export async function verifyModalTheme(dialog, themeSelector = 'body') {
  const appearance = await dialog.evaluate((node, selector) => {
    const theme = document.querySelector(selector)
    const sample = document.createElement('span')
    sample.style.cssText = 'display:none;background-color:var(--bt-card);color:var(--bt-ink)'
    theme.append(sample)
    const expected = getComputedStyle(sample)
    const actual = getComputedStyle(node)
    const result = {
      styledModal: node.matches('.gb-modal:modal'),
      foreground: actual.color,
      surface: actual.backgroundColor,
      expectedForeground: expected.color,
      expectedSurface: expected.backgroundColor,
      shadow: actual.boxShadow,
      scheme: actual.colorScheme,
    }
    sample.remove()
    return result
  }, themeSelector)
  assert.ok(appearance.styledModal, 'Godbot dialog uses the shared native modal')
  assert.equal(appearance.foreground, appearance.expectedForeground, 'dialog text follows the workspace theme')
  assert.equal(appearance.surface, appearance.expectedSurface, 'dialog background follows the workspace theme')
  assert.notEqual(appearance.shadow, 'none', 'dialog has elevated chrome')
  return { foreground: appearance.foreground, surface: appearance.surface, scheme: appearance.scheme }
}
