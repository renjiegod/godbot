// Ordinary messages remain the exact rows supplied by the session store. Only
// messages larger than one secure link response have pieces to rejoin.
export function joinWorkbenchText(items) {
  if (!items.some(item => item.workbenchTextKey)) return items
  const rows = []
  for (const item of items) {
    if (!item.workbenchTextKey) {
      rows.push(item)
      continue
    }
    const previous = rows.at(-1)
    if (previous?.workbenchTextKey === item.workbenchTextKey) {
      if (item.workbenchTextOffset > previous.workbenchTextOffset) {
        previous.text += item.text
        previous.workbenchTextOffset = item.workbenchTextOffset
      }
    } else {
      rows.push({ ...item, timelineId: item.workbenchTextKey })
    }
  }
  return rows
}

// Tool previews and details use the same scoped, read-only endpoint. Batched
// turns that do not fit are retried individually by the shared execution store.
export async function loadWorkbenchExecution(call, { botId, sessionId, turn, turns, toolId }, full = false) {
  const request = { botId, sessionId, ...(turns ? { turns } : { turn }), ...(toolId ? { toolId } : {}), ...(full ? { full: true } : {}) }
  const page = await call('workbench-execution', request)
  if (!Number.isSafeInteger(page?.before) || page.before <= 0) return page
  const pages = [page.events]
  let before = page.before
  while (before > 0) {
    const previous = await call('workbench-execution', { ...request, before })
    pages.push(previous.events)
    if (previous.before == null) break
    if (!Number.isSafeInteger(previous.before) || previous.before <= 0 || previous.before >= before) {
      throw new Error('Invalid workbench tool cursor.')
    }
    before = previous.before
  }
  return { events: pages.reverse().flat(), running: page.running }
}

export async function loadWorkbenchExchange(call, pair, signal) {
  const request = { a: pair.a, b: pair.b, sessionId: pair.sessionId, page: true }
  const pages = []
  const cursors = new Set()
  let before
  do {
    const page = await call('exchange', before === undefined ? request : { ...request, before }, signal)
    if (!Array.isArray(page?.items)) throw new Error('Invalid workbench exchange page.')
    pages.push(page.items)
    before = page.before
    if (before !== undefined) {
      if (typeof before !== 'string' || !before || cursors.has(before) || page.items[0]?.id !== before) {
        throw new Error('Invalid workbench exchange cursor.')
      }
      cursors.add(before)
    }
  } while (before !== undefined)
  return pages.reverse().flat()
}
