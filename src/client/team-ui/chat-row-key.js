// A sequence or room row ID is local to its conversation part. Timeline IDs
// already include the part (and, for a split message, the piece).
export function chatItemKey(item) {
  if (item?.timelineId) return JSON.stringify(['timeline', item.timelineId])
  const id = item?.id ?? item?.seq ?? item?.callId ?? item?.toolId ?? item?.requestId ?? item?.card?.id
  if (id === undefined) return undefined
  return JSON.stringify([item.historyPart ?? item.sessionId, item.kind, id])
}
