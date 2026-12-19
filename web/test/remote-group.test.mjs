import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement as h } from 'react'
import { renderToStaticMarkup as render } from 'react-dom/server'
import { groupDirectory, newGroup, GroupDirectoryNote } from '../../src/client/team-ui/group-directory.js'
import { GroupSettingsForm, NewGroupForm } from '../../src/client/team-ui/group-settings.js'
import { teamActions } from '../../src/client/team-ui/team-actions.js'
import { indexRoster, roomMembers } from '../../src/client/team-ui/sources.js'
import { linkMentions } from '../../src/client/team-ui/text.js'
import { mentionableBots, userTextParts } from '../../src/client/team-ui/user-message.js'
import { mentionMenu, mentionGroups } from '../src/shell/composer-model.js'
import { renderRoomRows } from '../src/shell/room-rows.js'

const target = 'godbot://bot/device-000001/shared'
const bot = { id: 'shared', name: 'Scout' }
const remote = { id: target, botName: 'Scout', machineId: 'device-000001', machineName: 'Lab', name: 'Scout · Lab' }
const room = { id: 'team', name: 'Group', admin: 'owner', members: ['owner', bot.id, target], remoteMembers: { [target]: remote } }
const roster = indexRoster({ bots: [{ id: 'owner', name: 'Lead' }, bot], rooms: [room], prefs: {} })

test('group discovery separates duplicate devices, ignores mismatched targets and keeps partial results', () => {
  const second = target.replace('000001', '000002')
  const directory = groupDirectory({ machines: [
    { id: remote.machineId, name: 'Lab', bots: [{ ...bot, target }, { ...bot, target: second }, { ...bot, target: 'shared' }] },
    { id: 'device-000002', name: 'Lab', bots: [{ ...bot, target: second }] },
    { id: 'failed', name: 'Studio', error: 'offline', bots: [{ ...bot, target: 'godbot://bot/failed/shared' }] },
    { id: 'empty', name: 'Desktop', bots: [] },
  ] })
  assert.deepEqual(directory.bots.map(b => b.id), [target, second])
  assert.deepEqual(directory.bots.map(b => b.name), ['Scout · Lab · 000001', 'Scout · Lab · 000002'])
  const note = render(h(GroupDirectoryNote, { directory }))
  assert.match(note, /Studio · Offline/)
  assert.match(note, /Desktop · No Bots on this machine/)
  assert.match(note, /receive group text/)
  assert.ok(groupDirectory({ machines: [] }).notes.length)
  assert.ok(groupDirectory(null).notes.length)
})

test('group writes submit the full address and only allow local admins', async () => {
  const requests = []
  const actions = teamActions({ call: async (name, args) => requests.push({ name, args }), after: p => p })
  await actions.groupBotDirectory()
  const mixed = newGroup('owner', [target])
  await actions.createRoom(mixed.ids, mixed.options)
  await actions.updateRoom(room.id, { add: [target] })
  await actions.updateRoom(room.id, { remove: [target] })
  assert.deepEqual(requests, [
    { name: 'bot-directory', args: { group: true } },
    { name: 'create-room', args: { members: ['owner', target], admin: 'owner', greet: true } },
    { name: 'update-room', args: { id: room.id, add: [target] } },
    { name: 'update-room', args: { id: room.id, remove: [target] } },
  ])
  assert.equal(newGroup(target, [bot.id]), null)
  assert.equal(newGroup('', [target]), null)
  assert.equal(newGroup(null, ['owner', target]), null)
  assert.equal(newGroup('', [target, target]), null)
  assert.equal(newGroup('owner', Array.from({ length: 12 }, (_, i) => String(i))), null)
  const pair = [target, target.replace('000001', '000002')]
  assert.deepEqual(newGroup('', pair), { ids: pair, options: { admin: '', mode: 'everyone' } })
})

test('settings can start a remote-only group and manage saved members with no spare local candidates', () => {
  const actions = { groupBotDirectory: async () => ({ machines: [] }) }
  const empty = indexRoster({ bots: [], rooms: [] })
  assert.match(render(h(NewGroupForm, { roster: empty, actions })), /No admin/)
  const html = render(h(GroupSettingsForm, { room, roster, actions }))
  assert.match(html, /Members · 3/)
  assert.match(html, /Add member/)
  assert.match(html, /Remove Scout · Lab from the group/)
  assert.doesNotMatch(html, /Make admin · Scout · Lab|Open Scout · Lab/)
  assert.match(html, /Make admin · Scout"/)
})

test('the room roster keeps offline members addressable without creating local chats', () => {
  assert.equal(roster.byId[target], undefined)
  assert.deepEqual(roomMembers(roster, room).map(b => b.id), room.members)
  const matches = mentionGroups(roster, room.id, 'Lab')
  assert.deepEqual(matches.map(g => g.machine), ['Lab'])
  assert.equal(matches[0].rows[0].insert, '@Scout · Lab ')
  assert.equal(matches[0].rows[0].token, undefined)
  assert.equal(mentionMenu(roster, 'owner', 'Lab').length, 0)
  const message = '@Scout · Lab and @Scout'
  const parts = userTextParts(message, mentionableBots(roster, room.id))
  assert.deepEqual(parts.map(p => p.bot?.id), [target, undefined, bot.id])
  assert.equal(linkMentions(message, roomMembers(roster, room), 'owner'), '@Scout · Lab and [Scout](https://bots.local/shared)')
  const rows = renderRoomRows({ sessionId: room.id, roster, actions: {}, items: [
    { kind: 'user', id: 'one', text: message },
    { kind: 'bot', id: 'two', botId: target, text: 'Ready' },
    { kind: 'event', id: 'three', botId: target, event: 'failed', text: 'the remote workbench is offline or its bot directory is unavailable' },
  ] })
  const html = render(h('div', null, rows))
  assert.match(html, /Scout · Lab/)
  assert.match(html, /Ready/)
  assert.match(html, /No reply from Scout · Lab · the remote workbench is offline/)
  assert.doesNotMatch(html, /Switch its model/)
  assert.doesNotMatch(html, /Open Scout · Lab/)
})
