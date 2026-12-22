import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { test } from 'node:test'
import { install } from '../../src/host/team-runtime/core/inbox.js'
import { SOURCE_KIND } from '../../src/host/team-runtime/core/constants.js'
import { install as installHandoffs } from '../../src/host/team-runtime/core/handoffs.js'
import { tmpdir } from 'node:os'

function uncertainQueue(t, { text, code = 'LOCAL_AGENT_ERROR', status = 503, token = 'original', failRead = false } = {}) {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 5000 })
  const to = 'recipient'
  const inputs = []
  const received = []
  const handlers = new Map()
  const argsOf = id => ({ exchangeId: id, role: 'request', fromId: 'sender', toId: to, sessionId: to, text: id })
  const first = { id: 'first', conversation: to, sequence: 1, args: argsOf('first'), state: 'blocked',
    reason: 'ENGINE_RECEIPT_UNKNOWN', attempt: { token: 'original', sessionId: to, turn: 1, provider: 'local-claude-code' } }
  const row = id => rt.state.botInbox[id]
  const source = { kind: SOURCE_KIND, exchangeId: 'first', inboxAttempt: token }
  const events = [
    { type: 'turn/start', data: { turn: 1 } }, { type: 'user/message', data: { source } },
    ...(text ? [{ type: 'assistant/message', data: { message: { content: [{ type: 'text', text }] } } }] : []),
    { type: 'turn/end', data: { turn: 1, reason: code === 'completed' ? { kind: 'completed' }
      : { kind: 'error', error: { code, status, message: 'private failure detail' } } } },
  ]
  const agent = { id: to, status: 'idle', model: { current: () => ({ provider: 'test', model: 'm' }) },
    followup(message) { inputs.push(message); agent.status = 'running' } }
  const llm = { prepareCall: async () => {}, async *stream({ messages }) {
    received.push(messages.map(m => m.source.exchangeId))
    yield { type: 'text-delta', text: 'ok' }
  } }
  const rt = {
    home: tmpdir(), live: new Map(), state: { botInbox: { first }, works: { parent: { open: ['first', 'second'] }, first: { parent: 'parent' } } },
    ctx: { on: (name, fn) => handlers.set(name, fn), effect: fn => t.after(fn()),
      get: name => name === 'llm' ? llm : new Map([[to, agent]]) },
    own: (table, key) => table[key], load: async () => {}, readOnly: () => undefined, save: async () => {},
    botOf: id => ({ id }), selfOf: id => id, chatOf: id => id, isBotSession: () => true, ensureCapabilities: async () => {},
    resolveAgent: async () => agent, warn: (...args) => assert.fail(args.join(' ')),
    relayMessage: ({ exchangeId, inboxAttempt }) => ({ id: inboxAttempt, source: { kind: SOURCE_KIND, exchangeId, inboxAttempt } }),
    async *eventsBackwards() { if (failRead) throw new Error('unavailable'); yield* events.toReversed() },
  }
  installHandoffs(rt)
  install(rt)
  const advance = async ms => {
    t.mock.timers.tick(ms)
    await new Promise(resolve => setImmediate(resolve))
  }
  const start = async () => {
    await rt.bootBotInbox()
    for (const id of ['second', 'third']) await rt.enqueueBotDelivery(argsOf(id))
    await advance(0)
    await advance(0)
  }
  const acceptNext = async () => {
    const message = inputs.at(-1)
    const turn = inputs.length + 1
    rt.live.set(to, { turn })
    handlers.get('agent/inbox/claimed')({ agent, message, turn })
    await Array.fromAsync(handlers.get('llm/stream')({ sessionId: to, provider: 'test', messages: [{ source }, message] }))
    const retry = async () => 'retry'
    const policy = handlers.get('agent/request-error')
    assert.equal(await policy({ agent, turn }, retry), undefined)
    assert.equal(await policy({ agent: { id: 'elsewhere' }, turn }, retry), 'retry')
    handlers.get('session/event')({ id: to }, { type: 'step/end', data: { turn } })
    assert.equal(await policy({ agent, turn }, retry), 'retry')
    rt.live.delete(to)
    agent.status = 'idle'
    handlers.get('agent/status')({ agent, status: 'idle' })
    await advance(0)
  }
  return { rt, first, row, start, advance, inputs, received, acceptNext, to }
}

test('a 503 with no receipt waits for an audited head-only stop, including across a failed save', async t => {
  const { rt, row, start, advance, inputs, received, acceptNext, to } = uncertainQueue(t)
  await start()
  for (let i = 0; i < 3; i++) await advance(5000)
  assert.equal(inputs.length, 0)
  assert.equal(row('first').retryAt, undefined)
  assert.equal(row('second').attempt, undefined)
  const head = rt.inboxBlocks()[to]
  assert.equal(head.waiting, 2)
  assert.equal(head.failureStatus, 503)
  assert.doesNotMatch(JSON.stringify(head), /private failure detail/u)
  const stop = patch => rt.stopInboxHead({ ...head, sessionId: to, ...patch }, 'browser')
  for (const patch of [{ id: 'second' }, { attemptToken: 'stale' }, { botId: 'sender' }, { sessionId: 'other' }])
    assert.equal(await stop(patch), false)
  const saving = Promise.withResolvers()
  rt.save = () => saving.promise
  const pending = stop()
  rt.wakeBotInbox(to)
  await advance(0)
  assert.equal(inputs.length, 0, 'the following row must wait for the commit')
  saving.reject(new Error('disk full'))
  await assert.rejects(pending, /disk full/u)
  assert.equal(row('first').state, 'blocked')
  assert.deepEqual(rt.state.works.parent.open, ['first', 'second'])
  rt.save = async () => {}
  assert.equal(await stop(), true)
  assert.equal(await stop(), false)
  assert.deepEqual(rt.state.works.parent.open, ['second'])
  assert.deepEqual(row('first').resolution, { actor: 'browser', action: 'stop', reason: 'ENGINE_RECEIPT_UNKNOWN', at: Date.now() })
  assert.equal(row('first').acceptedAt, undefined)
  assert.equal(row('first').attempt.token, 'original')
  await advance(0)
  assert.equal(inputs[0].source.exchangeId, 'second')
  await acceptNext()
  await acceptNext()
  await advance(30000)
  assert.deepEqual(received, [['second'], ['third']])
  assert.deepEqual(inputs.map(input => input.source.exchangeId), ['second', 'third'])
})

test('rechecking the same missing receipt without an HTTP status does not keep writing the team', async t => {
  const { rt, start, advance, inputs, first } = uncertainQueue(t, { status: 0 })
  await start()
  let writes = 0
  rt.save = async () => { writes++ }
  for (let i = 0; i < 3; i++) await advance(5000)
  assert.ok(first.check > Date.now())
  assert.equal(writes, 0)
  assert.equal(inputs.length, 0)
})

test('stopping an unconfirmed reply releases only the wait for its saved result', async t => {
  const { rt, first, start, advance, inputs, to } = uncertainQueue(t)
  Object.assign(first.args, { role: 'reply', work: 'parent', replyTo: 'child' })
  const result = { id: 'child', text: 'saved answer' }
  const parent = { to, open: ['child', 'sibling'], results: [result] }
  rt.state.works = { parent }
  await start()
  const stop = () => rt.stopInboxHead({ ...rt.inboxBlocks()[to], sessionId: to }, 'phone')
  rt.save = async () => { throw new Error('disk full') }
  await assert.rejects(stop, /disk full/u)
  assert.deepEqual(parent.open, ['child', 'sibling'])
  rt.save = async () => {}
  assert.equal(await stop(), true)
  assert.deepEqual(parent.open, ['sibling'])
  assert.deepEqual(parent.results, [result])
  assert.equal(rt.state.botInbox.first.acceptedAt, undefined)
  await advance(0)
  assert.equal(inputs[0].source.exchangeId, 'second')
})

test('recovery requires evidence for the same attempt', async t => {
  for (const [name, options, expected] of [
    ['completed', { code: 'completed', text: 'done' }, 'replied'],
    ['partial answer then 503', { text: 'started' }, 'accepted'],
    ['wrong token', { code: 'completed', text: 'other', token: 'stale' }, 'unknown'],
    ['unreadable history', { failRead: true }, 'unknown'],
    ['pre-input refusal', { code: 'NO_ADAPTER' }, 'retry'],
  ]) await t.test(name, async t => {
    const { first, start, advance, inputs } = uncertainQueue(t, options)
    first.args.audience = 'user'
    await start()
    if (expected === 'retry') {
      assert.ok(first.retryAt)
      await advance(1000)
      assert.deepEqual(inputs.map(m => m.source.exchangeId), ['first'])
      assert.notEqual(inputs[0].source.inboxAttempt, 'original')
    } else if (expected === 'unknown') {
      assert.equal(first.acceptedAt, undefined)
      assert.equal(first.retryAt, undefined)
      assert.equal(inputs.length, 0)
    } else {
      assert.ok(first.acceptedAt)
      assert.equal(first.retryAt, undefined)
      if (expected === 'replied') assert.equal(first.state, 'replied')
      else assert.equal(first.reason, 'LOCAL_AGENT_ERROR')
      assert.deepEqual(inputs.map(m => m.source.exchangeId), ['second'])
    }
  })
})

test('only the executing recipient records milestones on an accepted request', async () => {
  const info = { role: 'request', exchangeId: 'message' }
  const row = { id: 'message', state: 'accepted', attempt: { sessionId: 'part', turn: 3 },
    args: { role: 'request', fromId: 'sender', toId: 'worker', sessionId: 'part' } }
  const rt = {
    ctx: { on() {}, effect() {} }, state: { botInbox: { message: row } },
    own: (table, key) => table[key], readOnly: () => undefined, selfOf: () => 'worker',
    live: new Map([['part', { turn: 3, info }], ['other', { turn: 3, info }]]),
    save: async () => {}, redactSecrets: line => line.replace('fixture-key', '[hidden]'),
  }
  install(rt)
  assert.equal(await rt.recordInboxProgress('other', 'wrong conversation'), false)
  await assert.rejects(rt.recordInboxProgress('part', '  '), /Write a progress update/u)
  assert.equal(await rt.recordInboxProgress('part', 'Waiting for\nfixture-key', true), true)
  const saved = row.progress
  assert.equal(saved.text, 'Waiting for [hidden]')
  assert.equal(saved.blocked, true)
  assert.equal(row.state, 'accepted')
  assert.deepEqual(rt.inboxExchanges('sender', 'worker')[0].delivery.progress, saved)
  rt.save = async () => { throw new Error('disk unavailable') }
  await assert.rejects(rt.recordInboxProgress('part', 'replacement'), /disk unavailable/u)
  assert.equal(row.progress, saved)
  row.state = 'replied'
  assert.equal(await rt.recordInboxProgress('part', 'late result'), false)
})

test('an accepted delivery retries recovery when preparing its reply fails', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
  const args = {
    exchangeId: 'request', role: 'request', fromId: 'sender', toId: 'recipient',
    fromPart: 'sender', sessionId: 'recipient', text: 'Check inventory',
  }
  const row = {
    id: args.exchangeId, conversation: 'recipient', sequence: 1, args,
    state: 'accepted', acceptedAt: 900, attempt: { token: 'input', sessionId: 'recipient', turn: 1 },
  }
  const source = { kind: SOURCE_KIND, exchangeId: args.exchangeId, inboxAttempt: row.attempt.token, senderPart: 'sender' }
  const events = [
    { type: 'turn/start', data: { turn: 1 } },
    { type: 'user/message', data: { source } },
    { type: 'assistant/message', data: { message: { content: [{ type: 'text', text: 'Inventory checked' }] } } },
    { type: 'turn/end', data: { reason: { kind: 'completed' } } },
  ]
  const bots = { sender: { id: 'sender' }, recipient: { id: 'recipient' } }
  const warnings = []
  let recoveries = 0
  const rt = {
    state: { botInbox: { [row.id]: row } }, live: new Map(),
    ctx: { on() {}, effect: effect => t.after(effect()), get: () => new Map() },
    own: (table, key) => Object.hasOwn(table, key) ? table[key] : undefined,
    load: async () => {}, save: async () => {}, readOnly: () => undefined,
    warn: (...args) => warnings.push(args),
    chatOf: id => id, botOf: id => bots[id], closeWork() {}, exchangesOf: () => [],
    isBotSession: id => Object.hasOwn(bots, id), resolveAgent: async () => ({ status: 'running' }),
    async *eventsBackwards() { yield* events.toReversed() },
    relayMessage: () => ({ source }),
    async finishRecoveredInbox(sessionId, target, text) {
      if (++recoveries === 1) throw new Error('Reply attachment store is temporarily unavailable')
      await rt.inboxReply(row.id, sessionId, target, text)
    },
  }
  install(rt)
  await rt.bootBotInbox()
  const advance = async ms => {
    t.mock.timers.tick(ms)
    await new Promise(resolve => setImmediate(resolve))
  }
  await advance(0)
  assert.equal(recoveries, 1)
  assert.equal(warnings.length, 1)
  assert.equal(row.state, 'accepted')
  await advance(5000)
  assert.equal(recoveries, 2)
  assert.equal(row.state, 'replied')
  await advance(30_000)
  assert.equal(recoveries, 2)
  const replies = rt.inboxExchanges('sender', 'recipient').filter(item => item.replyTo === row.id)
  assert.deepEqual(replies.map(item => item.text), ['Inventory checked'])
})

test('an unaccepted delivery keeps its position on retry and a scoped stop preserves later work', async t => {
  const handlers = new Map()
  const bots = { sender: { id: 'sender' }, recipient: { id: 'recipient' } }
  const inputs = []
  const agent = {
    id: 'recipient', status: 'running',
    model: { current: () => ({ provider: 'fixture', model: 'model' }) },
    followup(message) { inputs.push(message) },
  }
  const state = { bots }
  const rt = {
    state, live: new Map(), chatOwners: new Map([['recipient', 'recipient']]),
    ctx: {
      on: (name, listener) => handlers.set(name, listener),
      effect: effect => t.after(effect()),
      get: name => name === 'llm' ? { prepareCall: async () => {} } : { get: () => agent },
    },
    load: async () => {}, save: async () => {}, readOnly: () => undefined,
    warn: (...args) => assert.fail(args.join(' ')),
    own: (table, key) => Object.hasOwn(table, key) ? table[key] : undefined,
    selfOf: id => id, botOf: id => bots[id], chatOf: id => id,
    isBotSession: id => id in bots, sameWork: () => true,
    resolveAgent: async () => agent, ensureCapabilities: async () => {},
    relayMessage: ({ exchangeId, inboxAttempt, text }) => ({
      id: inboxAttempt, source: { kind: SOURCE_KIND, exchangeId, inboxAttempt },
      content: [{ type: 'text', text }],
    }),
  }
  install(rt)
  const enqueue = (id, text, previous) => rt.enqueueBotDelivery({
    exchangeId: id, role: 'request', fromId: 'sender', toId: 'recipient',
    fromPart: 'sender', sessionId: 'recipient', text,
  }, { previous })
  const first = await enqueue('first', 'OPS-123 Verify the manifest')
  const second = await enqueue('second', 'OPS-124 Count stock')
  const rows = () => rt.inboxForChat('recipient', 'recipient')
  assert.deepEqual(rows().map(row => row.sequence), [1, 2])

  const idle = () => {
    agent.status = 'idle'
    handlers.get('agent/status')({ agent, status: 'idle' })
  }
  async function waitForInput(count) {
    for (let ticks = 0; ticks < 100 && inputs.length < count; ticks++) await delay(5)
    assert.equal(inputs.length, count)
  }
  idle()
  await waitForInput(1)
  agent.status = 'running'
  rt.live.set('recipient', { turn: 1 })
  handlers.get('agent/inbox/claimed')({ agent, message: inputs[0], turn: 1 })
  handlers.get('session/event')({ id: 'recipient' }, {
    type: 'turn/end', data: { turn: 1, reason: { kind: 'error', error: { code: 'UNSUPPORTED_REASONING_EFFORT' } } },
  })
  assert.equal(rows()[0].state, 'blocked')
  assert.equal(rows()[0].reason, 'UNSUPPORTED_REASONING_EFFORT')
  assert.equal(rows()[1].state, 'queued')
  assert.equal(rt.inboxCanAnswer(first.id), false)

  const supplement = {
    fromId: 'sender', fromPart: 'sender', toId: 'recipient', toUser: false,
    text: 'OPS-123 Add the crate count',
  }
  assert.equal(rt.unreadBotDelivery('recipient', { ...supplement, initiator: { kind: 'schedule', readOnly: true } }), undefined)
  const previous = rt.unreadBotDelivery('recipient', supplement)
  const merged = await enqueue('first', 'OPS-123 Verify the manifest and crate count', previous)
  assert.equal(merged.id, first.id)
  assert.equal(merged.sequence, first.sequence)
  assert.equal(rows()[1].id, second.id)
  idle()
  await waitForInput(2)
  assert.equal(inputs[1].source.exchangeId, first.id)
  assert.match(inputs[1].content[0].text, /crate count/u)
  assert.notEqual(inputs[1].source.inboxAttempt, inputs[0].source.inboxAttempt)

  agent.status = 'running'
  rt.live.set('recipient', { turn: 2 })
  handlers.get('agent/inbox/claimed')({ agent, message: inputs[1], turn: 2 })
  // Goal and work-board stops cancel just the turn and pass keepInbox to DSH.
  handlers.get('session/event')({ id: 'recipient' }, {
    type: 'turn/end', data: { turn: 2, reason: { kind: 'aborted', reason: { kind: 'user' } } },
  })
  assert.equal(rows()[0].state, 'stopped')
  assert.equal(rows()[1].state, 'queued')
  idle()
  await waitForInput(3)
  assert.equal(inputs[2].source.exchangeId, second.id)
  assert.equal(rt.stopBotInbox('recipient', 'recipient'), true)
  assert.equal(rows()[1].state, 'stopped')
})

test('a legacy accepted Codex request recovers only when both histories support it', async t => {
  for (const outcome of ['interrupted', 'completed', 'user-stop']) {
    await t.test(outcome, async t => {
      t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
      const args = { role: 'request', exchangeId: 'request', fromId: 'sender', toId: 'recipient',
        fromPart: 'sender', sessionId: 'recipient', text: 'Original request' }
      const prior = { kind: SOURCE_KIND, exchangeId: args.exchangeId, inboxAttempt: 'old-attempt' }
      const blocked = { id: args.exchangeId, conversation: 'recipient', sequence: 1, args,
        acceptedAt: 500, state: 'blocked', reason: 'REPLY_UNKNOWN',
        attempt: { token: prior.inboxAttempt, sessionId: 'recipient', turn: 1, native: { turnId: 'native-1' } } }
      const reason = outcome === 'user-stop' ? { kind: 'aborted', reason: { kind: 'user' } } : {
        kind: 'error', error: { code: 'LOCAL_AGENT_INTERRUPTED', message: 'Godbot closed the native agent session before the turn finished.' },
      }
      const events = [
        { type: 'turn/start', data: { turn: 1 } },
        { type: 'user/message', data: { source: prior } },
        { type: 'turn/end', data: { turn: 1, reason } },
      ]
      const messages = []
      const native = []
      const replies = []
      const bots = { sender: { id: 'sender' }, recipient: { id: 'recipient' } }
      const agent = { status: 'idle', model: { current: () => ({ provider: 'local-codex-cli', model: 'fixture' }) },
        followup: message => messages.push(message) }
      const rt = {
        state: { botInbox: { [blocked.id]: blocked } }, live: new Map(),
        ctx: { on() {}, effect: effect => t.after(effect()),
          get: name => name === 'llm' ? { prepareCall: async () => {} } : { get: () => agent } },
        own: (table, key) => Object.hasOwn(table, key) ? table[key] : undefined,
        load: async () => {}, save: async () => {}, readOnly: () => undefined,
        warn: (...args) => assert.fail(args.join(' ')),
        chatOf: id => id, botOf: id => bots[id], isBotSession: id => id in bots,
        closeWork() {}, dropWork() {}, exchangesOf: () => [],
        resolveAgent: async () => agent, ensureCapabilities: async () => {},
        async *eventsBackwards() { yield* events.toReversed() },
        relayMessage: ({ text, exchangeId, inboxAttempt, resumeOf }) => ({
          id: inboxAttempt, text, source: { exchangeId, inboxAttempt, resumeOf },
        }),
        readCodexInboxDelivery: async (id, _binding, messageId) => {
          native.push([id, messageId])
          return { status: outcome, text: 'Already completed', turnId: 'native-1' }
        },
        async finishRecoveredInbox(sessionId, target, text) {
          replies.push(text)
          await rt.inboxReply(blocked.id, sessionId, target, text)
        },
      }
      install(rt)
      await rt.bootBotInbox()
      for (let step = 0; step < 4; step++) {
        t.mock.timers.tick(0)
        await new Promise(resolve => setImmediate(resolve))
      }
      if (outcome === 'interrupted') {
        assert.equal(messages.length, 1)
        assert.equal(messages[0].source.exchangeId, blocked.id)
        assert.match(messages[0].source.resumeOf, /^resume\/request\//u)
        assert.match(messages[0].text, /Check what is already done/u)
        assert.doesNotMatch(messages[0].text, /Original request/u)
        assert.equal(rt.inboxForChat('recipient', 'recipient')[0].acceptedAt, 500)
      } else {
        assert.ok(messages.every(message => message.source.exchangeId !== blocked.id))
        assert.equal(blocked.state, outcome === 'completed' ? 'replied' : 'stopped')
      }
      assert.deepEqual(replies, outcome === 'completed' ? ['Already completed'] : [])
      assert.deepEqual(native, outcome === 'user-stop' ? [] : [['recipient', 'request']])
    })
  }
})
