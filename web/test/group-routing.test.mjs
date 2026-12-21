import assert from 'node:assert/strict'
import test from 'node:test'
import { estimateGroupRoute, roomMode, roomModes, routeCaption } from '../../src/team/group-routing.js'
import { receiptCaption } from '../../src/shared/work-board.js'
import { sendPayload } from '../src/shell/composer-model.js'

const members = [{ id: 'a', name: 'Dev' }, { id: 'b', name: 'Dev Ops' }, { id: 'c', name: 'QA' }]
const room = { id: 'room', mode: 'smart', admin: 'c', routingVersion: 1 }
const t = s => s

test('room modes are gated by host support and the presence of an admin', () => {
  assert.deepEqual(roomModes(room).map(([id]) => id), ['smart', 'admin', 'everyone', 'mentions'])
  assert.deepEqual(roomModes({}).map(([id]) => id), ['admin', 'everyone'])
  assert.equal(roomMode({ mode: 'admin' }, false), 'everyone')
  assert.equal(roomMode(room, false), 'mentions')
  assert.equal(roomMode({ mode: 'mentions' }, false), 'mentions')
  assert.equal(roomMode(room, true), 'smart')
})

test('draft recipients respect quotes, literals, longest names, direct mentions and mode', () => {
  const preview = (text, mode = 'smart') => estimateGroupRoute({ ...room, mode }, members, text)
  const quoted = '↪ #7 \n> @all @QA\n\x60@QA\x60 @Dev Ops @Dev @Dev'
  assert.deepEqual(preview(quoted), { ids: ['b', 'a'], reason: 'mention' })
  assert.deepEqual(preview('someone@Dev.test [link](@QA)'), { ids: [], reason: 'pending' })
  assert.deepEqual(preview('plain', 'admin'), { ids: ['c'], reason: 'admin' })
  assert.deepEqual(preview('plain', 'mentions'), { ids: [], reason: 'mentions' })
  assert.equal(routeCaption(preview('plain', 'everyone'), members, t), 'Everyone in turn')
  assert.deepEqual(preview('@所有人', 'mentions'), { ids: ['a', 'b', 'c'], reason: 'all' })
  assert.equal(routeCaption(preview(quoted), members, t), 'Dev Ops · Dev')
})

test('send keeps an explicit empty list separate from automatic routing and leaves text intact', () => {
  const base = { sessionId: 'room', text: '@all keep as a note', requestId: 'same' }
  assert.deepEqual(sendPayload(base), base)
  for (const groupRecipients of [[], ['a', 'c']]) {
    assert.deepEqual(sendPayload({ ...base, groupRecipients }), { ...base, groupRecipients })
  }
})

test('receipts use the host decision and actual delivery states', () => {
  assert.equal(receiptCaption({ groupRoute: { ids: [], reason: 'manual' } }, members, t), 'Record only')
  assert.equal(receiptCaption({ groupRoute: { ids: ['c'], reason: 'task' }, delivery: { c: 'posted' } }, members, t), 'Task owner   QA · Replied')
  assert.equal(receiptCaption({ delivery: { b: 'accepted' } }, members, t), 'Dev Ops · Received')
})
