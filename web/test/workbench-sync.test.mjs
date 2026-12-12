import assert from 'node:assert/strict'
import test from 'node:test'
import { createWorkbenchSyncReader, observeWorkbench, workbenchSyncCapability } from '../../src/client/workbench-sync.js'
import { readPairedPage } from '../src/shell/PairedSessionView.js'

const token = char => char.repeat(22)

test('unchanged roster reuses the value and only a completed wait immediately watches again', async () => {
  const state = { capabilities: [workbenchSyncCapability], revision: 8 }
  const reader = createWorkbenchSyncReader()
  const first = await reader.read(async hint => {
    assert.deepEqual(hint, {})
    return { ...state, sync: { token: token('a') } }
  })
  assert.deepEqual(first, state)
  assert.equal(await reader.read(async hint => {
    assert.deepEqual(hint, { token: token('a'), wait: true })
    return { sync: { token: token('a'), unchanged: true } }
  }, { wait: true }), first)
  assert.equal(reader.delay(2000), 2000)
  assert.equal(await reader.read(async () => ({
    sync: { token: token('a'), unchanged: true, waited: true },
  }), { wait: true }), first)
  assert.ok(reader.delay(2000) < 2000)
})

test('paired tail sync updates mutable rows in target order while older pages retain their cursor', async () => {
  const reader = createWorkbenchSyncReader({ chat: true })
  const target = { kind: 'bot', botId: 'release', activePartId: 'head', sessionId: 'head' }
  const first = { timeline: true, threadHead: 'head', sessionId: 'head', items: [
    { kind: 'user', text: 'Oldest' },
    { kind: 'user', text: 'Prompt' },
    { kind: 'bot', text: 'Draft', live: true },
  ], cursor: { beforeSeq: 24 } }
  const initial = await readPairedPage(async (endpoint, payload) => {
    assert.equal(endpoint, 'chat')
    assert.equal(payload.threadHead, 'head')
    assert.deepEqual(payload.sync, {})
    return { ...first, sync: { token: token('x'), rows: ['a', 'b', 'c'].map(token) } }
  }, target, null, true, { reader })
  const finalReply = { kind: 'bot', text: 'Final reply' }
  const active = await readPairedPage(async (_, payload) => {
    assert.deepEqual(payload.sync, { token: token('x'), rows: ['a', 'b', 'c'].map(token), wait: true })
    return { ...first, items: [finalReply], cursor: { beforeSeq: 25 },
      sync: { token: token('y'), rows: ['b', 'd'].map(token), delta: true, changed: [1] } }
  }, target, null, true, { reader, wait: true })
  assert.deepEqual(active, { ...first, items: [first.items[1], finalReply], cursor: { beforeSeq: 25 } })
  assert.equal(active.items[0], initial.items[1])

  const earlier = { ...first, items: [first.items[0]], cursor: null }
  assert.equal(await readPairedPage(async (_, payload) => {
    assert.deepEqual(payload.cursor, { beforeSeq: 25 })
    assert.equal(payload.sync, undefined)
    return earlier
  }, target, active.cursor, true, { reader }), earlier)
  assert.equal(await readPairedPage(async (_, payload) => {
    assert.deepEqual(payload.sync, { token: token('y'), rows: ['b', 'd'].map(token) })
    return { sync: { token: token('y'), unchanged: true } }
  }, target, null, true, { reader }), active)
})

test('an invalid tail patch reseeds rather than showing missing or misordered rows', async () => {
  const reader = createWorkbenchSyncReader({ chat: true })
  await reader.read(async () => ({ items: [{ id: 1 }], sync: { token: token('a'), rows: [token('b')] } }))
  const hints = []
  const value = await reader.read(async hint => {
    hints.push(hint)
    return hints.length === 1
      ? { items: [], sync: { token: token('c'), rows: [token('d')], delta: true, changed: [] } }
      : { items: [{ id: 3 }], sync: { token: token('c'), rows: [token('d')] } }
  })
  assert.deepEqual(hints, [{ token: token('a'), rows: [token('b')] }, {}])
  assert.deepEqual(value.items, [{ id: 3 }])
})

test('legacy targets keep using full reads and late aborted responses cannot overwrite a newer snapshot', async () => {
  const reader = createWorkbenchSyncReader({
    supported: value => value.capabilities?.includes(workbenchSyncCapability) === true,
  })
  const legacy = { revision: 11 }
  assert.equal(await reader.read(async () => legacy), legacy)
  assert.equal(await reader.read(async hint => {
    assert.equal(hint, undefined)
    return legacy
  }, { wait: true }), legacy)

  reader.reset()
  const controller = new AbortController()
  const slow = Promise.withResolvers()
  const superseded = reader.read(() => slow.promise, { signal: controller.signal })
  const rejection = assert.rejects(superseded, { name: 'AbortError' })
  controller.abort()
  const next = { capabilities: [workbenchSyncCapability], revision: 12 }
  await reader.read(async () => ({ ...next, sync: { token: token('n') } }))
  slow.resolve({ ...next, revision: 11, sync: { token: token('o') } })
  await rejection
  const current = await reader.read(async hint => {
    assert.deepEqual(hint, { token: token('n') })
    return { sync: { token: token('n'), unchanged: true } }
  })
  assert.deepEqual(current, next)
})

test('a refresh supersedes a pending watch with one nonwaiting read', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const calls = []
  const loop = observeWorkbench(async (signal, wait) => {
    calls.push(wait)
    if (wait) await new Promise(resolve => signal.addEventListener('abort', resolve, { once: true }))
  }, () => 75)
  t.after(() => loop.close())
  await Promise.resolve()
  t.mock.timers.tick(75)
  assert.deepEqual(calls, [false, true])
  loop.refresh()
  loop.refresh()
  await Promise.resolve()
  await Promise.resolve()
  t.mock.timers.tick(0)
  assert.deepEqual(calls, [false, true, false])
})
