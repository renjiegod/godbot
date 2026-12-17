// Antigravity can open a session with only the mode selector when its model
// request fails. The failure stays cached for the lifetime of that process.
import { appendFileSync, existsSync } from 'node:fs'
import { createInterface } from 'node:readline'

const [log, scenario] = process.argv.slice(2)
const empty = scenario === 'offline' || (scenario === 'recover' && !existsSync(log))
const model = { id: 'model', category: 'model', options: [{ value: 'neon' }], currentValue: 'neon' }
const mode = { id: 'mode', category: 'mode', currentValue:'default', options: [{ value: 'default' }] }
const configOptions = empty || scenario === 'legacy' ? [mode] : [mode, model]
const models = scenario === 'legacy' ? { availableModels: [{ modelId: 'neon-high' }] } : undefined
let selected
for await (const line of createInterface({ input: process.stdin })) {
  const { id, method, params } = JSON.parse(line)
  const value = params.value ?? params.modelId
  appendFileSync(log, [method, params.sessionId, value].filter(Boolean).join(' ') + '\n')
  let result = {}, error
  switch (method) {
    case 'initialize':
      result = { protocolVersion: 1, agentCapabilities: { loadSession: true, sessionCapabilities: { close: {} } } }
      break
    case 'session/new':
    case 'session/load':
      result = { sessionId: params.sessionId ?? 'new', configOptions, models }
      break
    case 'session/set_config_option':
    case 'session/set_model':
      if (params.configId === 'mode') result = { configOptions }
      else if (empty || value !== 'neon') error = { code: -32602, message: 'Unknown model ID: ' + value }
      else { selected = value; result = { configOptions } }
      break
    case 'session/prompt':
      if (selected !== 'neon') error = { code: -32602, message: 'wrong model' }
      else result = { stopReason: 'end_turn', usage:{ inputTokens: 8, outputTokens: 2 } }
      break
  }
  console.log(JSON.stringify({ jsonrpc: '2.0', id, ...(error ? { error } : { result }) }))
}
