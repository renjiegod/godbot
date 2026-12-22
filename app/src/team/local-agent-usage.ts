export const LOCAL_AGENT_USAGE = 'local-agent-usage'

export const usagePeriods = {
  today: 'Today (UTC)',
  week: 'Last 7 days',
  month: 'This month (UTC)',
} as const

export type UsagePeriod = keyof typeof usagePeriods
export type UsageTotals = {
  tokens: number
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
  reports: number
  unreported: number
}
type Periods = Record<UsagePeriod, UsageTotals>
type AccountUsage = {
  name?: string | null
  accountId: string | null
  attribution: 'host' | 'sandbox' | 'unknown'
  periods: Periods
  models: Array<{ model: string | null; periods: Periods }>
}
export type LocalAgent = {
  route: string
  name: string
  available?: boolean
  archived?: boolean
  quotaSupported?: boolean
  periods?: Periods
  accounts?: AccountUsage[]
  configuredAccounts?: Array<{ id: string | null; name: string | null; available: boolean }>
}
export type LocalAgentUsageView = {
  asOf: string
  ledgerStatus: 'ready' | 'not-created' | 'unavailable'
  historyScanning?: boolean
  totals: Periods
  providers: LocalAgent[]
  bot?: { id: string; name: string }
  agent?: { route: string; name: string; accountId: string | null; accountName: string | null; available: boolean; quotaSupported: boolean } | null
  history?: Array<UsageTotals & { date: string }>
}

export type AccountQuota = {
  kind: string
  accountId: string | null
  source: string
  reason: string | null
  plan: string | null
  checkedAt: string | null
  status: 'available' | 'stale' | 'unchecked' | 'signed-out' | 'unavailable'
  windows: Array<{
    id: string
    label: string
    windowMinutes: number | null
    usedPercent: number | null
    remainingPercent: number | null
    remainingAmount: number | null
    resetsAt: string | null
    disabled: boolean
  }>
  updatedAt: string | null
  credits: { unlimited: boolean | null; balance: number | null; hasCredits: boolean | null } | null
}

export const hasUsage = (totals?: UsageTotals) => Boolean(totals?.reports || totals?.unreported)

export function sortAgents(agents: LocalAgent[], period: UsagePeriod) {
  return [...agents].sort((a, b) => Number(hasUsage(b.periods?.[period])) - Number(hasUsage(a.periods?.[period]))
    || (b.periods?.[period]?.tokens ?? 0) - (a.periods?.[period]?.tokens ?? 0)
    || Number(Boolean(b.available)) - Number(Boolean(a.available))
    || a.name.localeCompare(b.name, 'en') || a.route.localeCompare(b.route, 'en'))
}

export function agentAccounts(agent: LocalAgent, period: UsagePeriod) {
  const identity = (kind: AccountUsage['attribution'], id: string | null) => JSON.stringify([kind, id])
  const recorded = new Map((agent.accounts ?? []).map(row => [identity(row.attribution, row.accountId), row]))
  const current = (agent.configuredAccounts ?? []).map(({ id, name, available }) => {
    const key = identity(id === null ? 'host' : 'sandbox', id)
    const usage = recorded.get(key)
    recorded.delete(key)
    return { key, id, name: name ?? id, available, usage, historical: false }
  })
  for (const [key, usage] of recorded) {
    if (!hasUsage(usage.periods[period])) continue
    current.push({ key, id: usage.accountId, name: usage.accountId, available: false, usage, historical: true })
  }
  return current
}

// A host that ignores botId returns the team totals. Never label those as one Bot's usage.
export function matchesUsageScope(view: LocalAgentUsageView, botId?: string) {
  return botId === undefined ? view.bot == null : !!botId && view.bot?.id === botId
}

export const QUOTA_REFRESH = 'local-agent-quota-refresh-v1'

const quotaKinds: Record<string, string> = {
  'local-codex-cli': 'codex', 'local-claude-code': 'claude', 'local-antigravity': 'antigravity',
}

export function quotaKind(route: string) {
  return Object.hasOwn(quotaKinds, route) ? quotaKinds[route] : undefined
}

export async function readQuota(call: (endpoint: string, payload: unknown) => Promise<unknown>,
  route: string, accountId: string | null, refresh = false) {
  const kind = quotaKind(route)
  if (!kind) throw new Error('Unsupported quota source')
  const result = await call('local-agent-quota', { route, accountId, ...(refresh ? { refresh } : {}) }) as AccountQuota
  if (result?.kind !== kind || result.accountId !== accountId || !Array.isArray(result.windows)) {
    throw new Error('Invalid account quota response')
  }
  return result
}

type Window = AccountQuota['windows'][number]

export function quotaWindowLabel(source: string, window: Window, t: (key: string, params?: Record<string, number>) => string) {
  const label = window.label || window.id
  if (source === 'antigravity-statusline') {
    const match = /^(gemini|3p)-(5h|weekly)$/.exec(window.id)
    if (match) return [match[1] === 'gemini' ? 'Gemini' : t('Third-party models'),
      match[2] === '5h' ? t('{count} hours', { count: 5 }) : t('{count} days', { count: 7 })].join(' · ')
  }
  const minutes = window.windowMinutes
  if (source !== 'codex-app-server' || !minutes || !Number.isSafeInteger(minutes) || minutes < 0) return label
  const duration = minutes % 1440 === 0 ? t('{count} days', { count: minutes / 1440 })
    : minutes % 60 === 0 ? t('{count} hours', { count: minutes / 60 }) : t('{count} minutes', { count: minutes })
  return [label.replace(/ · (?:主要|次要)窗口$/, ''), duration].join(' · ')
}

export function quotaMeter(window: Window) {
  if (window.disabled) return null
  const valid = (value: number | null): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
  if (valid(window.usedPercent)) return { remaining: false, value: window.usedPercent }
  if (valid(window.remainingPercent)) return { remaining: true, value: window.remainingPercent }
  return null
}
