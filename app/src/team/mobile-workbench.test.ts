import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mobileAgents, mobileListing, mobileRoster, mobileTarget, readMobileRoster, supportsMobile, verifiedCreation, workspaceEvent } from './mobile-workbench.ts'

const computer = { server: 'wss://example.test/v1/link', name: 'Desk', hostDeviceId: 'a', hostKey: 'ka' }

test('the mobile roster is scoped to the physical host, pairing source, phone and account session', () => {
  const mobile = mobileTarget(computer, 'phone')
  assert.equal(mobile.mobileHostDeviceId, 'a')
  assert.notEqual(mobile.hostDeviceId, computer.hostDeviceId)
  assert.equal(mobile.hostDeviceId, mobileTarget({ ...computer, name: 'Renamed' }, 'phone').hostDeviceId)
  for (const changed of [{ hostKey: 'rotated' }, { hostDeviceId: 'b' }, { server: 'wss://elsewhere.invalid' }]) {
    assert.notEqual(mobile.hostDeviceId, mobileTarget({ ...computer, ...changed }, 'phone').hostDeviceId)
  }
  const account = (sessionId: string) => mobileTarget({ ...computer, relayAccount: { kind: 'team-host', sessionId } }, 'phone')
  assert.notEqual(mobile.hostDeviceId, account('a').hostDeviceId)
  assert.notEqual(account('a').hostDeviceId, account('b').hostDeviceId)
  assert.notEqual(mobile.hostDeviceId, mobileTarget(computer, 'other').hostDeviceId)
  assert.throws(() => mobileTarget({ ...computer, relayAccount: { kind: 'computer-host', sessionId: 'a' } }, 'phone'))
  assert.throws(() => mobileTarget(mobile, 'phone'))
})

test('both handshakes must support the phone workspace and feeds never cross', () => {
  const ok = { api: 1, plugin: { name: 'dsh-godbot' }, capabilities: ['mobile-workbench-v1'], boot: 'test', seq: 0 }
  assert.ok(supportsMobile(ok))
  for (const invalid of [null, { ...ok, plugin: {} }, { ...ok, capabilities: ['phone-control-v1'] }, { ...ok, api: 9 }]) {
    assert.equal(supportsMobile(invalid), false)
  }
  assert.equal(workspaceEvent(true, 'mobile.notice'), 'notice')
  assert.equal(workspaceEvent(true, 'notice'), null)
  assert.equal(workspaceEvent(false, 'mobile.revision'), null)
  assert.equal(workspaceEvent(false, 'revision'), 'revision')
})

test('Agent choices never include providers, sandbox shortcuts or remote AG-UI endpoints', () => {
  const routes = ['local-codex-cli', 'local-acp-agent-1', 'local-sandbox-claude', 'ag-ui-1', 'godbot-builtin', 'local-wrong/default']
  assert.deepEqual(mobileAgents(routes.map(route => ({ name: route, route }))).map(item => item.route), routes.slice(0, 2))
})

test('a receipt needs the same Bot and route in fresh host state and the directory omits private text', () => {
  const bot = { id: 'same-id', name: 'Builder', model: 'local-codex-cli/default', permission: 'workspace-write', avatar: { image: 'private photo', shape: 'star' }, role: 'private note' }
  const team = { revision: 2, bots: [bot] }
  assert.equal(verifiedCreation(bot, team, bot.name, bot.model, bot.permission), bot)
  assert.equal(verifiedCreation(bot, { ...team, bots: [] }, bot.name, bot.model, bot.permission), undefined)
  assert.equal(verifiedCreation(bot, team, 'Another', bot.model, bot.permission), undefined)
  assert.equal(verifiedCreation(bot, team, bot.name, 'local-claude-code/default', bot.permission), undefined)
  assert.equal(verifiedCreation(bot, team, bot.name, bot.model, 'read-only'), undefined)
  const text = JSON.stringify(mobileRoster(team))
  assert.doesNotMatch(text, /private/)
  assert.equal(readMobileRoster(text)[0].agent, 'Codex CLI')
  for (const saved of [null, '{', '{}', '[null,{"name":"Missing ID"}]']) assert.deepEqual(readMobileRoster(saved), [])
})

test('workspace pin and hide survive a directory reload and never hide same-ID Bots on another computer', () => {
  const rows = [{ id: 'a', name: 'Atlas' }, { id: 'b', name: 'Birch' }]
  const fromTeam = (bots: { id: string; name: string; pinned?: boolean; hidden?: boolean }[]) =>
    readMobileRoster(JSON.stringify(mobileRoster({ revision: 2, bots })))
  const index = {
    a: fromTeam([{ id: 'same', name: 'Notes' }, { id: 'hidden', name: 'Hidden', hidden: true }]),
    b: fromTeam([{ id: 'same', name: 'Notes', pinned: true }, { id: 'hidden', name: 'Reports' }]),
  }
  const names = (query: string) => mobileListing(rows, index, query).bots.map(({ row, bot }) => [row.name, bot.name])
  assert.deepEqual(names(' '), [['Birch', 'Notes'], ['Atlas', 'Notes'], ['Birch', 'Reports']])
  assert.deepEqual(names('hid'), [['Atlas', 'Hidden']])
  assert.deepEqual(names('atlas'), [['Atlas', 'Notes'], ['Atlas', 'Hidden']])
  assert.deepEqual(readMobileRoster('[{"id":"x","name":"x","agent":"x","hidden":"false"}]'), [])
  assert.deepEqual(mobileAgents([{ route: 'local-codex-cli', name: 'Account', accountProfileId: 'restricted' }]), [])
})

test('directory search preserves workspace identity, host order and offline restrictions', () => {
  const rows = [
    { id: 'first', name: '工作站 · dc01', computer },
    { id: 'cached', name: '工作站 · dc02', online: false },
    { id: 'empty', name: 'Laptop', computer: { ...computer, name: 'Laptop', hostDeviceId: 'b' } },
  ]
  const index = {
    first: [{ id: 'same', name: 'Orbit', agent: 'Codex CLI' }, { id: 'b', name: '校对', agent: 'Claude Code' }],
    cached: [{ id: 'same', name: 'Orbit', agent: 'Codex CLI' }],
    previousSession: [{ id: 'old', name: 'Private', agent: 'Codex CLI' }],
  }
  const list = (query: string) => mobileListing(rows, index, query)
  assert.deepEqual(list('  ').bots.map(item => item.bot.name), ['Orbit', '校对', 'Orbit'])
  assert.deepEqual(list('  ').computers, [rows[0], rows[2]])
  assert.deepEqual(list('ORbit').bots.map(item => item.row.id), ['first', 'cached'])
  assert.deepEqual(list(' 工作站   claude ').bots.map(item => item.bot.name), ['校对'])
  assert.equal(list('dc02 coDEX').bots[0].row.computer, undefined)
  assert.deepEqual(list('dc02').computers, [])
  assert.deepEqual(list('laptop'), { bots: [], computers: [rows[2]] })
  assert.deepEqual(list('private'), { bots: [], computers: [] })
})
