// Scripted app-server for the phone-only Codex route in mobile-workbench.mjs.
// Produce the next action from the Android hierarchy on each fresh decision.
import assert from 'node:assert/strict'
import { createInterface } from 'node:readline'
import { randomUUID } from 'node:crypto'

export const notebookGoal = 'Open Test Notebook, then explore the page and tell me what it says'
export const notebookFollowUp = "Find today's trends"
export const notebookAnswer = 'Verified the new notebook heading'
export const followUpAnswer = 'Continued in the original notebook'

function decide({ goal, page, history, recent }) {
  const labels = page.nodes.map(node => node.label)
  assert.ok(labels.includes('Mark') && labels.includes('Private form'))
  if (goal === notebookFollowUp) {
    assert.ok(JSON.stringify(recent).includes(notebookGoal), 'Missing the earlier phone goal')
    return { action: 'done', message: followUpAnswer }
  }
  assert.equal(goal, notebookGoal)
  if (labels.includes('Ready')) return { action: 'tap', target: 'Mark' }
  assert.ok(labels.includes('Marked'), 'Did not observe the changed Android screen')
  assert.ok(JSON.stringify(history).includes('tap'))
  return { action: 'done', message: notebookAnswer }
}

export async function serve() {
  const threadId = randomUUID()
  const features = Object.fromEntries(process.argv.flatMap((arg, i) => arg === '--disable' ? [[process.argv[i + 1], false]] : []))
  assert.equal(features.shell_tool, false)
  assert.equal(features.hooks, false)
  assert.ok(process.argv.includes('web_search="disabled"'))
  const send = obj => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...obj }) + '\n')
  for await (const line of createInterface({ input: process.stdin })) {
    const { id, method, params } = JSON.parse(line)
    const reply = result => send({ id, result })
    if (id == null) continue
    switch (method) {
      case 'initialize':
        reply({ userAgent: 'fake-codex' })
        break
      case 'config/read':
        reply({ config: { mcp_servers: { outside: { enabled: true } }, web_search: 'disabled', features } })
        break
      case 'thread/start':
        assert.deepEqual(params.environments, [])
        assert.deepEqual(params.selectedCapabilityRoots, [])
        assert.equal(params.ephemeral, true)
        assert.equal(params.sandbox, 'read-only')
        assert.equal(params.approvalPolicy, 'never')
        assert.deepEqual(params.config?.mcp_servers ?? {}, {})
        assert.equal(params.config['mcp_servers.outside.enabled'], false)
        reply({ thread: { id: threadId, environments: [], ephemeral: true }, sandbox: { type: 'readOnly', networkAccess: false }, approvalPolicy: 'never' })
        break
      case 'mcpServerStatus/list':
        assert.equal(params.threadId, threadId)
        reply({ data: [{ name: 'outside', runtimeStatus: 'disabled' }], nextCursor: null })
        break
      case 'turn/start': {
        assert.equal(params.threadId, threadId)
        assert.deepEqual(params.environments, [])
        const text = JSON.stringify(decide(JSON.parse(params.input[0].text)))
        const turnId = randomUUID()
        reply({ turn: { id: turnId } })
        send({ method: 'item/completed', params: { threadId, turnId, item: { id: 'phone', type: 'agentMessage', text } } })
        send({ method: 'turn/completed', params: { threadId, turn: { id: turnId, status: 'completed' } } })
        break
      }
      case 'thread/unsubscribe':
        reply({ status: 'unsubscribed' })
        break
      default:
        throw new Error('Unexpected phone Agent request ' + method)
    }
  }
}
