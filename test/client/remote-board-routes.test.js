import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { readRemoteBoardCard, remoteBoardHash, remoteBoardRoute } from '../../src/client/remote-board-routes.js'

test('remote board links keep the item and selected phase', () => {
  const route = { id: 'GB-412', phase: 'history' }
  assert.equal(remoteBoardHash(route), '#/godbot/work/GB-412?phase=history')
  assert.deepEqual(remoteBoardRoute(remoteBoardHash(route)), route)
  assert.deepEqual(remoteBoardRoute('#/godbot/work?phase=review'), { id: '', phase: 'review' })
  assert.deepEqual(remoteBoardRoute('#/godbot/work/GB-412?phase=unknown'), { id: 'GB-412', phase: '' })
  assert.equal(remoteBoardRoute('#/godbot/work/GB-0'), null)
  assert.equal(remoteBoardRoute('#/godbot/chat/main'), null)
})

test('an exact remote card lookup also resolves archived items in one request', async () => {
  const card = { id: 'GB-412', title: 'Archived work' }
  const signal = new AbortController().signal
  const call = async (endpoint, query, receivedSignal) => {
    assert.equal(endpoint, 'board-view')
    assert.equal(receivedSignal, signal)
    assert.deepEqual(query, { id: card.id, limit: 100 })
    return { focusId: card.id, columns: [{ phase: 'history', items: [card] }] }
  }
  assert.deepEqual(await readRemoteBoardCard(call, card.id, signal), card)
})

test('a missing exact-match result makes no request for other pages', async () => {
  const queries = []
  const result = await readRemoteBoardCard(async (_, query) => {
    queries.push(query)
    return { focusId: query.id, columns: [] }
  }, 'GB-412', new AbortController().signal)
  assert.equal(result, undefined)
  assert.deepEqual(queries, [{ id: 'GB-412', limit: 100 }])
})

test('a link into an older peer reads later pages when it ignores the ID filter', async () => {
  const card = { id: 'GB-412', title: 'Card after the first page' }
  const cursor = [1, 2, 3]
  const queries = []
  const result = await readRemoteBoardCard(async (_, query) => {
    queries.push(query)
    if (!query.phase) return { columns: [{ phase: 'todo', items: [{ id: 'GB-413' }], next: cursor }] }
    if (query.phase === 'history') return { columns: [{ phase: 'history', items: [] }] }
    return { columns: [{ phase: 'todo', items: [card] }] }
  }, card.id, new AbortController().signal)
  assert.deepEqual(result, card)
  assert.deepEqual(queries, [
    { id: card.id, limit: 100 },
    { id: card.id, limit: 100, phase: 'history' },
    { id: card.id, limit: 100, phase: 'todo', after: { todo: cursor } },
  ])
})

test('leaving a link cancels the older-peer fallback before its next request', async () => {
  const controller = new AbortController()
  const queries = []
  await assert.rejects(readRemoteBoardCard(async (_, query) => {
    queries.push(query)
    controller.abort()
    return { columns: [{ phase: 'todo', items: [], next: [1, 2, 3] }] }
  }, 'GB-412', controller.signal), { name: 'AbortError' })
  assert.equal(queries.length, 1)
})
