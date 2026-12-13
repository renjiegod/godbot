export const workbenchSyncCapability = 'workbench-sync-v1'

const hiddenInterval = 15000
const watchGap = 50
const tokenPattern = /^[A-Za-z0-9_-]{22}$/u

function validToken(token) {
  return typeof token === 'string' && tokenPattern.test(token)
}

function decodeSnapshot(response, previous, chat) {
  const { sync, ...page } = response
  if (!validToken(sync?.token)) return null
  if (sync.unchanged === true) {
    return previous?.token === sync.token ? previous : null
  }
  if (!chat) return sync.delta ? null : { token: sync.token, value: page }

  const rows = sync.rows
  if (rows !== undefined && (!Array.isArray(rows) || rows.length > 256 || !rows.every(validToken))) return null
  if (!Array.isArray(page.items)) return null
  if (sync.delta !== true) {
    if (rows && rows.length !== page.items.length) return null
    return { token: sync.token, rows, value: page }
  }
  if (!previous?.rows || !rows || !Array.isArray(sync.changed) || sync.changed.length !== page.items.length) return null

  const changed = new Map()
  for (const [index, position] of sync.changed.entries()) {
    if (!Number.isSafeInteger(position) || position < 0 || position >= rows.length || changed.has(position)) return null
    changed.set(position, page.items[index])
  }
  const known = new Map(previous.rows.map((row, i) => [row, previous.value.items[i]]))
  const items = rows.map((row, index) => changed.has(index) ? changed.get(index) : known.get(row))
  if (items.some(item => !item || typeof item !== 'object')) return null
  return { token: sync.token, rows, value: { ...page, items } }
}

// Each reader belongs to one peer and one projected view. A cancelled request
// must never replace the snapshot a later refresh will use.
export function createWorkbenchSyncReader({ chat = false, supported = () => true } = {}) {
  let snapshot = null
  let sequence = 0
  let enabled = true
  let fast = false
  function reset() {
    sequence += 1
    snapshot = null
    enabled = true
    fast = false
  }
  return {
    reset,
    delay(fallback) {
      return fast ? watchGap : fallback
    },
    async read(request, { signal, wait = false } = {}) {
      const current = ++sequence
      const previous = snapshot
      const waiting = enabled && wait && !!previous
      const hint = enabled ? previous
        ? { token: previous.token, ...(previous.rows?.length ? { rows: previous.rows } : {}), ...(waiting ? { wait: true } : {}) }
        : {} : undefined
      try {
        let response = await request(hint, signal)
        signal?.throwIfAborted()
        let decoded = response?.sync ? decodeSnapshot(response, previous, chat) : null
        if (response?.sync && !decoded) {
          // If a patch cannot be reconstructed, recover with one unconditioned
          // read before surfacing an error. Do not display partial content.
          response = await request({}, signal)
          signal?.throwIfAborted()
          decoded = response?.sync ? decodeSnapshot(response, null, chat) : null
          if (response?.sync && !decoded) throw new Error('Could not synchronize the remote workbench.')
        }
        if (current === sequence) {
          snapshot = decoded
          enabled = supported(decoded?.value ?? response)
          fast = enabled && !!decoded &&
            (!waiting || decoded !== previous || response.sync?.waited === true)
        }
        return decoded?.value ?? response
      } catch (error) {
        if (current === sequence && !signal?.aborted) reset()
        throw error
      }
    },
  }
}

// Foreground long reads receive changes without a polling delay. Keep at most
// one read per view, coalesce refreshes, and fall back to ordinary read timing
// for peers that do not support waiting.
export function observeWorkbench(read, delay, onWake = () => {}) {
  let active = null
  let timer
  let queued = false
  let stopped = false
  const visible = () => !globalThis.document?.hidden
  const schedule = (ms, wait) => {
    clearTimeout(timer)
    timer = setTimeout(() => void load(wait), ms)
  }
  const load = async (wait) => {
    if (stopped) return
    const controller = new AbortController()
    const watching = wait && visible()
    active = { controller, watching }
    try {
      await read(controller.signal, watching)
    } finally {
      active = null
      if (stopped) return
      if (queued) {
        queued = false
        schedule(0, false)
      } else if (visible()) schedule(delay(), true)
      else schedule(hiddenInterval, false)
    }
  }
  const refresh = () => {
    if (stopped) return
    if (active) {
      queued = true
      if (active.watching) active.controller.abort()
    } else schedule(0, false)
  }
  const wake = event => {
    if (!visible()) {
      if (active?.watching) active.controller.abort()
      if (!active) schedule(hiddenInterval, false)
      return
    }
    onWake(event.type === 'online')
    refresh()
  }
  globalThis.document?.addEventListener('visibilitychange', wake)
  globalThis.addEventListener?.('online', wake)
  void load(false)
  return {
    refresh,
    close() {
      stopped = true
      active?.controller.abort()
      clearTimeout(timer)
      globalThis.document?.removeEventListener('visibilitychange', wake)
      globalThis.removeEventListener?.('online', wake)
    },
  }
}
