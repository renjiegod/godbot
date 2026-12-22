import assert from 'node:assert/strict'
import { mkdtempSync, existsSync, readFileSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createClient } from '../../src/client/model.js'
import { renderChatRows } from '../../src/client/team-ui/cells.js'
import {
  callRpc,
  extractLoginToken,
  installReadOnlyNavigationBridge,
} from '../src/transport/http-client.js'
import {
  MarkdownText,
  fileExtension,
  fileSizeText,
  projectUserText,
} from '../src/primitives.js'
import { createStandaloneContext } from '../src/shell/cordis-shim.js'
import { readPairedPage, pairedExecutionClient } from '../src/shell/PairedSessionView.js'
import { renderRoomRows } from '../src/shell/room-rows.js'
import {
  headPartIndex,
  historyRows,
  mergePolledHistory,
  paginateRequestFor,
  prependHistory,
  resolveSessionTarget,
  sessionPageCursor,
  splitRenderSegments,
} from '../src/shell/session-helpers.js'
import { buildStandaloneWeb } from '../scripts/build.mjs'

test('extractLoginToken handles login URLs and raw tokens', () => {
  assert.equal(extractLoginToken(''), '')
  assert.equal(extractLoginToken('abc-123'), 'abc-123')
  assert.equal(
    extractLoginToken('http://127.0.0.1:41234/?token=tok_xyz#/godbot'),
    'tok_xyz',
  )
  assert.equal(
    extractLoginToken('https://127.0.0.1:9000/login?token= tok_trim '),
    'tok_trim',
  )
})

test('resolveSessionTarget selects active bot session, archived part, and group room', () => {
  const roster = {
    ready: true,
    byId: {
      'sess-main': { id: 'bot-main', name: 'Main', sessionId: 'sess-main', parts: [{ id: 'part-old-1' }] },
      'part-old-1': { id: 'bot-main', name: 'Main', sessionId: 'sess-main', parts: [{ id: 'part-old-1' }] },
    },
    roomsById: {
      'room-1': { id: 'room-1', name: 'DevGroup' },
    },
  }
  const active = resolveSessionTarget(roster, { sessionId: 'sess-main', partId: null })
  assert.equal(active.kind, 'bot')
  assert.equal(active.botId, 'bot-main')
  assert.equal(active.sessionId, 'sess-main')
  assert.equal(active.activePartId, 'sess-main')
  assert.equal(active.isArchivedPart, false)
  assert.equal(active.currentPartIndex, 1)

  const archived = resolveSessionTarget(roster, { sessionId: 'sess-main', partId: 'part-old-1' })
  assert.equal(archived.kind, 'bot')
  assert.equal(archived.sessionId, 'part-old-1')
  assert.equal(archived.partId, 'part-old-1')
  assert.equal(archived.activePartId, 'sess-main')
  assert.equal(archived.isArchivedPart, true)

  const room = resolveSessionTarget(roster, { sessionId: 'room-1', partId: null })
  assert.equal(room.kind, 'room')
  assert.equal(room.roomId, 'room-1')
  assert.equal(room.sessionId, 'room-1')
})

test('polling chat history replaces the tail while retaining earlier pages', () => {
  const older = { kind: 'user', time: 1, text: 'older page' }
  const previous = { kind: 'user', time: 2, text: 'previous tail' }
  const updated = { kind: 'bot', time: 3, text: 'latest reply' }
  assert.deepEqual(mergePolledHistory([older, previous], [previous, updated]), [older, previous, updated])
  assert.deepEqual(mergePolledHistory([older, previous], [updated]), [older, previous, updated])
  assert.deepEqual(mergePolledHistory([older, previous], []), [older, previous])
})

test('a refreshed timeline replaces a partial reply after loading older pages', () => {
  const older = { kind: 'bot', timelineId: 'older', time: 5 }
  const tool = { kind: 'tool', timelineId: 'tool', time: 5 }
  const partial = { kind: 'bot', text: 'par', live: true, timelineId: 'step', time: 6 }
  const complete = { kind: 'bot', text: 'paragraph', timelineId: 'step', time: 9 }
  assert.deepEqual(mergePolledHistory([older, tool, partial], [tool, complete]), [older, tool, complete])
  assert.deepEqual(mergePolledHistory([older, tool, partial], [complete]), [older, tool, complete])
  assert.deepEqual(mergePolledHistory([older, tool, partial], []), [older, tool])
})

test('refreshing a room tail keeps previous pages even when IDs and timestamps repeat across parts', () => {
  const older = historyRows({ items: [{ id: '7', time: 10, kind: 'user', text: 'old part' }] }, 'older-part')
  const head = historyRows({ items: [{ id: '7', time: 10, kind: 'user', text: 'current part' }] }, 'current-part')
  const latest = historyRows({ items: [
    { id: '7', time: 10, kind: 'user', text: 'current part' },
    { id: '8:0', time: 10, kind: 'bot', text: 'new reply' },
  ] }, 'current-part')
  const rows = prependHistory(older, head)
  assert.deepEqual(mergePolledHistory(rows, latest), [...older, ...latest])
  assert.deepEqual(prependHistory([...older, ...head], latest), [...older, ...latest])
  assert.equal(headPartIndex({ cursor: { part: 2, beforeSeq: 7 } }), 2)
  assert.equal(headPartIndex({ cursor: { part: 1 } }), 2)
})

test('a Bot tail moving forward retains older parts and de-duplicates a continuation by part and sequence', () => {
  const oldPart = historyRows({ items: [{ seq: 90, time: 20, kind: 'user' }] }, 'old')
  const current = historyRows({ items: [{ seq: 7, time: 20, kind: 'user' }] }, 'current')
  const latest = historyRows({ items: [{ seq: 8, time: 20, kind: 'user' }] }, 'current')
  assert.deepEqual(mergePolledHistory([...oldPart, ...current], latest), [...oldPart, ...current, ...latest])
  assert.deepEqual(prependHistory([...oldPart, ...current], [...current, ...latest]), [...oldPart, ...current, ...latest])
})

test('rendered row identities survive prepends and appends in Bot and group chat', () => {
  const props = { sessionId: 'part-2', roster: { byId: {}, roomsById: {}, prefs: {} }, actions: {} }
  const older = { kind: 'user', historyPart: 'part-1', seq: 7 }
  const user = { kind: 'user', historyPart: 'part-2', seq: 7 }
  const reply = { kind: 'bot', historyPart: 'part-2', timelineId: 'part-2:reply', text: 'reply' }
  const followup = { kind: 'user', historyPart: 'part-2', seq: 8 }
  const before = renderChatRows({ ...props, items: [user, reply] }).map(row => row.key)
  const after = renderChatRows({ ...props, items: [older, user, reply, followup] }).map(row => row.key)
  assert.deepEqual(after.slice(1, 3), before)
  assert.equal(new Set(after).size, after.length)

  const post = { kind: 'bot', historyPart: 'part-2', id: '7', botId: 'member' }
  const event = { kind: 'event', historyPart: 'part-2', id: '8:0', event: 'done' }
  const oldPost = { ...post, historyPart: 'part-1' }
  const roomBefore = renderRoomRows({ ...props, items: [post] }).map(row => row.key)
  const roomAfter = renderRoomRows({ ...props, items: [oldPost, post, event] }).map(row => row.key)
  assert.deepEqual(roomAfter.slice(1, 2), roomBefore)
  assert.equal(new Set(roomAfter).size, roomAfter.length)
})

test('schedule event rows render as scheduled tasks instead of a Bot message in Bot and group chats', () => {
  const props = { sessionId: 'part-1', roster: { byId: {}, roomsById: {}, prefs: {} }, actions: {} }
  const longPrompt = 'a'.repeat(90)
  const botHtml = renderToStaticMarkup(h('div', null, renderChatRows({
    ...props,
    items: [
      { kind: 'event', role: 'schedule', text: 'Morning check', seq: 1, time: 1000 },
      { kind: 'event', role: 'schedule', text: longPrompt, seq: 2, time: 1001 },
      { kind: 'event', role: 'schedule', text: '', seq: 3, time: 1002 },
    ],
  })))
  assert.equal(botHtml.includes('Scheduled task: Morning check'), true)
  assert.equal(botHtml.includes(`Scheduled task: ${'a'.repeat(79)}…`), true)
  assert.equal(botHtml.includes('Routine started'), true)
  assert.equal(botHtml.includes('Message from'), false)
  assert.equal(botHtml.includes('a Bot'), false)

  const roomHtml = renderToStaticMarkup(h('div', null, renderRoomRows({
    ...props,
    items: [
      { kind: 'event', event: 'schedule', text: 'Daily sync', id: '1', time: 1000 },
      { kind: 'event', event: 'schedule', text: '', id: '2', time: 1001 },
    ],
  })))
  assert.equal(roomHtml.includes('Scheduled task: Daily sync'), true)
  assert.equal(roomHtml.includes('Routine started'), true)
  assert.equal(roomHtml.includes('Message from'), false)
  assert.equal(roomHtml.includes('a Bot'), false)
})

test('paired conversations pass the target timeline unmodified to the shared session view', async () => {
  const timeline = { timeline: true, items: [
    { kind: 'bot', text: 'First update' }, { kind: 'tool', toolId: 'call-a', turn: 4 },
    { kind: 'bot', text: 'Still working', live: true },
  ], delegated: { turn: 4, count: 1 } }
  const cursor = { beforeSeq: 42 }
  const call = async (endpoint, request) => {
    assert.equal(endpoint, 'chat')
    assert.deepEqual(request, { botId: 'release', partId: 'background', cursor, timeline: true })
    return timeline
  }
  assert.equal(await readPairedPage(call, {
    kind: 'bot', botId: 'release', sessionId: 'background', activePartId: 'main',
  }, cursor), timeline)

  const older = async () => ({ items: [{ kind: 'post', text: 'Message', file: '/target-only' }] })
  const room = { kind: 'room', roomId: 'group', sessionId: 'g', activePartId: 'g' }
  assert.deepEqual(await readPairedPage(older, room, null), { timeline: false, items: [{ kind: 'post', text: 'Message' }] })
})

test('tool detail requests follow the paired connection and admit only execution history', async () => {
  const calls = []
  const client = pairedExecutionClient(async (endpoint, request) => {
    calls.push([endpoint, JSON.parse(JSON.stringify(request))])
    return { events: [] }
  })
  const ref = { botId: 'release', sessionId: 'part', turn: 4, toolId: 'call-a' }
  assert.deepEqual(await client.dispatch({ action: 'execution.history', ...ref, accessToken: 'ignored' }), { events: [] })
  await assert.rejects(client.dispatch({ action: 'send', ...ref }))
  assert.deepEqual(calls, [['workbench-execution', ref]])
})

test('an older target switching Bot sessions cannot return a different conversation to the open tab', async () => {
  const requests = []
  const read = async (endpoint, request) => {
    assert.equal(endpoint, 'chat')
    requests.push(request)
    return request.partId ? { sessionId: 'viewed', items: [{ kind: 'bot', text: 'Original' }] }
      : { sessionId: 'new', items: [{ kind: 'bot', text: 'Other session' }] }
  }
  const target = { kind: 'bot', botId: 'release', activePartId: 'viewed', sessionId: 'viewed' }
  assert.deepEqual((await readPairedPage(read, target, null)).items, [{ kind: 'bot', text: 'Original' }])
  assert.deepEqual(requests.map(row => [row.threadHead, row.partId]), [['viewed', undefined], ['viewed', 'viewed']])
  await assert.rejects(readPairedPage(async () => ({ sessionId: 'new', items: [] }), target, null))
})

test('an older room host without a response session ID is asked for the exact part', async () => {
  const target = { kind: 'room', roomId: 'group', activePartId: 'r0', sessionId: 'r0' }
  const page = await readPairedPage(async (endpoint, request) => {
    assert.equal(endpoint, 'room-chat')
    assert.equal(request.threadHead, 'r0')
    return { items: [{ kind: 'user', text: request.partId === 'r0' ? 'Selected room' : 'Other room part' }] }
  }, target, null)
  assert.equal(page.items[0].text, 'Selected room')
})

test('selected background and archived conversation heads can page into earlier segments', async () => {
  const read = async (endpoint, request) => {
    assert.equal(endpoint, 'chat')
    assert.equal(request.partId, 'previous')
    assert.equal(request.threadHead, 'previous')
    return { sessionId: 'previous', threadHead: 'previous', timeline: true, cursor: { part: 1 }, items: [] }
  }
  for (const isArchivedPart of [false, true]) {
    const target = { kind: 'bot', botId: 'release', sessionId: 'previous', activePartId: 'new', threadHead: 'previous', isArchivedPart }
    const page = await readPairedPage(read, target, null)
    assert.deepEqual(sessionPageCursor(target, page), { part: 1 })
  }
  const segment = { kind: 'bot', botId: 'release', sessionId: 'middle', activePartId: 'new', isArchivedPart: true }
  const page = await readPairedPage(async (_endpoint, { partId, threadHead }) => {
    assert.equal(partId, 'middle')
    assert.equal(threadHead, undefined)
    return { sessionId: 'middle', timeline: true, cursor: { part: 0 }, items: [] }
  }, segment, null)
  assert.equal(sessionPageCursor(segment, page), null)
})

test('paginateRequestFor routes intra-part beforeSeq to chat and earlier parts to earlier', () => {
  const targetActive = {
    kind: 'bot',
    botId: 'bot-1',
    sessionId: 'part-current',
    isArchivedPart: false,
    currentPartIndex: 2,
  }
  assert.deepEqual(
    paginateRequestFor({ target: targetActive, cursor: { part: 2, beforeSeq: 41 } }),
    { endpoint: 'chat', payload: { botId: 'bot-1', cursor: { part: 2, beforeSeq: 41 }, inlineTools: true, turnStatuses: true } },
  )
  assert.deepEqual(
    paginateRequestFor({ target: targetActive, cursor: { part: 1 } }),
    { endpoint: 'earlier', payload: { sessionId: 'part-current', cursor: { part: 1 } } },
  )
  const targetArchived = {
    kind: 'bot',
    botId: 'bot-1',
    sessionId: 'part-0',
    partId: 'part-0',
    isArchivedPart: true,
    currentPartIndex: 2,
  }
  assert.deepEqual(
    paginateRequestFor({ target: targetArchived, cursor: { beforeSeq: 12 } }),
    { endpoint: 'chat', payload: { botId: 'bot-1', partId: 'part-0', cursor: { beforeSeq: 12 }, inlineTools: true, turnStatuses: true } },
  )
  assert.deepEqual(
    paginateRequestFor({ target: { kind: 'room', roomId: 'room-1', sessionId: 'room-1' }, cursor: { beforeSeq: 8 } }),
    { endpoint: 'room-chat', payload: { roomId: 'room-1', cursor: { beforeSeq: 8 } } },
  )

  const segs = splitRenderSegments([
    { kind: 'user', timelineId: 'u1', turn: 1 },
    { kind: 'bot', timelineId: 'b0', turn: 1 },
    { kind: 'tool', timelineId: 't1', turn: 1 },
    { kind: 'tool', timelineId: 't2', turn: 1 },
    { kind: 'user', timelineId: 'u2', turn: 2 },
    { kind: 'tool', timelineId: 't3', turn: 2 },
    { kind: 'turn-status', timelineId: 's1', turn: 2, status: 'stopped' },
    { kind: 'bot', timelineId: 'b1', turn: 2 },
    { kind: 'user', timelineId: 'u3', turn: 3 },
    { kind: 'bot', timelineId: 'b2', turn: 3 },
  ])
  assert.deepEqual(segs.map(s => [s.kind, s.items?.length ?? 1]), [
    ['standard', 2],
    ['tools', 2],
    ['standard', 1],
    ['tools', 1],
    ['turn-status', 1],
    ['standard', 1],
    ['standard', 2],
  ])
})

test('adjacent tools with the same turn number stay in their own session part', () => {
  const partOne = { kind: 'tool', turn: 1, sessionId: 'part-1', toolId: 'call-1' }
  const partTwo = { kind: 'tool', turn: 1, sessionId: 'part-2', toolId: 'call-2' }
  assert.deepEqual(splitRenderSegments([partOne, partTwo]), [
    { kind: 'tools', items: [partOne] },
    { kind: 'tools', items: [partTwo] },
  ])
})

test('standard segments follow the last numbered turn through unnumbered rows', () => {
  const opening = { kind: 'user' }
  const reply = { kind: 'bot', turn: 1 }
  const notice = { kind: 'event' }
  const followup = { kind: 'user', turn: 2 }
  assert.deepEqual(splitRenderSegments([opening, reply, notice, followup]), [
    { kind: 'standard', items: [opening, reply, notice] },
    { kind: 'standard', items: [followup] },
  ])
})

test('callRpc normalizes standalone snapshot mode and bridges execution.history', async () => {
  const originalFetch = globalThis.fetch
  const calls = []
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), method: init?.method, body: init?.body ? JSON.parse(init.body) : null })
    if (String(url).endsWith('/api/godbot/snapshot')) {
      return new Response(JSON.stringify({
        ok: true,
        value: {
          version: '1.0.0-test',
          buildId: 'go-build-1',
          clientSha256: 'deadbeef',
          workspaceRuntime: { mode: 'standalone' },
        },
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    if (String(url).endsWith('/api/godbot/team')) {
      const body = JSON.parse(init.body)
      if (body.endpoint === 'turn-process') {
        return new Response(JSON.stringify({
          ok: true,
          value: {
            running: true,
            events: [{ kind: 'tool', toolId: 't-1', name: 'Read', state: 'ok', output: 'ok' }],
          },
        }), { status: 200, headers: { 'content-type': 'application/json' } })
      }
      if (body.endpoint === 'chat-tool') {
        return new Response(JSON.stringify({
          ok: true,
          value: { toolId: 't-1', name: 'Read', output: 'full text',
            changes: '[{"type":"diff","path":"notes.txt","diff":"+verified"}]' },
        }), { status: 200, headers: { 'content-type': 'application/json' } })
      }
    }
    return new Response('{}', { status: 404 })
  }
  try {
    const snap = await callRpc('godbot/snapshot', { args: {} })
    assert.equal(snap.ok, true)
    assert.equal(snap.value.workspaceRuntime.mode, 'embedded')
    assert.equal(snap.value.workspaceRuntime.rawMode, 'standalone')
    assert.equal(snap.value.buildId, 'go-build-1')

    const proc = await callRpc('godbot/dispatch', {
      args: {},
      request: { action: 'execution.history', kind: 'turn', botId: 'b1', sessionId: 's1', turn: 3 },
    })
    assert.equal(proc.ok, true)
    assert.equal(proc.value.running, true)
    assert.equal(proc.value.events[0].id, 't-1')

    const tool = await callRpc('godbot/dispatch', {
      args: {},
      request: { action: 'execution.history', kind: 'tool', sessionId: 's1', toolId: 't-1' },
    })
    assert.equal(tool.ok, true)
    assert.equal(tool.value.events[0].id, 't-1')
    assert.equal(tool.value.events[0].output, 'full text')
    assert.deepEqual(tool.value.events[0].changes, [{ type: 'diff', path: 'notes.txt', diff: '+verified' }])

    const batch = await callRpc('godbot/dispatch', {
      args: {},
      request: { action: 'execution.history', kind: 'turns', botId: 'b1', sessionId: 's1', turns: [3] },
    })
    assert.equal(batch.ok, true)
    assert.equal(batch.value.byTurn[3].events[0].id, 't-1')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('createClient reads process details and batches onlyTools through standalone dispatch', async (t) => {
  const calls = []
  const teamRoute = '/api/godbot/team'
  const dispatchRoute = '/api/godbot/dispatch'
  const readOnly = { ok: false, error: { code: 'bot/read-only', message: 'Read-only in P1' } }
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const body = JSON.parse(init.body)
    calls.push({ url, body })
    if (url === dispatchRoute) {
      if (body.args?.request?.onlyTools === true) {
        return Response.json({ ok: true, value: { byTurn: {
          3: { running: false, events: [{ type: 'tool', id: 't-3' }] },
          4: { running: true, events: [{ type: 'tool', id: 't-4' }] },
        } } })
      }
      return Response.json(readOnly)
    }
    assert.equal(url, teamRoute)
    if (body.endpoint === 'chat-tool') {
      return Response.json({ ok: true, value: { name: 'Read', output: 'full text' } })
    }
    assert.equal(body.endpoint, 'turn-process')
    const { turn } = body.payload
    return Response.json({
      ok: true,
      value: { running: turn === 4, events: [{ type: 'tool', toolId: `t-${turn}` }] },
    })
  })

  const client = createClient({ rpc: { call: (_endpoint, method, args) => callRpc(method, args) } })
  const session = { botId: 'b1', sessionId: 's1' }
  const history = { ...session, action: 'execution.history' }
  const turn3 = { running: false, events: [{ type: 'tool', toolId: 't-3', id: 't-3' }] }
  const onlyTools = { ...history, turns: [3, 4], onlyTools: true }

  assert.deepEqual(await client.dispatch({ ...history, turn: 3 }), turn3)
  assert.deepEqual(
    await client.dispatch(onlyTools),
    { byTurn: {
      3: { running: false, events: [{ type: 'tool', id: 't-3' }] },
      4: { running: true, events: [{ type: 'tool', id: 't-4' }] },
    } },
  )
  assert.deepEqual(
    await client.dispatch({ ...history, turn: 4, toolId: 't-4' }),
    { events: [{ id: 't-4', type: 'tool', name: 'Read', output: 'full text' }] },
  )

  const write = { action: 'task.create', title: 'Read-only test' }
  await assert.rejects(client.dispatch(write), /^Error: bot\/read-only/)
  assert.deepEqual(await callRpc('godbot/dispatch', { request: write }), readOnly)
  assert.deepEqual(calls, [
    { url: teamRoute, body: { endpoint: 'turn-process', payload: { ...session, turn: 3 } } },
    { url: dispatchRoute, body: { args: { request: onlyTools } } },
    { url: teamRoute, body: { endpoint: 'chat-tool', payload: { ...session, turn: 4, toolId: 't-4' } } },
    { url: dispatchRoute, body: { args: { request: write } } },
    { url: dispatchRoute, body: { request: write } },
  ])
})

test('installReadOnlyNavigationBridge switches archived part when bot-open-part answers bot/read-only', async () => {
  const originalWindow = globalThis.window
  const selected = []
  globalThis.window = {
    fetch: async () => new Response(JSON.stringify({
      ok: false,
      error: { code: 'bot/read-only', message: 'Read-only in P1' },
    }), { status: 200, headers: { 'content-type': 'application/json' } }),
  }
  const restore = installReadOnlyNavigationBridge(
    () => true,
    (botId, sessionId) => selected.push({ botId, sessionId }),
  )
  try {
    const res = await globalThis.window.fetch('/api/godbot/team', {
      method: 'POST',
      body: JSON.stringify({ endpoint: 'bot-open-part', payload: { botId: 'b1', sessionId: 'part-old' } }),
    })
    const payload = await res.json()
    assert.equal(payload.ok, true)
    assert.deepEqual(selected, [{ botId: 'b1', sessionId: 'part-old' }])
  } finally {
    restore()
    globalThis.window = originalWindow
  }
})

test('createStandaloneContext separates activeTarget.partId from retained mainView session', () => {
  const ctx = createStandaloneContext({ connection: { rpc: { call: async () => ({ ok: true, value: null }) } } })
  ctx.sessions.syncFromSnapshot([{ id: 'b1', sessionId: 's-active', parts: ['part-old'] }], [{ id: 'room-1' }])
  ctx.sessions.setMainSession('s-active')
  assert.equal(ctx.sessions.list.getSnapshot().byId['s-active'].retainedBy.mainView, 1)
  ctx.sessions.setViewedPart('s-active', 'part-old')
  assert.equal(ctx.sessions.list.getSnapshot().byId['s-active'].retainedBy.mainView, 1)
  assert.deepEqual(ctx.sessions.activeTarget.getSnapshot(), { sessionId: 's-active', partId: 'part-old' })
  ctx.sessions.setMainSession('room-1')
  assert.equal(ctx.sessions.list.getSnapshot().byId['room-1'].retainedBy.mainView, 1)
  assert.deepEqual(ctx.sessions.activeTarget.getSnapshot(), { sessionId: 'room-1', partId: null })
})

test('createStandaloneContext orders Bot sessions by the host\'s part activity', () => {
  const ctx = createStandaloneContext({ connection: { rpc: { call: async () => ({ ok: true, value: null }) } } })
  const bots = [
    { id: 'b1', sessionId: 's-1', createdAt: 100 },
    { id: 'b2', sessionId: 's-2', createdAt: 200, parts: ['s-2-old'] },
  ]
  ctx.sessions.syncFromSnapshot(bots, [])
  assert.equal(ctx.sessions.list.getSnapshot().byId['s-1'].updatedAt, 100, 'falls back to when the Bot was added')
  ctx.sessions.syncFromSnapshot(bots, [], { 's-1': 5000, 's-2-old': 4000 })
  const rows = ctx.sessions.list.getSnapshot().byId
  assert.equal(rows['s-1'].updatedAt, 5000)
  assert.equal(rows['s-2-old'].updatedAt, 4000)
  assert.equal(rows['s-2'].updatedAt, 200)
  ctx.sessions.updateSessionMeta('s-1', { updatedAt: 9000 })
  ctx.sessions.syncFromSnapshot(bots, [], { 's-1': 5000 })
  assert.equal(ctx.sessions.list.getSnapshot().byId['s-1'].updatedAt, 5000, 'the host\'s time wins over a reply\'s')
  ctx.sessions.syncFromSnapshot(bots, [], {})
  assert.equal(ctx.sessions.list.getSnapshot().byId['s-1'].updatedAt, 5000, 'a restarted host that has not read the chats yet keeps the order')
})

test('the DSH Agent sidebar reads and refreshes a persisted title on the original session', () => {
  const bots = [{ id: 'bot', sessionId: 'bot-session' }]
  const agents = [{ id: 'legacy-agent', sessions: ['legacy-session', 'bot-session'] }]
  const ctx = createStandaloneContext({ connection: { rpc: { call: async () => ({ ok: true, value: null }) } },
    initialSnapshot: { bots, agents, partTitles: { 'legacy-session': 'Imported title' } } })
  const row = () => ctx.sessions.list.getSnapshot().byId['legacy-session']
  assert.equal(row().displayTitle, 'Imported title')
  ctx.sessions.setMainSession('legacy-session')
  ctx.sessions.syncFromSnapshot(bots, [], {}, agents, { 'legacy-session': 'Owner title', 'bot-session': 'Wrong owner' })
  assert.equal(row().title, 'Owner title')
  assert.equal(row().displayTitle, 'Owner title')
  assert.equal(row().id, 'legacy-session')
  assert.equal(row().retainedBy.mainView, 1)
  assert.equal(ctx.sessions.list.getSnapshot().byId['bot-session'].displayTitle, '')
  ctx.dispose()
})

test('MarkdownText sanitizes dangerous links and primitive helpers format values', () => {
  const html = renderToStaticMarkup(h(MarkdownText, {
    text: 'Check [bad](javascript:alert(1)) and [good](https://example.com) and `code`',
  }))
  assert.equal(html.includes('javascript:'), false)
  assert.equal(html.includes('href="https://example.com"'), true)
  assert.equal(html.includes('<code>code</code>') || html.includes('gb-md-inlinecode'), true)

  assert.equal(fileExtension('report.FINAL.md'), 'md')
  assert.equal(fileSizeText(2048), '2.0 KB')
  assert.equal(projectUserText('hello world'), 'hello world')
})

test('buildStandaloneWeb produces embeddable index.html, boot splash, and split static assets', async () => {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'godbot-web-build-'))
  try {
    const res = await buildStandaloneWeb({ targetOutDir: tmp })
    const paths = new Set(res.files.map(file => file.path))
    assert.ok(res.files.length > 5, 'expected split chunks in addition to core assets')
    for (const required of [
      'index.html',
      'assets/app.js',
      'assets/app.css',
      'assets/mermaid-worker.js',
      'assets/godbot-icon-936d999aa57c.svg',
      'assets/godbot-icon-9a45db225bb5.png',
    ]) {
      assert.equal(paths.has(required), true, `missing ${required}`)
    }
    assert.equal(res.files.some(file => file.path.startsWith('assets/chunks/') && file.path.endsWith('.js')), true)
    const appEntry = res.files.find(file => file.path === 'assets/app.js')
    assert.ok(appEntry.bytes < 600 * 1024, `entry bundle should stay compact, got ${appEntry.bytes} bytes`)
    for (const file of res.files) {
      assert.ok(file.bytes > 0, `${file.path} should be non-empty`)
      assert.equal(existsSync(path.join(tmp, file.path)), true)
    }
    const indexHtml = readFileSync(path.join(tmp, 'index.html'), 'utf8')
    assert.equal(indexHtml.includes('./assets/app.js'), true)
    assert.equal(indexHtml.includes('./assets/app.css'), true)
    assert.equal(indexHtml.includes('godbot-icon-936d999aa57c.svg'), true)
    assert.equal(indexHtml.includes('data-loading-transition="boot"'), true)
    assert.equal(indexHtml.includes('data-gb-boot-theme'), true)
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
})
