import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const flags = process.argv.slice(2)
assert(flags.includes('--patch'))
const patches = JSON.parse(readFileSync(flags[flags.indexOf('--patch') + 1], 'utf8'))
const plugin = (id) => patches.find((patch) => patch.id === id)
const preset = plugin('permission').config.defaultPreset
const approval = preset === 'workspace-write' ? 'ask' : 'never'
assert.equal(plugin('sandbox-policy').config.mode, preset)
assert.equal(realpathSync(plugin('sandbox-policy').config.workspaceRoot), process.cwd())
assert.deepEqual(plugin('sandbox-policy').config.additionalWritableRoots, [])
assert.equal(plugin('approval').config.policy, approval)
assert.deepEqual(plugin('permission').config.presets[preset], { sandbox: preset, approval })

const isolatedRoot = plugin('session-persistence-jsonl')?.config.root
if (isolatedRoot) {
  assert.equal(plugin('session-projection-cache').disabled, true)
  assert.deepEqual(plugin('session-query-sqlite').config, { path: ':memory:', openAt: 'never' })
}
const stateDir = isolatedRoot ?? join(process.cwd(), '.fixture-dsh')
mkdirSync(stateDir, { recursive: true })
const stateFile = (id) => join(stateDir, id + '.json')

const flash = JSON.stringify(['deepseek-official', 'deepseek-v4-flash'])
const reasoner = JSON.stringify(['custom-proxy', 'reasoner/primary'])
const effortChoices = {
  [flash]: ['off', 'low', 'high', 'max'],
  [reasoner]: ['medium', 'high'],
}
const defaultEffort = { [flash]: 'high', [reasoner]: 'medium' }
const sessions = new Map()
const configOptions = (session) => [
  {
    id: 'model', category: 'model', name: 'Model', type: 'select',
    currentValue: session.model,
    options: [
      { group: 'deepseek-official', name: 'DeepSeek', options: [{ value: flash, name: 'DeepSeek V4 Flash' }] },
      { group: 'custom-proxy', name: 'Custom proxy', options: [{ value: reasoner, name: 'Reasoner Primary' }] },
    ],
  },
  {
    id: 'reasoning_effort', category: 'thought_level', name: 'Reasoning effort', type: 'select',
    currentValue: session.effort,
    options: effortChoices[session.model].map((value) => ({ value, name: value })),
  },
]

function send(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n')
}

function save(id) {
  writeFileSync(stateFile(id), JSON.stringify(sessions.get(id)))
}

for await (const line of createInterface({ input: process.stdin })) {
  const { id, method, params } = JSON.parse(line)
  const session = sessions.get(params?.sessionId)
  let result
  switch (method) {
    case 'initialize':
      result = {
        protocolVersion: 1,
        agentCapabilities: { mcpCapabilities: { http: true }, sessionCapabilities: { resume: {}, close: {} } },
      }
      break
    case 'session/new': {
      assert.equal(realpathSync(params.cwd), process.cwd())
      const sessionId = randomUUID()
      const fresh = { model: flash, effort: defaultEffort[flash], preset }
      sessions.set(sessionId, fresh)
      save(sessionId)
      result = { sessionId, configOptions: configOptions(fresh) }
      break
    }
    case 'session/resume': {
      assert.equal(realpathSync(params.cwd), process.cwd())
      const resumed = JSON.parse(readFileSync(stateFile(params.sessionId), 'utf8'))
      sessions.set(params.sessionId, resumed)
      result = { configOptions: configOptions(resumed) }
      break
    }
    case 'session/set_config_option':
      assert(session)
      if (params.configId === 'model') {
        assert(effortChoices[params.value])
        if (params.value !== session.model) {
          session.model = params.value
          session.effort = defaultEffort[params.value]
        }
      } else {
        assert.equal(params.configId, 'reasoning_effort')
        assert(effortChoices[session.model].includes(params.value))
        session.effort = params.value
      }
      save(params.sessionId)
      result = { configOptions: configOptions(session) }
      break
    case 'session/prompt':
      assert(session)
      send({
        method: 'session/update',
        params: {
          sessionId: params.sessionId,
          update: { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: JSON.stringify(session) } },
        },
      })
      result = { stopReason: 'end_turn' }
      break
    case 'session/close':
      sessions.delete(params.sessionId)
      result = {}
      break
    default:
      send({ id, error: { code: -32601, message: method + ' unsupported' } })
      continue
  }
  send({ id, result })
}
