// A synthetic Codex app server / Claude stream-json peer. The marker makes
// it possible to distinguish refusal before dispatch from a discarded answer.
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'

const [mode, marker, ...args] = process.argv.slice(2)
const send = obj => console.log(JSON.stringify(obj))
const value = key => args[args.indexOf(key) + 1]
function receive(text) {
  writeFileSync(marker, 'received')
  assert.equal(text, 'screen')
}
assert.ok(!args.includes('--resume') && !args.includes('--mcp-config') && !args.includes('screen'))
assert.match(process.cwd(), /godbot-aux-/)

function claude({ request, request_id, message }) {
  if (request) {
    const response = request.subtype === 'initialize'
      ? { commands: [], current_permission_mode: mode === 'claude-permission' ? 'default' : 'dontAsk' }
      : { mcpServers: mode === 'claude-mcp' ? [{}] : [] }
    send({ type: 'control_response', response: { request_id, subtype: 'success', response } })
    return
  }
  receive(message.content[0].text)
  for (const key of ['--restricted', '--safe-mode', '--disable-slash-commands', '--no-session-persistence', '--strict-mcp-config']) {
    assert.ok(args.includes(key))
  }
  assert.equal(value('--tools'), '')
  assert.equal(value('--permission-mode'), 'dontAsk')
  assert.equal(value('--system-prompt'), 'isolated')
  assert.equal(value('--model'), 'selected')
  assert.equal(JSON.parse(value('--settings')).disableAllHooks, true)
  send({ type: 'system', subtype: 'init', session_id: 'new' })
  send({ type: 'assistant', message: { content: [{ type: 'text', text: 'decision' }] } })
  send({ type: 'result', subtype: 'success', session_id: 'new', result: 'decision' })
}

function codex({ id, method, params }) {
  if (id == null) return
  const reply = result => send({ id, result })
  if (method === 'initialize') reply({})
  else if (method === 'config/read') {
    const features = Object.fromEntries(args.flatMap((key, i) => key === '--disable' ? [[args[i + 1], false]] : []))
    for (const key of ['shell_tool', 'unified_exec', 'hooks', 'browser_use', 'plugins', 'apps', 'multi_agent']) {
      assert.equal(features[key], false)
    }
    if (mode === 'shell') features.shell_tool = true
    reply({ config: { features, web_search: mode === 'web' ? 'live' : 'disabled', mcp_servers: { custom: {} }, developer_instructions: 'do not append' } })
  } else if (method === 'thread/start') {
    assert.equal(params.model, 'selected')
    assert.equal(params.config['mcp_servers.custom.enabled'], false)
    assert.equal(params.developerInstructions, 'isolated')
    assert.equal(params.ephemeral, true)
    assert.deepEqual(params.environments, [])
    assert.equal(params.sandbox, 'read-only')
    reply({
      thread: { id: 'new', ephemeral: true, environments: mode === 'legacy' ? null : mode === 'live' ? ['local'] : [] },
      sandbox: { type: 'readOnly', networkAccess: mode === 'network' },
      approvalPolicy: params.approvalPolicy,
    })
  } else if (method === 'mcpServerStatus/list') {
    assert.equal(params.threadId, 'new')
    reply({ data: [{ runtimeStatus: mode === 'mcp' ? 'ready' : 'disabled' }], nextCursor: mode === 'more' ? 'page-2' : null })
  } else if (method === 'turn/start') {
    receive(params.input[0].text)
    assert.deepEqual(params.environments, [])
    reply({ turn: { id: 'turn' } })
    const item = type => send({ method: 'item/completed', params: { threadId: 'new', turnId: 'turn', item: { id: type, type, text: 'decision' } } })
    if (mode === 'unexpected-tool') item('commandExecution')
    item('agentMessage')
    send({ method: 'turn/completed', params: { threadId: 'new', turn: { id: 'turn', status: 'completed' } } })
  } else if (method === 'thread/unsubscribe') reply({})
  else throw Error(method)
}

const handle = mode.startsWith('claude') ? claude : codex
for await (const line of createInterface({ input: process.stdin })) handle(JSON.parse(line))
