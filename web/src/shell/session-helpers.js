import { currentPart } from '../../../src/client/team-ui/text.js'
import { chatItemKey } from '../../../src/client/team-ui/chat-row-key.js'

export function sessionPageCursor(target, page) {
  const cursor = page?.cursor ?? null
  const boundThread = page?.timeline === true && page.threadHead === target.sessionId
  if (target.isArchivedPart && cursor && cursor.beforeSeq === undefined && !boundThread) return null
  return cursor
}

// Even when the response does not stamp each room row with a part, the head
// cursor tells us which part it will read next. A cursor without beforeSeq
// crosses a part boundary.
export function headPartIndex(page) {
  const cursor = page?.cursor
  if (Number.isSafeInteger(cursor?.part)) return cursor.part + (cursor.beforeSeq === undefined ? 1 : 0)
}

export function historyRows(page, part) {
  return Array.isArray(page?.items) ? page.items.map(item => ({ ...item, historyPart: part })) : []
}

function sameValue(a, b, depth = 0) {
  if (Object.is(a, b)) return true
  if (depth >= 6 || !a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return false
    for (let i = 0; i < a.length; i += 1) {
      if (!sameValue(a[i], b[i], depth + 1)) return false
    }
    return true
  }
  if (Array.isArray(b)) return false
  const keysA = Object.keys(a)
  const keysB = Object.keys(b)
  if (keysA.length !== keysB.length) return false
  for (let i = 0; i < keysA.length; i += 1) {
    const key = keysA[i]
    if (!Object.hasOwn(b, key) || !sameValue(a[key], b[key], depth + 1)) return false
  }
  return true
}

// Preserve object references for unchanged timeline items across silent tail refreshes
// and streaming polls so memoized message bubbles skip reconciliation. Returns `previous`
// directly when every row is identical so React bails out with zero re-renders.
export function reconcileHistoryItems(previous, next) {
  if (!Array.isArray(previous) || previous.length === 0) return next
  if (!Array.isArray(next) || next.length === 0) return next
  const byKey = new Map()
  for (let i = 0; i < previous.length; i += 1) {
    const item = previous[i]
    const key = chatItemKey(item)
    if (key === undefined) continue
    const bucket = byKey.get(key)
    if (bucket) bucket.push(item)
    else byKey.set(key, [item])
  }
  const keyCursor = new Map()
  let allSameRef = previous.length === next.length
  const out = new Array(next.length)
  for (let i = 0; i < next.length; i += 1) {
    const incoming = next[i]
    const key = chatItemKey(incoming)
    let candidate
    if (key !== undefined) {
      const bucket = byKey.get(key)
      if (bucket) {
        const at = keyCursor.get(key) ?? 0
        if (at < bucket.length) {
          candidate = bucket[at]
          keyCursor.set(key, at + 1)
        }
      }
    } else if (i < previous.length) {
      candidate = previous[i]
    }
    const chosen = candidate !== undefined && sameValue(candidate, incoming) ? candidate : incoming
    out[i] = chosen
    if (allSameRef && chosen !== previous[i]) allSameRef = false
  }
  return allSameRef ? previous : out
}

export function prependHistory(older, previous) {
  const present = new Set(previous.map(chatItemKey))
  return [...older.filter(item => {
    const key = chatItemKey(item)
    return key === undefined || !present.has(key)
  }), ...previous]
}

// A refreshed tail may have moved past messages already visible above it.
export function mergePolledHistory(previous, latest) {
  // A live step belongs only to the most recent tail. Its saved message may
  // arrive with a later timestamp, or the step may be discarded on stop.
  const firstRow = latest[0]
  // The earlier pieces of an unusually large reply may have been loaded
  // through a second page while the same step was still streaming.
  const saved = previous.flatMap(item => {
    if (!item.live) return [item]
    if (firstRow?.workbenchTextKey && item.workbenchTextKey === firstRow.workbenchTextKey &&
        item.workbenchTextOffset <= firstRow.workbenchTextOffset) {
      return [firstRow.live ? item : { ...item, live: false }]
    }
    return []
  })
  const firstId = chatItemKey(firstRow)
  if (firstId !== undefined) {
    const match = saved.findIndex(item => chatItemKey(item) === firstId)
    if (match >= 0) return [...saved.slice(0, match), ...latest]
  }
  const first = latest.find(item => Number.isFinite(item.time))
  if (!first) return latest.length ? latest : saved
  const boundary = saved.findIndex(item => {
    if (item.historyPart !== first.historyPart) return false
    if (Number.isSafeInteger(item.seq) && Number.isSafeInteger(first.seq)) return item.seq >= first.seq
    return item.time >= first.time
  })
  return [...(boundary < 0 ? saved : saved.slice(0, boundary)), ...latest]
}

export function matchesSessionMessage(target, payload) {
  if (payload?.sessionId) return payload.sessionId === target.sessionId
  return Boolean(target.botId && payload?.botId === target.botId)
}

export function splitRenderSegments(items) {
  const segments = []
  let standard = []
  let standardTurn
  let tools = []
  const flushStandard = () => {
    if (standard.length > 0) {
      segments.push({ kind: 'standard', items: standard })
      standard = []
      standardTurn = undefined
    }
  }
  const flushTools = () => {
    if (tools.length > 0) {
      segments.push({ kind: 'tools', items: tools })
      tools = []
    }
  }
  for (const item of items) {
    if (item?.kind === 'tool') {
      flushStandard()
      if (tools.length > 0 && (
        tools[0].turn !== item.turn || tools[0].sessionId !== item.sessionId || tools[0].botId !== item.botId
      )) flushTools()
      tools.push(item)
    } else if (item?.kind === 'turn-status' || item?.kind === 'turn-completion' || item?.kind === 'reasoning') {
      flushTools()
      flushStandard()
      segments.push({ kind: item.kind, item })
    } else {
      flushTools()
      if (Number.isSafeInteger(item?.turn)) {
        if (standardTurn !== undefined && standardTurn !== item.turn) flushStandard()
        standardTurn = item.turn
      }
      standard.push(item)
    }
  }
  flushTools()
  flushStandard()
  return segments
}

export function paginateRequestFor({ target, cursor, includeDelegated = false, showReasoning = false, backgroundEvents = false }) {
  if (target.kind === 'room') {
    return {
      endpoint: 'room-chat',
      payload: {
        roomId: target.roomId,
        ...(target.partId ? { partId: target.partId } : {}),
        ...(cursor ? { cursor } : {}),
      },
    }
  }
  if (target.isArchivedPart) {
    return {
      endpoint: 'chat',
      payload: {
        botId: target.botId,
        partId: target.partId,
        ...(cursor?.beforeSeq !== undefined ? { cursor: { beforeSeq: cursor.beforeSeq } } : { includePartStart: true }),
        inlineTools: true,
        turnStatuses: true,
        ...(includeDelegated ? { includeDelegated } : {}),
        ...(showReasoning ? { showReasoning } : {}),
        ...(backgroundEvents ? { backgroundEvents } : {}),
      },
    }
  }
  if (cursor && typeof cursor.part === 'number' && typeof target.currentPartIndex === 'number' && cursor.part < target.currentPartIndex) {
    return {
      endpoint: 'earlier',
      payload: {
        sessionId: target.sessionId,
        cursor,
      },
    }
  }
  return {
    endpoint: 'chat',
    payload: {
      botId: target.botId,
      ...(cursor ? { cursor } : {}),
      ...(!cursor ? { includePartStart: true, includeRequestIds: true } : {}),
      inlineTools: true,
      turnStatuses: true,
      ...(includeDelegated ? { includeDelegated } : {}),
      ...(showReasoning ? { showReasoning } : {}),
      ...(backgroundEvents ? { backgroundEvents } : {}),
    },
  }
}

export function resolveSessionTarget(roster, activeTarget) {
  const sessionId = activeTarget?.sessionId
  if (!sessionId || !roster?.ready) return null
  const bot = roster.byId?.[sessionId]
  if (bot) {
    const activePart = currentPart(bot)
    const viewedPart = activeTarget?.partId || activePart
    const isArchivedPart = viewedPart !== activePart
    const partCount = (bot.parts?.length ?? 0) + 1
    return {
      kind: 'bot',
      botId: bot.id,
      bot,
      sessionId: viewedPart,
      activePartId: activePart,
      isArchivedPart,
      partId: isArchivedPart ? viewedPart : undefined,
      currentPartIndex: partCount - 1,
      title: bot.name,
    }
  }
  const room = roster.roomsById?.[sessionId]
  if (room) {
    const activePart = room.sessionId ?? room.id
    const viewedPart = activeTarget?.partId || activePart
    return {
      kind: 'room',
      roomId: room.id,
      room,
      sessionId: viewedPart,
      activePartId: activePart,
      isArchivedPart: viewedPart !== activePart,
      partId: viewedPart !== activePart ? viewedPart : undefined,
      title: room.name,
    }
  }
  if (roster.agentOf?.[sessionId]) {
    return {
      kind: 'agent',
      agentId: roster.agentOf[sessionId],
      sessionId,
      isArchivedPart: false,
      title: sessionId,
    }
  }
  return null
}
