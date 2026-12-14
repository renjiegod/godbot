import { createElement as h, useCallback, useMemo, useState } from 'react'
import { DelegatedToolsDialog } from '../../../src/client/execution-history.js'
import { ExchangeDialog } from '../../../src/client/team-ui/exchange.js'
import { createWorkbenchSyncReader } from '../../../src/client/workbench-sync.js'
import { renderFileRow, WorkbenchMarkdownImages } from '../workbench-images.js'
import { SessionView } from './SessionView.js'
import { loadWorkbenchExchange, loadWorkbenchExecution } from './workbench-timeline.js'

// Older targets send text history with references that only resolve on the target.
// A timeline-capable target projects the rows for SessionView itself.
const legacyKinds = new Set(['user', 'bot', 'post', 'event', 'divider', 'turn-status'])

export async function readPairedPage(call, target, cursor, full = false, { reader, signal, wait } = {}) {
  const room = target.kind === 'room'
  const endpoint = room ? 'room-chat' : 'chat'
  const payload = { ...(room ? { roomId: target.roomId } : { botId: target.botId }), timeline: true, ...(full ? { full: true } : {}) }
  const head = target.sessionId
  if (head === target.activePartId || head === target.threadHead) payload.threadHead = head
  // Older room-chat replies do not identify the chosen head. Pin the request itself.
  if (room || head !== target.activePartId) payload.partId = head
  if (cursor) payload.cursor = cursor
  const fetchPage = (sync, signal) => call(endpoint, sync ? { ...payload, sync } : payload, signal)
  let page = !cursor && reader ? await reader.read(fetchPage, { signal, wait }) : await fetchPage(undefined, signal)
  if (!payload.partId && page.sessionId !== head) {
    // An older Bot host can ignore threadHead and follow a concurrent session switch.
    // The part selector is supported by those hosts. Discard the unrelated reply.
    reader?.reset()
    page = await call(endpoint, { ...payload, partId: head }, signal)
  }
  if (page.sessionId && page.sessionId !== head) {
    reader?.reset()
    throw new Error('This conversation moved or closed. Reopen it and try again.')
  }
  if (page.timeline === true) return page
  const items = (page.items ?? []).filter(item => legacyKinds.has(item.kind))
    .map(({ file, whole, changes, work, nativeReport, delegatedTools, ...row }) => row)
  return { ...page, items, timeline: false }
}

// The standard tool cells ask for one turn, a batch of previews, or one receipt.
// They share a client per paired host so their caches cannot cross device identities.
export function pairedExecutionClient(call, full = false) {
  return {
    async dispatch(request) {
      if (request.action !== 'execution.history') throw new Error('Unsupported workbench request')
      return loadWorkbenchExecution(call, request, full)
    },
  }
}

export function PairedSessionView({ call, actions, full, paneLeft, syncEnabled, syncEpoch, markdownImages, chatFiles, ...props }) {
  const [details, setDetails] = useState(null)
  const [exchange, setExchange] = useState(null)
  const { sessionId, kind, roomId, botId } = props.sessionTarget
  const imageSource = useMemo(() => ({
    call, sessionId, markdownImages, chatFiles, readOnly: props.roster.readOnly,
  }), [call, sessionId, markdownImages, chatFiles, props.roster.readOnly, syncEpoch])
  const syncReader = useMemo(() => syncEnabled ? createWorkbenchSyncReader({ chat: true }) : null,
    [call, full, syncEnabled, syncEpoch, kind, sessionId, roomId, botId])
  const client = useMemo(() => pairedExecutionClient(call, full), [call, full])
  const readPage = useCallback((target, cursor, { signal, wait } = {}) =>
    readPairedPage(call, target, cursor, full, { reader: syncReader, signal, wait }), [call, full, syncReader])
  const sessionActions = useMemo(() => ({
    ...actions,
    openDelegatedTools: setDetails,
    ...(chatFiles ? { renderFileRow } : {}),
    ...(full ? {
      openExchange: (a, b) => { if (a && b) setExchange([a, b]) },
      exchange: (a, b, signal) => loadWorkbenchExchange(call, { a, b, sessionId }, signal),
      exchangeText: (id, a, b) => call('exchange-text', { id, a, b, sessionId }),
      closeOverlay: () => setExchange(null),
    } : {}),
  }), [actions, call, full, sessionId, chatFiles])
  return h(WorkbenchMarkdownImages.Provider, { value: imageSource },
    h(SessionView, { ...props, actions: sessionActions, client, readPage, tailSync: syncReader }),
    details && h(DelegatedToolsDialog, { ...details, client, close: () => setDetails(null) }),
    exchange && h(ExchangeDialog, { pair: exchange, paneLeft, roster: props.roster, actions: sessionActions }))
}
