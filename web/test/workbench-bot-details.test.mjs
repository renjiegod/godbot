import assert from 'node:assert/strict'
import test from 'node:test'
import { detailActions, detailRequest, detailRoster } from '../src/shell/workbench-bot-model.js'
import { indexRoster } from '../../src/client/team-ui/sources.js'
import { remoteBoardRoute, remoteBoardHash } from '../../src/client/remote-board-routes.js'

const selected = { id: 'a', sessionId: 'part-a', name: 'Same name', role: 'stale', model: 'old', pinned: true,
  avatar: { image: 'photo' }, parts: ['older'] }
const other = { id: 'b', sessionId: 'part-b', name: 'Other Bot' }
const roster = indexRoster({
  bots: [selected, other], rooms: [], capabilities: ['workbench-session-v1', 'workbench-bot-details-v1'],
  models: [{ ref: 'cli/m' }, { ref: 'other/model' }], sections: [{ id: 's', name: 'Shared' }],
})

test('a fresh Bot editor keeps session and avatar data while clearing removed settings', () => {
  const detail = {
    bot: { id: 'a', sessionId: 'part-a', name: 'Changed', permission: 'read-only' },
    routingModels: ['cli/m'], section: { id: 's', name: 'Shared', description: 'New description' },
    capabilities: [{ kind: 'skill', name: 'one' }], mainBotIds: ['b', 'a'],
  }
  const current = detailRoster(roster, selected, detail)
  assert.equal(current.byId.older.name, 'Changed')
  assert.equal(current.byId['part-a'], current.byId.a)
  assert.equal(current.byId.a.avatar.image, 'photo')
  assert.equal(current.byId.a.model, undefined)
  assert.equal(current.byId.a.role, undefined)
  assert.equal(current.byId.a.pinned, undefined)
  assert.equal(current.byId.b, other)
  assert.deepEqual(current.capabilities, detail.capabilities)
  assert.deepEqual(current.mainBotIds, ['b', 'a'])
  assert.equal(current.sections[0].description, 'New description')
  assert.deepEqual(current.models.map(m => m.agentRoutingEligible), [true, false])
  assert.equal(roster.byId.a.name, 'Same name')
  assert.equal(roster.capabilities[0], 'workbench-session-v1')
  assert.throws(() => detailRoster(roster, other, detail))
  assert.equal(detailRoster(roster, selected, null).readOnly, true)
})

test('a Bot management grant exposes policies without the target’s desktop controls or credential editor', () => {
  const team = new Proxy({}, { get: (obj, key) => key })
  const actions = detailActions(team)
  for (const name of ['computerSetLevel', 'computerRevokeApp', 'phoneControl', 'memoryView', 'setBotSkill', 'setBotCapability']) {
    assert.equal(actions[name], name)
  }
  for (const name of ['computerTakeover', 'computerSystemStatus', 'computerPermission', 'computerStop', 'folderPick', 'setProviderKey']) {
    assert.equal(actions[name], undefined)
  }
})

test('each mounted detail transport fixes its Bot and peer even if two peers share a Bot ID', async () => {
  const calls = []
  const make = peer => detailRequest(async (endpoint, body, signal) => {
    calls.push({ peer, endpoint, body, signal })
  }, 'a')
  const original = make('first')
  const next = make('second')
  const signal = new AbortController().signal
  await next('view', {}, signal)
  await original('update-bot', { id: 'a', role: 'editor' })
  assert.deepEqual(calls, [
    { peer: 'second', endpoint: 'workbench-bot-details', body: { botId: 'a', op: 'view', params: {} }, signal },
    { peer: 'first', endpoint: 'workbench-bot-details', body: { botId: 'a', op: 'update-bot', params: { id: 'a', role: 'editor' } }, signal: undefined },
  ])
})

test('Bot and section board links preserve filters, without interpreting unrelated query fields', () => {
  for (const filters of [{ owner: 'session-123' }, { section: 'dev_team' }]) {
    const route = { id: 'GB-5', phase: 'history', filters }
    assert.deepEqual(remoteBoardRoute(remoteBoardHash(route)), route)
  }
  assert.deepEqual(remoteBoardRoute('#/godbot/work?owner=a%2Fb&op=delete&section=..'), { id: '', phase: '' })
})
