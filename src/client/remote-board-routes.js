import { workBoardHash } from '../team/workspace-routes.js'

const workItemId = /^GB-[1-9]\d{0,14}$/
const boardPhases = new Set(['todo', 'doing', 'attention', 'review', 'done', 'history'])

export function remoteBoardRoute(hash) {
  const [path, query] = hash.split('?')
  if (path !== workBoardHash && !path.startsWith(workBoardHash + '/')) return null
  const id = path.slice(workBoardHash.length + 1)
  if (id && !workItemId.test(id)) return null
  const phase = new URLSearchParams(query).get('phase')
  return { id, phase: boardPhases.has(phase) ? phase : '' }
}

export function remoteBoardHash({ id, phase } = {}) {
  const path = id ? workBoardHash + '/' + id : workBoardHash
  return boardPhases.has(phase) ? path + '?phase=' + phase : path
}

function findCard(columns, id) {
  return columns.flatMap(column => column.items).find(card => card.id === id)
}

export async function readRemoteBoardCard(call, id, signal) {
  const read = async (phase, cursor) => {
    signal.throwIfAborted()
    return call('board-view', {
      id,
      limit: 100,
      ...(phase ? { phase } : {}),
      ...(cursor ? { after: { [phase]: cursor } } : {}),
    }, signal)
  }
  const active = await read()
  const selected = findCard(active.columns, id)
  if (selected || active.focusId === id) return selected

  // Earlier hosts ignore the exact ID filter. Their existing board pages still
  // hold the same authorized summary for the card.
  const history = await read('history')
  const archived = findCard(history.columns, id)
  if (archived) return archived
  for (const column of [...active.columns, ...history.columns]) {
    let cursor = column.next
    while (cursor) {
      const page = await read(column.phase, cursor)
      const found = findCard(page.columns, id)
      if (found) return found
      const next = page.columns.find(entry => entry.phase === column.phase)?.next
      if (JSON.stringify(next) === JSON.stringify(cursor)) break
      cursor = next
    }
  }
}
