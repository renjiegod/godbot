import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PageLoadingTransition } from '../../src/client/team-ui/loading-transition.js'
import { createStandaloneContext, createStoreHook } from '../src/shell/cordis-shim.js'
import { reconcileHistoryItems } from '../src/shell/session-helpers.js'
import { MarkdownText } from '../src/primitives.js'

test('PageLoadingTransition renders accessible boot, chat, panel, and inline variants', () => {
  const bootHtml = renderToStaticMarkup(h(PageLoadingTransition, {
    variant: 'boot',
    title: 'Godbot',
    label: '正在连接 Godbot…',
  }))
  assert.match(bootHtml, /data-loading-transition="boot"/)
  assert.match(bootHtml, /role="status"/)
  assert.match(bootHtml, /aria-busy="true"/)
  assert.match(bootHtml, /正在连接 Godbot…/)
  assert.match(bootHtml, /gb-lt-progress-bar/)

  const chatHtml = renderToStaticMarkup(h(PageLoadingTransition, {
    variant: 'chat',
    label: '正在读取会话内容…',
    delayMs: 90,
  }))
  assert.match(chatHtml, /class="gb-sv-status gb-lt-chat"/)
  assert.match(chatHtml, /data-loading-transition="chat"/)
  assert.match(chatHtml, /--gb-lt-delay:90ms/)
  assert.match(chatHtml, /gb-lt-chat-rows/)
  assert.match(chatHtml, /正在读取会话内容…/)

  const panelHtml = renderToStaticMarkup(h(PageLoadingTransition, {
    variant: 'panel',
    overlay: true,
    label: 'Loading…',
  }))
  assert.match(panelHtml, /data-loading-transition="panel"/)
  assert.match(panelHtml, /data-overlay=""/)
  assert.match(panelHtml, /gb-lt-panel-card/)

  const inlineHtml = renderToStaticMarkup(h(PageLoadingTransition, {
    variant: 'inline',
    label: 'Loading earlier messages…',
  }))
  assert.match(inlineHtml, /data-loading-transition="inline"/)
  assert.match(inlineHtml, /gb-lt-spinner/)
  assert.match(inlineHtml, /Loading earlier messages…/)
})

test('reconcileHistoryItems preserves object identity for unchanged rows and returns previous array when unchanged', () => {
  const u1 = { kind: 'user', historyPart: 'p1', seq: 1, text: 'hello', time: 100 }
  const b1 = { kind: 'bot', historyPart: 'p1', timelineId: 'p1:r1', text: 'first', time: 101 }
  const b2 = { kind: 'bot', historyPart: 'p1', timelineId: 'p1:r2', text: 'stream', live: true, time: 102 }
  const prev = [u1, b1, b2]

  // Exact structural copy returns the previous array reference (zero React state update).
  const identicalCopy = prev.map(row => ({ ...row }))
  assert.equal(reconcileHistoryItems(prev, identicalCopy), prev)

  // Streaming update to the tail preserves exact references for settled earlier rows.
  const nextStreaming = [
    { ...u1 },
    { ...b1 },
    { ...b2, text: 'streaming more text' },
  ]
  const reconciled = reconcileHistoryItems(prev, nextStreaming)
  assert.notEqual(reconciled, prev)
  assert.equal(reconciled[0], u1)
  assert.equal(reconciled[1], b1)
  assert.notEqual(reconciled[2], b2)
  assert.equal(reconciled[2].text, 'streaming more text')

  // Nested metadata updates (e.g. restart phase or files) are detected and replaced.
  const withMeta = [{ kind: 'turn-status', timelineId: 'ts1', status: 'interrupted', restart: { phase: 'waiting' } }]
  const updatedMeta = [{ kind: 'turn-status', timelineId: 'ts1', status: 'interrupted', restart: { phase: 'resumed', turn: 5 } }]
  const metaOut = reconcileHistoryItems(withMeta, updatedMeta)
  assert.notEqual(metaOut, withMeta)
  assert.equal(metaOut[0].restart.phase, 'resumed')
})

test('createStandaloneContext skips redundant store notifications on unchanged snapshot syncs and caches store hooks', () => {
  const ctx = createStandaloneContext({ connection: { rpc: { call: async () => ({ ok: true, value: null }) } } })
  const bots = [{ id: 'b1', sessionId: 's1', createdAt: 100 }]
  const rooms = [{ id: 'r1', sessionId: 'r1', createdAt: 200 }]
  const activity = { s1: 5000 }

  ctx.sessions.syncFromSnapshot(bots, rooms, activity)
  let listNotifications = 0
  let statusNotifications = 0
  const unsubList = ctx.sessions.list.subscribe(() => { listNotifications += 1 })
  const unsubStatus = ctx.sessions.statusMap.subscribe(() => { statusNotifications += 1 })
  try {
    // Re-syncing identical data must emit zero store updates.
    ctx.sessions.syncFromSnapshot(bots, rooms, activity)
    assert.equal(listNotifications, 0)
    assert.equal(statusNotifications, 0)

    // Updating session meta with identical values emits zero updates.
    ctx.sessions.updateSessionMeta('s1', { updatedAt: 5000 })
    assert.equal(listNotifications, 0)

    // Real change emits exactly once.
    ctx.sessions.syncFromSnapshot(bots, rooms, { s1: 6000 })
    assert.equal(listNotifications, 1)
    assert.equal(statusNotifications, 0)
  } finally {
    unsubList()
    unsubStatus()
    ctx.dispose()
  }

  // createStoreHook caches hook identity per store so React.memo downstream is preserved.
  const hookA = createStoreHook(ctx.sessions.list)
  const hookB = createStoreHook(ctx.sessions.list)
  assert.equal(hookA, hookB)
})

test('MarkdownText caches settled markdown parsing and renders streaming updates accurately', () => {
  const settled1 = renderToStaticMarkup(h(MarkdownText, { text: '# Title\n\nHello **world** `code`' }))
  const settled2 = renderToStaticMarkup(h(MarkdownText, { text: '# Title\n\nHello **world** `code`' }))
  assert.equal(settled1, settled2)
  assert.match(settled1, /<h1>Title<\/h1>/)
  assert.match(settled1, /<strong>world<\/strong>/)

  const streaming = renderToStaticMarkup(h(MarkdownText, { text: 'Streaming **chunk', streaming: true }))
  assert.match(streaming, /data-streaming=""/)
  assert.match(streaming, /Streaming/)
})
