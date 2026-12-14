import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ConversationTools } from '../../src/client/team-ui/header.js'
import { conversationToolBindings } from '../../src/client/conversation-tools.js'
import { SHELL_CSS } from '../../src/client/team-ui/styles.js'
import { RemoteTeamSidebar } from '../../src/client/team-ui/sidebar.js'
import { WorkBoardShortcut, WorkspaceActionDock, WorkspaceActions } from '../../src/client/workspace-actions.js'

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

test('RemoteTeamSidebar renders the scoped roster with the shared tiles, rows, and dock', () => {
  const html = renderToStaticMarkup(React.createElement(RemoteTeamSidebar, {
    state: {
      mainBotId: 'main',
      bots: [{ id: 'main', name: 'Main' }, { id: 'worker', name: 'Worker' }],
      rooms: [{ id: 'room', name: 'Group' }],
    },
    selected: 'room/room',
    onSelect: () => {},
    dock: React.createElement(WorkspaceActionDock, null,
      React.createElement(WorkBoardShortcut, { active: false, onClick: () => {} })),
  }))
  assert.match(html, /class="bt-tile"[^>]+data-bot-id="main"/)
  assert.match(html, /class="bt-row"[^>]+data-bot-id="worker"/)
  assert.match(html, /class="bt-row"[^>]+aria-current="page"[^>]+data-room-id="room"/)
  assert.match(html, /class="bt-side-dock"><nav class="gb-workspace-actions"/)
})

test('paired conversations use the standard toolbar order and bind only permitted actions', () => {
  const bot = { id: 'b', name: 'Builder', private: true, model: 'local-codex-cli/default', engine: 'local-codex-cli', nativeAgent: 'local-codex-cli',
    conversations: [{ id: 'b', head: 'b', parts: ['b'] }, { id: 'older', head: 'older', parts: ['older'] }] }
  const props = { bot, sessionId: 'b', engine: bot.engine, roster: { computer: { perBot: true, provider: { state: 'ready' } } }, useSessions: select => select({ byId: {} }) }
  const reason = 'Available directly on the target computer.'
  const render = (disabledReason, device) => renderToStaticMarkup(React.createElement(ConversationTools, {
    ...props, disabledReason, device, actions: { godbot: conversationToolBindings(null, { computerDisabled: disabledReason, nativeDisabled: disabledReason, browserDisabled: disabledReason }) },
  }))
  const labels = html => [...html.matchAll(/<button[^>]*aria-label="([^"]+)"/g)].map(match => match[1])
  const local = render()
  const paired = render(reason, React.createElement('button', { 'aria-label': 'Target desktop' }))
  assert.equal(labels(local).length, 6)
  assert.deepEqual(labels(paired), [...labels(local), 'Target desktop'])
  assert.doesNotMatch(local, / disabled=""/)
  assert.equal((paired.match(/ disabled=""/g) ?? []).length, 5, 'session switch and target desktop remain usable')
})
