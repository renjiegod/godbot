import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { QueueDock } from '../../src/client/team-ui/queue-dock.js'
import { createSource, EMPTY_ROSTER, indexRoster } from '../../src/client/team-ui/sources.js'
import {
  approvalsFor,
  bytesToBase64,
  chatFileLimit,
  clipboardFiles,
  composerMode,
  composerTarget,
  createDraftStore,
  draftEmpty,
  enterQueues,
  enterSends,
  isRunning,
  MAX_CHAT_FILE_BYTES,
  MAX_STAGE_BYTES,
  mentionGroups,
  mentionMenu,
  mentionPattern,
  mentionRuns,
  menuKey,
  queueProjection,
  referenceOptions,
  remoteMentionRuns,
  scaledSize,
  sendPayload,
  settleSubmissions,
  stageChatFile,
  goalInvocation,
  goalSurface,
  normalizeSlashCatalog,
  slashGroups,
  slashMenu,
  submission,
  triggerAt,
} from '../src/shell/composer-model.js'
import { createLiveSession } from '../src/shell/live-session.js'
import { workbenchComposerRpc } from '../src/shell/WorkbenchControls.js'
import { createStandaloneContext, createStoreHook } from '../src/shell/cordis-shim.js'
import { ReadOnlyComposer, TextComposer, WritableComposer } from '../src/shell/Composer.js'
import { ConversationPicker, nextReferencePage, searchConversations } from '../src/shell/ConversationReferences.js'
import { SessionView } from '../src/shell/SessionView.js'
import { matchesSessionMessage } from '../src/shell/session-helpers.js'

const team = (extra = {}) => ({
  ...indexRoster({
    revision: 3,
    mainBotId: 'bot-lead',
    mainBotIds: ['bot-lead'],
    bots: [
      { id: 'bot-lead', name: 'Lead', sessionId: 'bot-lead', model: 'deepseek-official/deepseek-flash' },
      { id: 'bot-helper', name: 'Helper', role: 'Reviews changes', sessionId: 'bot-helper', model: 'deepseek-official/deepseek-flash' },
    ],
    rooms: [{ id: 'room-1', name: 'Crew', sessionId: 'room-1', members: ['bot-lead', 'bot-helper'] }],
    agents: [],
    questions: {},
    prefs: {},
  }),
  readOnly: null,
  ...extra,
})

const botTarget = { kind: 'bot', botId: 'bot-lead', sessionId: 'bot-lead', activePartId: 'bot-lead', isArchivedPart: false }

test('composerMode keeps the read-only badge on a read-only host and writes on a writable one', () => {
  assert.equal(composerMode(EMPTY_ROSTER, botTarget), 'none')
  assert.equal(composerMode(team({ readOnly: 'This Godbot workspace is open read-only.' }), botTarget), 'read-only')
  assert.equal(composerMode(team(), botTarget), 'writable')
  assert.equal(composerMode(team(), { ...botTarget, sessionId: 'part-old', isArchivedPart: true }), 'archived')
  assert.equal(composerMode(team(), { kind: 'agent', agentId: 'a1', sessionId: 's1' }), 'agent')
  assert.equal(composerMode(team(), { kind: 'room', roomId: 'room-1', sessionId: 'room-1' }), 'writable')
  assert.deepEqual(composerTarget(botTarget), { kind: 'bot', sessionId: 'bot-lead', botId: 'bot-lead', ownerId: 'bot-lead' })
  assert.deepEqual(composerTarget({ kind: 'room', roomId: 'room-1', sessionId: 'room-1' }), { kind: 'room', sessionId: 'room-1', roomId: 'room-1', ownerId: 'room-1' })
})

test('isRunning and approvalsFor read the host\'s live state for one conversation', () => {
  const target = composerTarget(botTarget)
  assert.equal(isRunning(team(), {}, target), false)
  assert.equal(isRunning(team({ partsRunning: { earlier: true } }), { turns: { earlier: 4 } }, target), false)
  assert.equal(isRunning(team({ partsRunning: { 'bot-lead': true } }), {}, target), true)
  assert.equal(isRunning(team(), { turns: { 'bot-lead': 1 } }, target), true)
  const room = composerTarget({ kind: 'room', roomId: 'room-1', sessionId: 'room-1' })
  assert.equal(isRunning(team(), { rooms: { 'room-1': [] } }, room), false)
  assert.equal(isRunning(team(), { rooms: { 'room-1': [{ botId: 'bot-lead' }] } }, room), true)

  const work = {
    approvals: [
      { id: 'a1', sessionId: 'bot-lead', botId: 'bot-lead', tool: 'bash' },
      { id: 'a2', sessionId: 'bot-helper', botId: 'bot-helper', tool: 'bash' },
      { id: 'a3', sessionId: 'room-member', botId: 'bot-lead', roomId: 'room-1', tool: 'write' },
    ],
  }
  assert.deepEqual(approvalsFor(work, target).map(entry => entry.id), ['a1'])
  assert.deepEqual(approvalsFor(work, room).map(entry => entry.id), ['a3'])
  assert.deepEqual(approvalsFor({}, target), [])
})

test('a message feed event stays with the part that produced it', () => {
  const target = { ...botTarget, sessionId: 'new' }
  assert.equal(matchesSessionMessage(target, { botId: target.botId, sessionId: 'earlier' }), false)
  assert.equal(matchesSessionMessage(target, { botId: target.botId, sessionId: 'new' }), true)
  assert.equal(matchesSessionMessage(target, { botId: target.botId }), true)
  assert.equal(matchesSessionMessage({ sessionId: 'room' }, {}), false)
})

test('the draft store keeps one draft per conversation and forgets empty ones', () => {
  const drafts = createDraftStore()
  let notified = 0
  const off = drafts.subscribe(() => { notified += 1 })
  assert.equal(draftEmpty(drafts.get('a')), true)
  drafts.set('a', { text: 'Hello' })
  drafts.set('a', prev => ({ attachments: [...prev.attachments, { key: 'img-1' }] }))
  drafts.set('b', { text: 'Other' })
  assert.deepEqual(drafts.get('a'), { text: 'Hello', attachments: [{ key: 'img-1' }] })
  assert.equal(drafts.get('b').text, 'Other')
  drafts.set('b', { text: '' })
  assert.equal(drafts.get('b').text, '')
  drafts.clear('a')
  assert.equal(draftEmpty(drafts.get('a')), true)
  off()
  drafts.set('a', { text: 'late' })
  assert.equal(notified, 5)
})

test('triggerAt finds an "@" being typed and a draft that is only a "/command"', () => {
  assert.deepEqual(triggerAt('Ask @He', 'Ask @He'), { trigger: '@', query: 'He', length: 3 })
  assert.deepEqual(triggerAt('@', '@'), { trigger: '@', query: '', length: 1 })
  assert.equal(triggerAt('mail me@ex', 'mail me@ex'), null)
  assert.equal(triggerAt('Ask @Helper ', 'Ask @Helper '), null)
  assert.deepEqual(triggerAt('/sch', '/sch'), { trigger: '/', query: 'sch' })
  assert.equal(triggerAt('/side what', '/side what'), null)
  assert.equal(triggerAt('say /side', 'say /side'), null)
})

test('the "@" menu offers the other Bots, and a group adds Everyone', () => {
  const roster = team()
  const rows = mentionMenu(roster, 'bot-lead', '')
  assert.deepEqual(rows.map(row => [row.label, row.insert]), [['Helper', '@Helper ']])
  assert.equal(rows[0].description, 'Reviews changes')
  assert.deepEqual(mentionMenu(roster, 'bot-lead', 'zz'), [])
  const room = mentionMenu(roster, 'room-1', '')
  assert.deepEqual(room.map(row => row.key), ['bot:bot-lead', 'bot:bot-helper', 'everyone'])
})

const conversation = id => ({ botId: 'bot-helper', botName: 'Helper', conversationId: id, title: 'Review', updatedAt: 100 })

test('conversation search debounces typing and discards late results even when transport ignores cancellation', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const calls = []
  const slow = Promise.withResolvers()
  const updates = []
  const call = (endpoint, body, signal) => {
    calls.push({ endpoint, body, signal })
    return body.query === '' ? slow.promise : Promise.resolve({ items: [conversation('new')], more: true })
  }
  const search = query => searchConversations(call, 'destination', query, result => updates.push(result))
  const cancel = search('')
  t.mock.timers.tick(0)
  cancel()
  assert.equal(calls[0].signal.aborted, true)
  const pending = search('Help')
  t.mock.timers.tick(60)
  pending()
  const finish = search('Helper review')
  t.mock.timers.tick(180)
  await Promise.resolve()
  slow.resolve({ items: [conversation('stale')] })
  await Promise.resolve()
  assert.deepEqual(calls.map(c => c.body.query), ['', 'Helper review'])
  assert.equal(calls[1].endpoint, 'conversation-references')
  assert.equal(calls[1].body.sessionId, 'destination')
  assert.deepEqual(updates, [{ items: [conversation('new')], more: true }])
  finish()
})

test('conversation choices stay bounded and distinct even with identical titles', () => {
  const rows = Array.from({ length: 3000 }, (_, index) => conversation('part-' + index))
  assert.deepEqual(referenceOptions(rows), rows.slice(0, 12))
  assert.deepEqual(referenceOptions([null, {}, rows[0], rows[0], rows[1], rows[2]], [rows[1]]), [rows[0], rows[2]])
  const full = renderToStaticMarkup(h(ConversationPicker, { selected: rows.slice(0, 3), initialQuery: '', menuId: 'picker' }))
  assert.match(full, /3\/3/)
  assert.match(full, /Remove a reference to add another/)
})

test('paging passes the raw tail cursor even when the last result is selected and hidden', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const items = [conversation('part-a'), conversation('part-b')]
  assert.deepEqual(referenceOptions(items, [items[1]]), [items[0]])
  const before = nextReferencePage({ items, more: true })
  assert.deepEqual(before, { updatedAt: 100, conversationId: 'part-b' })
  assert.equal(nextReferencePage({ items, more: false }), null)
  assert.equal(nextReferencePage({ items: [], more: true }), null)
  const requests = []
  const call = async (_, body) => {
    requests.push(body)
    return { items, more: false }
  }
  for (const cursor of [undefined, before, undefined]) {
    const cancel = searchConversations(call, 'destination', 'Review', () => {}, cursor)
    t.mock.timers.tick(180)
    await Promise.resolve()
    cancel()
  }
  const first = { sessionId: 'destination', query: 'Review' }
  assert.deepEqual(requests, [first, { ...first, before }, first])
})

test('a reference-only draft stays with its chat, sends only IDs and cannot disappear into a command', () => {
  const props = writableProps()
  const id = props.target.sessionId
  const refs = [conversation('first'), conversation('second')]
  props.drafts.set(id, { conversationRefs: refs })
  props.drafts.set('another', { text: 'other draft' })
  assert.equal(props.drafts.get('another').conversationRefs, undefined)
  const draft = props.drafts.get(id)
  assert.equal(draftEmpty(draft), false)
  const html = renderToStaticMarkup(h(WritableComposer, props))
  assert.match(html, /Remove first · Helper · Review/)
  assert.match(html, /Remove second · Helper · Review/)
  assert.doesNotMatch(html, /class="gb-cmp-send"[^>]*disabled/)
  const state = { sessionId: id, running: true, steerTurn: 7 }
  const plan = submission(draft, state)
  assert.deepEqual(sendPayload({ ...plan, requestId: 'id1' }), {
    sessionId: id, requestId: 'id1', text: '', mode: 'steer', expectedTurn: 7,
    conversationRefs: [{ botId: 'bot-helper', conversationId: 'first' }, { botId: 'bot-helper', conversationId: 'second' }],
  })
  const withFile = submission({ ...draft, text: 'Please compare', attachments: [{ key: 'file1' }] }, state)
  assert.equal(withFile.placement, 'queued')
  assert.deepEqual(sendPayload(withFile, [], ['staged']).conversationRefs, plan.conversationRefs)
  for (const text of ['/goal check', '/side compare']) {
    assert.equal(submission({ ...draft, text }, state).kind, 'reference-command')
  }
  props.drafts.set(id, { conversationRefs: [] })
  assert.equal(draftEmpty(props.drafts.get(id)), true)
  assert.equal(props.drafts.get('another').text, 'other draft')
})

test('remote mentions distinguish equal names and keep the selected address in the sent text', () => {
  const roster = team()
  const remoteBot = { id: 'bot-helper', name: 'Helper', sectionId: 'ops', sectionName: 'Operations' }
  const directory = { machineName: 'Desktop', machines: [
    { id: 'host-000001', name: 'Studio', bots: [{ ...remoteBot, target: 'godbot://bot/host-000001/bot-helper' }] },
    { id: 'host-000002', name: 'Studio', bots: [{ ...remoteBot, target: 'godbot://bot/host-000002/bot-helper' }] },
    { id: 'host-3', name: 'Lab', bots: [], error: 'offline' },
    { id: 'host-4', name: 'Empty', bots: [] },
  ] }
  const matches = mentionGroups(roster, 'bot-lead', 'helper', directory)
  assert.equal(matches.length, 3)
  assert.equal(new Set(matches.map(group => group.machine)).size, 3)
  assert.deepEqual(matches.slice(1).map(group => group.section), ['Operations', 'Operations'])
  const selected = matches[2].rows[0]
  assert.equal(selected.token, '@[Helper · Studio · 000002](godbot://bot/host-000002/bot-helper)')
  const draft = createDraftStore()
  draft.set('bot-lead', { text: selected.insert + 'check release' })
  const plan = submission(draft.get('bot-lead'), { sessionId: 'bot-lead', running: false })
  const payload = sendPayload({ sessionId: 'bot-lead', text: plan.text, requestId: 'test' })
  assert.equal(payload.text, selected.token + ' check release')
  assert.equal(mentionMenu(roster, 'bot-lead', 'Operations', directory).length, 2)
  assert.equal(mentionMenu(roster, 'bot-lead', 'Studio', directory).length, 2)
  assert.equal(mentionMenu(roster, 'room-1', 'Studio', directory).length, 0)
  const statuses = mentionGroups(roster, 'bot-lead', '', directory).filter(group => group.status)
  assert.deepEqual(statuses.map(group => group.machine), ['Lab', 'Empty'])
  assert.notEqual(statuses[0].status, statuses[1].status)
})

test('qualified mentions round trip escaped labels and leave other links and malformed tokens alone', () => {
  const name = 'Build [CI] ' + String.fromCharCode(92) + ' nightly'
  const target = 'godbot://bot/machine/bot%2Fid'
  const directory = { machines: [{ id: 'machine', name: 'Studio', bots: [{ id: 'bot/id', name, target }] }] }
  const selected = mentionMenu(team(), 'bot-lead', 'nightly', directory)[0]
  assert.deepEqual(remoteMentionRuns('ask ' + selected.token + ' now'), [
    { text: 'ask ' }, { label: name + ' · Studio', text: selected.token }, { text: ' now' },
  ])
  for (const text of ['@local', '@[other](https://example.com)', '@[unfinished](godbot://bot/id)']) {
    assert.deepEqual(remoteMentionRuns(text), [{ text }])
  }
})

test('the "/" menu lists Godbot\'s own actions for the conversation', () => {
  const roster = createSource(team())
  const opened = []
  const actions = {
    openSettings: (page, focus) => opened.push(['settings', page, focus]),
    composeGoal: roomId => opened.push(['goal', roomId]),
  }
  const rows = slashMenu({ roster, actions, sessionId: 'bot-lead', query: '' })
  // The Bot conversation's goal leads; picking it puts the goal command in the composer.
  assert.deepEqual(rows.map(row => row.label), ['Goal', '/side', '/scheduled-task'])
  assert.equal(rows[0].command, 'goal')
  assert.equal(rows[1].insert, '/side ')
  rows[2].run()
  assert.deepEqual(opened.at(-1), ['settings', 'schedules', 'bot:bot-lead'])
  assert.deepEqual(slashMenu({ roster, actions, sessionId: 'bot-lead', query: 'sc' }).map(row => row.label), ['/scheduled-task'])
  assert.deepEqual(slashMenu({ roster, actions, sessionId: 'bot-lead', query: 'go' }).map(row => row.label), ['Goal'])
  const room = slashMenu({ roster, actions, sessionId: 'room-1', query: '' })
  assert.deepEqual(room.map(row => row.label), ['/scheduled-task', '/goal'])
  room[1].run()
  assert.deepEqual(opened.at(-1), ['goal', 'room-1'])
})

test('a typed /goal in a Bot conversation is the goal command', () => {
  assert.equal(goalInvocation('/goal Ship the fixture'), 'Ship the fixture')
  assert.equal(goalInvocation('/goal'), '')
  assert.equal(goalInvocation('  /goal pause '), 'pause')
  assert.equal(goalInvocation('/goals'), null)
  assert.equal(goalInvocation('please /goal x'), null)
  assert.equal(goalSurface({ byId: { b: {} }, roomsById: {} }, 'b'), true)
  assert.equal(goalSurface({ byId: {}, roomsById: { r: {} } }, 'r'), false)
})

test('menu and Enter keys follow the composer rules', () => {
  const key = (k, extra = {}) => ({ key: k, shiftKey: false, altKey: false, ctrlKey: false, metaKey: false, isComposing: false, keyCode: 0, ...extra })
  assert.equal(menuKey(key('ArrowDown'), 2), 'next')
  assert.equal(menuKey(key('ArrowUp'), 2), 'previous')
  assert.equal(menuKey(key('Enter'), 2), 'pick')
  assert.equal(menuKey(key('Tab'), 2), 'pick')
  assert.equal(menuKey(key('Escape'), 0), 'dismiss')
  assert.equal(menuKey(key('Enter'), 0), null)
  assert.equal(menuKey(key('Enter', { isComposing: true }), 2), null)
  assert.equal(enterSends(key('Enter'), {}), true)
  assert.equal(enterSends(key('Enter', { shiftKey: true }), {}), false)
  assert.equal(enterSends(key('Enter', { keyCode: 229 }), {}), false)
  assert.equal(enterSends(key('Enter'), { enterToSend: false }), false)
  assert.equal(enterQueues(key('Enter')), false)
  assert.equal(enterQueues(key('Enter', { metaKey: true })), true)
  assert.equal(enterQueues(key('Enter', { ctrlKey: true })), true)
  assert.equal(enterQueues(key('Enter', { altKey: true, ctrlKey: true })), false)
  assert.equal(enterQueues(key('Enter', { shiftKey: true, metaKey: true })), false)
  assert.equal(enterQueues(key('Enter', { metaKey: true, isComposing: true })), false)
})

test('submission turns a draft into a send, a side question or nothing', () => {
  assert.deepEqual(submission({ text: '  \n', attachments: [] }, { sessionId: 's1', running: false }), { kind: 'empty' })
  assert.deepEqual(submission({ text: 'Hello  \n', attachments: [] }, { sessionId: 's1', running: false }),
    { kind: 'send', sessionId: 's1', text: 'Hello', attachments: [], placement: 'transcript' })
  const photo = { type: 'image', key: 'p1', mediaType: 'image/png', data: 'AA==' }
  const file = { type: 'file', key: 'f1', name: 'report.pdf' }
  assert.deepEqual(submission({ text: '', attachments: [photo, file] }, { sessionId: 's1', running: true }),
    { kind: 'send', sessionId: 's1', text: '', attachments: [photo, file], placement: 'queued' })
  assert.deepEqual(submission({ text: '/side how far along?', attachments: [file] }, { sessionId: 's1', running: true }),
    { kind: 'side', sessionId: 's1', args: 'how far along?', attachments: [file] })
  assert.deepEqual(sendPayload({ sessionId: 's1', text: 'Hi', requestId: 'r1' }), { sessionId: 's1', text: 'Hi', requestId: 'r1' })
  assert.deepEqual(sendPayload({ sessionId: 's1', text: '', requestId: 'r2' }, ['img-1']), { sessionId: 's1', text: '', requestId: 'r2', images: ['img-1'] })
  assert.deepEqual(sendPayload({ sessionId: 's1', text: '', requestId: 'r3' }, ['img-1'], ['file-1']),
    { sessionId: 's1', text: '', requestId: 'r3', images: ['img-1'], files: ['file-1'] })
})

test('ordinary follow-ups steer a confirmed turn, with a queue override and separate command and attachment handling', () => {
  const active = { sessionId: 's1', running: true, steerTurn: 4 }
  const plan = submission({ text: 'Check /src/a.ts', attachments: [] }, active)
  assert.equal(plan.placement, 'transcript')
  assert.deepEqual(sendPayload({ ...plan, requestId: 'r1' }), {
    sessionId: 's1', text: 'Check /src/a.ts', requestId: 'r1', mode: 'steer', expectedTurn: 4,
  })
  const queued = submission({ text: 'Another task' }, { ...active, mode: 'queue' })
  assert.equal(queued.placement, 'queued')
  assert.deepEqual(sendPayload({ ...queued, requestId: 'r2' }), { sessionId: 's1', text: 'Another task', requestId: 'r2', mode: 'queue' })
  assert.equal(submission({ text: '/compact' }, active).placement, 'queued')
  assert.equal(submission({ text: '/src/a.ts' }, active).expectedTurn, 4)
  assert.equal(submission({ text: 'Check this', attachments: [{ type: 'image' }] }, active).placement, 'queued')
  assert.equal(submission({ text: 'Wait' }, { ...active, steerTurn: null }).placement, 'queued')
  assert.equal(submission({ text: 'Start' }, { ...active, running: false }).mode, undefined)
})

test('clipboard file paste accepts mixed file types and leaves text-only paste alone', () => {
  const file = new File(['city,total\nTaipei,10'], 'report.csv', { type: 'text/csv' })
  const image = new File([new Uint8Array([0])], 'picture.png', { type: 'image/png' })
  const items = [
    { kind: 'string', type: 'text/plain' },
    { kind: 'file', getAsFile: () => file },
    { kind: 'file', getAsFile: () => image },
    { kind: 'file', getAsFile: () => null },
  ]
  assert.deepEqual(clipboardFiles({ files: [file, image], items }), [file, image])
  assert.deepEqual(clipboardFiles({ files: [], items }), [file, image])
  assert.deepEqual(clipboardFiles({ files: [], items: [items[0]] }), [])
})

test('the queue projection and pending sends follow session/state and the chat', () => {
  const state = {
    sessionId: 's1',
    status: 'running',
    queue: {
      nextStep: [],
      nextTurn: [{ id: 'q1', role: 'user', content: [{ type: 'text', text: 'later' }], source: { kind: 'user', rpcId: 'r1' } }],
    },
  }
  const inbox = queueProjection(state)
  assert.deepEqual(inbox['next-turn'].map(row => row.id), ['q1'])
  assert.deepEqual(queueProjection({})['next-turn'], [])
  const pending = [
    { requestId: 'r0', text: 'not yet sent', sent: false, at: 1000 },
    { requestId: 'r1', text: 'later', sent: true, at: 1000, placement: 'queued' },
    { requestId: 'r2', text: 'shown', sent: true, at: 1000, placement: 'transcript' },
    { requestId: 'r3', text: 'waiting', sent: true, at: 1000, placement: 'transcript' },
  ]
  const left = settleSubmissions(pending, { queue: inbox['next-turn'], items: [{ kind: 'user', text: 'shown', time: 2000 }] })
  assert.deepEqual(left.map(entry => entry.requestId), ['r0', 'r3'])
})

test('a confirmed send only reconciles the matching request even when the text is identical', () => {
  const earlier = { requestId: 'r1', text: 'repeat', sent: true, at: 1000, placement: 'transcript' }
  const later = { ...earlier, requestId: 'r2', at: 1001 }
  const items = [{ kind: 'user', requestId: 'r1', text: 'repeat', time: 1002 }]
  assert.deepEqual(settleSubmissions([earlier, later], { items }), [later])
  assert.deepEqual(settleSubmissions([later], { items }), [later])
  items.push({ ...items[0], requestId: 'r2', time: 1003 })
  assert.deepEqual(settleSubmissions([later], { items }), [])
})

function renderQueueRow(kind, text, running) {
  return renderToStaticMarkup(h(QueueDock, {
    useSession: select => select({ running, pendingSubmissions: [] }),
    useProjection: () => ({
      'next-turn': [{ id: 'q1', source: { kind }, content: [{ type: 'text', text }] }],
    }),
  }))
}

const cardReply = JSON.stringify({
  kind: 'answer_to_pending_question',
  questions: [{ id: 'q1', question: 'Which checks should run?' }],
  answers: [
    { id: 'elsewhere', selected: ['Another question'] },
    { id: 'q1', selected: ['Unit tests', 'Browser test'], custom: 'Check mobile too' },
  ],
})

test('a queued question reply previews the submitted choices and has no text editor', () => {
  const html = renderQueueRow('user-question-reply', cardReply, true)
  assert.match(html, /Unit tests · Browser test · Check mobile too/)
  assert.match(html, /Which checks should run\?/)
  assert.match(html, /Waiting for the current turn/)
  assert.doesNotMatch(html, /answer_to_pending_question|Another question|Edit queued message/)
  assert.match(html, /Delete queued message/)
  assert.match(html, /Steer queued message/)
})

test('the queue only interprets card replies identified by the host', () => {
  const html = renderQueueRow('user', cardReply, true)
  assert.match(html, /answer_to_pending_question/)
  assert.match(html, /Edit queued message/)
  assert.doesNotMatch(html, /bt-queue-answer/)
})

test('a malformed stored card reply falls back to a queue label', () => {
  const html = renderQueueRow('user-question-reply', '{broken reply', false)
  assert.match(html, /Queued answer/)
  assert.doesNotMatch(html, /broken reply|Edit queued message/)
})

test('createLiveSession reads the queue and changes it through the session controller methods', async () => {
  const calls = []
  const rpc = async (method, body) => {
    calls.push([method, body])
    if (method === 'session/state') {
      return { ok: true, value: { status: 'running', queue: { nextStep: [], nextTurn: [{ id: 'q1', content: [{ type: 'text', text: 'later' }], source: { kind: 'user', rpcId: 'r1' } }] } } }
    }
    return { ok: false, error: { code: 'session/steer-unavailable', message: 'gone' } }
  }
  const live = createLiveSession('s1', { rpc })
  live.addPending({ requestId: 'r1', text: 'later', placement: 'queued', sent: false, at: Date.now(), attachments: [] })
  live.markSent('r1')
  await live.refresh()
  assert.deepEqual(live.store.getSnapshot().inbox['next-turn'].map(row => row.id), ['q1'])
  assert.deepEqual(live.store.getSnapshot().pendingSubmissions, [])
  const result = await live.updateQueue('q1', { kind: 'steer' })
  assert.equal(result.error.code, 'session/steer-unavailable')
  assert.deepEqual(calls[0], ['session/state', { request: { sessionId: 's1' } }])
  assert.deepEqual(calls[1], ['session/updateQueue', { request: { sessionId: 's1', itemId: 'q1', action: { kind: 'steer' } } }])
  live.setRunning(true)
  assert.equal(live.store.getSnapshot().running, true)
  live.close()
  const before = calls.length
  await live.refresh()
  assert.equal(calls.length, before, 'a closed session reads nothing')
  const readOnly = createLiveSession('s2', { rpc, writable: false })
  await readOnly.refresh()
  assert.equal(calls.length, before)
})

test('remote queue steering uses the dedicated endpoint and only the current part and item IDs', async () => {
  const calls = []
  const rpc = workbenchComposerRpc(async (endpoint, payload) => {
    calls.push([endpoint, payload])
    if (endpoint === 'workbench-session-state') return { status: 'running', queue: { nextTurn: [] } }
    return { accepted: true }
  })
  const live = createLiveSession('old-part', { rpc })
  live.setPart('head')
  const edit = { kind: 'edit', content: [{ type: 'text', text: 'revised' }] }
  await live.updateQueue('q1', edit)
  await live.updateQueue('q2', { kind: 'remove' })
  assert.equal((await live.updateQueue('q1', { kind: 'steer' })).ok, true)
  live.close()

  const refresh = ['workbench-session-state', { sessionId: 'head' }]
  assert.deepEqual(calls, [
    ['chat-queue-update', { sessionId: 'head', itemId: 'q1', action: edit }], refresh,
    ['chat-queue-update', { sessionId: 'head', itemId: 'q2', action: { kind: 'remove' } }], refresh,
    ['chat-queue-steer', { sessionId: 'head', itemId: 'q1' }], refresh,
  ])
})

test('drafts and pending submissions release only the photo URLs they own', async () => {
  const blob = new Blob(['photo'], { type: 'image/png' })
  const drafts = createDraftStore()
  const draftPhoto = () => ({ blob, previewUrl: URL.createObjectURL(blob) })
  const first = draftPhoto()
  const second = draftPhoto()
  drafts.set('a', { attachments: [first] })
  drafts.set('b', { attachments: [second] })
  const pending = (requestId, placement = 'transcript') => {
    const { previewUrl } = draftPhoto()
    const entry = { requestId, text: '', placement, sent: false, attachments: [{ type: 'image', value: { previewUrl } }] }
    live.addPending(entry)
    return previewUrl
  }
  const live = createLiveSession('a', { rpc: async () => ({ ok: true, value: {
    status: 'running', queue: { nextTurn: [{ source: { rpcId: 'queued' } }] },
  } }) })

  const failed = pending('failed')
  drafts.clear('a')
  await assert.rejects(fetch(first.previewUrl))
  assert.equal(await (await fetch(failed)).text(), 'photo')
  live.dropPending('failed')
  await assert.rejects(fetch(failed))
  assert.equal(await (await fetch(second.previewUrl)).text(), 'photo')

  const shown = pending('shown')
  live.markSent('shown')
  live.settle([{ kind: 'user', requestId: 'shown' }])
  await assert.rejects(fetch(shown))
  const queued = pending('queued', 'queued')
  live.markSent('queued')
  await live.refresh()
  await assert.rejects(fetch(queued))

  const outstanding = pending('outstanding')
  live.close()
  await assert.rejects(fetch(outstanding))
  assert.equal(live.store.getSnapshot().pendingSubmissions.length, 0)
  drafts.set('b', { attachments: [] })
  await assert.rejects(fetch(second.previewUrl))
})

test('photos are scaled under the stage limit and encoded in chunks', () => {
  assert.deepEqual(scaledSize(800, 600, 200_000), { width: 800, height: 600 })
  const big = scaledSize(4000, 3000, MAX_STAGE_BYTES * 4)
  assert.ok(big.width <= 2048 && big.height <= 1536)
  assert.ok(big.width * big.height <= 4000 * 3000 / 4)
  const bytes = new Uint8Array(70_000).map((_, i) => i % 251)
  assert.equal(bytesToBase64(bytes), Buffer.from(bytes).toString('base64'))
})

test('the standalone shell reports a running turn in its session status', () => {
  const ctx = createStandaloneContext({ connection: { rpc: { call: async () => ({ ok: true, value: null }) } } })
  ctx.sessions.syncFromSnapshot([{ id: 'b1', sessionId: 's1' }, { id: 'b2', sessionId: 's2' }], [])
  const before = ctx.sessions.statusMap.getSnapshot()
  ctx.sessions.syncRunning({ s1: 1000 })
  const after = ctx.sessions.statusMap.getSnapshot()
  assert.notEqual(after, before)
  assert.equal(after.get('s1').running, true)
  assert.equal(after.get('s2').running, false)
  ctx.sessions.syncRunning({ s1: 1000 })
  assert.equal(ctx.sessions.statusMap.getSnapshot(), after, 'no change, no new status')
  ctx.sessions.syncRunning({})
  assert.equal(ctx.sessions.statusMap.getSnapshot().get('s1').running, false)
})

function writableProps(overrides = {}) {
  const roster = createSource(team(overrides.roster))
  const work = createSource(overrides.work ?? { bots: {}, approvals: [], turns: {} })
  const live = createLiveSession('bot-lead', { rpc: async () => ({ ok: false }) })
  if (overrides.running) live.setRunning(true)
  return {
    target: composerTarget(botTarget),
    roster: roster.getSnapshot(),
    rosterStore: roster,
    actions: { reportError: () => {}, noteHeldCard: () => {} },
    useRoster: createStoreHook(roster),
    useWork: createStoreHook(work),
    useCards: createStoreHook(createSource({})),
    useHeldCards: createStoreHook(createSource({})),
    drafts: createDraftStore(),
    live,
  }
}

test('the unconfirmed Bot delivery appears only in the affected conversation', () => {
  const block = { id: 'delivery-A', botId: 'bot-lead', sequence: 3, waiting: 2, failureCode: 'SERVER', failureStatus: 503, attemptToken: 'attempt-A' }
  const render = inboxBlocks => renderToStaticMarkup(h(WritableComposer, writableProps({ roster: { inboxBlocks } })))
  const html = render({ 'bot-lead': block })
  assert.match(html, /delivery-A/)
  assert.match(html, /SERVER 503/)
  assert.match(html, /2 more messages are waiting/)
  assert.match(html, /Stop waiting for this message/)
  assert.doesNotMatch(html, /attempt-A/)
  assert.doesNotMatch(render({ 'bot-helper': block }), /delivery-A/)
  assert.doesNotMatch(render({ 'bot-lead': { ...block, attemptToken: undefined } }), /Stop waiting for this message/)
})

test('WritableComposer draws the card, the attachment input and the approval card', () => {
  const idle = renderToStaticMarkup(h(WritableComposer, writableProps()))
  assert.match(idle, /data-composer-card=""/)
  assert.match(idle, /role="textbox"/)
  assert.match(idle, /contenteditable="true"/i)
  assert.match(idle, /type="file"/)
  assert.doesNotMatch(idle, /accept=/)
  assert.match(idle, /Message Lead/)
  assert.doesNotMatch(idle, /data-gb-stop/)
  assert.doesNotMatch(idle, /gb-sv-readonly-badge/)

  const olderHost = renderToStaticMarkup(h(WritableComposer, { ...writableProps(), canAttachFiles: false }))
  assert.match(olderHost, /accept="image\/jpeg,image\/png,image\/webp,image\/gif"/)

  const busy = renderToStaticMarkup(h(WritableComposer, writableProps({
    running: true,
    work: {
      bots: {},
      turns: { 'bot-lead': 1 },
      approvals: [{ id: 'a1', sessionId: 'bot-lead', botId: 'bot-lead', tool: 'bash', reason: 'Run a shell command', detail: { code: 'echo hi' }, at: 1, answerable: true }],
    },
  })))
  assert.match(busy, /data-gb-stop=""/)
  assert.match(busy, /data-approval-dock=""/)
  assert.match(busy, /bash/)
  assert.match(busy, /Allow once/)
  assert.match(busy, /Reject/)
  assert.doesNotMatch(busy, /Open Lead/, 'an own-chat approval is answered in place')
})

test('a first send shows startup status, while a later send waits for the active turn', async () => {
  const props = writableProps()
  const render = () => renderToStaticMarkup(h(WritableComposer, props))
  const row = { id: 'q1', source: { kind: 'user', rpcId: 'r1' }, content: [{ type: 'text', text: 'Hello' }] }
  let status = 'idle'
  let nextTurn = [row]
  props.live = createLiveSession('bot-lead', { rpc: async () => ({ ok: true, value: { status, queue: { nextTurn } } }) })
  props.live.addPending({ requestId: 'r1', text: 'Hello', placement: 'transcript', sent: false, at: 1000, attachments: [] })
  assert.match(render(), /Sending…/)
  props.live.markSent('r1')
  await props.live.refresh()
  const starting = render()
  assert.match(starting, /Message accepted\. Starting…/)
  assert.doesNotMatch(starting, /Waiting for the current turn|data-queue-dock/)

  status = 'running'
  nextTurn = []
  props.live.setRunning(true)
  props.live.settle([{ kind: 'user', requestId: 'r1', text: 'Hello', time: 1000 }])
  await props.live.refresh()
  assert.doesNotMatch(render(), /Message accepted\. Starting|Waiting for the current turn|data-queue-dock/)

  const second = { ...row, id: 'q2', source: { ...row.source, rpcId: 'r2' }, content: [{ type: 'text', text: 'Follow-up' }] }
  props.live.addPending({ requestId: 'r2', text: 'Follow-up', placement: 'queued', sent: false, at: 1001, attachments: [] })
  props.live.markSent('r2')
  nextTurn = [second]
  await props.live.refresh()
  const waiting = render()
  assert.match(waiting, /Waiting for the current turn/)
  assert.match(waiting, /data-queue-dock/)
  assert.doesNotMatch(waiting, /Message accepted\. Starting/)
})

test('the composer shows both actions for a steerable turn and moves a declined steer to the queue', async () => {
  const props = writableProps()
  const render = () => renderToStaticMarkup(h(WritableComposer, props))
  let state = { status: 'running', turn: 4, canSteer: true, queue: {} }
  props.live = createLiveSession('bot-lead', { rpc: async () => ({ ok: true, value: state }) })
  props.live.setRunning(true)
  props.drafts.set(props.target.sessionId, { text: 'Correction' })
  await props.live.refresh()
  assert.match(render(), /data-send-mode="queue"/)
  assert.doesNotMatch(render(), /aria-label="Send to current turn"/)

  state = { ...state, canSendSteer: true }
  await props.live.refresh()
  assert.equal(props.live.store.getSnapshot().steerTurn, 4)
  assert.match(render(), /aria-label="Queue message"/)
  assert.match(render(), /aria-label="Send to current turn"/)
  assert.match(render(), /aria-keyshortcuts="Meta\+Enter Control\+Enter"/)

  props.live.addPending({ requestId: 'steer-1', text: 'Correction', placement: 'transcript', mode: 'steer', sent: true })
  assert.match(render(), /Waiting for the Bot to read this message/)
  state = { status: 'idle', queue: { nextTurn: [{
    id: 'q1', source: { kind: 'user', rpcId: 'steer-1' }, content: [{ type: 'text', text: 'Correction' }],
  }] } }
  await props.live.refresh()
  assert.equal(props.live.store.getSnapshot().steerTurn, null)
  assert.deepEqual(props.live.store.getSnapshot().pendingSubmissions, [])
  assert.match(render(), /data-queue-dock/)
  assert.doesNotMatch(render(), /Waiting for the Bot to read this message|Send to current turn/)
})

test('a paired send with a lost acknowledgement is reconciled across parts by request ID', async () => {
  const props = writableProps()
  const render = () => renderToStaticMarkup(h(WritableComposer, props))
  const originalPart = props.target.sessionId
  const controller = new AbortController()
  const check = async (status) => {
    await props.live.refreshInputStatuses(async (input) => {
      assert.deepEqual(input, { sessionId: originalPart, requestId: 'send-1' })
      if (status === 'offline') throw new Error('unreachable')
      return { status, requestId: input.requestId, sessionId: 'new-head' }
    }, controller.signal)
  }
  const current = () => props.live.store.getSnapshot().pendingSubmissions[0]
  const retry = () => assert.fail('The receipt check never sends again')
  props.live.addPending({ requestId: 'send-1', sessionId: originalPart, text: 'Hello', placement: 'transcript', trackDelivery: true, sent: false })
  props.live.markUncertain('send-1', retry)
  assert.match(render(), /data-delivery-status="checking"/)
  await check('offline')
  assert.match(render(), /data-delivery-status="reconnecting"/)
  await check('unknown')
  assert.match(render(), /Retry delivery/)
  await check('moving')
  assert.match(render(), /data-delivery-status="moving"/)
  assert.equal(current().sent, true)
  assert.equal(current().retry, undefined)
  assert.doesNotMatch(render(), /Retry delivery/)

  props.live.setPart('new-head')
  assert.equal(props.live.store.getSnapshot().sessionId, 'new-head')
  await check('running')
  assert.match(render(), /data-delivery-status="running"/)
  props.live.settle([{ kind: 'user', requestId: 'another-send', text: 'Hello' }])
  assert.ok(current())
  const displayed = [{ kind: 'user', requestId: 'send-1', text: 'Hello' }]
  props.live.settle(displayed)
  assert.equal(current().inTranscript, true)
  assert.match(render(), /data-delivery-status="running"/)
  await check('completed')
  props.live.settle(displayed)
  assert.equal(current(), undefined)
  assert.doesNotMatch(render(), /data-delivery-status/)
})

test('WritableComposer carries the team\'s + and the conversation schedules chip', () => {
  const asked = []
  const props = writableProps()
  props.actions = { ...props.actions, godbot: { conversationSchedules: (args) => {
    asked.push(args)
    return h('button', { type: 'button', className: 'gb-auto-chat-chip' }, h('svg'))
  } } }
  const html = renderToStaticMarkup(h(WritableComposer, props))
  assert.match(html, /class="bt-plus"/)
  assert.match(html, /gb-auto-chat-chip/)
  assert.equal(asked.length, 1)
  assert.deepEqual(asked[0].conversation, { id: 'bot-lead', sessionId: 'bot-lead', readOnly: false })
})

test('a text-only workbench has no placeholder schedule button', () => {
  const html = renderToStaticMarkup(h(TextComposer, { disabledReason: 'Text only' }))
  assert.match(html, /class="bt-plus"/)
  assert.doesNotMatch(html, /gb-auto-chat-chip/)
})

test('ReadOnlyComposer keeps the read-only badge and the host\'s reason', () => {
  const html = renderToStaticMarkup(h(ReadOnlyComposer, { mode: 'read-only', roster: team({ readOnly: 'This Godbot workspace is open read-only.' }) }))
  assert.match(html, /只读模式/)
  assert.match(html, /This Godbot workspace is open read-only\./)
  assert.doesNotMatch(html, /role="textbox"/)
})

test('SessionView picks the composer from the host\'s read-only state', () => {
  const render = (roster, hooks) => renderToStaticMarkup(h(SessionView, {
    roster,
    rosterStore: createSource(roster),
    hooks,
    activeTarget: { sessionId: 'bot-lead', partId: null },
    client: {},
    actions: { reportError: () => {}, noteHeldCard: () => {} },
    useUi: () => ({}),
    feed: null,
  }))
  const readOnly = team({ readOnly: 'This Godbot workspace is open read-only.' })
  const ro = render(readOnly, {})
  assert.match(ro, /data-composer-mode="read-only"/)
  assert.match(ro, /只读模式/)
  assert.doesNotMatch(ro, /role="textbox"/)

  const roster = team()
  const work = createSource({ bots: {}, approvals: [], turns: {} })
  const rw = render(roster, {
    useRoster: createStoreHook(createSource(roster)),
    useWork: createStoreHook(work),
    workStore: work,
    useCards: createStoreHook(createSource({})),
    useHeldCards: createStoreHook(createSource({})),
  })
  assert.match(rw, /data-composer-mode="writable"/)
  assert.match(rw, /role="textbox"/)
  assert.doesNotMatch(rw, /只读模式/)
})

test('read-only paired room shows the member’s active tool without a session ID or timeline row', () => {
  const roster = team({ readOnly: 'Read only' })
  const html = renderToStaticMarkup(h(SessionView, {
    roster,
    sessionTarget: { kind: 'room', roomId: 'paired-room', sessionId: 'room-part' },
    actions: {},
    liveWork: { rooms: { 'paired-room': [{ botId: 'bot-lead', activeTool: { name: 'run_command', since: Date.now() }, replyWait: 'waiting' }] } },
  }))
  assert.match(html, /data-active-tool="run_command"/)
  assert.doesNotMatch(html, /data-reply-wait=/)
})

test('a name typed out in full after @ is marked as a mention, the longest name first', () => {
  const pattern = mentionPattern(['Publisher', 'Pub', 'Ed (lead)', ''])
  assert.deepEqual(mentionRuns('@Publisher', pattern), [{ text: '@Publisher', ref: true }])
  assert.deepEqual(mentionRuns('ask @Publisher, then @Pub. @Publ @Ed (lead)', pattern), [
    { text: 'ask ' }, { text: '@Publisher', ref: true }, { text: ', then ' }, { text: '@Pub', ref: true },
    { text: '. @Publ ' }, { text: '@Ed (lead)', ref: true },
  ])
  assert.deepEqual(mentionRuns('mail@Publisherx', pattern), [{ text: 'mail@Publisherx' }])
  assert.deepEqual(mentionRuns('plain', null), [{ text: 'plain' }])
})

test('standalone composer card stays stacked above the toolbar when body[data-gb-conversation] is absent', () => {
  const css = readFileSync(new URL('../src/shell/shell.css', import.meta.url), 'utf8')
  const cardRule = css.match(/\.gb-cmp-stack\s*>\s*\[data-composer-card\]\.gb-cmp-card\s*\{([^}]*)\}/)
  assert.ok(cardRule, 'expected higher-specificity rule for .gb-cmp-stack > [data-composer-card].gb-cmp-card')
  assert.match(cardRule[1], /flex-direction:\s*column\s*!important/)
  assert.match(cardRule[1], /flex-wrap:\s*nowrap\s*!important/)
  assert.match(cardRule[1], /align-items:\s*stretch\s*!important/)

  const boxRule = css.match(/\.gb-cmp-box\s*\{([^}]*)\}/)
  assert.ok(boxRule)
  assert.match(boxRule[1], /position:\s*relative/)
  assert.match(boxRule[1], /width:\s*100%/)

  const rowRule = css.match(/\.gb-cmp-row\s*\{([^}]*)\}/)
  assert.ok(rowRule)
  assert.match(rowRule[1], /width:\s*100%/)
})

test('composer seat stacks MemberDock vertically centered above the composer', () => {
  const roster = team()
  const work = createSource({
    bots: {},
    rooms: { 'room-1': [{ botId: 'bot-lead', since: 1000 }] },
    approvals: [],
    turns: {},
  })
  const html = renderToStaticMarkup(h(SessionView, {
    roster,
    rosterStore: createSource(roster),
    hooks: {
      useRoster: createStoreHook(createSource(roster)),
      useWork: createStoreHook(work),
      workStore: work,
      useCards: createStoreHook(createSource({})),
      useHeldCards: createStoreHook(createSource({})),
    },
    activeTarget: { sessionId: 'room-1', partId: null },
    client: {},
    actions: { reportError: () => {}, noteHeldCard: () => {}, showMemberWork: () => {} },
    useUi: () => ({}),
    feed: null,
  }))
  assert.match(html, /class="gb_root gb-sv-composer-wrap"[^>]*><div class="bt-mw-dock">[\s\S]*?<div class="gb-cmp-stack">/)

  const css = readFileSync(new URL('../src/shell/shell.css', import.meta.url), 'utf8')
  const wrapRule = css.match(/\.gb-sv-composer-wrap\s*\{([^}]*)\}/)
  assert.ok(wrapRule, 'expected .gb-sv-composer-wrap rule')
  assert.match(wrapRule[1], /flex-direction:\s*column\b/)
  assert.match(wrapRule[1], /align-items:\s*center\b/)

  const dockRule = css.match(/\.gb-sv-composer-wrap\s*>\s*\.bt-mw-dock\s*\{([^}]*)\}/)
  assert.ok(dockRule, 'expected .gb-sv-composer-wrap > .bt-mw-dock rule')
  assert.match(dockRule[1], /max-width:\s*100%/)
})

test('remote workbench composer renders pending secret cards on current and background Bot chats', () => {
  const bot = {
    id: 'bot-lead',
    name: 'Lead',
    sessionId: 'bot-lead',
    model: 'deepseek-official/deepseek-flash',
    openParts: [{ sessionId: 'bg-head', parts: ['bg-head'] }],
    conversations: [
      { id: 'bot-lead', head: 'bot-lead', parts: ['bot-lead'], current: true },
      { id: 'bg-head', head: 'bg-head', parts: ['bg-head'], background: true },
    ],
  }
  const roster = team({
    bots: [bot, { id: 'bot-helper', name: 'Helper', sessionId: 'bot-helper', model: 'deepseek-official/deepseek-flash' }],
    secrets: [],
    secretRequests: {
      'bot-lead': [
        { id: 'req-fill', sessionId: 'bg-head', name: 'DEPLOY_KEY', purpose: 'Publish build', kind: 'fill', status: 'pending' },
        { id: 'req-allow', sessionId: 'bot-lead', name: 'SHARED_KEY', purpose: 'Reuse token', kind: 'allow', status: 'pending', savedScope: ['bot-helper'] },
      ],
    },
  })
  const indexed = indexRoster(roster)
  const work = createSource({ bots: {}, approvals: [], turns: {} })
  const rosterStore = createSource(indexed)
  const remoteCall = async () => ({})
  const render = (sessionId, actions) => renderToStaticMarkup(h(WritableComposer, {
    target: { kind: 'bot', sessionId, botId: 'bot-lead', ownerId: 'bot-lead' },
    roster: indexed,
    rosterStore,
    actions,
    useRoster: createStoreHook(rosterStore),
    useUi: () => ({}),
    useWork: createStoreHook(work),
    useCards: createStoreHook(createSource({})),
    useHeldCards: createStoreHook(createSource({})),
    drafts: createDraftStore(),
    live: createLiveSession(sessionId),
    call: remoteCall,
  }))
  const secretActions = {
    secretSet: async () => true,
    secretAllow: async () => true,
    secretCancel: async () => true,
    noteHeldCard: () => {},
    reportError: () => {},
  }
  const onBg = render('bg-head', secretActions)
  assert.match(onBg, /bt-secret-dock/)
  assert.match(onBg, /DEPLOY_KEY/)
  assert.match(onBg, /SHARED_KEY/)
  assert.match(onBg, /Helper/)

  const withoutSecretActions = render('bg-head', { noteHeldCard: () => {}, reportError: () => {} })
  assert.doesNotMatch(withoutSecretActions, /bt-secret-dock/)
})

test('chatFileLimit raises the cap for local streaming and chunk-capable remote workbenches', () => {
  assert.equal(chatFileLimit({ local: true, canChunkFiles: false }), MAX_CHAT_FILE_BYTES)
  assert.equal(chatFileLimit({ local: false, canChunkFiles: true }), MAX_CHAT_FILE_BYTES)
  assert.equal(chatFileLimit({ local: false, canChunkFiles: false }), MAX_STAGE_BYTES)
})

test('stageChatFile streams locally, uses single-shot for small remote files, and chunks large remote files', async () => {
  const localFile = new Blob([new Uint8Array(2_000_000)])
  const localCalls = []
  const localStaged = await stageChatFile(
    { name: 'local-big.bin', file: localFile },
    {
      local: true,
      call: async () => { throw new Error('local upload must not use JSON stage-file') },
      uploadLocalFile: async (file, name) => {
        localCalls.push({ file, name })
        return { id: 'local-id' }
      },
    },
  )
  assert.equal(localStaged.id, 'local-id')
  assert.deepEqual(localCalls, [{ file: localFile, name: 'local-big.bin' }])

  // Small remote files stay on single-shot stage-file.
  const smallCalls = []
  const smallBytes = new Uint8Array([1, 2, 3, 4])
  const smallStaged = await stageChatFile(
    { name: 'small.bin', file: new Blob([smallBytes]) },
    {
      local: false,
      canChunkFiles: true,
      call: async (endpoint, payload) => {
        smallCalls.push([endpoint, payload])
        return { id: 'small-id' }
      },
    },
  )
  assert.equal(smallStaged.id, 'small-id')
  assert.equal(smallCalls.length, 1)
  assert.equal(smallCalls[0][0], 'stage-file')
  assert.equal(smallCalls[0][1].data, Buffer.from(smallBytes).toString('base64'))

  // Large remote files stream through stage-file-upload in bounded chunks.
  const largeBytes = new Uint8Array(MAX_STAGE_BYTES + 200_000).map((_, i) => i % 251)
  const assembled = []
  const progress = []
  const chunkCalls = []
  const largeStaged = await stageChatFile(
    { name: 'remote-big.bin', file: new Blob([largeBytes]) },
    {
      local: false,
      canChunkFiles: true,
      onProgress: (done, total) => progress.push([done, total]),
      call: async (endpoint, payload) => {
        chunkCalls.push([endpoint, payload.op, payload.offset])
        if (payload.op === 'start') return { uploadId: 'up-1', chunkBytes: 512 * 1024 }
        if (payload.op === 'chunk') {
          const decoded = Buffer.from(payload.data, 'base64')
          assembled.push(decoded)
          return { offset: payload.offset + decoded.length }
        }
        if (payload.op === 'finish') return { id: 'chunked-id' }
        throw new Error('unexpected op ' + payload.op)
      },
    },
  )
  assert.equal(largeStaged.id, 'chunked-id')
  assert.equal(chunkCalls[0][1], 'start')
  assert.equal(chunkCalls.at(-1)[1], 'finish')
  assert.equal(chunkCalls.filter(([, op]) => op === 'chunk').length, 4)
  assert.deepEqual(Buffer.concat(assembled), Buffer.from(largeBytes))
  assert.deepEqual(progress.at(-1), [largeBytes.length, largeBytes.length])

  // Mid-upload failure aborts the remote upload cleanly.
  const abortCalls = []
  await assert.rejects(
    stageChatFile(
      { name: 'fail.bin', file: new Blob([largeBytes]) },
      {
        local: false,
        canChunkFiles: true,
        call: async (_endpoint, payload) => {
          abortCalls.push(payload.op)
          if (payload.op === 'start') return { uploadId: 'up-fail', chunkBytes: 512 * 1024 }
          if (payload.op === 'chunk') throw new Error('relay dropped')
          if (payload.op === 'abort') return true
          throw new Error('unexpected')
        },
      },
    ),
    /relay dropped/,
  )
  assert.deepEqual(abortCalls, ['start', 'chunk', 'abort'])
})

test('slashGroups and inline skill triggers discover Agent skills, Godbot skills and native CLI commands', () => {
  assert.deepEqual(triggerAt('Use $dyt', 'Use $dyt', { inlineSkills: true }),
    { trigger: '$', query: 'dyt', length: 4, skillsOnly: true })
  assert.deepEqual(triggerAt('Check /off', 'Check /off', { inlineSkills: true }),
    { trigger: '/', query: 'off', length: 4, skillsOnly: true })
  assert.equal(triggerAt('https://example.com/path', 'https://example.com/path', { inlineSkills: true }), null)
  assert.equal(triggerAt('src/shell/Composer.js', 'src/shell/Composer.js', { inlineSkills: true }), null)

  const catalog = normalizeSlashCatalog({
    route: 'local-codex-cli',
    agentName: 'Codex CLI',
    probePending: false,
    items: [
      { id: 'cli-skill:dyt-ashare', name: 'dyt-ashare', kind: 'skill', source: 'cli-skill', sourceLabel: 'Codex CLI', description: '中国 A股 股票行情与技术分析', acceptsAttachments: true },
      { id: 'bot-skill:release-check', name: 'release-check', kind: 'skill', source: 'bot-skill', sourceLabel: 'Bot', description: 'Release readiness gate', acceptsAttachments: true },
      { id: 'team-skill:office', name: 'office', kind: 'skill', source: 'team-skill', sourceLabel: 'Team', description: 'Read DOCX and XLSX documents', acceptsAttachments: true },
      { id: 'cli-command:review', name: 'review', kind: 'command', source: 'cli-command', sourceLabel: 'Codex CLI', description: 'Review uncommitted changes', inputHint: 'Optional review focus' },
    ],
  })

  const opened = []
  const roster = createSource(team())
  const actions = {
    openSettings: (page, focus) => opened.push(['settings', page, focus]),
    openBotDetails: botId => opened.push(['bot-details', botId]),
  }

  const groups = slashGroups({ roster, actions, sessionId: 'bot-lead', botId: 'bot-lead', query: '', catalog })
  assert.deepEqual(groups.map(group => group.key), ['commands', 'cli-skills', 'godbot-skills'])
  const [commands, agentSkills, godbotSkills] = groups
  assert.equal(commands.rows[0].command, 'goal')
  assert.deepEqual(agentSkills.rows.map(row => row.label), ['/dyt-ashare'])
  assert.deepEqual(godbotSkills.rows.map(row => row.label), ['/release-check', '/office'])
  assert.equal(commands.rows.some(row => row.label === '/review' && row.slashCommand?.name === 'review'), true)
  const modelShortcut = commands.rows.find(row => row.label === '/model')
  assert.ok(modelShortcut)
  modelShortcut.run()
  assert.deepEqual(opened.at(-1), ['bot-details', 'bot-lead'])

  // Description keyword search (including Chinese keywords) matches skills.
  const byKeyword = slashGroups({ roster, actions, sessionId: 'bot-lead', query: '股票', catalog })
  assert.deepEqual(byKeyword.flatMap(g => g.rows.map(r => r.label)), ['/dyt-ashare'])

  const skillsOnly = slashGroups({ roster, actions, sessionId: 'bot-lead', query: '', catalog, skillsOnly: true })
  assert.deepEqual(skillsOnly.map(group => group.key), ['cli-skills', 'godbot-skills'])

  // Already-picked skills are excluded, and commands hide once a skill chip is active.
  const afterPick = slashGroups({
    roster,
    actions,
    sessionId: 'bot-lead',
    query: '',
    catalog,
    selectedSkills: [catalog.items[0]],
  })
  assert.deepEqual(afterPick.map(group => group.key), ['godbot-skills'])
})

test('selected skill chips coexist with attachments and references, force queue mode, and render in WritableComposer', () => {
  const props = writableProps()
  const id = props.target.sessionId
  const skills = [
    { id: 'cli-skill:dyt-ashare', name: 'dyt-ashare', source: 'cli-skill', description: 'A-share data' },
    { id: 'team-skill:office', name: 'office', source: 'team-skill', description: 'Office tools' },
  ]
  props.drafts.set(id, { skills })
  const selfContained = props.drafts.get(id)
  assert.equal(draftEmpty(selfContained), false)

  const html = renderToStaticMarkup(h(WritableComposer, props))
  assert.match(html, /data-composer-skill="cli-skill:dyt-ashare"/)
  assert.match(html, /data-composer-skill="team-skill:office"/)
  assert.doesNotMatch(html, /class="gb-cmp-send"[^>]*disabled/)

  // Running turn: skills never steer mid-turn; they queue as their own turn and carry attachments + references.
  const refs = [conversation('ref-1')]
  const file = { type: 'file', key: 'f1', name: 'report.xlsx' }
  const plan = submission(
    { text: 'Compare Q4 sheets', skills, attachments: [file], conversationRefs: refs },
    { sessionId: id, running: true, steerTurn: 3 },
  )
  assert.equal(plan.kind, 'send')
  assert.equal(plan.placement, 'queued')
  assert.equal(plan.mode, undefined)
  assert.deepEqual(sendPayload({ ...plan, requestId: 'req-skill-1' }, [], ['file-id-1']), {
    sessionId: id,
    requestId: 'req-skill-1',
    text: 'Compare Q4 sheets',
    skills: [
      { source: 'cli-skill', name: 'dyt-ashare' },
      { source: 'team-skill', name: 'office' },
    ],
    conversationRefs: [{ botId: 'bot-helper', conversationId: 'ref-1' }],
    files: ['file-id-1'],
  })

  // Standalone native slash commands cannot combine with attachments or references.
  const slashCommand = { id: 'cli-command:review', name: 'review', source: 'cli-command', inputHint: 'Focus area' }
  assert.equal(
    submission({ text: 'auth', slashCommand, attachments: [file] }, { sessionId: id, running: false }).kind,
    'command-attachments',
  )
  assert.equal(
    submission({ text: 'auth', slashCommand, conversationRefs: refs }, { sessionId: id, running: false }).kind,
    'reference-command',
  )
  const cmdPlan = submission({ text: 'check edge cases', slashCommand }, { sessionId: id, running: true, steerTurn: 2 })
  assert.deepEqual(sendPayload({ ...cmdPlan, requestId: 'req-cmd-1' }), {
    sessionId: id,
    requestId: 'req-cmd-1',
    text: 'check edge cases',
    slashCommand: { source: 'cli-command', name: 'review' },
  })
})
