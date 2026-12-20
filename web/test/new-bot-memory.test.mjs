import assert from 'node:assert/strict'
import { test } from 'node:test'
import { duplicateAndOpen } from '../../src/client/team-ui/bot-draft.js'
import { teamActions } from '../../src/client/team-ui/team-actions.js'

test('a copy needs fresh consent for the exact Agent, and cancelling makes no request', async t => {
  const calls = [], opened = [], prompts = []
  const actions = {
    ...teamActions({ call: async (endpoint, payload) => {
      calls.push([endpoint, payload])
      return { id: 'copy' }
    }, after: promise => promise }),
    openSession: id => opened.push(id),
  }
  const bot = { id: 'source', name: 'Scout', model: 'local-acp-custom/default', memoryMode: 'inherit' }
  let accepted = false
  globalThis.window = { confirm: text => { prompts.push(text); return accepted } }
  t.after(() => { delete globalThis.window })
  await duplicateAndOpen(bot, actions)
  assert.match(prompts[0], /shared tasks/)
  assert.match(prompts[0], /Scout/)
  assert.deepEqual(calls, [])
  assert.deepEqual(opened, [])
  accepted = true
  await duplicateAndOpen(bot, actions)
  assert.deepEqual(calls, [['duplicate-bot', { id: bot.id, model: bot.model, memoryMode: 'auto' }]])
  assert.deepEqual(opened, ['copy'])
  for (const model of ['local-codex-cli/default', 'local-sandbox-claude-guest/default', 'cloud/pro', undefined]) {
    await duplicateAndOpen({ ...bot, model }, actions)
    assert.deepEqual(calls.at(-1), ['duplicate-bot', { id: bot.id }])
  }
  assert.equal(prompts.length, 2)
})
