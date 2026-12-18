import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agentForModel, GODBOT_BUILTIN, modelsForAgent } from './bot-details.ts'
import { agentChoices, availableAgents, selectableCatalog } from './local-agents.ts'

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

test('a legacy host cannot offer the retired CLI in discovery or the fallback model catalog', () => {
  const old = { route: 'local-gemini-cli', name: 'Gemini CLI' }
  const agy = { route: 'local-antigravity', name: 'Antigravity' }
  const custom = { route: 'local-acp-custom', name: 'Custom' }
  const models = [{ ref: old.route + '/default' }, { ref: agy.route + '/gemini-flash' }, { ref: 'google/gemini-flash' }]
  const saved = { revision: 3, bots: [{ id: '1', name: 'Old', model: models[0].ref }], defaultModel: models[0].ref,
    models: models.map(model => ({ ...model, name: 'Flash', agentRoutingEligible: true })) }
  const visible = selectableCatalog(saved)
  assert.equal(visible.defaultModel, null)
  assert.equal(visible.bots, saved.bots)
  assert.deepEqual(visible.models, saved.models.slice(1))
  assert.equal(selectableCatalog(visible), visible)
  const delta = { revision: 4, unchanged: true, bots: saved.bots, defaultModel: saved.defaultModel }
  assert.deepEqual(selectableCatalog(delta), { ...delta, defaultModel: null })
  assert.deepEqual(availableAgents({ detected: [old, agy], custom: [custom] }), [agy, custom])
  assert.deepEqual(agentChoices([old, agy], models).map(item => item.route), [GODBOT_BUILTIN, agy.route])
  assert.deepEqual(modelsForAgent(models, old.route), [])
  assert.deepEqual(modelsForAgent(models, agy.route), [models[1]])
  assert.deepEqual(modelsForAgent(models, GODBOT_BUILTIN), [models[2]])
})
