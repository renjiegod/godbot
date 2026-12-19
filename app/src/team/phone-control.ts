// Phone control is deliberately independent of link reconnection. Each pump
// is tied to one hello-verified client and one explicit local confirmation.
export interface ControlCommand {
  id: string
  action: string
  args: Record<string, unknown>
  ttlMs: number
}
export interface ControlReply { ok: boolean; result?: Record<string, unknown>; error?: string }
export interface PhoneOptions {
  botId: string
  mode: 'view' | 'control'
  visual: boolean
  apps: string[]
}
export interface PhoneInfo { deviceId: string; bots: Array<{ botId: string; name: string; mode: PhoneOptions['mode'] }> }
interface Next { paused: boolean; command?: ControlCommand }
export type Operation = 'pause' | 'resume' | 'stop'
export interface PhoneActivity { paused: boolean; action: string; count: number }
interface PumpDeps {
  supportsPausedResult?: boolean
  rpc: <T>(method: string, params: unknown) => Promise<T>
  execute: (command: ControlCommand) => Promise<ControlReply>
  local: (op: Operation | 'beat') => Promise<boolean>
  active: () => boolean
  state: (view: PhoneActivity | null, reason?: string) => void
  now: () => number
}

export function acceptable(cmd: ControlCommand, options: PhoneOptions): boolean {
  if (!cmd || !cmd.id || typeof cmd.id !== 'string' || cmd.id.length > 96 ||
      !cmd.args || typeof cmd.args !== 'object' || Array.isArray(cmd.args) ||
      !Number.isSafeInteger(cmd.ttlMs) || cmd.ttlMs < 1 || cmd.ttlMs > 15_000) return false
  const args = cmd.args
  switch (cmd.action) {
    case 'handoff': return true
    case 'screen': return args.ocr === undefined || args.ocr === false || (args.ocr === true && options.visual)
    case 'screenshot': return options.visual
  }
  if (options.mode !== 'control') return false
  switch (cmd.action) {
    case 'open': return typeof args.package === 'string' && options.apps.includes(args.package)
    case 'type':
    case 'tap':
      return typeof args.target === 'string' && !!args.target.trim() && args.target.length <= 320 &&
        (cmd.action !== 'type' || (typeof args.text === 'string' && args.text.length > 0 && args.text.length <= 1000))
    case 'swipe': return ['up', 'down', 'left', 'right'].includes(String(args.direction))
    case 'back': return true
    default: return false
  }
}

export function phonePump(options: PhoneOptions, grantId: string, expires: number, deps: PumpDeps) {
  let stopped = false
  let paused = false
  let count = 0
  let action = ''
  let version = 0
  let changing: Promise<void> = Promise.resolve()
  const seen = new Set<string>()
  const publish = () => { if (!stopped) deps.state({ paused, action, count }) }
  const valid = () => !stopped && deps.active() && deps.now() < expires
  function stop(reason = 'stopped') {
    if (stopped) return
    stopped = true
    version++
    // Local revocation must not depend on a network receipt.
    void deps.local('stop').catch(() => {})
    deps.state(null, reason)
    if (deps.active()) void deps.rpc('control.stop', { grantId }).catch(() => {})
  }

  function change(op: Operation, fromBar = false) {
    if (op === 'stop') { stop(); return }
    if (!valid()) { stop('expired'); return }
    const epoch = ++version
    paused = true
    action = ''
    publish()
    changing = changing.then(async () => {
      if (stopped) return
      if (!fromBar && !await deps.local(op)) throw new Error('Service stopped')
      if (!valid()) return stop('expired')
      await deps.rpc('control.' + op, { grantId })
      if (epoch === version) { paused = op === 'pause'; publish() }
    }).catch(() => stop('disconnected'))
  }

  async function run() {
    publish()
    try {
      while (valid()) {
        await changing
        if (!valid()) break
        const epoch = version
        const next = await deps.rpc<Next>('control.next', { grantId })
        if (!valid() || !await deps.local('beat')) break
        if (epoch !== version) {
          // Do not deliver an old poll after a user pause or resume.
          if (next.command) return stop('interrupted')
          continue
        }
        if (next.paused && !paused) {
          paused = true
          if (!await deps.local('pause')) break
          publish()
        }
        const cmd = next.command
        if (!cmd) continue
        if (paused || seen.size >= 120 || seen.has(cmd.id) || !acceptable(cmd, options)) return stop('refused')
        seen.add(cmd.id)
        action = cmd.action
        publish()
        // An RPC delayed in transit cannot run once the host has cancelled it.
        const sentAt = deps.now()
        const receipt = await deps.rpc<{ ok: boolean; ttlMs: number }>('control.check', { grantId, id: cmd.id })
        const elapsed = deps.now() - sentAt
        const ttlMs = Math.min(receipt.ttlMs, cmd.ttlMs) - elapsed
        if (!receipt.ok || !valid() || epoch !== version || paused || elapsed < 0 ||
            !Number.isSafeInteger(ttlMs) || ttlMs <= 0) return stop('interrupted')
        let answer = await deps.execute({ ...cmd, ttlMs })
        if (!valid()) break
        if (epoch !== version) continue
        if (cmd.action === 'open' && answer.ok && (answer.result?.opened !== cmd.args.package || answer.result?.foreground !== true)) {
          answer = { ok: false, error: 'Launch requested but foreground not confirmed. Do not retry automatically.' }
        }
        const report = { grantId, id: cmd.id, ok: answer.ok, error: answer.error, result: answer.result }
        if (cmd.action === 'handoff' || answer.result?.paused === true) {
          // Native has already paused. Keep a quick tap on Resume behind
          // this receipt, including the separate pause required on old hosts.
          paused = true
          action = ''
          changing = changing.then(async () => {
            if (!valid()) return
            await deps.rpc('control.result', report)
            if (!deps.supportsPausedResult && cmd.action !== 'handoff' && valid()) {
              await deps.rpc('control.pause', { grantId })
            }
          })
          publish()
          await changing
        } else {
          await deps.rpc('control.result', report)
        }
        if (answer.ok) count++
        action = ''
        publish()
      }
      stop('expired')
    } catch { stop('disconnected') }
  }
  return { run, stop, change }
}
