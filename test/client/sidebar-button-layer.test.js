import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { darkTokens, lightTokens, themeStyle } from '../../src/client/theme.js'

const LIGHT_TOKENS = [
  'btn-r-sm',
  'btn-r',
  'btn-r-lg',
  'btn-border',
  'btn-border-hover',
]

const COLOR_TOKENS = [
  'btn-fill',
  'btn-fill-hover',
  'btn-fill-active',
  'dock-bg',
]

test('lightTokens, darkTokens, and themeStyle define unified squircle button layer tokens', () => {
  for (const token of LIGHT_TOKENS) {
    assert.ok(token in lightTokens, `lightTokens missing ${token}`)
  }
  for (const token of COLOR_TOKENS) {
    assert.ok(token in lightTokens, `lightTokens missing ${token}`)
    assert.ok(token in darkTokens, `darkTokens missing ${token}`)
  }
  assert.equal(lightTokens['btn-r-sm'], '8px')
  assert.equal(lightTokens['btn-r'], '10px')
  assert.equal(lightTokens['btn-r-lg'], '12px')

  assert.equal(typeof themeStyle, 'string')
  for (const token of [...LIGHT_TOKENS, ...COLOR_TOKENS]) {
    assert.ok(themeStyle.includes(`--bt-${token}`), `themeStyle missing --bt-${token}`)
  }
})

test('styles.js includes shared button utility classes and bottom utility dock styles', () => {
  const stylesSrc = readFileSync(new URL('../../src/client/team-ui/styles.js', import.meta.url), 'utf8')
  for (const selector of [
    '.bt-btn',
    '.bt-btn-ghost',
    '.bt-btn-surface',
    '.bt-btn-primary',
    '.bt-btn-danger',
    '.bt-btn-icon',
    '.bt-side-dock',
    '.bt-leftcol-foot',
  ]) {
    assert.ok(stylesSrc.includes(selector), `styles.js missing ${selector}`)
  }
  assert.match(stylesSrc, /body\s*\{[\s\S]*--bt-btn-r-sm:\s*8px;/)
  assert.match(stylesSrc, /body\[data-ds-dark-theme\]\s*\{[\s\S]*--bt-btn-fill:/)
  assert.doesNotMatch(stylesSrc, /\.bt-account\{[^}]*border-radius:\s*50%/)
})

test('TeamSidebar places godbot navigation inside .bt-side-dock between .bt-list and .bt-leftcol-foot', () => {
  const src = readFileSync(new URL('../../src/client/team-ui/sidebar.js', import.meta.url), 'utf8')
  const footIdx = src.indexOf('const foot = h(')
  const listIdx = src.indexOf("className: 'bt-list'")
  const navIdx = src.indexOf('actions.godbot?.navigation?.(wideContent, roster, actions)')
  const dockIdx = src.indexOf("className: 'bt-side-dock'")

  assert.ok(footIdx !== -1 && listIdx !== -1 && navIdx !== -1 && dockIdx !== -1, 'expected sidebar landmarks missing')
  assert.ok(dockIdx > listIdx, '.bt-side-dock should appear after .bt-list')

  // Footer order keeps accountButton and PluginsButton before AccountLauncher in wide mode
  const footBlock = src.slice(footIdx, listIdx)
  const pluginsIdx = footBlock.indexOf('PluginsButton')
  const launcherIdx = footBlock.indexOf('AccountLauncher')
  assert.ok(pluginsIdx !== -1 && launcherIdx !== -1, 'wide foot controls missing')
  assert.ok(footBlock.indexOf('wideContent ? accountButton') < launcherIdx, 'Account should precede Settings launcher in wide footer')
  assert.ok(pluginsIdx < launcherIdx, 'PluginsButton should precede Settings launcher')

  // Wide sidebar children put dock directly before foot
  const dockAndAfter = src.slice(dockIdx, dockIdx + 220)
  assert.match(dockAndAfter, /className:\s*'bt-side-dock'[\s\S]*?dock[\s\S]*?,\s*foot\b/)
  assert.ok(navIdx !== -1, 'navigation hook preserved')
})

test('WorkspaceActions renders dock actions and only emits 返回 dsh when onBack is given', () => {
  const jsSrc = readFileSync(new URL('../../src/client/workspace-actions.js', import.meta.url), 'utf8')
  const cssSrc = readFileSync(new URL('../../src/client/workspace-actions.css', import.meta.url), 'utf8')

  assert.match(jsSrc, /onBack\s*\?\s*h\('button'/)
  assert.match(jsSrc, /'aria-label':\s*'返回 dsh'/)
  assert.match(cssSrc, /\.gb-workspace-actions\s*\{[\s\S]*border-radius:\s*var\(--bt-btn-r-lg,\s*12px\)/)
  assert.match(cssSrc, /\.gb-workspace-action\s*\{[\s\S]*border-radius:\s*var\(--bt-btn-r,\s*10px\)/)
})
