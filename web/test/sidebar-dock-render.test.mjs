import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SHELL_CSS } from '../../src/client/team-ui/styles.js'
import { WorkspaceActions } from '../../src/client/workspace-actions.js'

test('SHELL_CSS exports unified button classes and bottom dock styling', () => {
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
    assert.ok(SHELL_CSS.includes(selector), `SHELL_CSS missing ${selector}`)
  }
  assert.match(SHELL_CSS, /body\s*\{[\s\S]*--bt-btn-r-sm:\s*8px;/)
  assert.match(SHELL_CSS, /body\[data-ds-dark-theme\]\s*\{[\s\S]*--bt-btn-fill:/)
})

test('WorkspaceActions omits 返回 dsh when onBack is absent and renders dock tools', () => {
  const html = renderToStaticMarkup(React.createElement(WorkspaceActions, {
    wide: true,
    onRemoteComputers: () => {},
    onInbox: () => {},
    onWorkBoard: () => {},
    onAutomation: () => {},
  }))

  assert.doesNotMatch(html, /返回 dsh/)
  assert.match(html, /gb-workspace-actions/)
  const matches = html.match(/class="gb-workspace-action\b/g) ?? []
  // Automation, Remote Access, Inbox, Work board
  assert.equal(matches.length, 4)
  assert.match(html, /aria-label="Remote Access"|aria-label="远程访问"/)
  assert.match(html, /aria-label="Work board"|aria-label="工作台"/)
  assert.match(html, /aria-label="Automation"|aria-label="自动化"/)
})

test('WorkspaceActions includes 返回 dsh in DSH embedded mode when onBack is passed', () => {
  const html = renderToStaticMarkup(React.createElement(WorkspaceActions, {
    wide: true,
    onRemoteComputers: () => {},
    onInbox: () => {},
    onWorkBoard: () => {},
    onAutomation: () => {},
    onBack: () => {},
  }))

  assert.match(html, /aria-label="返回 dsh"/)
  const matches = html.match(/class="gb-workspace-action\b/g) ?? []
  assert.equal(matches.length, 5)
})
