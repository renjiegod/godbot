import { useSyncExternalStore } from 'react'
import { AppState } from 'react-native'
import * as SecureStore from 'expo-secure-store'
import { randomUUID } from 'expo-crypto'
import { GodbotNative } from '../../modules/godbot-native/index.ts'
import { ensureUnlock } from './gate.ts'
import { teamMethod } from '../connection.ts'
import { linkManager } from './link.ts'
import { phonePump, type PhoneActivity, type PhoneOptions, type PhoneInfo, type Operation } from './phone-control.ts'
import { t } from '../ui/i18n.ts'
import { canPlan, type ChatTarget, type PlanResponse, type PhoneChat } from './phone-plan.ts'

const historyKey = 'godbot.phone.control.history'
const local = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY }
export type PhoneRecord = { at: number; bot: string; host: string; mode: PhoneOptions['mode']; apps: number; visual: boolean }
interface Active extends PhoneActivity { host: string; botId: string; grantId: string; record: PhoneRecord; expires: number }
let active: Active | null = null
let reason = ''
let pump: ReturnType<typeof phonePump> | null = null
let starting = false
const subscribers = new Set<() => void>()
const subscribe = (callback: () => void) => { subscribers.add(callback); return () => { subscribers.delete(callback) } }
const snapshot = () => active
const refresh = () => { for (const subscriber of subscribers) subscriber() }
export function usePhoneSession() {
  const session = useSyncExternalStore(subscribe, snapshot)
  return { session, reason, change: (op: Operation) => pump?.change(op) }
}

export async function phoneRecords(): Promise<PhoneRecord[]> {
  try {
    const raw = await SecureStore.getItemAsync(historyKey, local)
    const list = raw && JSON.parse(raw)
    return Array.isArray(list) ? list.slice(0, 10) : []
  } catch { return [] }
}

export async function clearPhoneRecords() {
  await SecureStore.deleteItemAsync(historyKey, local)
}

function clientFor(host: string) {
  const link = linkManager.snapshot()
  if (!link.online || !link.client || link.host !== host) throw new Error(t('Not connected to the computer yet.'))
  if (!link.hello?.capabilities.includes('phone-control-v1')) throw new Error(t('Update Godbot on this computer to use phone control.'))
  return link.client
}

export async function phoneInfo(host: string): Promise<PhoneInfo> {
  const client = clientFor(host)
  const info = await client.rpc<PhoneInfo>(teamMethod(client, 'control.info'), { name: GodbotNative?.phoneControlStatus().name ?? 'Android' })
  if (clientFor(host) !== client) throw new Error(t('Connection changed'))
  return info
}

export async function planPhoneMessage({ host, botId, sessionId }: PhoneChat, text: string, target: ChatTarget, asGoal = false) {
  const client = clientFor(host)
  const method = teamMethod(client, 'control.plan')
  if (method !== 'mobile.control.plan' || !canPlan(linkManager.snapshot().hello?.capabilities)) throw Error(t('Connection changed'))
  await phoneInfo(host)
  const agent = linkManager.snapshot().hello?.capabilities.includes('phone-agent-v1')
  const plan = await client.rpc<PlanResponse>(method, { botId, sessionId, text, target, requestId: randomUUID(), ...(agent ? { agent, asGoal } : {}) })
  if (plan.target === 'phone' && plan.action === 'agent' && !agent) throw Error(t('Connection changed'))
  if (clientFor(host) !== client) throw Error(t('Connection changed'))
  if (plan.target === 'phone' && plan.action !== 'help' && plan.action !== 'handoff') {
    if (plan.active && (active?.host !== host || active.botId !== botId || Date.now() >= active.expires)) {
      throw Error(t('Session ended. Start a new session to reconnect.'))
    }
    if (active?.paused && plan.active) throw Error(t('Phone control is paused. Resume on the floating bar, then send again.'))
    if (active && !plan.active) throw Error(t('Stop the previous phone session and check your selection.'))
  }
  return plan
}

export async function startPhoneSession(host: string, hostName: string, bot: string, options: PhoneOptions & { planId?: string },
  current: () => boolean = () => true) {
  const native = GodbotNative
  if (starting || pump || !native || !native.phoneControlStatus().enabled) throw new Error(t('Check the accessibility service and try again.'))
  const client = clientFor(host)
  const ready = () => current() && AppState.currentState === 'active' && clientFor(host) === client
  starting = true
  let grantId = ''
  try {
    await ensureUnlock('phone-control-start')
    if (!ready()) throw new Error(t('Connection changed'))
    const at = Date.now()
    const grant = await client.rpc<{ grantId: string; ttlMs: number }>(teamMethod(client, 'control.start'), options)
    grantId = grant.grantId
    if (!grantId || !Number.isSafeInteger(grant.ttlMs) || grant.ttlMs < 1 || grant.ttlMs > 600_000 || !ready()) throw new Error(t('Connection changed'))
    const outcome = await native.startPhoneControl(grantId, bot, options.apps, options.mode, options.visual)
    if (!ready()) throw new Error(t('Connection changed'))
    if (outcome !== 'started') {
      const messages: Record<string, string> = {
        focus: 'Keep Godbot open while confirming phone control.',
        apps: 'The selected apps changed. Refresh the list.',
        overlay: 'The floating stop bar could not open. No control was granted.',
        invalid: 'Stop the previous phone session and check your selection.',
      }
      throw new Error(t(messages[outcome] ?? 'Check the accessibility service and try again.'))
    }
    const expires = at + grant.ttlMs
    const record: PhoneRecord = { at, host: hostName, bot, mode: options.mode, apps: options.apps.length, visual: options.visual }
    const connected = () => linkManager.snapshot().client === client && linkManager.snapshot().host === host
    const session = phonePump(options, grantId, expires, {
      now: Date.now, active: connected,
      supportsPausedResult: linkManager.snapshot().hello?.capabilities.includes('phone-plan-v1'),
      rpc: (method, body) => client.rpc(teamMethod(client, method), body, { timeoutMs: method === 'control.next' ? 20_000 : 7000 }),
      execute: cmd => native.executePhoneControl(grantId, JSON.stringify({ ...cmd, localDeadline: Date.now() + cmd.ttlMs })),
      local: operation => native.changePhoneControl(grantId, operation),
      state(view, ended) {
        if (pump !== session) return
        active = view && { ...view, record, grantId, expires, host, botId: options.botId }
        reason = ended ?? ''
        if (!view) { pump = null; offLink(); events.remove() }
        refresh()
      },
    })
    const events = native.addListener('onPhoneControl', e => {
      if (e.grantId !== grantId) return
      if (e.operation === 'stop') session.stop(e.reason)
      else session.change(e.operation, true)
    })
    const offLink = linkManager.subscribe(() => { if (!connected()) session.stop('disconnected') })
    pump = session
    void session.run()
    void phoneRecords().then(rows => SecureStore.setItemAsync(historyKey, JSON.stringify([record, ...rows.slice(0, 9)]), local)).catch(() => {})
  } catch (error) {
    if (grantId) {
      void native.changePhoneControl(grantId, 'stop').catch(() => {})
      void client.rpc(teamMethod(client, 'control.stop'), { grantId }).catch(() => {})
    }
    throw error
  } finally { starting = false }
}
