// Only bounded counters and known categories may leave this phone. Keep the
// most recent transitions in memory, separately from the chat and push feeds.
import type { RpcClient } from '../../godbot/link/index.ts'

type State = 'ok' | 'warn' | 'error' | 'info'
type Source = 'link' | 'app' | 'state' | 'send' | 'chat' | 'api'
type Entry = { at: number; source: Source; level: State; code: string; durationMs?: number }
type Check = { name: string; state: State; code?: string; value?: number }
const codes = new Set(['HOST_OFFLINE', 'CONNECTION_FAILED', 'NOT_PAIRED', 'PAIRING_REJECTED', 'DEVICE_REVOKED',
  'SERVER_UNREACHABLE', 'RPC_TIMEOUT', 'CLIENT_CLOSED', 'TRANSPORT_CLOSED', 'MOBILE_UNSUPPORTED',
  'METHOD_NOT_FOUND', 'INCOMPATIBLE', 'ACCOUNT_SESSION_ENDED', 'CONNECTING', 'CONNECTED', 'DISCONNECTED',
  'STALLED', 'FOREGROUND', 'BACKGROUND', 'PUSH_FAILED', 'JS_ERROR'])
export const doctorCapability = 'godbot-doctor-v1'
const counter = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(2 ** 52, Math.floor(value))) : 0

export function doctorHistory(now = Date.now) {
  let rows: Entry[] = []
  let connectMs: number | undefined
  let retries = 0
  const note = (source: Source, level: State, code: unknown, duration?: number) => {
    const safe = typeof code === 'string' && codes.has(code) ? code : 'OTHER'
    const durationMs = duration === undefined ? undefined : Math.min(86_400_000, counter(duration))
    rows.push({ at: now(), source, level, code: safe, durationMs })
    rows = rows.slice(-30)
    if (source === 'link') {
      if (code === 'CONNECTED') connectMs = durationMs
      else if (level !== 'info') retries++
    }
  }
  return {
    note,
    reset: () => { rows = []; connectMs = undefined; retries = 0 },
    snapshot: () => ({ events: rows.slice(), connectMs, retries }),
  }
}
export const phoneHistory = doctorHistory()

export interface PhoneFacts {
  version: string
  sdk: number
  online: boolean
  mobile: boolean
  hostApi?: number | null
  foreground: boolean
  keepWanted: boolean
  keepRunning: boolean
  batteryFree?: boolean
  notifications?: boolean
  push: string
  control?: boolean
  frames: number
  stats?: { bytesSent: number; bytesReceived: number }
}
export function phoneReport(f: PhoneFacts, recent: ReturnType<typeof phoneHistory.snapshot>, limit: number, at = Date.now()) {
  const checks: Check[] = []
  const add = (name: string, state: State, code: string) => checks.push({ name, state, code })
  const metric = (name: string, value: number, state: State = 'info') => checks.push({ name, value: counter(value), state })
  metric('androidApi', f.sdk)
  add('workspace', 'info', f.mobile ? 'mobile' : 'desktop')
  add('connection', f.online ? 'ok' : 'error', f.online ? 'online' : 'offline')
  if (f.online && f.hostApi) metric('hostApi', f.hostApi)
  add('foreground', 'info', f.foreground ? 'active' : 'background')
  add('keepAlive', !f.keepWanted ? 'info' : f.keepRunning ? 'ok' : 'warn', !f.keepWanted ? 'off' : f.keepRunning ? 'running' : 'stopped')
  if (f.batteryFree !== undefined) add('battery', f.keepWanted && !f.batteryFree ? 'warn' : 'info', f.batteryFree ? 'allowed' : 'restricted')
  if (f.notifications !== undefined) add('notifications', f.notifications ? 'ok' : 'warn', f.notifications ? 'allowed' : 'denied')
  const push = ['pending', 'off', 'no-fcm', 'old-computer', 'no-server', 'failed', 'on'].includes(f.push) ? f.push : 'unknown'
  add('push', push === 'failed' ? 'warn' : 'info', push)
  if (f.control !== undefined) add('phoneControl', 'info', f.control ? 'on' : 'off')
  if (recent.connectMs !== undefined) metric('connectMs', recent.connectMs)
  metric('retries', recent.retries)
  metric('framesReceived', f.frames)
  if (f.stats) {
    metric('bytesSent', f.stats.bytesSent)
    metric('bytesReceived', f.stats.bytesReceived)
  }
  const errors = recent.events.filter(e => e.level === 'error' && at - e.at <= 3_600_000).length
  metric('recentErrors', errors, errors ? 'warn' : 'ok')
  return { v: 1, kind: 'android', at, platform: 'android', checks,
    version: /^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(f.version) ? f.version : 'unknown',
    events: limit > 0 ? recent.events.slice(-Math.min(30, limit)) : [] }
}
export type PhoneReport = ReturnType<typeof phoneReport>

// Listen on the exact physical client selected by the user, including when
// its ordinary feed is filtered to a mobile workspace.
export function sharePhoneReport(current: () => RpcClient | undefined, read: (limit: number) => Promise<PhoneReport>, now = Date.now) {
  let active: { target: string; expires: number; client: RpcClient } | null = null
  let starting = false
  let cleanup: (() => void) | undefined
  const listeners = new Set<() => void>()
  const changed = () => { for (const fn of listeners) fn() }
  const stop = () => {
    const previous = active
    if (previous === null) return
    active = null
    cleanup?.()
    cleanup = undefined
    changed()
    void previous.client.rpc('doctor.stop', { target: previous.target }, { timeoutMs: 3000 }).catch(() => {})
  }
  const start = async (client: RpcClient) => {
    if (starting || active || client !== current()) throw new Error('Connection changed')
    starting = true
    try {
      const sent = now()
      const { target, ttlMs } = await client.rpc<{ target: string; ttlMs: number }>('doctor.share', {}, { timeoutMs: 6000 })
      if (!/^phone-[a-f0-9-]{36}$/.test(target) || !Number.isSafeInteger(ttlMs) || ttlMs < 1 || current() !== client) throw new Error('Connection changed')
      const expires = sent + Math.min(ttlMs, 600_000)
      const valid = () => active?.client === client && active.target === target && current() === client && now() < expires
      const detach = client.onEvent(({ event, data }) => {
        if (event !== 'doctor.probe' || !valid()) return
        const q = data as { id: string; target: string; limit: number } | undefined
        if (q?.target !== target || !/^[a-f0-9-]{36}$/.test(q.id) || !Number.isInteger(q.limit) || q.limit < 0 || q.limit > 30) return
        void read(q.limit).then(report => {
          if (valid()) return client.rpc('doctor.result', { target, id: q.id, report }, { timeoutMs: 5000 })
        }).catch(() => {})
      })
      const closed = client.onClose(stop)
      const timer = setTimeout(stop, Math.max(0, expires - now()))
      cleanup = () => { detach(); closed(); clearTimeout(timer) }
      active = { target, expires, client }
      changed()
    } finally { starting = false }
  }
  return { start, stop, snapshot: () => active, subscribe: (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn) } } }
}
