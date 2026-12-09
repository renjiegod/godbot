import { createElement as h, Fragment, useCallback, useMemo, useState } from 'react'
import { DelegatedToolsDialog } from '../../../src/client/execution-history.js'
import { SessionView } from './SessionView.js'
import { loadWorkbenchExecution } from './workbench-timeline.js'

// Older targets send text history with references that only resolve on the target.
// A timeline-capable target projects the rows for SessionView itself.
const legacyKinds = new Set(['user', 'bot', 'post', 'event', 'divider', 'turn-status'])

export async function readPairedPage(call, target, cursor) {
  const room = target.kind === 'room'
  const endpoint = room ? 'room-chat' : 'chat'
  const payload = { ...(room ? { roomId: target.roomId } : { botId: target.botId }), timeline: true }
  const head = target.sessionId
  if (head === target.activePartId || head === target.threadHead) payload.threadHead = head
  // Older room-chat replies do not identify the chosen head. Pin the request itself.
  if (room || head !== target.activePartId) payload.partId = head
  if (cursor) payload.cursor = cursor
  let page = await call(endpoint, payload)
  if (!payload.partId && page.sessionId !== head) {
    // An older Bot host can ignore threadHead and follow a concurrent session switch.
    // The part selector is supported by those hosts. Discard the unrelated reply.
    page = await call(endpoint, { ...payload, partId: head })
  }
  if (page.sessionId && page.sessionId !== head) throw new Error('This conversation moved or closed. Reopen it and try again.')
  if (page.timeline === true) return page
  const items = (page.items ?? []).filter(item => legacyKinds.has(item.kind))
    .map(({ file, whole, changes, work, nativeReport, delegatedTools, ...row }) => row)
  return { ...page, items, timeline: false }
}

// The standard tool cells ask for one turn, a batch of previews, or one receipt.
// They share a client per paired host so their caches cannot cross device identities.
export function pairedExecutionClient(call) {
  return {
    async dispatch(request) {
      if (request.action !== 'execution.history') throw new Error('Unsupported workbench request')
      return loadWorkbenchExecution(call, request)
    },
  }
}

export function PairedSessionView({ call, actions, ...props }) {
  const [details, setDetails] = useState(null)
  const client = useMemo(() => pairedExecutionClient(call), [call])
  const readPage = useCallback((target, cursor) => readPairedPage(call, target, cursor), [call])
  const sessionActions = useMemo(() => ({ ...actions, openDelegatedTools: setDetails }), [actions])
  return h(Fragment, null,
    h(SessionView, { ...props, actions: sessionActions, client, readPage }),
    details && h(DelegatedToolsDialog, { ...details, client, close: () => setDetails(null) }))
}
