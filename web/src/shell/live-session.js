// One conversation's composer state that outlives a keystroke: whether a turn runs,
// the sends on their way and the queue the host reports (session/state). The queue
// dock and the steer key read it as the DSH shell's session store; the queue is
// changed through session/updateQueue, the method the DSH composer calls.
import { callRpc } from '../transport/http-client.js'
import { createStoreHook } from './cordis-shim.js'
import { queueProjection, settleSubmissions } from './composer-model.js'

const EMPTY_INBOX = Object.freeze({ 'next-turn': Object.freeze([]) })
const inputStatuses = new Set(['accepted', 'queued', 'moving', 'running', 'completed', 'failed', 'unknown'])

export function awaitingInputStatus(entry) {
  return entry.trackDelivery && (entry.sent || entry.retry) && !['completed', 'failed'].includes(entry.delivery)
}

function releasePendingPhotos(entry) {
  for (const attachment of entry.attachments ?? []) {
    const url = attachment.value?.previewUrl
    if (url) URL.revokeObjectURL(url)
  }
}

function keepPending(state, remaining) {
  if (remaining.length === state.pendingSubmissions.length) return state
  const kept = new Set(remaining)
  for (const entry of state.pendingSubmissions) {
    if (!kept.has(entry)) releasePendingPhotos(entry)
  }
  return { ...state, pendingSubmissions: remaining }
}

function createStore(initial) {
  let value = initial
  const listeners = new Set()
  return {
    getSnapshot: () => value,
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    set(next) {
      const resolved = typeof next === 'function' ? next(value) : next
      if (Object.is(resolved, value)) return
      value = resolved
      for (const fn of [...listeners]) fn()
    },
  }
}

export function createLiveSession(sessionId, { rpc = callRpc, writable = true } = {}) {
  const store = createStore({ sessionId, running: false, steerTurn: null, pendingSubmissions: [], inbox: EMPTY_INBOX, subagent: null })
  const useStore = createStoreHook(store)
  let reading = 0
  let closed = false
  const updateEntry = (requestId, update) => store.set(state => {
    const index = state.pendingSubmissions.findIndex(entry => entry.requestId === requestId)
    if (index < 0) return state
    const current = state.pendingSubmissions[index]
    const patch = update(current)
    if (Object.entries(patch).every(([key, value]) => current[key] === value)) return state
    const pendingSubmissions = state.pendingSubmissions.slice()
    pendingSubmissions[index] = { ...current, ...patch }
    return { ...state, pendingSubmissions }
  })
  const session = {
    store,
    useSession: (selector = value => value) => useStore(selector),
    useProjection: name => useStore(value => (name === 'inbox' ? value.inbox : undefined)),
    setPart(part) {
      if (part === sessionId || !part) return
      sessionId = part
      reading += 1
      store.set(state => ({ ...state, sessionId, running: false, steerTurn: null, inbox: EMPTY_INBOX }))
    },
    setRunning(running) {
      store.set(state => (state.running === running ? state : { ...state, running, steerTurn: running ? state.steerTurn : null }))
    },
    addPending(entry) {
      if (closed) { releasePendingPhotos(entry); return }
      store.set(state => {
        const visible = keepPending(state, state.pendingSubmissions.filter(previous => previous.delivery !== 'failed'))
        return { ...visible, pendingSubmissions: [...visible.pendingSubmissions, entry] }
      })
    },
    markSent(requestId) {
      updateEntry(requestId, entry => ({ sent: true, retry: undefined,
        delivery: entry.trackDelivery ? (entry.sent && entry.delivery || 'accepted') : undefined }))
    },
    markUncertain(requestId, retry) {
      updateEntry(requestId, entry => entry.sent ? {} : { delivery: 'checking', retry })
    },
    async refreshInputStatuses(read, signal) {
      const pending = store.getSnapshot().pendingSubmissions.filter(awaitingInputStatus)
      return Promise.all(pending.map(async ({ requestId, sessionId: sentPart }) => {
        try {
          const result = await read({ sessionId: sentPart, requestId }, signal)
          if (closed || signal.aborted || result?.requestId !== requestId || !inputStatuses.has(result.status)) return null
          const { status } = result
          updateEntry(requestId, () => {
            if (status === 'unknown') return { delivery: 'unknown' }
            const claimed = status === 'moving' || status === 'running' || status === 'completed'
            return { delivery: status, sent: true, retry: undefined,
              ...(claimed ? { placement: 'transcript' } : status === 'queued' ? { placement: 'queued' } : {}) }
          })
          return result
        } catch {
          if (!closed && !signal.aborted) updateEntry(requestId, () => ({ delivery: 'reconnecting' }))
          return null
        }
      }))
    },
    dropPending(requestId) {
      store.set(state => keepPending(state, state.pendingSubmissions.filter(entry => entry.requestId !== requestId)))
    },
    // The transcript replaces the preview. Keep the paired receipt until the turn settles.
    settle(items) {
      const displayed = new Set(items.filter(row => row?.kind === 'user' && row.requestId).map(row => row.requestId))
      store.set(state => {
        const next = keepPending(state, settleSubmissions(state.pendingSubmissions, { items }))
        if (!next.pendingSubmissions.some(entry => entry.trackDelivery && !entry.inTranscript && displayed.has(entry.requestId))) return next
        const pendingSubmissions = next.pendingSubmissions.map(entry => entry.trackDelivery && !entry.inTranscript && displayed.has(entry.requestId)
          ? { ...entry, inTranscript: true, sent: true, retry: undefined, delivery: entry.delivery ?? 'running' } : entry)
        return { ...next, pendingSubmissions }
      })
    },
    // Reads the queue again; an older answer never replaces a newer one.
    async refresh() {
      if (!writable || closed) return
      const order = ++reading
      try {
        const result = await rpc('session/state', { request: { sessionId } })
        if (closed || order !== reading || !result?.ok) return
        const inbox = queueProjection(result.value)
        const { status, canSendSteer, turn } = result.value
        const steerTurn = status === 'running' && canSendSteer === true && Number.isSafeInteger(turn) && turn > 0 ? turn : null
        store.set((state) => {
          const same = state.steerTurn === steerTurn && JSON.stringify(state.inbox) === JSON.stringify(inbox)
          const next = keepPending(state, settleSubmissions(state.pendingSubmissions, {
            queue: inbox['next-turn'], turnRunning: status === 'running',
          }))
          return same ? next : { ...next, inbox, steerTurn }
        })
      } catch { /* The next event reads it again. */ }
    },
    async updateQueue(itemId, action) {
      const requestId = store.getSnapshot().inbox['next-turn'].find(row => row.id === itemId)?.source?.rpcId
      const result = await rpc('session/updateQueue', { request: { sessionId, itemId, action } })
      if (result?.ok && action.kind === 'remove' && requestId) session.dropPending(requestId)
      void session.refresh()
      return result
    },
    close() {
      closed = true
      store.set(state => keepPending(state, []))
    },
  }
  return session
}
