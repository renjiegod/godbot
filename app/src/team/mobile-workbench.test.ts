import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mobileAgents, mobileRoster, mobileTarget, readMobileRoster, supportsMobile, verifiedCreation, workspaceEvent } from './mobile-workbench.ts'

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
  const routes = ['local-codex-cli', 'local-acp-agent-1', 'local-sandbox-claude', 'ag-ui-1', 'godbot-builtin', 'local-wrong/default', 'local-gemini-cli']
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
