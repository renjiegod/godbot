// A real ACP peer that discovers tools when the session is opened. It also
// tries a tool hidden from the list to exercise the host's call-time gate.
import { createInterface } from 'node:readline'

const send = msg => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...msg }) + '\n')
const native = process.argv[2]
const sessions = new Map()
let request = 0

async function mcp(server, method, params = {}) {
  const response = await fetch(server.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...Object.fromEntries(server.headers.map(h => [h.name, h.value])) },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++request, method, params }),
  })
  if (!response.ok) throw new Error('MCP request failed')
  if (method !== 'tools/call') return (await response.json()).result
  const line = (await response.text()).split('\n').find(line => line.startsWith('data: ') && line.includes('"result"'))
  return JSON.parse(line.slice(6)).result
}

for await (const line of createInterface({ input: process.stdin })) {
  const { method, params = {}, id } = JSON.parse(line)
  if (id === undefined) continue
  try {
    if (method === 'initialize') {
      const meta = native === 'unknown' ? {} : { webSearch: JSON.parse(native) }
      send({ id, result: { protocolVersion: 1, agentCapabilities: { loadSession: true, mcpCapabilities: { http: true }, _meta: meta } } })
    } else if (method === 'session/new' || method === 'session/load') {
      const sessionId = params.sessionId ?? 'test-session'
      const server = params.mcpServers.find(s => s.name === 'godbot')
      await mcp(server, 'initialize', { protocolVersion: '2025-03-26', capabilities: {} })
      const { tools } = await mcp(server, 'tools/list')
      sessions.set(sessionId, { server, tools: tools.map(t => t.name).sort() })
      send({ id, result: { sessionId, modes: { currentModeId: 'accept-edits', availableModes: [{ id: 'accept-edits', name: 'Edit' }] } } })
    } else if (method === 'session/prompt') {
      const { server, tools } = sessions.get(params.sessionId)
      const result = await mcp(server, 'tools/call', { name: 'web_search', arguments: { queries: ['fixture'] } })
      const text = tools.join(',') + '|' + (result.isError ? 'denied' : result.content[0].text)
      send({ method: 'session/update', params: { sessionId: params.sessionId, update: { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text } } } })
      send({ id, result: { stopReason: 'end_turn' } })
    } else {
      send({ id, result: {} })
    }
  } catch {
    send({ id, error: { code: -32603, message: 'search fixture failed' } })
  }
}
