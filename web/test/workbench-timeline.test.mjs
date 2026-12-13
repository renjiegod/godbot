import assert from 'node:assert/strict'
import test from 'node:test'
import { joinWorkbenchText, loadWorkbenchExchange, loadWorkbenchExecution } from '../src/shell/workbench-timeline.js'
import { mergePolledHistory } from '../src/shell/session-helpers.js'

test('paging, polling and settling an oversized Markdown reply keep its prefix exactly once', () => {
  const piece = (offset, text, live) => ({
    kind: 'bot', time: 10, timelineId: 'step-' + offset, workbenchTextKey: 'step',
    workbenchTextOffset: offset, text, live,
  })
  const ordinary = { kind: 'user', time: 3, text: 'Earlier' }
  const prefix = piece(0, '**bo', true)
  let rows = [ordinary, prefix, piece(4, 'ld', true)]
  rows = mergePolledHistory(rows, [piece(4, 'ld**.', true)])
  assert.deepEqual(joinWorkbenchText(rows).map(row => row.text), ['Earlier', '**bold**.'])
  // When the tail is saved, its time changes. The cursor still refers to the same step.
  rows = mergePolledHistory(rows, [{ ...piece(4, 'ld**.', false), time: 20 }])
  assert.deepEqual(joinWorkbenchText(rows).map(row => [row.text, row.live]), [['Earlier', undefined], ['**bold**.', false]])
  assert.equal(prefix.live, true)
  assert.equal(joinWorkbenchText([ordinary, ...rows.slice(1), rows.at(-1)]).at(-1).text, '**bold**.')
  assert.deepEqual(mergePolledHistory([ordinary, prefix], []), [ordinary])
})

test('paired execution reads every page and sends only its conversation identifiers', async () => {
  const requests = []
  const call = async (endpoint, payload) => {
    assert.equal(endpoint, 'workbench-execution')
    requests.push(payload)
    const events = { 2: [{ id: 'a' }, { id: 'b' }], tail: [{ id: 'c' }] }
    return payload.before ? { events: events[2] } : { events: events.tail, before: 2, running: true }
  }
  const result = await loadWorkbenchExecution(call, { botId: 'bot', sessionId: 'part', turn: 1, action: 'unused', raw: 'private' })
  assert.deepEqual(requests, [{ botId: 'bot', sessionId: 'part', turn: 1 }, { botId: 'bot', sessionId: 'part', turn: 1, before: 2 }])
  assert.deepEqual(result, { events: [{ id: 'a' }, { id: 'b' }, { id: 'c' }], running: true })
})

test('a paired exchange reads every page within the selected conversation', async () => {
  const pair = { a: 'bot-a', b: 'bot-b', sessionId: 'part' }
  const requests = []
  const result = await loadWorkbenchExchange(async (endpoint, request) => {
    assert.equal(endpoint, 'exchange')
    requests.push(request)
    return request.before ? { items: [{ id: 'first' }] } : { items: [{ id: 'latest' }], before: 'latest' }
  }, pair)
  assert.deepEqual(requests, [{ ...pair, page: true }, { ...pair, page: true, before: 'latest' }])
  assert.deepEqual(result.map(row => row.id), ['first', 'latest'])
  await assert.rejects(loadWorkbenchExchange(async () => ({ items: [{ id: 'latest' }], before: 'latest' }), pair),
    /Invalid workbench exchange cursor/u)
})
