import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import manifest from '../package.json' with { type: 'json' }
import { openBrowser } from '../../test/e2e/host.mjs'

const webDir = fileURLToPath(new URL('..', import.meta.url))
const captureDir = process.env.GODBOT_CAPTURE_DIR || ''
if (captureDir) mkdirSync(captureDir, { recursive: true })

const { outputFiles: [fixture] } = await build({
  absWorkingDir: webDir,
  stdin: {
    resolveDir: webDir,
    contents: `
      import { createElement as h, useState } from 'react'
      import { flushSync } from 'react-dom'
      import { createRoot } from 'react-dom/client'
      import { ABOUT_CSS } from '../src/client/team-ui/about.js'
      import { installLocale } from '../src/client/team-ui/i18n.js'
      import { LeftColumn, SIDEBAR_CSS, UpdateNotice } from '../src/client/team-ui/sidebar.js'
      import { createSource } from '../src/client/team-ui/sources.js'
      import { SHELL_CSS } from '../src/client/team-ui/styles.js'
      import { themeCss } from '../src/client/team-ui/themes.js'
      import { workspaceTheme } from '../src/client/theme.js'
      import { createLocaleService, createStoreHook } from './src/shell/cordis-shim.js'

      const locale = createLocaleService()
      locale.setLanguage('zh')
      installLocale(locale)

      const style = document.createElement('style')
      style.textContent = [
        SHELL_CSS,
        SIDEBAR_CSS,
        ABOUT_CSS,
        themeCss(workspaceTheme),
        'html,body{margin:0;height:100%;background:var(--bt-main);color:var(--bt-ink);font-family:var(--bt-font)}',
        '.demo-main{margin-left:260px;padding:24px;min-height:100vh;box-sizing:border-box;color:var(--bt-ink-2);font-size:13px}',
        '.demo-bot{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;background:transparent;color:var(--bt-ink);font-size:13.5px}',
        '.demo-bot-tile{background:var(--bt-card);border:1px solid var(--bt-line);margin-bottom:4px;font-weight:600}',
        '.demo-ava{width:32px;height:32px;border-radius:50%;background:var(--bt-hover);flex:none}',
        '.demo-dock{padding:8px 4px 2px;border-top:.5px solid var(--bt-line);font-size:12px;color:var(--bt-ink-2)}',
      ].join('\\n')
      document.head.appendChild(style)
      document.body.setAttribute('data-ds-dark-theme', '')

      const longNotes = [
        '电脑与 Android 现在共用 Bot 详情。可在远程工作台查看和管理获授权的 Bot，同账号连接和邀请连接均可单独授权。Android 可从长按菜单或聊天工具打开详情，切换 Agent、管理权限、技能和工作目录，复制 Bot 或找回已隐藏的 Bot。连接旧版电脑时会提示升级。',
        '修复深色主题与窄侧边栏下的更新卡片挤压问题，并将完整更新说明移至侧边栏右侧详情浮层。',
      ].join('\\n')

      const updateSource = createSource({
        source: 'archive',
        available: true,
        phase: 'ready',
        mode: 'auto',
        current: '2.0.18',
        latest: '2.0.19',
        notes: longNotes,
        canRestartDsh: true,
        canInterruptRestart: true,
        restart: {
          work: [{ sessionId: 'main', bot: 'Godbot', kind: 'turns' }],
        },
      })
      const layoutSource = createSource({ mode: 'open', width: 260, dark: true })
      const useUpdate = createStoreHook(updateSource)
      const useLayout = createStoreHook(layoutSource)
      const actions = {
        installUpdate: async () => {},
        installDshUpdate: async () => {},
        restartDsh: async (...args) => { window.restarted = args },
        cancelDshRestart: async () => { window.cancelled = true },
        openAppUpdates: async () => {},
      }

      const bots = ['GodBot · Team Lead', 'godbot-Codex', 'godbot-gemini', '发布机器人', 'godbot营销推广交流群', 'godbot-内容营销大师', 'godbot-cc', 'fanshu-agy']

      function Fixture() {
        const layout = useLayout()
        const [dismissed, setDismissed] = useState(null)
        const wide = layout.mode !== 'rail'
        return h('div', null,
          h(LeftColumn, { mode: layout.mode, width: layout.width },
            h('div', { className: wide ? 'bt-side' : 'bt-side bt-rail' },
              wide
                ? h('div', { className: 'bt-side-top' }, h('span', { className: 'bt-brand' }, 'Godbot'))
                : h('div', { className: 'bt-rail-top' },
                    h(UpdateNotice, { wide: false, useUpdate, actions, dismissedUpdate: dismissed, dismissUpdate: setDismissed })),
              wide ? h(UpdateNotice, { wide: true, useUpdate, actions, dismissedUpdate: dismissed, dismissUpdate: setDismissed }) : null,
              h('div', { className: 'bt-list', role: 'region', 'aria-label': 'Bot 列表' },
                bots.map((name, i) => h('div', { key: name, className: i === 0 ? 'demo-bot demo-bot-tile' : 'demo-bot' },
                  h('span', { className: 'demo-ava' }),
                  wide ? h('span', null, name) : null))),
              wide ? h('div', { className: 'bt-side-dock demo-dock' }, '手机 Bot') : null)),
          h('main', { className: 'demo-main' }, '主对话区内容（用于验证更新浮层不遮挡左侧 Bot 列表）'))
      }

      createRoot(document.querySelector('#root')).render(h(Fixture))
      window.setUpdate = (next) => flushSync(() => updateSource.set(next))
      window.setLayout = (next) => flushSync(() => {
        if (next.dark === false) document.body.removeAttribute('data-ds-dark-theme')
        else if (next.dark === true) document.body.setAttribute('data-ds-dark-theme', '')
        layoutSource.set(prev => ({ ...prev, ...next }))
      })
      window.longNotes = longNotes
    `,
  },
  bundle: true,
  write: false,
  minify: true,
  conditions: ['godbot-standalone'],
  alias: Object.fromEntries(Object.keys(manifest.dependencies).map(name => [name, name])),
  loader: { '.css': 'text' },
  define: { 'process.env.NODE_ENV': '"production"' },
})

const { browser } = await openBrowser()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const url = 'http://127.0.0.1/update-notice-test'
  await page.route(url, route => route.fulfill({ contentType: 'text/html', body: '<div id="root"></div>' }))
  await page.goto(url)
  await page.addScriptTag({ content: fixture.text })

  const snap = async name => {
    if (!captureDir) return
    await page.evaluate(() => Promise.allSettled(document.getAnimations()
      .filter(a => a.effect?.getTiming().iterations !== Infinity).map(a => a.finished)))
    await page.screenshot({ path: join(captureDir, `${name}.png`) })
  }

  const leftCol = page.locator('.bt-leftcol')
  const banner = page.locator('.bt-update-banner')
  const notice = banner.locator('.bt-update-notice')
  const list = page.locator('.bt-list')
  await banner.waitFor()

  // 1. Busy auto-update state (the exact screenshot scenario): compact height, no internal scrollbar, no overlap with Bot list.
  const busyMetrics = await page.evaluate(() => {
    const b = document.querySelector('.bt-update-banner')
    const l = document.querySelector('.bt-list')
    const br = b.getBoundingClientRect()
    const lr = l.getBoundingClientRect()
    return {
      height: Math.round(br.height),
      bottom: Math.round(br.bottom),
      listTop: Math.round(lr.top),
      listHeight: Math.round(lr.height),
      hasInlineNotes: Boolean(b.querySelector('.bt-update-changes')),
      hasInlineWorkList: Boolean(b.querySelector('ul')),
      overflowY: b.scrollHeight > b.clientHeight + 1,
    }
  })
  assert.ok(busyMetrics.height <= 96, `busy banner should stay compact, got ${busyMetrics.height}px`)
  assert.ok(busyMetrics.bottom <= busyMetrics.listTop, 'banner must not overlap Bot list')
  assert.ok(busyMetrics.listHeight >= 600, `Bot list keeps ample space, got ${busyMetrics.listHeight}px`)
  assert.equal(busyMetrics.hasInlineNotes, false)
  assert.equal(busyMetrics.hasInlineWorkList, false)
  assert.equal(busyMetrics.overflowY, false)
  await snap('01-dark-busy-compact')

  // 2. Clicking the banner opens the details popover BESIDE the sidebar with full release notes and work breakdown.
  await notice.click()
  const dialog = page.getByRole('dialog', { name: 'Godbot 更新' })
  await dialog.waitFor()
  await dialog.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
  const notesItems = await dialog.getByRole('list', { name: '发布说明' }).getByRole('listitem').count()
  assert.equal(notesItems, 2)
  assert.equal(await dialog.getByRole('list', { name: '进行中' }).getByRole('listitem').count(), 1)
  const popGeom = await page.evaluate(() => {
    const col = document.querySelector('.bt-leftcol').getBoundingClientRect()
    const pop = document.querySelector('.bt-update-pop').getBoundingClientRect()
    return {
      colRight: Math.round(col.right),
      popLeft: Math.round(pop.left),
      popRight: Math.round(pop.right),
      popTop: Math.round(pop.top),
      popBottom: Math.round(pop.bottom),
      vw: window.innerWidth,
      vh: window.innerHeight,
    }
  })
  assert.ok(popGeom.popLeft >= popGeom.colRight + 6, `popover must sit beside sidebar without occluding it (${popGeom.popLeft} vs ${popGeom.colRight})`)
  assert.ok(popGeom.popRight <= popGeom.vw - 8, 'popover stays within right viewport edge')
  assert.ok(popGeom.popBottom <= popGeom.vh - 8, 'popover stays within bottom viewport edge')
  await snap('02-dark-popover-beside')

  // 3. Resizing sidebar while popover is open repositions popover without occlusion.
  await page.evaluate(() => window.setLayout({ width: 320 }))
  await page.waitForTimeout(50)
  const resizedGeom = await page.evaluate(() => ({
    colRight: Math.round(document.querySelector('.bt-leftcol').getBoundingClientRect().right),
    popLeft: Math.round(document.querySelector('.bt-update-pop').getBoundingClientRect().left),
  }))
  assert.ok(resizedGeom.popLeft >= resizedGeom.colRight + 6, 'popover tracks sidebar resize without overlap')

  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await page.evaluate(() => {
    document.activeElement?.blur()
    window.setLayout({ width: 260 })
  })

  // 4. Notify mode with multiple running tasks (2 buttons) + light theme.
  await page.evaluate(() => {
    window.setLayout({ dark: false })
    window.setUpdate({
      source: 'archive',
      available: true,
      phase: 'ready',
      mode: 'notify',
      current: '2.0.18',
      latest: '2.0.19',
      notes: window.longNotes,
      canRestartDsh: true,
      canInterruptRestart: true,
      restart: {
        work: [
          { sessionId: 'a', bot: 'Godbot', kind: 'turns', turn: 3 },
          { sessionId: 'b', bot: 'godbot-Codex', kind: 'background', count: 1 },
        ],
      },
    })
  })
  const notifyHeight = await banner.evaluate(el => Math.round(el.getBoundingClientRect().height))
  assert.ok(notifyHeight <= 112, `notify 2-button busy banner stays compact, got ${notifyHeight}px`)
  assert.equal(await banner.getByRole('button', { name: '任务结束后重启' }).count(), 1)
  assert.equal(await banner.getByRole('button', { name: '立即中断并重启' }).count(), 1)
  await snap('03-light-notify-multi-busy')

  // 5. Idle ready state (single primary restart button).
  await page.evaluate(() => {
    window.setUpdate({
      source: 'archive',
      available: true,
      phase: 'ready',
      mode: 'notify',
      current: '2.0.18',
      latest: '2.0.19',
      notes: window.longNotes,
      canRestartDsh: true,
      canInterruptRestart: true,
      restart: { work: [] },
    })
  })
  const idleHeight = await banner.evaluate(el => Math.round(el.getBoundingClientRect().height))
  assert.ok(idleHeight <= 84, `idle ready banner stays compact, got ${idleHeight}px`)
  await snap('04-light-idle-ready')

  // 6. Updated state (single dismissible row, ~36px).
  await page.evaluate(() => {
    window.setLayout({ dark: true })
    window.setUpdate({
      source: 'archive',
      available: false,
      phase: 'updated',
      current: '2.0.19',
      installed: '2.0.19',
      notes: window.longNotes,
      canRestartDsh: false,
    })
  })
  const updatedMetrics = await banner.evaluate(el => {
    const summary = el.querySelector('.bt-update-summary')
    return {
      height: Math.round(el.getBoundingClientRect().height),
      clipped: summary.scrollWidth > summary.clientWidth + 1,
    }
  })
  assert.ok(updatedMetrics.height <= 44, `updated banner should be a single sleek row, got ${updatedMetrics.height}px`)
  assert.equal(updatedMetrics.clipped, false, 'updated summary should fit cleanly beside dismiss button at default sidebar width')
  await snap('05-dark-updated-single-row')

  // 7. Narrow mobile viewport (390x844) in drawer mode: popover falls back cleanly inside viewport.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => {
    window.setLayout({ mode: 'drawer', width: 260, dark: true })
    window.setUpdate({
      source: 'archive',
      available: true,
      phase: 'ready',
      mode: 'auto',
      current: '2.0.18',
      latest: '2.0.19',
      notes: window.longNotes,
      canRestartDsh: true,
      canInterruptRestart: true,
      restart: { work: [{ sessionId: 'main', bot: 'Godbot', kind: 'turns' }] },
    })
  })
  await notice.click()
  await dialog.waitFor()
  await dialog.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
  const mobileGeom = await page.evaluate(() => {
    const pop = document.querySelector('.bt-update-pop').getBoundingClientRect()
    return { left: Math.round(pop.left), right: Math.round(pop.right), top: Math.round(pop.top), bottom: Math.round(pop.bottom) }
  })
  assert.ok(mobileGeom.left >= 8 && mobileGeom.right <= 382 && mobileGeom.bottom <= 836,
    `mobile drawer popover stays inside viewport: ${JSON.stringify(mobileGeom)}`)
  await snap('06-mobile-drawer-popover')

  // 8. Narrow mobile rail mode (390x844): popover sits cleanly beside rail inside viewport.
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await page.evaluate(() => window.setLayout({ mode: 'rail', width: 72, dark: true }))
  await page.locator('.bt-rail-top .bt-update').click()
  await dialog.waitFor()
  await dialog.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
  const railGeom = await page.evaluate(() => {
    const col = document.querySelector('.bt-leftcol').getBoundingClientRect()
    const pop = document.querySelector('.bt-update-pop').getBoundingClientRect()
    return { colRight: Math.round(col.right), left: Math.round(pop.left), right: Math.round(pop.right), bottom: Math.round(pop.bottom) }
  })
  assert.ok(railGeom.left >= railGeom.colRight + 6 && railGeom.right <= 382 && railGeom.bottom <= 836,
    `mobile rail popover sits beside rail inside viewport: ${JSON.stringify(railGeom)}`)
  await snap('07-mobile-rail-popover')

  assert.deepEqual(errors, [], 'no runtime page errors')
} finally {
  await browser.close()
}
