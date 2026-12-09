import { currentPart } from '../../../src/client/team-ui/text.js'

export function sessionPageCursor(target, page) {
  const cursor = page?.cursor ?? null
  const boundThread = page?.timeline === true && page.threadHead === target.sessionId
  if (target.isArchivedPart && cursor && cursor.beforeSeq === undefined && !boundThread) return null
  return cursor
}

// A polled tail may have moved past messages already visible above it.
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
  const firstId = firstRow?.timelineId
  if (firstId) {
    const match = saved.findIndex(item => item.timelineId === firstId)
    if (match >= 0) return [...saved.slice(0, match), ...latest]
  }
  const first = latest.find(item => Number.isFinite(item.time))
  if (!first) return latest.length ? latest : saved
  const boundary = saved.findIndex(item => item.time >= first.time)
  return [...(boundary < 0 ? saved : saved.slice(0, boundary)), ...latest]
}

export function matchesSessionMessage(target, payload) {
  if (payload?.sessionId) return payload.sessionId === target.sessionId
  return Boolean(target.botId && payload?.botId === target.botId)
}

export function splitRenderSegments(items) {
  const segments = []
  let standard = []
  let tools = []
  const flushStandard = () => {
    if (standard.length > 0) {
      segments.push({ kind: 'standard', items: standard })
      standard = []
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
      if (
        standard.length > 0 &&
        Number.isSafeInteger(item?.turn) &&
        standard.some(prev => Number.isSafeInteger(prev?.turn) && prev.turn !== item.turn)
      ) {
        flushStandard()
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
