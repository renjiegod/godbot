// Replay the scrubbed AGY 1.5.9 capture. The capture stores permission requests
// separately, so insert each at the first update for its tool. No tools are run.
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline'

const trace = JSON.parse(readFileSync(new URL('./recorded/antigravity-acp-1.5.9.json', import.meta.url)))
const input = createInterface({ input: process.stdin })
const write = message => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`)
const reply = (id, result) => write({ id, result })
const permissions = new Map(trace.requests.map(request => [request.params.toolCall.toolCallId, request]))
let promptID
let messageIndex = 0
let pending
function replayPrompt() {
  while (messageIndex < trace.messages.length) {
    const message = trace.messages[messageIndex++]
    write(message)
    const toolCallID = message.params.update.toolCallId
    if (!permissions.has(toolCallID)) continue
    pending = toolCallID
    write({ id: pending, ...permissions.get(toolCallID) })
    permissions.delete(toolCallID)
    return
  }
  reply(promptID, trace.promptResult)
}

input.on('line', line => {
  const { id, method, params, result } = JSON.parse(line)
  switch (method) {
    case 'initialize':
      reply(id, trace.initialize)
      break
    case 'session/new':
      reply(id, trace.sessionNew)
      break
    case 'session/prompt':
      if (params.sessionId !== trace.sessionNew.sessionId || promptID !== undefined) {
        throw new Error('unexpected replay prompt')
      }
      promptID = id
      replayPrompt()
      break
    case 'session/close':
      reply(id, {})
      break
    case undefined:
      if (pending !== id || result?.outcome?.outcome !== 'selected' || result.outcome.optionId !== 'allow') {
        throw new Error('recorded prompt did not receive its permission')
      }
      pending = undefined
      replayPrompt()
      break
    default:
      write({ id, error: { code: -32601, message: `method not found: ${method}` } })
  }
})
