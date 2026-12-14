import assert from 'node:assert/strict'
import { setImmediate } from 'node:timers/promises'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { WorkbenchTools, startControl } from '../src/shell/WorkbenchTools.js'

const agent = 'local-codex-cli'
const bot = { id: 'bot', sessionId: 'chat', name: 'Coder', nativeAgent: agent, engine: agent }
const tools = ['workbench-bot-usage-v1', 'workbench-browser-v1', 'workbench-native-terminal-v1', 'workbench-group-search-v1']
function render(capabilities, overrides = {}) {
  return renderToStaticMarkup(React.createElement(WorkbenchTools, {
    bot, sessionId: bot.sessionId, roster: { capabilities: ['workbench-session-v1', ...capabilities] },
    canOperate: true, actions: {}, useSessions: select => select({ byId: {} }), ...overrides,
  }))
}

test('toolbar enables each tool only on a capable target, without blocking new sessions on older hosts', () => {
  const old = render([])
  assert.equal((old.match(/ disabled=""/g) ?? []).length, 3)
  assert.match(old, /Upgrade the target workbench/)
  assert.doesNotMatch(render(tools), / disabled=""/)
  const usageOnly = render([tools[0]])
  assert.match(usageOnly, /class="bt-icon-btn gb-usage-button" title="Coder/)
  assert.equal((usageOnly.match(/ disabled=""/g) ?? []).length, 2)
  const archived = render(tools, { sessionId: 'past' })
  assert.doesNotMatch(archived, /原生 Agent|打开网页浏览器|New session/)
  assert.match(archived, /gb-usage-button/)
  const disconnected = render(tools, { canOperate: false })
  assert.equal((disconnected.match(/ disabled=""/g) ?? []).length, 4)
  assert.match(disconnected, /Connection unavailable/)
  assert.doesNotMatch(render(tools, { roster: { readOnly: true, capabilities: tools }, canOperate: false }), /gb-usage-button|原生 Agent|打开网页浏览器/)
  const group = { bot: undefined, room: { id: 'room' }, sessionId: 'room' }
  assert.match(render([], group), /disabled=""/)
  assert.doesNotMatch(render([tools[3]], group), /disabled=""|gb-usage-button/)
})

test('disabled access or a missing capability never requests a control session', async () => {
  for (const hello of [{ nativeTerminal: true, enabled: false }, { enabled: true }]) {
    const calls = [], updates = []
    const stop = startControl(async method => { calls.push(method); return hello }, 'native', value => updates.push(value))
    await setImmediate()
    stop()
    assert.deepEqual(calls, ['computer.hello'])
    assert.ok(updates[0].error)
  }
})

test('a viewer closed during session.open releases the late approval on the original view', async () => {
  const calls = [], updates = []
  const deferred = Promise.withResolvers()
  const stop = startControl(async (method, params, view) => {
    calls.push({ method, params, view })
    if (method === 'computer.hello') return { enabled: true, browser: true }
    if (method === 'session.open') return deferred.promise
  }, 'browser', value => updates.push(value))
  await setImmediate()
  stop()
  deferred.resolve({ state: 'approved', sessionId: 'late', mode: 'browser' })
  await setImmediate()
  assert.equal(calls[1].params.mode, 'browser')
  assert.deepEqual(calls[2], { method: 'session.close', view: calls[1].view, params: { sessionId: 'late' } })
  assert.deepEqual(updates, [])
})

test('only an approved viewer can send Bot requests, and revocation stops the client', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const calls = [], updates = []
  const states = ['pending', 'approved', 'closed']
  const stop = startControl(async (method, params, view) => {
    calls.push({ method, params, view })
    if (method === 'computer.hello') return { nativeTerminal: true, enabled: true }
    if (method === 'session.open' || method === 'session.renew') return { state: states.shift(), mode: 'native', sessionId: 'grant' }
  }, 'native', value => updates.push(value))
  await setImmediate()
  assert.deepEqual(updates, [{ pending: true }])
  t.mock.timers.tick(1500)
  await setImmediate()
  const { client } = updates[1]
  const request = { botId: 'bot', sessionId: 'chat' }
  await client.terminalOpen(request)
  assert.deepEqual(calls.at(-1), { method: 'native.open', params: { sessionId: 'grant', request }, view: calls[0].view })
  await client.dispatch({ action: 'terminal.history', terminalId: 'pty' })
  assert.equal(calls.at(-1).method, 'native.history')
  assert.throws(() => client.dispatch({ action: 'browser.open' }))
  t.mock.timers.tick(1500)
  await setImmediate()
  assert.ok(updates.at(-1).error)
  await assert.rejects(client.terminalWrite({ terminalId: 'pty', data: 'late' }))
  stop()
  assert.equal(calls.at(-1).method, 'session.close')
  assert.equal(calls.filter(row => row.method === 'session.close').length, 1)
})
