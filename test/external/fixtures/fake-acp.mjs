// Modified for Godbot to complete cancelled prompts and expose the scoped team server. See THIRD_PARTY_NOTICES.
// A fake ACP agent for tests: newline JSON-RPC over stdio. The prompt text
// picks its behavior so a test can drive each branch:
//   contains "call-tool"    -> calls the godbot MCP server's tools/call
//   contains "two-calls"    -> two queued MCP calls
//   contains "ask-permission" -> session/request_permission to the client
//   contains "team-permission" / "other-permission" -> an MCP call to the godbot / another
//                              server that asks first, in the shape cursor-agent 2026.11.05 sends
//   contains "hang"         -> never ends until session/cancel
//   contains "ignore-interrupt" -> never answers the prompt or reacts to cancel
//   otherwise               -> a thought chunk, an activity line, "ok"
// `--exit-after-turn` makes it exit once a prompt is answered, so a test can
// watch the client reopen the agent.
//   contains "devin-team" / "devin-other" -> the same, in the shape Devin CLI 3000.12.28 sends
//   contains "show-mode"    -> answers with the mode the session is in
//   contains "grow:<n>"     -> the context grows by <n> tokens with this prompt
//   contains "count-sessions" -> answers with how many sessions are open
//   "/compact"              -> condenses as Devin CLI 3000.12.43 does: the prompt ends
//                              at once, then _cognition.ai/compaction started and
//                              completed, then a "Context compacted" chunk
// Every answered prompt reports usage_update and the prompt's usage the way Devin CLI
// 3000.12.43 does (test/fixtures/recorded/devin-acp-3000.12.43.json); `--no-compact`
// lists no compact command, `--no-usage` reports no usage.
// `--cursor-modes` lists the modes cursor-agent 2026.11.05 does (agent, plan, ask)
// and refuses any other, as it does.
// `--load-modes` advertises the session's mode after a restore, for strict ACP.
// `--opencode-efforts` exposes OpenCode's per-model ACP reasoning variants.
// `--cursor-catalog` exposes Cursor's parameterized ACP model catalog.
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { setTimeout as delay } from 'node:timers/promises'

const exitAfterTurn = process.argv.includes('--exit-after-turn')
const cursorModes = process.argv.includes('--cursor-modes')
const agyVersion = process.argv.find(arg => arg.startsWith('--agy-version='))?.split('=')[1]
const agyTrace = process.argv.find(arg => arg.startsWith('--agy-trace='))?.slice('--agy-trace='.length)
const agyModes = process.argv.includes('--agy-modes')
const nativeForks = process.argv.includes('--native-forks')
const uuidSessions = process.argv.includes('--uuid-sessions')
const thoughtLevels = process.argv.includes('--thought-levels')
const cursorCatalog = process.argv.includes('--cursor-catalog')
const opencodeEfforts = cursorCatalog || process.argv.includes('--opencode-efforts')
const modelControls = cursorCatalog || process.argv.includes('--model-controls')
const kiroControls = process.argv.includes('--kiro-model-controls')
const legacyModels = process.argv.includes('--legacy-models')
const loadThoughtLevel = process.argv.includes('--load-thought-level')
const loadModes = process.argv.includes('--load-modes')
const modelResetsThought = process.argv.includes('--model-resets-thought')
const preserveThoughtOnModel = process.argv.includes('--preserve-thought-on-model')
const stateFile = opencodeEfforts && process.env.OPENCODE_DB === ':memory:'
  ? undefined
  : process.argv.find(arg => arg.startsWith('--state-file='))?.slice('--state-file='.length)
const promptLog = process.argv.find(arg => arg.startsWith('--prompt-log='))?.slice('--prompt-log='.length)
const openCodeBackground = process.env.FAKE_OPENCODE_BACKGROUND
if (openCodeBackground && process.argv.includes('session.message.get')) {
  if (!process.argv.includes('sessionID=ses_fixture') || !process.argv.includes('messageID=msg_background')) process.exit(1)
  const released = existsSync(openCodeBackground + '.release')
  if (!released) writeFileSync(openCodeBackground + '.checked', '')
  console.log(JSON.stringify({ data: {
    id: 'msg_background',
    type: 'assistant',
    time: released ? { completed: Date.now() } : {},
    content: released ? [{ type: 'text', text: 'OpenCode background finished' }] : [],
  } }))
  process.exit(0)
}
const disconnectOn = process.argv.find(arg => arg.startsWith('--disconnect-on='))?.slice('--disconnect-on='.length)
const omitMcpCaps = process.argv.includes('--omit-mcp-caps')
const rejectHttpMcp = process.argv.includes('--reject-http-mcp')
const rejectMcp = process.argv.includes('--reject-mcp')
const noHttpMcp = process.argv.includes('--no-http-mcp')
const failFirstInit = process.argv.includes('--fail-first-init')
let initCount = 0
const authRequired = process.argv.includes('--auth-required')
const noImage = process.argv.includes('--no-image')
const listsCompact = !process.argv.includes('--no-compact')
const reportsUsage = !process.argv.includes('--no-usage')
const WINDOW = 262_000
const MODES = process.argv.includes('--build-plan') ? ['build', 'plan'] : agyModes ? ['default', 'accept-edits', 'auto', 'plan'] : cursorModes ? ['agent', 'plan', 'ask'] : ['ask', 'accept-edits', 'bypass']
if (process.argv.includes('--managed-mode')) {
  const profiles = Object.keys(JSON.parse(process.env.OPENCODE_CONFIG_CONTENT ?? '{}').agent ?? {})
  MODES.push(...profiles)
}
const modeOption = session => ({
  id: 'mode', category: 'mode', name: 'Mode', currentValue: session.mode, options: MODES.map(value => ({ value, name: value })),
})
const openCodeModels = {
  'fixture/team/default': { name: 'Fixture Default', efforts: ['low', 'high'] },
  'fixture/team/alternate:fast': { name: 'Fixture Alternate', efforts: ['medium', 'research_mode'] },
  'fixture/plain': { name: 'Fixture Plain', efforts: [] },
}
const openCodeDefaultModel = 'fixture/team/default'
const openCodeOptions = session => {
  const efforts = openCodeModels[session.model].efforts
  return [
    { id: 'model', category: 'model', type: 'select', name: 'Model', currentValue: session.model,
      options: Object.entries(openCodeModels).map(([value, { name }]) => ({ value, name })) },
    ...(cursorCatalog && efforts.length > 0 ? [
      { id: 'thinking', category: 'thought_level', type: 'select', name: 'Thinking', currentValue: session.thinking ?? 'false',
        options: [{ value: 'false', name: 'Off' }, { value: 'true', name: 'On' }] },
    ] : []),
    ...(efforts.length === 0 ? [] : [
      { id: kiroControls ? 'effortLevel' : 'effort', ...(kiroControls ? {} : { category: 'thought_level' }),
        type: 'select', name: 'Effort', currentValue: session.thoughtLevel,
        options: modelControls
          ? [{ group: 'efforts', name: 'Efforts', options: efforts.map(value => ({ value, name: value })) }]
          : [...efforts, 'default'].map(value => ({ value, name: value === 'research_mode' ? 'Research Mode' : value })) },
    ]),
    ...(modelControls ? [
      cursorCatalog ? { id: 'fast', category: 'model_config', type: 'select', name: 'Fast', currentValue: session.fast ?? 'false',
        options: [{ value: 'false', name: 'Off' }, { value: 'true', name: 'Fast' }] }
        : { id: 'fast', category: 'speed', type: 'boolean', name: 'Fast', currentValue: session.fast ?? false },
      { id: 'detail', category: 'model_config', type: 'select', name: 'Detail', currentValue: session.detail ?? 'expanded',
        options: [{ value: '', name: 'Minimal' }, { value: 'expanded', name: 'Expanded' }] },
    ] : []),
    modeOption(session),
  ]
}
let refusedModes = 0
const sessions = new Map()
let nextId = 0
if (stateFile) {
  try {
    for (const [key, value] of Object.entries(JSON.parse(readFileSync(stateFile, 'utf8')))) sessions.set(key, value)
    nextId = sessions.size
  } catch {}
}
const saveSaved = () => {
  if (stateFile) writeFileSync(stateFile, JSON.stringify(Object.fromEntries(sessions)))
}
const requests = new Map()

const send = (message) => process.stdout.write(`${JSON.stringify(message)}\n`)
const reply = (id, result) => send({ jsonrpc: '2.0', id, result })
const fail = (id, message) => send({ jsonrpc: '2.0', id, error: { code: -32601, message } })
const update = (sessionId, update) => send({ jsonrpc: '2.0', method: 'session/update', params: { sessionId, update } })
const ask = (method, params) => {
  const id = `fake-${++nextId}`
  send({ jsonrpc: '2.0', id, method, params })
  return new Promise(resolve => requests.set(id, resolve))
}

async function stdioMcpCall(server, name, args) {
  if (server.type !== undefined) throw new Error('McpServerStdio must not include type')
  if (!Array.isArray(server.env)) throw new Error('McpServerStdio must include env array')
  const env = { ...process.env }
  for (const item of server.env) env[item.name] = item.value
  const child = spawn(server.command, server.args ?? [], { env, stdio: ['pipe', 'pipe', 'pipe'] })
  const pending = new Map()
  let stderr = ''
  child.stderr.on('data', chunk => { stderr += chunk })
  const lines = createInterface({ input: child.stdout })
  lines.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    if (msg.id !== undefined && pending.has(msg.id)) {
      pending.get(msg.id)(msg)
      pending.delete(msg.id)
    }
  })
  const rpc = (id, method, params) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`stdio MCP ${method} timed out: ${stderr}`)), 5_000)
    pending.set(id, (msg) => {
      clearTimeout(timer)
      if (msg.error) reject(new Error(msg.error.message ?? JSON.stringify(msg.error)))
      else resolve(msg.result)
    })
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
  })
  try {
    await rpc(1, 'initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'fake-acp-stdio', version: '1' } })
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`)
    const [callRes] = await Promise.all([
      rpc(2, 'tools/call', { name, arguments: args }),
      rpc(3, 'tools/list', {}),
    ])
    return callRes
  } finally {
    child.stdin.end()
    child.kill()
  }
}

async function mcpCall(server, name, args) {
  if (server?.command !== undefined) return stdioMcpCall(server, name, args)
  const headers = { 'content-type': 'application/json', authorization: `Bearer ${server.token}` }
  const post = (body) => fetch(server.url, { method: 'POST', headers, body: JSON.stringify(body) })
  await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'fake', version: '1' } } })
  const response = await post({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name, arguments: args } })
  const text = await response.text()
  const line = text.split('\n').map(row => row.trim()).find(row => row.startsWith('data: ') && row.includes('"result"'))
  return JSON.parse(line.slice(6)).result
}

async function runPrompt(session, prompt, requestId) {
  const blocks = prompt ?? []
  const images = blocks.filter(block => block.type === 'image')
  if (images.length > 0) {
    if (noImage) {
      send({ jsonrpc: '2.0', id: requestId, error: { code: -32602, message: 'Invalid params: image prompt content is unsupported' } })
      return
    }
    const bad = images.find(block => typeof block.mimeType !== 'string' || typeof block.data !== 'string' || block.data.startsWith('data:'))
    if (bad !== undefined) {
      send({ jsonrpc: '2.0', id: requestId, error: { code: -32602, message: 'Invalid params: malformed ACP image block' } })
      return
    }
  }
  const text = blocks.filter(block => block.type === 'text').map(block => block.text ?? '').join('\n')
  const sessionId = session.id
  if (promptLog) appendFileSync(promptLog, JSON.stringify({ sessionId, text }) + '\n')
  const stop = text.match(/acp-stop:([a-z_]+)/)
  if (stop) {
    if (stop[1] !== 'empty') update(sessionId, {sessionUpdate:'agent_message_chunk',content:{type:'text',text:'partial response'}})
    reply(requestId, {stopReason:stop[1] === 'empty' ? 'end_turn' : stop[1]})
    return
  }
  if (disconnectOn && text.includes(disconnectOn)) process.exit(3)
  if (text.includes('fixture stalled reply')) {
    update(sessionId, { sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: 'Fixture started thinking.' } })
    session.pendingRequest = requestId
    return
  }
  const finish = (textOut) => {
    update(sessionId, { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: textOut } })
    if (!reportsUsage) { reply(requestId, { stopReason: 'end_turn' }); return }
    const grow = Number(text.match(/grow:(\d+)/)?.[1] ?? 0)
    session.used = (session.used ?? 14_000) + 50 + grow
    const meta = { 'cognition.ai/inputTokens': session.used - 30, 'cognition.ai/outputTokens': 30, 'cognition.ai/cachedReadTokens': 9_000 }
    update(sessionId, { sessionUpdate: 'usage_update', used: session.used, size: WINDOW, _meta: meta })
    update(sessionId, { sessionUpdate: 'usage_update', used: session.used, size: WINDOW, _meta: { ...meta, 'cognition.ai/subagent_context': { parentAgentId: 'root' } } })
    reply(requestId, { stopReason: 'end_turn', usage: { totalTokens: session.used, inputTokens: session.used - 30, outputTokens: 30, cachedReadTokens: 9_000 } })
  }
  if (text.includes('fixture-palette-receipt')) return finish('Choose a) teal or b) gold.')
  if (text.includes('You: Choose a) teal or b) gold.')) {
    if (text.endsWith('User: a')) return finish('Teal selected.')
    if (text.endsWith('User: 第二个')) return finish('Gold selected.')
  }
  if (text.includes('opencode background fixture')) {
    const chunk = (target, messageId, text) =>
      update(target, { sessionUpdate: 'agent_message_chunk', messageId, content: { type: 'text', text } })
    chunk(sessionId, 'msg_foreground', 'OpenCode foreground finished')
    reply(requestId, { stopReason: 'end_turn' })
    // OpenCode 2.5 sends only message chunks after the prompt response.
    chunk(sessionId, 'msg_background', 'OpenCode background ')
    chunk('ses_unbound', 'msg_unbound', 'Unbound session reply')
    while (openCodeBackground && !existsSync(openCodeBackground + '.release')) await delay(25)
    chunk(sessionId, 'msg_background', 'finished')
    return
  }
  if (text.includes('opencode fixture follow-up')) {
    finish('OpenCode follow-up finished')
    return
  }
  const goalAttempt = /Objective: Verify the ACP goal fixture\.[\s\S]*?attempt_id "([^"]+)"/u.exec(text)?.[1]
  if (goalAttempt) {
    const result = await mcpCall(session.mcp, 'report_bot_goal', {
      attempt_id: goalAttempt, status: 'complete', summary: 'ACP goal completed.', evidence: 'ACP goal bridge verified.',
    })
    finish((result.content ?? []).map(block => block.text).join(' '))
    return
  }
  const dir = process.env.GODBOT_E2E_GATE_DIR
  const trace = agyModes && dir && text.match(/GODBOT-ACP-EXECUTION-TRACE ([a-f\d-]+)/u)
  if (trace) {
    const locations = [{ path: 'acp-fixture-trace.txt' }]
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'trace-read', kind: 'read', status: 'in_progress', locations,
      rawInput: { path: 'acp-fixture-trace.txt' } })
    while (!existsSync(join(dir, 'acp-execution-trace-release'))) await delay(60)
    update(sessionId, { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'ACP fixture progress after the read starts.' } })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId: 'trace-read', status: 'completed', rawOutput: 'ACP fixture file content' })
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'trace-search', kind: 'search', status: 'in_progress', locations,
      rawInput: { path: 'acp-fixture-trace.txt', query: 'needle from fixture' } })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId: 'trace-search', status: 'failed', rawOutput: 'ACP fixture search error' })
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'trace-edit', kind: 'edit', status: 'in_progress',
      rawInput: { path: 'acp-fixture-trace.txt', oldText: 'before fixture edit', newText: 'after fixture edit' } })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId: 'trace-edit', status: 'completed',
      content: [{ type: 'diff', path: 'acp-fixture-trace.txt', oldText: 'before fixture edit', newText: 'after fixture edit' }] })
    finish('TRACE_COMPLETE ' + trace[1] + '\n\n## Fixture verification report\n\nTool results and final checks are included.')
    return
  }
  if (text.trim() === '/compact') {
    reply(requestId, { stopReason: 'end_turn' })
    setTimeout(() => {
      send({ jsonrpc: '2.0', method: '_cognition.ai/compaction', params: { status: 'started', sessionId } })
      session.used = 15_000
      setTimeout(() => {
        send({ jsonrpc: '2.0', method: '_cognition.ai/compaction', params: { status: 'completed', summary: '<summary>(trimmed)</summary>', sessionId } })
        update(sessionId, { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'Context compacted' } })
      }, 30)
    }, 20)
    return
  }
  if (text.includes('agy-steer-')) {
    const first = session.pendingRequest
    if (!first) { fail(requestId, 'no active prompt'); return }
    session.pendingRequest = null
    const ids = text.includes('agy-steer-first') ? [requestId, first] : [first, requestId]
    update(sessionId, {sessionUpdate:'agent_message_chunk',content:{type:'text',text:'joined'}})
    reply(ids[0], {stopReason: text.includes('agy-steer-limit') ? 'max_tokens' : 'end_turn', usage:{inputTokens:12,outputTokens:4}})
    await new Promise(resolve => setTimeout(resolve, 40))
    update(sessionId, {sessionUpdate:'agent_message_chunk',content:{type:'text',text:' reply'}})
    reply(ids[1], {stopReason:'end_turn',usage:{inputTokens:32,outputTokens:6}})
    return
  }
  if (text.includes('agy-swarm')) {
    const child = 'cbc96439-bf02-44b7-aa32-bd2abd96fb21'
    const toolCallId = child + ':call_2'
    update(sessionId, {sessionUpdate:'tool_call',toolCallId:'call_1',kind:'other',title:'Running swarm',rawInput:{action:'add',name:'reviewer'}})
    update(sessionId, {sessionUpdate:'tool_call_update',toolCallId:'call_1',status:'completed',rawOutput:{conversation_id:child,model:'test-model'}})
    update(sessionId, {sessionUpdate:'tool_call',toolCallId,kind:'read',rawInput:{path:'notes.txt'},status:'in_progress'})
    update(sessionId, {sessionUpdate:'tool_call_content_chunk',toolCallId,content:{type:'content',content:{type:'text',text:'child-only'}}})
    update(sessionId, {sessionUpdate:'tool_call_update',toolCallId,status:'completed'})
    update(sessionId, {sessionUpdate:'tool_call',toolCallId:'call_3',name:'manage_subagents',rawInput:{action:'kill',conversation_id:child},status:'completed'})
    finish('parent-only')
    return
  }
  if (text.includes('agy-media')) {
    finish(blocks.map(b => b.type + ':' + (b.mimeType ?? b.resource?.mimeType ?? '')).join('/'))
    return
  }
  if (text.includes('count-sessions')) { finish(`sessions: ${sessions.size}`); return }
  if (text.includes('ignore-interrupt')) { session.ignoreInterrupt = true; return }
  if (/\bhang\b/.test(text)) { session.pendingRequest = requestId; return }
  if (text.includes('show-state')) {
    const model = legacyModels || opencodeEfforts ? `; model: ${session.model ?? 'default'}` : ''
    const options = modelControls ? `; fast: ${session.fast ?? false}; detail: ${JSON.stringify(session.detail ?? 'expanded')}` : ''
    const thinking = cursorCatalog ? `; thinking: ${session.thinking ?? 'false'}` : ''
    finish(`cwd: ${process.cwd()}; effort: ${session.thoughtLevel ?? 'default'}${model}${options}${thinking}`)
    return
  }
  if (text.includes('show-mode')) { finish(`mode: ${session.mode}; refused: ${refusedModes}`); return }
  if (text.includes('raw-shell-receipts')) {
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'nonzero-shell', kind: 'execute', status: 'in_progress',
      rawInput: { command: 'fixture shell command' } })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId: 'nonzero-shell', status: 'completed',
      rawOutput: { exit_code: 7, output: 'fixture command output' } })
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'zero-shell', kind: 'execute', status: 'completed', exitCode: 0,
      content: [{ type: 'content', content: { type: 'text', text: 'fixture content-only output' } }] })
    finish('receipts completed')
    return
  }
  if (text.includes('child-output-interop')) {
    const child = {id:'ses_child',parentID:sessionId,title:'Explore'}
    const legacy = {_meta:{'opencode/child-session':child}}
    update(sessionId,{sessionUpdate:'agent_message_chunk',content:{type:'text',text:'child text'},...legacy})
    update(sessionId,{sessionUpdate:'usage_update',used:999,size:1000,...legacy})
    update(sessionId,{sessionUpdate:'session_info_update',_meta:{'opencode/retry':{attempt:2,error:{status:429,message:'private response'},nextRetryAt:'2026-12-17T14:00:00Z'}}})
    const notify = e => send({jsonrpc:'2.0',method:'opencode/session/child_update',params:{rootSessionId:sessionId,childSessionId:'ses_second',parentSessionId:sessionId,title:'Nested',...e}})
    notify({type:'status',status:'running'})
    notify({type:'update',update:{sessionUpdate:'agent_message_chunk',content:{type:'text',text:'detail only'}}})
    notify({type:'status',status:'completed'})
    update(sessionId,{sessionUpdate:'agent_message_chunk',content:{type:'text',text:'parent reply'}})
    reply(requestId,{stopReason:'end_turn',usage:{inputTokens:55,outputTokens:3,totalTokens:58}})
    return
  }
  if (text.includes('ask-native-form')) {
    const answer = await ask('elicitation/create', {sessionId, mode:'form', message:'Configure task',
      requestedSchema:{type:'object',required:['flavors','note'],properties:{
        flavors:{type:'array', title:'Select fruit',items:{type:'string',anyOf:[{const:'a',title:'Pear'},{const:'b',title:'Apple'}]}},
        note:{type:'string',title:'Comments'},
      }}})
    finish('form: '+JSON.stringify(answer.result))
    return
  }
  if (text.includes('ask-agy-question')) {
    // Shape captured by T3 Code's AntigravityProtocol.test.ts. An interaction
    // may have several allow_once choices with unrelated, opaque identifiers.
    session.pendingRequest = requestId
    const answer = await ask('session/request_permission', {
      sessionId,
      toolCall: { toolCallId: 'interaction_example', status: 'pending', title: 'Which result label?', rawInput: {} },
      options: [
        { optionId: '1', name: 'Verified', kind: 'allow_once' },
        { optionId: ' choice: opaque ', name: 'Needs review', kind: text.includes('persistence') ? 'allow_always' : 'allow_once' },
      ],
    })
    if (session.pendingRequest === requestId) {
      session.pendingRequest = undefined
      const outcome = answer?.result?.outcome
      finish(outcome?.outcome === 'selected' ? `selected ${JSON.stringify(outcome.optionId)}` : 'question dismissed')
    }
    return
  }
  if (text.includes('late-permission')) {
    void ask('session/request_permission', {
      sessionId, toolCall: { toolCallId: 'late', kind: 'execute', title: 'Late action' },
      options: [{ optionId: 'allow-once', name: 'Allow once', kind: 'allow_once' }, { optionId: 'reject', name: 'Reject', kind: 'reject_once' }],
    })
    session.reask = true
    finish('old output before the decision')
    return
  }
  if (session.reask && text.includes('The calls that were waiting')) {
    session.reask = false
    return runPrompt(session, [{ type: 'text', text: 'ask-permission' }], requestId)
  }
  if (text.includes('ask-permission')) {
    // Like Devin: the call's kind and input arrive with its tool_call update;
    // the permission request names it only by id.
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 'perm-call', kind: 'execute', status: 'pending', rawInput: { command: 'rm -rf /tmp/x' } })
    const answer = await ask('session/request_permission', {
      sessionId,
      toolCall: { toolCallId: 'perm-call' },
      options: [
        { optionId: 'allow-once', name: 'Allow once', kind: 'allow_once' },
        { optionId: 'reject', name: 'Reject', kind: 'reject_once' },
      ],
    })
    const outcome = answer?.result?.outcome
    finish(outcome?.outcome === 'selected' && !outcome.optionId.startsWith('reject') ? `allowed via ${outcome.optionId}` : 'denied')
    return
  }
  if (text.includes('devin-team') || text.includes('devin-other')) {
    // Recorded from devin acp: the server is named only in `_meta`, by the
    // permission rule on the request.
    const provider = text.includes('devin-team') ? 'godbot' : 'github'
    const name = `mcp__${provider}__message_bot`
    const toolCallId = 'mcp_call_tool:0#1'
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId, title: `Calling message_bot from ${provider}`, rawInput: { to: 'River', message: 'ping' }, _meta: { 'cognition.ai/toolName': name, 'cognition.ai/eventType': 'mcp_tool_call' } })
    const answer = await ask('session/request_permission', {
      sessionId,
      toolCall: { toolCallId, _meta: { 'cognition.ai/permissionRule': name } },
      options: [
        { optionId: 'allow_once', name: 'Allow', kind: 'allow_once' },
        { optionId: 'allow_session', name: `Yes, allow calling message_bot on the ${provider} MCP server (this session)`, kind: 'allow_always' },
        { optionId: 'allow_always', name: `Yes, always allow calling message_bot on the ${provider} MCP server`, kind: 'allow_always' },
        { optionId: 'switch_bypass', name: 'Yes, switch to bypass mode', kind: 'allow_always' },
        { optionId: 'reject_once', name: 'Reject', kind: 'reject_once' },
      ],
    })
    const outcome = answer?.result?.outcome
    if (outcome?.outcome !== 'selected' || outcome.optionId.startsWith('reject')) { finish('denied'); return }
    if (provider !== 'godbot') { finish(`allowed via ${outcome.optionId}`); return }
    const result = await mcpCall(session.mcp, 'message_bot', { to: 'River', message: 'ping' })
    finish(`allowed via ${outcome.optionId}; tool said: ${(result.content ?? []).map(block => block.text).join('')}`)
    return
  }
  if (text.includes('team-permission') || text.includes('other-permission')) {
    // Recorded from cursor-agent acp: the call opens empty, an update names the
    // server and tool, then the permission request carries only a title.
    const provider = text.includes('team-permission') ? 'godbot' : 'github'
    const toolCallId = 'call-1\nfc_1_0'
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId, title: 'MCP: tool', kind: 'other', status: 'pending', rawInput: {} })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId, title: `${provider}: message_bot`, rawInput: { providerIdentifier: provider, toolName: 'message_bot', args: { to: 'River', message: 'ping' } } })
    update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId, status: 'in_progress' })
    const answer = await ask('session/request_permission', {
      sessionId,
      toolCall: { toolCallId, title: `${provider}-message_bot: message_bot`, kind: 'other', status: 'pending', content: [{ type: 'content', content: { type: 'text', text: '```json\n{"to":"River","message":"ping"}\n```' } }] },
      options: [
        { optionId: 'allow-once', name: 'Allow once', kind: 'allow_once' },
        { optionId: 'allow-always', name: 'Allow always', kind: 'allow_always' },
        { optionId: 'reject-once', name: 'Reject', kind: 'reject_once' },
      ].filter(option => !text.includes('always-only') || option.kind !== 'allow_once'),
    })
    const outcome = answer?.result?.outcome
    if (outcome?.outcome !== 'selected' || outcome.optionId.startsWith('reject')) { finish('denied'); return }
    if (provider !== 'godbot') { finish(`allowed via ${outcome.optionId}`); return }
    const result = await mcpCall(session.mcp, 'message_bot', { to: 'River', message: 'ping' })
    finish(`allowed via ${outcome.optionId}; tool said: ${(result.content ?? []).map(block => block.text).join('')}`)
    return
  }
  if (text.includes('generic-mcp-')) {
    const isTeam = text.includes('generic-mcp-team')
    const name = text.includes('generic-mcp-team-colon') ? 'godbot:message_bot'
      : isTeam ? 'mcp__godbot__message_bot'
        : text.includes('generic-mcp-other-prefix') ? 'godbot-unrelated'
          : 'mcp__github__issue'
    const toolCallId = 'gm-1'
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId, name, title: name, kind: 'other', rawInput: { to: 'River', message: 'ping' } })
    const answer = await ask('session/request_permission', {
      sessionId,
      toolCall: { toolCallId, name, title: name, kind: 'other', rawInput: { to: 'River', message: 'ping' } },
      options: [
        { optionId: 'allow_once', name: 'Allow', kind: 'allow_once' },
        { optionId: 'reject_once', name: 'Reject', kind: 'reject_once' },
      ],
    })
    const outcome = answer?.result?.outcome
    if (outcome?.outcome !== 'selected' || outcome.optionId.startsWith('reject')) { finish('denied'); return }
    if (!isTeam) { finish(`allowed via ${outcome.optionId}`); return }
    const result = await mcpCall(session.mcp, 'message_bot', { to: 'River', message: 'ping' })
    finish(`allowed via ${outcome.optionId}; tool said: ${(result.content ?? []).map(block => block.text).join('')}`)
    return
  }
  if (text.includes('call-tool') || text.includes('two-calls')) {
    const server = session.mcp
    update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 't1', title: 'mcp godbot message_bot', kind: 'other', status: 'in_progress' })
    try {
      const calls = text.includes('two-calls') ? 2 : 1
      const results = await Promise.all([...Array(calls)].map((_, i) => mcpCall(server, 'message_bot', { to: 'GodBot', message: `hi ${i}` })))
      finish(`tool said: ${results.map(result => (result.content ?? []).map(block => block.text).join('')).join(' | ')}`)
    } catch (error) {
      finish(`tool failed: ${error.message}`)
    }
    return
  }
  update(sessionId, { sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: `thought about: ${text.slice(0, 40)}` } })
  update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 't0', kind: 'read', status: 'in_progress', locations: [{ path: 'src/a.js' }] })
  update(sessionId, { sessionUpdate: 'tool_call', toolCallId: 't1', kind: 'execute', status: 'in_progress', rawInput: { command: 'npm test' } })
  update(sessionId, { sessionUpdate: 'tool_call_update', toolCallId: 't1', status: 'completed' })
  const suffix = images.length > 0 ? ` images=${JSON.stringify(images.map(block => ({ mimeType: block.mimeType, data: block.data })))}` : ''
  const photoMarker = images.length ? /\bPHONE-image-\d+\b/u.exec(text)?.[0] : undefined
  finish(`ok: ${photoMarker ?? text.slice(0, 60)}${suffix}`)
}

let rest = ''
process.stdin.setEncoding('utf8')
process.stdin.on('data', (chunk) => {
  rest += chunk
  let at
  while ((at = rest.indexOf('\n')) !== -1) {
    const line = rest.slice(0, at).trim()
    rest = rest.slice(at + 1)
    if (line === '') continue
    let message
    try { message = JSON.parse(line) } catch { continue }
    if (message.id !== undefined && (message.result !== undefined || message.error !== undefined)) {
      requests.get(message.id)?.(message)
      requests.delete(message.id)
      continue
    }
    const { id, method, params = {} } = message
    switch (method) {
      case 'initialize': {
        initCount += 1
        if (failFirstInit && initCount === 1) { fail(id, 'init boom'); break }
        if (cursorCatalog && params.clientCapabilities?._meta?.parameterizedModelPicker !== true) {
          fail(id, 'parameterized model picker capability required')
          break
        }
        const mcpCapabilities = noHttpMcp ? { http: false, sse: false } : omitMcpCaps ? undefined : { http: true, sse: false }
        const agentCapabilities = {
          ...(mcpCapabilities === undefined ? {} : { mcpCapabilities }),
          loadSession: true,
          promptCapabilities: { image: !noImage, audio: false, embeddedContext: false },
          sessionCapabilities: { close: {}, ...(nativeForks ? { fork:{}, list:{} } : {}) },
        }
        if (agyVersion) {
          agentCapabilities.promptCapabilities = { image:true, audio:true, embeddedContext:true }
          agentCapabilities._meta = { antigravity: { systemPrompt: { append: true }, turnUsage: true } }
        }
        const agentInfo = agyVersion ? { name: 'Antigravity', version: agyVersion } : openCodeBackground ? { name: 'OpenCode', version: '2.5.0' } : undefined
        reply(id, { protocolVersion: 1, agentCapabilities, authMethods: [], agentInfo })
        break
      }
      case 'cursor/list_available_models': {
        if (!cursorCatalog) { fail(id, 'model catalog method not supported'); break }
        const models = Object.entries(openCodeModels).map(([value, { name, efforts }]) => ({
          value, name,
          configOptions: openCodeOptions({ model: value, thoughtLevel: efforts[0] }).filter(({ id }) => id !== 'model' && id !== 'mode'),
        }))
        reply(id, { models })
        break
      }
      case 'session/list': {
        if (!nativeForks) { fail(id, 'unknown method'); break }
        reply(id, { sessions: Array.from(sessions.values(), s => ({ sessionId:s.id, cwd:s.cwd })) })
        break
      }
      case 'session/fork': {
        const prior = sessions.get(params.sessionId)
        if (!nativeForks || !prior || prior.cwd !== params.cwd || params.mcpServers?.length) { fail(id,'unbound session'); break }
        const child = { ...prior, id: uuidSessions ? randomUUID() : 'ses_' + randomUUID().replaceAll('-', ''), mcp: undefined }
        sessions.set(child.id, child)
        saveSaved()
        reply(id, {sessionId:child.id})
        break
      }
      case 'session/new': {
        if (agyTrace) appendFileSync(agyTrace, JSON.stringify(params._meta ?? {}) + '\n')
        if (authRequired) { send({ jsonrpc: '2.0', id, error: { code: -32000, message: 'Authentication required' } }); break }
        const servers = params.mcpServers ?? []
        if (rejectMcp && servers.length > 0) { fail(id, 'Invalid params: mcpServers unsupported'); break }
        if (rejectHttpMcp && servers.some(entry => entry.type === 'http')) { fail(id, 'Invalid params: http mcp unsupported'); break }
        const server = servers.find(entry => entry.name === 'godbot')
        if (server?.command !== undefined && (server.type !== undefined || !Array.isArray(server.env))) {
          fail(id, 'Invalid params: McpServerStdio malformed'); break
        }
        const defaultThought = String(params.cwd ?? '').includes('low-ws') ? 'low' : 'medium'
        const idPrefix = nativeForks ? 'ses_' + randomUUID().replaceAll('-', '') : openCodeBackground ? 'ses_fixture' : `acp-${++nextId}`
        const session = { cwd: params.cwd, id: uuidSessions ? randomUUID() : idPrefix, mcp: undefined, mode: MODES[0], thoughtLevel: defaultThought, model:legacyModels ? 'legacy-std' : 'fake-large' }
        if (opencodeEfforts) {
          session.model = openCodeDefaultModel
          session.thoughtLevel = openCodeModels[session.model].efforts[0]
        }
        if (server !== undefined) {
          session.mcp = server.command !== undefined
            ? { command: server.command, args: server.args ?? [], env: server.env }
            : { url: server.url, token: (server.headers ?? []).find(header => header.name === 'Authorization')?.value?.replace('Bearer ', '') }
        }
        sessions.set(session.id, session)
        saveSaved()
        // Devin lists its commands before it answers session/new.
        update(session.id, { sessionUpdate: 'available_commands_update', availableCommands: [{ name: 'status', description: 'Show status' }, ...(listsCompact ? [{ name: 'compact', description: 'Force conversation compaction' }] : [])] })
        if (opencodeEfforts) { reply(id, { sessionId: session.id, configOptions: openCodeOptions(session) }); break }
        const configOptions = [
          ...(legacyModels ? [] : [{ id: 'model', category: 'model', name: 'Model', currentValue:session.model, options: [{ id: 'fake-large', name: 'Fake Large' }, { id: 'fake-small', name: 'Fake Small' }] }]),
          ...(thoughtLevels ? [{ id: 'thought_level', category: 'thought_level', name: 'Thinking Level', currentValue: defaultThought, options: [{ value: 'low', name: 'Low' }, { value: 'medium', name: 'Medium' }, { value: 'high', name: 'High' }] }] : []),
          modeOption(session),
        ]
        const models = legacyModels ? {
          availableModels: [
            { modelId: 'legacy-std', name: 'Legacy Standard' },
            { modelId: 'legacy-fast', name: 'Legacy Fast' },
          ],
        } : thoughtLevels ? {
          availableModels: [
            { modelId: 'fake-large-low', name: 'Fake Large (Low)' },
            { modelId: 'fake-large-medium', name: 'Fake Large (Medium)' },
            { modelId: 'fake-large-high', name: 'Fake Large (High)' },
            { modelId: 'fake-large-xhigh', name: 'Fake Large (XHigh)' },
            { modelId: 'fake-small', name: 'Fake Small' },
          ],
        } : undefined
        reply(id, { sessionId: session.id, ...(models ? { models } : {}), configOptions })
        break
      }
      case 'session/load': {
        if (params.sessionId === 'temporarily-busy') { fail(id, 'temporarily busy'); break }
        if (params.sessionId === 'wrong-thread') { reply(id,{sessionId:'other-thread'});break }
        const servers = params.mcpServers ?? []
        if (rejectMcp && servers.length > 0) { fail(id, 'Invalid params: mcpServers unsupported'); break }
        if (rejectHttpMcp && servers.some(entry => entry.type === 'http')) { fail(id, 'Invalid params: http mcp unsupported'); break }
        const server = servers.find(entry => entry.name === 'godbot')
        if (server?.command !== undefined && (server.type !== undefined || !Array.isArray(server.env))) {
          fail(id, 'Invalid params: McpServerStdio malformed'); break
        }
        let session = sessions.get(params.sessionId)
        if (opencodeEfforts && session === undefined) { fail(id, 'session not found'); break }
        // Bare on purpose: some agents list no modes on load (cursor-agent does).
        if (session === undefined) { session = { id: params.sessionId, mcp: undefined, mode: MODES[0], thoughtLevel: 'medium', ...(legacyModels ? { model: 'legacy-std' } : {}) }; sessions.set(session.id, session) }
        if (server !== undefined) {
          session.mcp = server.command !== undefined
            ? { command: server.command, args: server.args ?? [], env: server.env }
            : { url: server.url, token: (server.headers ?? []).find(header => header.name === 'Authorization')?.value?.replace('Bearer ', '') }
        }
        saveSaved()
        if (opencodeEfforts) { reply(id, { sessionId: session.id, configOptions: openCodeOptions(session) }); break }
        const configOptions = []
        if (loadModes || nativeForks) configOptions.push(modeOption(session))
        if (loadThoughtLevel) configOptions.push({ id: 'thought_level', category: 'thought_level', name: 'Thinking Level',
          currentValue: session.thoughtLevel, options: [{ value: 'low', name: 'Low' }, { value: 'medium', name: 'Medium' }, { value: 'high', name: 'High' }] })
        reply(id, { sessionId: params.sessionId, ...(configOptions.length ? { configOptions } : {}) })
        break
      }
      case 'session/set_config_option':
        if (params.configId === 'mode' && process.argv.includes('--reject-mode')) { fail(id, 'Invalid mode'); break }
        if (params.configId === 'mode' && process.argv.includes('--ignore-mode')) { reply(id, {configOptions:[modeOption(sessions.get(params.sessionId))]}); break }
        if (opencodeEfforts) {
          const session = sessions.get(params.sessionId)
          const { configId, value } = params
          if (configId === 'model' && Object.hasOwn(openCodeModels, value)) {
            if (session.model !== value) session.thoughtLevel = openCodeModels[value].efforts[0]
            session.model = value
          } else if (configId === (kiroControls ? 'effortLevel' : 'effort') && [...openCodeModels[session.model].efforts, 'default'].includes(value)) {
            session.thoughtLevel = value
          } else if (cursorCatalog && configId === 'thinking' && ['true', 'false'].includes(value)) {
            session.thinking = value
          } else if (modelControls && configId === 'fast' && (cursorCatalog ? ['true', 'false'].includes(value) : typeof value === 'boolean')) {
            session.fast = value
          } else if (modelControls && configId === 'detail' && ['', 'expanded'].includes(value)) {
            session.detail = value
          } else if (configId === 'mode' && MODES.includes(value)) {
            session.mode = value
          } else {
            fail(id, `unknown ${configId} ${value}`)
            break
          }
          saveSaved()
          const configOptions = openCodeOptions(session)
          if (kiroControls && configId !== 'mode') {
            reply(id, {})
            setTimeout(() => update(session.id, { sessionUpdate: 'config_option_update', configOptions }), 60)
            break
          }
          if (configId === 'model') update(session.id, { sessionUpdate: 'config_option_update', configOptions })
          reply(id, { configOptions })
          break
        }
        if (params.configId === 'model' && (legacyModels || !['fake-large', 'fake-small'].includes(params.value))) fail(id, `unknown model ${params.value}`)
        else if (params.configId === 'mode' && !MODES.includes(params.value)) { refusedModes++; fail(id, 'Invalid params') }
        else if (params.configId === 'thought_level' && !['low', 'medium', 'high', 'xhigh'].includes(params.value)) fail(id, `unknown thought_level ${params.value}`)
        else {
          if (params.configId === 'model') {
            const session = sessions.get(params.sessionId)
            session.model = params.value
            if (modelResetsThought || preserveThoughtOnModel) {
              if (modelResetsThought) session.thoughtLevel = params.value === 'fake-small' ? 'low' : 'medium'
              saveSaved()
              reply(id, { configOptions: [{ id: 'thought_level', category: 'thought_level', name: 'Thinking Level', currentValue: session.thoughtLevel, options: [{ value: 'low', name: 'Low' }, { value: 'medium', name: 'Medium' }, { value: 'high', name: 'High' }] }] })
              break
            }
          }
          if (params.configId === 'mode') sessions.get(params.sessionId).mode = params.value
          if (params.configId === 'thought_level') {
            sessions.get(params.sessionId).thoughtLevel = params.value
            saveSaved()
            reply(id,{configOptions:[{id:'thought_level',category:'thought_level',currentValue:params.value,options:['low','medium','high','xhigh'].map(value=>({value,name:value}))}]})
            break
          }
          saveSaved()
          reply(id, {})
        }
        break
      case 'session/set_mode':
        if (process.argv.includes('--reject-mode')) { fail(id, 'Invalid mode'); break }
        if (!MODES.includes(params.modeId)) { refusedModes++; fail(id, 'Internal error') }
        else { sessions.get(params.sessionId).mode = params.modeId; saveSaved(); reply(id, {}) }
        break
      case 'session/set_model':
        if (!['legacy-std', 'legacy-fast', 'fake-large', 'fake-small'].includes(params.modelId)) fail(id, `unknown model ${params.modelId}`)
        else { sessions.get(params.sessionId).model = params.modelId; saveSaved(); reply(id, {}) }
        break
      case 'session/prompt':
        if (process.argv.includes('--prompt-auth-required')) {
          send({ jsonrpc: '2.0', id, error: { code: -32000, message: '需要登录' } })
          break
        }
        void runPrompt(sessions.get(params.sessionId) ?? { id: params.sessionId }, params.prompt, id)
          .then(() => { if (exitAfterTurn) setTimeout(() => process.exit(0), 50) })
        break
      case 'session/close': {
        const session = sessions.get(params.sessionId)
        sessions.delete(params.sessionId)
        if (session?.ignoreInterrupt) {
          update(params.sessionId, { sessionUpdate: 'usage_update', used: 999_999 })
        }
        reply(id, {})
        if (session?.ignoreInterrupt) {
          void ask('session/request_permission', {
            sessionId: params.sessionId,
            toolCall: { toolCallId: 'after-close', kind: 'execute', title: 'Late permission' },
            options: [{ optionId: 'allow-once', name: 'Allow once', kind: 'allow_once' }],
          })
        }
        break
      }
      case 'session/cancel': {
        const session = sessions.get(params.sessionId)
        if (session?.ignoreInterrupt) break
        if (session?.pendingRequest != null) {
          reply(session.pendingRequest, {stopReason:'cancelled'})
          delete session.pendingRequest
        }
        update(params.sessionId, { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'cancelled' } })
        break
      }
      default:
        if (id !== undefined) fail(id, `method not found: ${method}`)
    }
  }
})
