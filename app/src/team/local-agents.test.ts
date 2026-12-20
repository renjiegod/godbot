import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agentForModel, GODBOT_BUILTIN, modelsForAgent } from './bot-details.ts'
import { agentChoices, creationMemory } from './local-agents.ts'

test('new Bots keep isolated memory where supported, including before Agent discovery', () => {
  for (const route of [GODBOT_BUILTIN, 'ag-ui-1', 'local-codex-cli', 'local-claude-code', 'local-sandbox-codex-work', 'local-sandbox-claude-test']) {
    assert.deepEqual(creationMemory(route, [], route), { required: false, payload: {} })
  }
  const route = 'local-new-cli'
  assert.deepEqual(creationMemory(route, [{ route, name: 'New', requiresNativeMemory: false }]), { required: false, payload: {} })
})

test('a new Bot needs explicit consent for its own Agent to request automatic memory', () => {
  for (const route of ['local-opencode', 'local-gemini-cli', 'local-acp-test', 'local-sandbox-antigravity-work']) {
    assert.deepEqual(creationMemory(route, []), { required: true, payload: null })
    assert.equal(creationMemory(route, [], 'local-other').payload, null)
    assert.deepEqual(creationMemory(route, [], route).payload, { memoryMode: 'auto' })
  }
  const route = 'local-codex-cli'
  assert.equal(creationMemory(route, [{ route, name: 'Codex', requiresNativeMemory: true }]).payload, null)
})

test('Godbot groups direct providers and keeps CLI and remote model routes separate', () => {
  const models = [
    { ref: 'deepseek-official/deepseek-flash' },
    { ref: 'openrouter/openai/gpt-5.2' },
    { ref: 'local-codex-cli/default' },
    { ref: 'ag-ui-custom/default' },
  ]
  assert.equal(agentForModel(), GODBOT_BUILTIN)
  assert.deepEqual(modelsForAgent(models, GODBOT_BUILTIN), models.slice(0, 2))
  assert.deepEqual(modelsForAgent(models, 'local-codex-cli'), [models[2]])
  assert.deepEqual(modelsForAgent(models, 'ag-ui-custom'), [models[3]])
})

test('agent discovery keeps its status and falls back to the existing catalog for older hosts', () => {
  const detected = { route: 'local-codex-cli', name: 'Codex CLI', signedIn: false }
  const models = [
    { ref: 'openai/gpt-5.2' },
    { ref: 'local-codex-cli/default', providerName: 'Codex' },
    { ref: 'local-claude-code/default', providerName: 'Claude Code' },
  ]
  assert.deepEqual(agentChoices([detected], models), [
    { route: GODBOT_BUILTIN, name: 'Godbot' },
    detected,
    { route: 'local-claude-code', name: 'Claude Code' },
  ])
})
