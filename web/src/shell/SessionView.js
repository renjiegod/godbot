import { createElement as h, Fragment, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { roomMember } from '../../../src/client/team-ui/sources.js'
import { ChatRows, DelegatedToolsButton, Elapsed, PartStart, ThinkingRow, renderChatRows } from '../../../src/client/team-ui/cells.js'
import { BotAvatar, RoomAvatar } from '../../../src/client/team-ui/mark.js'
import { MemberDock } from '../../../src/client/team-ui/member-status.js'
import { DelegatedProgress } from '../../../src/client/team-ui/activity-row.js'
import { chatItemKey } from '../../../src/client/team-ui/chat-row-key.js'
import { conversationOfPart } from '../../../src/client/team-ui/bot-sessions.js'
import { FailureCell } from '../../../src/client/team-ui/turn-error.js'
import { ExecutionProcess, InlineExecution, useExecutionTools } from '../../../src/client/execution-history.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'
import { clockLabel, elapsedLabel, messageClock } from '../../../src/client/team-ui/text.js'
import { layoutOf, thinkingShown, usesConversationLayout } from '../../../src/client/team-ui/themes.js'
import { observeWorkbench } from '../../../src/client/workbench-sync.js'
import { callTeam } from '../transport/http-client.js'
import {
  headPartIndex,
  historyRows,
  matchesSessionMessage,
  mergePolledHistory,
  paginateRequestFor,
  prependHistory,
  reconcileHistoryItems,
  resolveSessionTarget,
  sessionPageCursor,
  splitRenderSegments,
} from './session-helpers.js'
import { ComposerSeat, ReadOnlyComposer, WritableComposer } from './Composer.js'
import { composerMode, composerTarget, createDraftStore, isRunning } from './composer-model.js'
import { awaitingInputStatus, createLiveSession } from './live-session.js'
import { renderRoomRows } from './room-rows.js'
import { phoneLabel } from './PhoneBots.js'
import { joinWorkbenchText } from './workbench-timeline.js'

export { paginateRequestFor, resolveSessionTarget, splitRenderSegments }

const STICK_PX = 64
const CHAT_REFRESH_MS = 180
// Drafts live as long as the window: switching chats keeps each one's words and photos.
const drafts = createDraftStore()
const NO_WORK = Object.freeze({ bots: {}, rooms: {}, approvals: [], turns: {} })

function statusLabel(item) {
  switch (item.status) {
    case 'stopped': return t('Stopped')
    case 'failed': return item.code ? `${t('Failed')} (${item.code})` : t('Failed')
    case 'interrupted':
      if (item.cause === 'update-restart') {
        if (item.restart?.phase === 'resumed') return t('Interrupted by restart · Resumed in turn {turn}', { turn: item.restart.turn })
        if (item.restart?.phase === 'retry') return t('Interrupted by restart · Needs retry')
        return t('Interrupted by restart')
      }
      if (item.cause === 'steered') return t('Interrupted to steer')
      if (item.cause === 'output-limit') return t('Stopped at output limit')
      return t('Interrupted')
    default:
      return item.status || t('Settled')
  }
}

const TurnOutcome = memo(function TurnOutcome({ item, client, botId, sessionId }) {
  const [open, setOpen] = useState(false)
  const outcome = item.status === 'interrupted' || item.status === 'stopped'
  const attempt = outcome && item.status === 'interrupted' && client && botId &&
    (item.restart || ['LOCAL_AGENT_INTERRUPTED', 'LOCAL_AGENT_EXIT'].includes(item.code))
  const label = item.status === 'stopped' ? t('Turn stopped') : t('Turn interrupted')
  const detail = outcome && (item.cause === 'steered' || item.cause === 'output-limit' || item.cause === 'update-restart')
    ? statusLabel(item) : null
  return h(Fragment, null,
    h('div', { className: outcome ? 'gb-turn-outcome' : 'gb-sv-turnstatus',
      'data-status': item.status, 'data-outcome': item.status, role: 'status' },
    h('span', { className: outcome ? 'gb-turn-outcome-label' : 'gb-sv-turnstatus-label' }, outcome ? label : statusLabel(item)),
    detail ? h('span', null, detail) : null,
    Number.isFinite(item.time) ? h('span', { className: 'gb-sv-turnstatus-time', title: clockLabel(item.time) }, messageClock(item.time)) : null),
    attempt ? h('details', { className: 'gb-turn-attempt', onToggle: event => setOpen(event.currentTarget.open) },
      h('summary', null, t('Work before the interruption')),
      open ? h(ExecutionProcess, { client, botId, sessionId, turn: item.turn, running: false }) : null) : null)
})

function loadChatPage(target, cursor, options) {
  const req = paginateRequestFor({ target, cursor, ...options })
  return callTeam(req.endpoint, req.endpoint === 'chat' ? { ...req.payload, turnDurations: true } : req.payload)
}

// A trace row is anchored by the chat timeline. Its lightweight receipt can
// enrich that row without changing its place among the Bot's messages.
const InlineTools = memo(function InlineTools({ client, items, botId, sessionId, openWork, running, writable, roster, actions }) {
  const turn = items[0]?.turn
  const owner = items[0]?.botId ?? botId
  const part = items[0]?.sessionId ?? sessionId
  const { events: receipts, running: turnRunning } = useExecutionTools(
    client, owner, part, turn, Boolean(client && owner && part && Number.isSafeInteger(turn)), true,
  )
  const target = useMemo(() => ({
    client, botId: owner, sessionId: part, turn, openWorkItem: openWork, scope: writable ? 'inline' : undefined,
  }), [client, owner, part, turn, openWork, writable])
  const groups = useMemo(() => {
    const receiptById = new Map(receipts.map(receipt => [receipt.id, receipt]))
    const out = []
    for (const item of items) {
      const source = { type: 'tool', id: item.toolId, seq: item.timelineId ?? item.seq, name: item.name, text: item.text,
        status: item.status, workItemId: item.workItemId, activityKind: item.activityKind, agent: item.agent }
      const receipt = receiptById.get(item.toolId)
      const event = receipt ? { ...source, ...receipt, seq: source.seq } : source
      const peer = item.botTarget?.replace(/^@/, '')
      const other = peer && actions?.openExchange && (roster.byId[peer]
        ?? roster.bots.find(bot => bot.name.toLowerCase() === peer.toLowerCase()))
      if (other) {
        out.push({ message: { kind: 'event', role: event.status === 'failed' ? 'message-failed' : 'messaged', botId: other.id } })
      } else if (out.at(-1)?.events) out.at(-1).events.push(event)
      else out.push({ events: [event] })
    }
    return out
  }, [receipts, items, actions, roster])
  return h(Fragment, null, groups.map((group, index) => group.message
    ? h(ChatRows, { key: `exchange-${index}`, items: [group.message], sessionId: owner, roster, actions })
    : h(InlineExecution, {
      key: group.events[0].id ?? group.events[0].seq ?? index,
      events: group.events, ...target, running: turnRunning ?? running,
    })))
})

// Messages this window sent that the chat does not show yet; a queued one sits in the
// queue dock instead.
const PendingRows = memo(function PendingRows({ pending, sessionId, roster, actions, useUi }) {
  const rows = pending.filter(entry => entry.placement === 'transcript' && !entry.inTranscript && entry.delivery !== 'failed')
  if (rows.length === 0) return null
  return h('div', { className: 'gb-sv-pending', 'data-pending-sends': rows.length },
    h(ChatRows, {
      items: rows.map(entry => ({
        kind: 'user', requestId: entry.requestId, text: entry.text, time: entry.at, pending: true,
        files: (entry.attachments ?? []).filter(attachment => attachment.type === 'file').map(attachment => attachment.value),
      })),
      sessionId,
      roster,
      actions,
      useUi,
    }))
})

// Memoized transcript segments isolate settled messages from scroll-pin toggles,
// composer typing, pending sends, and unrelated Bot work updates.
const TranscriptSegments = memo(function TranscriptSegments({
  segments, target, client, writable, showReasoning, roster, actions, useUi, useRoster,
  composerCall, turnClock, delegatedTurn, activeTurnsByPart, openWork,
}) {
  return h(Fragment, null, segments.flatMap((seg, idx) => {
    const anchorKey = chatItemKey(seg.items?.[0] ?? seg.item) ?? idx
    if (seg.kind === 'tools') {
      const part = seg.items[0]?.sessionId ?? target.sessionId
      const activeTurn = (part === target.sessionId ? delegatedTurn : undefined) ?? activeTurnsByPart[part]
      return h(InlineTools, {
        key: `tools-${anchorKey}`,
        client,
        items: seg.items,
        running: Number.isSafeInteger(activeTurn) && activeTurn === seg.items[0]?.turn,
        writable,
        roster,
        actions,
        botId: target.botId,
        sessionId: target.sessionId,
        openWork,
      })
    }
    if (seg.kind === 'turn-status') {
      const it = seg.item
      // A failed turn of a Bot's chat shows what the user can do about it (the
      // repair card the DSH shell draws, turn-error.js): sign a local agent in,
      // set a key, retry.
      if (it.status === 'failed' && it.code && target.kind === 'bot' && useRoster && (!composerCall || actions.godbot?.phoneWorkspace)) {
        return h('div', { key: `ts-${anchorKey}`, className: 'gb-sv-turnfailure', 'data-status': it.status },
          h(FailureCell, { node: { data: { ...it, turn: it.turn } }, sessionId: target.sessionId, useRoster,
            useTurnClock: turnClock, actions }))
      }
      return h(TurnOutcome, { key: `ts-${anchorKey}`, item: it, client,
        botId: target.botId, sessionId: target.sessionId })
    }
    if (seg.kind === 'turn-completion') {
      const it = seg.item
      return usesConversationLayout(roster, target.botId)
        ? h('div', { key: it.timelineId, className: 'gb-turn-duration' },
          t('Completed in {duration}', { duration: elapsedLabel(Math.max(1000, it.durationMs)) }))
        : null
    }
    if (seg.kind === 'reasoning') {
      const it = seg.item
      return showReasoning ? h(ThinkingRow, { key: it.timelineId, viewKey: it.timelineId, text: it.text, preview: true, live: it.live }) : null
    }
    const props = {
      items: seg.items, sessionId: target.sessionId, roster, actions, useUi, fallbackPrefix: `std-${anchorKey}:`,
    }
    // Sibling rows keep their keys when a page changes the first row of a segment.
    if (target.kind === 'room') return renderRoomRows({ ...props, useRoster })
    const rows = renderChatRows({ ...props, clock: true })
    // A private request another Bot had this chat run keeps its reply hidden; the
    // profile owner opens the tool calls it ran (the DSH shell's turn cell).
    if (!roster.readOnly) {
      for (const [index, item] of seg.items.entries()) {
        if (item.kind === 'event' && item.delegatedTools) {
          rows.push(h('div', { key: `delegated-${chatItemKey(item) ?? `${anchorKey}:${index}`}`, className: 'gb-turn-duration' },
            h(DelegatedToolsButton, { actions, ...item.delegatedTools })))
        }
      }
    }
    return rows
  }))
})

function EmptyConversation({ target, roster, canWrite, commands }) {
  const bot = target.bot
  const room = target.room ?? roster.roomsById?.[target.roomId]
  return h('div', { className: 'gb-sv-empty-chat', role: 'status' },
    bot || room?.members ? h('div', { className: 'gb-sv-avatar', 'aria-hidden': true },
      bot ? h(BotAvatar, { bot, size: 52, live: false })
        : h(RoomAvatar, { room, roster, size: 52 })) : null,
    h('strong', null, bot?.name || room?.name || target.title || t('New session')),
    h('span', null, !canWrite ? t('No messages yet')
      : commands ? t('Send a message or type / for commands.')
        : t('Send a message to begin.')))
}

export function SessionView({
  roster, activeTarget, sessionTarget, client, actions, useUi, feed, onResetPart, rosterStore, hooks = {},
  readPage = loadChatPage, pollInterval = 0, refresh = 0, renderComposer, activity, liveWork, tailSync, tailWake,
  composerCall, composerRpc, composerScope, composerCanAttachFiles, composerCanChunkFiles, composerDisabled, composerConnectionError, onSending, onRemoteSent, readInputStatus,
}) {
  const target = useMemo(() => sessionTarget ?? resolveSessionTarget(roster, activeTarget), [roster, activeTarget, sessionTarget])
  const [items, setItems] = useState([])
  const [partStart, setPartStart] = useState(null)
  const [delegated, setDelegated] = useState(null)
  const [legacyTimeline, setLegacyTimeline] = useState(false)
  const [cursor, setCursor] = useState(null)
  const [loadingInitial, setLoadingInitial] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const updateSessionMeta = actions.godbot?.updateSessionMeta
  const [unpinned, setUnpinned] = useState(false)
  const workStore = hooks.workStore
  const mode = composerMode(roster, target)
  const showReasoning = target?.kind === 'bot' && layoutOf(roster.prefs) === 'conversation' && thinkingShown(roster.prefs)
  const writable = !renderComposer && mode === 'writable' && typeof hooks.useWork === 'function' && typeof hooks.useRoster === 'function'
  const writeTarget = useMemo(() => (writable ? composerTarget(target) : null), [writable, target?.kind, target?.sessionId, target?.botId, target?.roomId])
  const segments = useMemo(() => splitRenderSegments(joinWorkbenchText(items)), [items])
  const toolParts = useMemo(() => {
    const parts = new Set()
    if (target?.sessionId) parts.add(target.sessionId)
    for (const seg of segments) {
      if (seg.kind === 'tools' && seg.items[0]?.sessionId) parts.add(seg.items[0].sessionId)
    }
    return [...parts]
  }, [segments, target?.sessionId])

  // Subscribe only to the slice of workStore that affects the viewed conversation
  // so background turns in other Bots/rooms do not re-render this transcript.
  const getWorkSliceKey = () => {
    const work = liveWork === undefined ? workStore?.getSnapshot() ?? NO_WORK : liveWork ?? NO_WORK
    const runningFlag = writeTarget ? isRunning(roster, work, writeTarget) : false
    const delTurn = work.delegated?.[target?.sessionId]?.turn ?? ''
    const parts = target?.kind === 'room'
      ? work.rooms?.[target.roomId] ?? []
      : [{ sessionId: target?.sessionId }]
    const liveStatuses = []
    for (const { sessionId, botId, activeTool, replyWait } of parts) {
      const id = sessionId ?? botId
      if (!id) continue
      const tool = activeTool ?? work.activeTools?.[sessionId]
      const reply = replyWait ?? work.replyWaits?.[sessionId]
      if (tool || reply === 'waiting' || reply === 'retrying') {
        liveStatuses.push({ id, name: roomMember(roster, roster.roomsById?.[target?.roomId], botId)?.name, tool, reply })
      }
    }
    const turns = {}
    for (const part of toolParts) {
      const turn = work.turns?.[part]?.turn ?? work.delegated?.[part]?.turn
      if (Number.isSafeInteger(turn)) turns[part] = turn
    }
    return JSON.stringify([runningFlag, delTurn, liveStatuses, turns])
  }
  const workSliceKey = useSyncExternalStore(
    workStore?.subscribe ?? noSubscribe,
    getWorkSliceKey,
    () => liveWork === undefined ? '[false,"",[],{}]' : getWorkSliceKey(),
  )
  const [running, delegatedTurnRaw, liveStatuses, activeTurnsByPart] = useMemo(
    () => JSON.parse(workSliceKey),
    [workSliceKey],
  )
  const delegatedTurn = typeof delegatedTurnRaw === 'number' ? delegatedTurnRaw : undefined
  const hasActiveTool = liveStatuses.some(({ tool }) => Boolean(tool))
  const hasActivity = Boolean(activity || delegated || hasActiveTool)
  const conversationDraft = writeTarget?.kind === 'bot'
    ? conversationOfPart(roster.byId?.[writeTarget.botId], writeTarget.sessionId)?.id ?? writeTarget.sessionId
    : writeTarget?.roomId ?? writeTarget?.sessionId
  const draftId = composerScope && conversationDraft ? JSON.stringify([composerScope, conversationDraft]) : conversationDraft

  const scrollerRef = useRef(null)
  const scrollBodyRef = useRef(null)
  const topSentinelRef = useRef(null)
  const generationRef = useRef(0)
  const tailReadRef = useRef(0)
  const lastTailPage = useRef(null)
  const initialTail = useRef(true)
  const tailObserver = useRef(null)
  const tailWakeRef = useRef(tailWake)
  const pagingRef = useRef({})
  const refreshRef = useRef(refresh)
  const targetRef = useRef(target)
  useLayoutEffect(() => { targetRef.current = target }, [target])
  const liveRef = useRef(null)
  const pinnedRef = useRef(true)
  const scrollSize = useRef(null)
  const restoreScrollRef = useRef(null)

  const targetKey = target
    ? `${target.kind}:${target.botId ?? target.roomId ?? target.agentId}:${target.sessionId}`
    : ''
  const writeSessionId = writeTarget?.sessionId
  const liveKey = composerScope ? draftId : writeSessionId
  // A paired conversation keeps accepted sends while its physical part changes.
  const live = useMemo(() => (liveKey ? createLiveSession(writeSessionId, { rpc: composerRpc }) : null), [liveKey, composerRpc])
  const pending = useSyncExternalStore(
    live?.store.subscribe ?? noSubscribe,
    () => live?.store.getSnapshot().pendingSubmissions ?? NO_PENDING,
    () => live?.store.getSnapshot().pendingSubmissions ?? NO_PENDING,
  )
  const queueRevision = composerRpc && `${refresh}:${running}`
  const pendingRemote = Boolean(composerScope && pending.some(entry => !entry.inTranscript && entry.delivery !== 'failed' && entry.delivery !== 'queued'))
  const tailInterval = pendingRemote ? Math.min(pollInterval, 750) : pollInterval
  const tailDelay = useRef(tailInterval)
  const pollErrors = Boolean(pollInterval)
  useLayoutEffect(() => { tailDelay.current = tailInterval }, [tailInterval])
  const receiptRequests = pending.filter(awaitingInputStatus).map(entry => entry.requestId).join(',')
  liveRef.current = live
  useLayoutEffect(() => { live?.setPart(writeSessionId) }, [live, writeSessionId])
  useEffect(() => { live?.setRunning(running) }, [live, running, writeSessionId])
  useEffect(() => {
    if (!composerDisabled) void live?.refresh()
  }, [live, queueRevision, composerDisabled, writeSessionId])
  useEffect(() => () => live?.close(), [live])
  useEffect(() => { if (live && items.length > 0 && pending.length > 0) live.settle(items) }, [live, items, pending])
  const loadInitial = useCallback(async (silent = false, { signal, wait } = {}) => {
    const cur = targetRef.current
    if (!cur) return
    if (cur.kind === 'agent') {
      setItems([])
      setCursor(null)
      setError(t('Only session details are available for this imported agent.'))
      setLoadingInitial(false)
      return
    }
    const gen = generationRef.current
    const tailRead = ++tailReadRef.current
    if (!silent) {
      pagingRef.current = {}
      restoreScrollRef.current = null
      setLoadingMore(false)
      setLoadingInitial(true)
      setError('')
    }
    try {
      const res = await readPage(cur, null, { includeDelegated: writable, showReasoning, backgroundEvents: true, signal, wait })
      if (signal?.aborted || gen !== generationRef.current || tailRead !== tailReadRef.current) return
      if (silent && res === lastTailPage.current) {
        setError('')
        return
      }
      lastTailPage.current = res
      const paging = pagingRef.current
      const headPart = headPartIndex(res)
      if (headPart !== undefined) paging.headPart = headPart
      const browsingHistory = silent && paging.requested
      const incoming = historyRows(res, cur.sessionId)
      setItems((prev) => {
        let next = incoming
        if (browsingHistory) {
          next = mergePolledHistory(prev, incoming)
        } else if (silent && cur.kind === 'bot') {
          // Keep displayed rows that fall outside an advancing Bot tail.
          const firstIncSeq = incoming[0]?.seq
          if (typeof firstIncSeq === 'number') {
            const older = prev.filter(it => typeof it?.seq === 'number' && it.seq < firstIncSeq)
            if (older.length > 0) next = [...older, ...incoming]
          }
        }
        return silent ? reconcileHistoryItems(prev, next) : next
      })
      const nextCursor = sessionPageCursor(cur, res)
      if (!browsingHistory) setCursor(nextCursor)
      setPartStart(res?.partStart ? { ...res.partStart, sessionId: cur.sessionId } : null)
      setDelegated(res?.delegated ?? null)
      setLegacyTimeline(res?.timeline === false)
      setError('')
      // A Bot's parts sort by the host's partActivity, the DSH session-list time a reply
      // does not move; only a group chat takes its last message's time from here.
      const stamped = [...incoming].reverse().find(it => typeof it?.time === 'number' && it.time > 0)?.time
      if (stamped && cur.sessionId && cur.kind !== 'bot') {
        updateSessionMeta?.(cur.sessionId, { updatedAt: stamped })
      }
      if (!silent) {
        pinnedRef.current = true
        setUnpinned(false)
      }
    } catch (err) {
      if (signal?.aborted || gen !== generationRef.current || tailRead !== tailReadRef.current) return
      if (!silent || pollErrors) setError(hostText(err?.message ?? 'Could not load conversation history'))
    } finally {
      if (gen === generationRef.current && !silent) setLoadingInitial(false)
    }
  }, [updateSessionMeta, writable, showReasoning, readPage, pollErrors])

  useEffect(() => {
    if (tailSync || !writable || !Number.isSafeInteger(delegatedTurn)) return undefined
    let reading = false
    const timer = setInterval(async () => {
      if (reading) return
      reading = true
      try { await loadInitial(true) } finally { reading = false }
    }, 350)
    return () => clearInterval(timer)
  }, [delegatedTurn, loadInitial, targetKey, writable, tailSync])

  useLayoutEffect(() => {
    generationRef.current += 1
    lastTailPage.current = null
    initialTail.current = true
    pagingRef.current = {}
    restoreScrollRef.current = null
    pinnedRef.current = true
    setItems([])
    setCursor(null)
    setPartStart(null)
    setDelegated(null)
    setLegacyTimeline(false)
    setLoadingMore(false)
    setUnpinned(false)
    setError('')
    if (target && !tailSync) {
      initialTail.current = false
      void loadInitial(false)
    }
    return () => {
      generationRef.current += 1
      pagingRef.current = {}
    }
  }, [targetKey])

  useEffect(() => {
    if (tailSync || !tailInterval || !targetKey) return undefined
    let stopped = false
    let timer
    const poll = async () => {
      await loadInitial(true)
      if (!stopped) timer = setTimeout(poll, tailInterval)
    }
    const refreshRequested = refresh !== refreshRef.current
    refreshRef.current = refresh
    if (refreshRequested) void poll()
    else timer = setTimeout(poll, tailInterval)
    return () => { stopped = true; clearTimeout(timer) }
  }, [tailInterval, targetKey, loadInitial, refresh, tailSync])

  useEffect(() => {
    if (!tailSync || !targetKey) return undefined
    const loop = observeWorkbench((signal, wait) => {
      const silent = !initialTail.current
      initialTail.current = false
      return loadInitial(silent, { signal, wait })
    }, () => tailSync.delay(tailDelay.current), reconnect => {
      if (reconnect) tailSync.reset()
    })
    tailObserver.current = loop
    return () => {
      loop.close()
      tailObserver.current = null
    }
  }, [tailSync, targetKey, loadInitial])

  useEffect(() => {
    if (tailWake === tailWakeRef.current) return
    tailWakeRef.current = tailWake
    tailObserver.current?.refresh()
  }, [tailWake])

  useEffect(() => {
    if (!readInputStatus || !live || !receiptRequests) return undefined
    const controller = new AbortController()
    const previous = new Map()
    let timer
    const read = async () => {
      const receipts = await live.refreshInputStatuses(readInputStatus, controller.signal)
      if (controller.signal.aborted) return
      let changed = false
      for (const receipt of receipts) {
        if (!receipt) continue
        const key = `${receipt.sessionId}:${receipt.status}`
        if (key === previous.get(receipt.requestId)) continue
        previous.set(receipt.requestId, key)
        if (receipt.status !== 'accepted' && receipt.status !== 'unknown') changed = true
      }
      if (changed) onRemoteSent?.()
      const needFastRead = live.store.getSnapshot().pendingSubmissions.some(entry => awaitingInputStatus(entry) &&
        !entry.inTranscript && entry.delivery !== 'queued' && entry.delivery !== 'reconnecting')
      timer = setTimeout(read, needFastRead && !composerConnectionError ? 750 : 2000)
    }
    void read()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [live, receiptRequests, readInputStatus, onRemoteSent, composerConnectionError])

  const loadEarlier = useCallback(async () => {
    const cur = targetRef.current
    const paging = pagingRef.current
    if (!cur || !cursor || paging.loading || loadingInitial || cur.kind === 'agent') return
    paging.requested = true
    paging.loading = true
    setLoadingMore(true)
    setError('')
    try {
      const res = await readPage(cur, cursor, { includeDelegated: writable, showReasoning, backgroundEvents: true })
      if (paging !== pagingRef.current) return
      const part = Number.isSafeInteger(cursor.part) && cursor.part !== paging.headPart
        ? JSON.stringify([cur.sessionId, cursor.part]) : cur.sessionId
      const older = historyRows(res, part)
      const scroller = scrollerRef.current
      if (scroller) restoreScrollRef.current = { scroller, fromEnd: scroller.scrollHeight - scroller.scrollTop }
      setItems(prev => prependHistory(older, prev))
      const nextCursor = sessionPageCursor(cur, res)
      setCursor(nextCursor)
    } catch (err) {
      if (paging !== pagingRef.current) return
      setError(hostText(err?.message ?? 'Couldn’t load earlier messages'))
    } finally {
      if (paging === pagingRef.current) {
        paging.loading = false
        setLoadingMore(false)
      }
    }
  }, [cursor, loadingInitial, writable, showReasoning, readPage])

  useLayoutEffect(() => {
    const pending = restoreScrollRef.current
    if (pending) {
      restoreScrollRef.current = null
      pending.scroller.scrollTop = Math.max(0, pending.scroller.scrollHeight - pending.fromEnd)
      return
    }
    if (pinnedRef.current && scrollerRef.current && (items.length > 0 || hasActivity) && !loadingMore) {
      scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight
    }
  }, [items, pending.length, liveStatuses, hasActivity, loadingMore])

  // A fast scroll can reach the estimated end before content-visibility lays
  // out the last replies. Follow that reflow as well as viewport resizes,
  // but only for readers who were already following the tail.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller || typeof ResizeObserver !== 'function') return
    const measure = () => { scrollSize.current = { width: scroller.clientWidth, height: scroller.clientHeight } }
    measure()
    const observer = new ResizeObserver(() => {
      measure()
      if (pinnedRef.current && !restoreScrollRef.current && !pagingRef.current.loading) {
        scroller.scrollTop = scroller.scrollHeight
      }
    })
    observer.observe(scroller)
    if (scrollBodyRef.current) observer.observe(scrollBodyRef.current)
    return () => {
      scrollSize.current = null
      observer.disconnect()
    }
  }, [targetKey])

  // Auto-load earlier messages when the user unpins and scrolls near the top.
  useEffect(() => {
    const sentinel = topSentinelRef.current
    const root = scrollerRef.current
    if (!sentinel || !root || !cursor || loadingInitial || loadingMore || typeof IntersectionObserver !== 'function') return undefined
    const observer = new IntersectionObserver((entries) => {
      if (pinnedRef.current || root.scrollHeight <= root.clientHeight + 48 || root.scrollTop > 120) return
      if (entries.some(e => e.isIntersecting)) void loadEarlier()
    }, { root, rootMargin: '120px 0px 0px 0px' })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [cursor, loadingInitial, loadingMore, loadEarlier])

  // Subscribe to SSE feed for live push updates on the viewed session.
  useEffect(() => {
    if (!feed) return undefined
    let refreshTimer = null
    let refreshing = false
    let refreshPending = false
    let disposed = false
    // The chat page projects both the current reply and saved messages. Coalesce
    // feed events into reads so every Markdown block is rendered from a single source.
    const scheduleTailRefresh = () => {
      if (disposed) return
      refreshPending = true
      if (refreshing || refreshTimer !== null) return
      refreshTimer = setTimeout(async () => {
        refreshTimer = null
        refreshPending = false
        refreshing = true
        try {
          await loadInitial(true)
        } finally {
          refreshing = false
          if (refreshPending) scheduleTailRefresh()
        }
      }, CHAT_REFRESH_MS)
    }
    let queueTimer = null
    const scheduleQueueRefresh = () => {
      clearTimeout(queueTimer)
      queueTimer = setTimeout(() => { void liveRef.current?.refresh() }, 150)
    }
    let seenHello = feed.state?.getSnapshot?.() === 'connected'
    const unsub = feed.subscribe(['message', 'stream', 'chat-timeline', 'room', 'hello', 'revision', 'live', 'turn-end'], (payload, topic) => {
      const cur = targetRef.current
      if (!cur) return
      if (topic === 'hello' && !seenHello) {
        seenHello = true
        return
      }
      if (topic === 'live') {
        scheduleQueueRefresh()
        return
      }
      if (topic === 'hello' || topic === 'revision') {
        scheduleTailRefresh()
        scheduleQueueRefresh()
        return
      }
      if (topic === 'stream' && payload?.sessionId === cur.sessionId) {
        scheduleTailRefresh()
        return
      }
      if (
        ((topic === 'chat-timeline' || topic === 'turn-end') && payload?.sessionId === cur.sessionId) ||
        (topic === 'message' && matchesSessionMessage(cur, payload))
      ) {
        scheduleTailRefresh()
        scheduleQueueRefresh()
        return
      }
      if (topic === 'room' && (payload?.roomId === cur.roomId || payload?.sessionId === cur.sessionId)) {
        scheduleTailRefresh()
        return
      }
    })
    return () => {
      disposed = true
      clearTimeout(refreshTimer)
      clearTimeout(queueTimer)
      unsub()
    }
  }, [feed, loadInitial, targetKey])

  const onScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    // Browser scroll anchoring can run before ResizeObserver. An event
    // from reflow must not turn off following before the new size is measured.
    const size = scrollSize.current
    if (pinnedRef.current && size && (el.clientWidth !== size.width || el.clientHeight !== size.height)) return
    const dist = el.scrollHeight - el.scrollTop - el.clientHeight
    const nearBottom = dist < STICK_PX
    pinnedRef.current = nearBottom
    setUnpinned(!nearBottom)
  }

  const scrollToBottom = () => {
    const el = scrollerRef.current
    if (!el) return
    pinnedRef.current = true
    setUnpinned(false)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || ['off', 'reduced'].includes(document.body.dataset.btEffects)
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'instant' : 'smooth' })
  }

  const openWork = useMemo(
    () => (actions?.openWorkBoard ? id => actions.openWorkBoard({ id }) : undefined),
    [actions],
  )
  // The turns this chat holds, as the repair card's turn clock reads them: a card a
  // later turn moved past settles.
  const turnClock = useMemo(() => {
    const turns = {}
    for (const item of items) {
      if (Number.isSafeInteger(item?.turn) && item.kind !== 'turn-status') turns[item.turn] = true
    }
    const state = target ? { [target.sessionId]: turns } : {}
    return selector => selector(state)
  }, [items, target?.sessionId])
  if (!roster?.ready) {
    return h(PageLoadingTransition, {
      variant: 'boot',
      contained: true,
      title: 'Godbot',
      label: '正在加载团队状态…',
    })
  }
  if (!target) {
    return h('div', { className: 'gb-sv-empty' }, '请从左侧选择 Bot 或群聊以查看会话历史。')
  }

  const displayItemsCount = items.length + pending.length

  // After a send: the roster poll wakes for the running state and the chat reads its tail.
  const onSent = () => {
    if (feed) actions.refreshRoster?.()
    onRemoteSent?.()
    void live?.refresh()
    if (!tailSync) void loadInitial(true)
    pinnedRef.current = true
    setUnpinned(false)
  }

  return h('div', { className: 'gb-sv-root', 'data-session-id': target.sessionId, 'data-session-kind': target.kind },
    target.isArchivedPart ? h('div', { className: 'gb-sv-archive-banner', role: 'status' },
      h('span', null, phoneLabel('Viewing read-only history', '正在只读查看历史会话片段') + ' (' + target.sessionId + ')'),
      target.threadHead === target.sessionId && actions.reopenPart && h('button', {
        type: 'button', className: 'gb-soft gb-soft-sm', disabled: composerDisabled,
        onClick: () => actions.reopenPart(target.botId, target.sessionId),
      }, phoneLabel('Continue this conversation', '继续此会话')),
      h('button', { type: 'button', className: 'gb-soft gb-soft-sm', onClick: () => onResetPart?.(target.activePartId) },
        phoneLabel('Back to current session', '返回当前会话'))) : null,
    h('div', {
      ref: scrollerRef,
      className: 'gb_scroll gb-sv-scroll',
      'data-conversation-scroll': '',
      onScroll,
    },
    h('div', { ref: scrollBodyRef, className: 'gb_scrollBody gb-sv-scrollbody' },
      h('div', { className: `gb_column gb-sv-column${!loadingInitial && displayItemsCount > 0 ? ' gb-lt-reveal' : ''}`, 'data-chat-flow': '', 'data-slot': 'conversation.chat.flow' },
        h('div', { ref: topSentinelRef, className: 'bt-earlier-top' },
          loadingMore ? h(PageLoadingTransition, { variant: 'inline', label: t('Loading earlier messages…') })
            : cursor ? h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: loadEarlier }, t('Load earlier')) : null),
        loadingInitial ? h(PageLoadingTransition, { variant: 'chat', label: '正在读取会话内容…', delayMs: 90 }) : null,
        error ? h('div', { className: 'bt-error gb-sv-error', role: 'alert' }, h('span', null, error),
          curRetryButton(target, () => {
            if (tailObserver.current) tailObserver.current.refresh()
            else void loadInitial(false)
          })) : null,
        legacyTimeline && !error && activity ? h('p', { className: 'gb-sv-status', role: 'status' },
          t('Update Godbot on the remote computer to see live replies and tool calls.')) : null,
        target.kind === 'bot' && partStart?.sessionId === target.sessionId && cursor?.beforeSeq === undefined
          ? h(PartStart, { sessionId: target.sessionId, source: partStart, time: partStart.time, roster, bot: target.bot })
          : null,
        !loadingInitial && !error && !hasActivity && !running && !liveStatuses.length && !cursor && partStart?.sessionId !== target.sessionId && displayItemsCount === 0
          ? h(EmptyConversation, {
            target, roster, canWrite: !!writeTarget && !composerDisabled && !composerConnectionError,
            commands: !composerCall || composerCall === callTeam || actions.godbot?.phoneWorkspace,
          })
          : null,
        h(TranscriptSegments, {
          segments,
          target,
          client,
          writable,
          showReasoning,
          roster,
          actions,
          useUi,
          useRoster: hooks.useRoster,
          composerCall,
          turnClock,
          delegatedTurn: delegated?.turn,
          activeTurnsByPart,
          openWork,
        }),
        writeTarget ? h(PendingRows, { pending, sessionId: target.sessionId, roster, actions, useUi }) : null,
        liveStatuses.flatMap(({ id, name, tool, reply }) => [
          tool ? h('div', { key: `${id}:tool`, className: 'gb-sv-turnstatus gb-sv-active-tool', role: 'status', 'data-active-tool': tool.name },
            name ? h('strong', null, name) : null,
            t('Waiting for {tool} to finish', { tool: tool.name }),
            tool.summary ? h('span', null, tool.summary) : null,
            h(Elapsed, { at: tool.since, 'aria-hidden': true })) : null,
          reply === 'retrying' || (reply === 'waiting' && !tool)
            ? h('div', { key: `${id}:reply`, className: 'gb-sv-turnstatus', role: 'status', 'data-reply-wait': reply },
              name ? h('strong', null, name) : null,
              t(reply === 'retrying' ? 'Retrying the reply…' : 'The reply is taking longer than usual.')) : null,
        ]),
        h('div', { 'data-chat-activity': '', 'data-tool-status': hasActiveTool ? '' : undefined }, !error && (delegated ? h(DelegatedProgress, {
          delegated, botId: target.botId, sessionId: target.sessionId, actions, readOnly: roster.readOnly,
        }) : hasActiveTool ? null : activity)))),
      unpinned ? h('div', { className: 'gb_toBottomSlot' },
        h('button', { type: 'button', 'aria-label': t('Scroll to bottom'), title: t('Scroll to bottom'), onClick: scrollToBottom })) : null),
    h(ComposerSeat, { mode },
      renderComposer ? renderComposer({ mode, target, onSent, loading: loadingInitial, error }) : h(Fragment, null,
      writeTarget && actions?.showMemberWork ? h(MemberDock, {
        sessionId: target.roomId ?? target.botId,
        useRoster: hooks.useRoster,
        useWork: hooks.useWork,
        actions,
      }) : null,
      writeTarget && live
        ? h(WritableComposer, {
          key: draftId,
          target: writeTarget,
          draftId,
          roster,
          rosterStore,
          actions,
          useRoster: hooks.useRoster,
          useUi,
          useWork: hooks.useWork,
          useCards: hooks.useCards,
          useHeldCards: hooks.useHeldCards,
          drafts,
          live,
          onSending, onSent,
          call: composerCall,
          canAttachFiles: composerCanAttachFiles,
          canChunkFiles: composerCanChunkFiles,
          trackDelivery: Boolean(readInputStatus),
          connectionError: composerConnectionError || Boolean(composerCall && error),
          disabled: composerDisabled || (composerCall && Boolean(loadingInitial || error)),
        })
        : h(ReadOnlyComposer, { mode, roster }))))
}

const NO_PENDING = Object.freeze([])
function noSubscribe() { return () => {} }

function curRetryButton(target, onRetry) {
  if (!target || target.kind === 'agent') return null
  return h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: onRetry }, t('Retry'))
}
