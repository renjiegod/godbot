import test from 'node:test'
import assert from 'node:assert/strict'
import { mentionSpans } from '../../godbot/shared/mentions.js'
import { chooseCommentAddress } from '../../godbot/shared/work-board-discussion-format.js'
import type { Room } from '../connection.ts'
import { groupDirectoryUnsupported, groupMembers, groupSelection, remoteGroupChoices } from './group-members.ts'
import { mentionAddress, mentionBots, mentionWireText, readBotDirectory } from './mention-directory.ts'
import { patchRoom } from './optimistic.ts'

const local = [{ id: 'b', name: 'Scout' }, { id: 'lead', name: 'Lead' }]
const a = 'godbot://bot/d-lab-a/b'
const b = 'godbot://bot/d-lab-b/b'
const directory = readBotDirectory({ machineName: 'Desk', machines: [
  { id: 'd-lab-a', name: 'Lab', bots: [{ ...local[0], target: a }, { ...local[0], target: b }] },
  { id: 'd-lab-b', name: 'Lab', bots: [{ ...local[0], target: b }] },
  { id: 'studio', name: 'Studio', error: 'Offline', bots: [{ ...local[0], target: 'godbot://bot/studio/b' }] },
] })
const remote = remoteGroupChoices(directory, 'Desk', 'Ungrouped')

test('devices with matching Bot IDs and names use separate target addresses and disambiguated labels', () => {
  assert.deepEqual(remote.map(bot => bot.id), [a, b])
  assert.notEqual(remote[0].name, remote[1].name)
  assert.match(remote[0].name, /Scout.*Lab/)
})

test('only local members can lead, even when remote members are selected first', () => {
  const picked = new Set([a, 'b', 'lead'])
  assert.deepEqual(groupSelection(picked, a, local, remote).payload,
    { members: ['b', a, 'lead'], admin: 'b', greet: true })
  assert.deepEqual(groupSelection(picked, 'lead', local, remote).payload,
    { members: ['lead', a, 'b'], admin: 'lead', greet: true })
  assert.deepEqual(groupSelection(picked, '', local, remote).payload,
    { members: [a, 'b', 'lead'], admin: '', mode: 'everyone' })
  assert.deepEqual(groupSelection(new Set([a, b]), 'lead', [], remote).payload,
    { members: [a, b], admin: '', mode: 'everyone' })
  assert.deepEqual(groupSelection(new Set(['lead', 'b']), null, local, []).payload,
    { members: ['lead', 'b'], admin: 'lead', greet: true })
})

test('lost directory entries, private Bots and invalid group sizes block creation', () => {
  const stale = groupSelection(new Set([a, b, 'lead']), null, local, [remote[0]])
  assert.deepEqual(stale.missing, [b])
  assert.equal(stale.payload, null)
  assert.equal(groupSelection(new Set(['b', a]), null, [{ ...local[0], private: true }], remote).payload, null)
  assert.equal(groupSelection(new Set([a]), null, local, remote).payload, null)
  const bots = Array.from({ length: 12 }, (_, i) => ({ id: String(i), name: String(i) }))
  const many = new Set(bots.map(bot => bot.id))
  assert.ok(groupSelection(many, null, bots, remote).payload)
  many.add(a)
  assert.equal(groupSelection(many, null, bots, remote).payload, null)
})

test('offline members use the room name for group @, highlight, and removal without a directory read', () => {
  const name = 'Scout · Lab 2'
  const room: Room = { id: 'r', name: 'Test', members: ['b', a, 'lead'],
    remoteMembers: { [a]: { id: a, name, machineId: 'd-lab-a', machineName: 'Lab', botName: 'Scout' } } }
  const members = groupMembers(room, local)
  assert.deepEqual(members.map(bot => bot.name), ['Scout', name, 'Lead'])
  const options = mentionBots(members, [], 'Desk', 'Ungrouped', undefined, room.remoteMembers)
  const match = mentionAddress('@Lab', 4, options)!
  assert.deepEqual(match.options.map(option => option.id), [a])
  assert.equal(match.options[0].target, undefined)
  const { body } = chooseCommentAddress('@Lab', match, match.options[0])
  assert.equal(mentionWireText({ text: body, selections: [] }), '@' + name + ' ')
  assert.equal(mentionSpans(body, members)[0].bot?.id, a)
  const removed = patchRoom(room, { remove: [a] })
  assert.deepEqual(groupMembers(removed, local), local)
  assert.deepEqual(patchRoom(removed, { add: [a] }).members, ['b', 'lead', a])
})

test('older group directory support is distinguished from offline or partial results', () => {
  assert.equal(groupDirectoryUnsupported({ code: 'bot/not-found' }), true)
  assert.equal(groupDirectoryUnsupported({ code: 'bot/unavailable', message: "Cross-machine bot messaging is available in a bot's own chat." }), true)
  assert.equal(groupDirectoryUnsupported({ code: 'bot/unavailable', message: 'Offline' }), false)
  assert.equal(readBotDirectory({ machines: [], error: 'Offline' }).error, 'Offline')
})
