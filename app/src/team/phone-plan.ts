import { t } from '../ui/i18n.ts'

export type ChatTarget = 'auto' | 'phone' | 'computer'
export interface PhoneApp { name: string; package: string }
export interface PhoneChat { host: string; hostName: string; botId: string; bot: string; sessionId: string }
export type ChatRoute = { phoneTarget: 'computer' } | { phonePlanId: string; phonePackage?: string }
export interface PhonePlan {
  target: 'phone'
  action: 'agent' | 'open' | 'screen' | 'tap' | 'type' | 'swipe' | 'back' | 'help' | 'handoff'
  query?: string
  write?: boolean
  followUp?: boolean
  planId: string
  ttlMs: number
  active: boolean
  mode: 'view' | 'control'
  paused: boolean
  apps?: string[]
}
export type PlanResponse = PhonePlan | { target: 'computer' | 'choose' }

export function canPlan(capabilities: readonly string[] | undefined) {
  return ['mobile-workbench-v1', 'phone-control-v1', 'phone-plan-v1'].every(name => capabilities?.includes(name))
}

const key = (s: string) => s.normalize('NFKC').toLowerCase().replace(/\s+/gu, '')
const exact = (app: PhoneApp, term: string) => key(app.name) === term || key(app.package) === term

// Android resolves display names locally. Partial matches and duplicate labels
// require a choice, even inside the list of previously approved apps.
export function phoneMatches(apps: PhoneApp[], query: string) {
  const term = key(query)
  if (!term) return apps
  const found = apps.filter(app => exact(app, term))
  return found.length ? found : apps.filter(app => key(app.name).includes(term) || key(app.package).includes(term))
}

interface ChatPlanDeps {
  plan: (target: ChatTarget, asGoal?: boolean) => Promise<PlanResponse>
  agentText?: string
  current: () => boolean
  now: () => number
  applications: () => Promise<PhoneApp[]>
  choose: (plan: PhonePlan, apps: PhoneApp[], expires: number) => Promise<string | undefined>
  start: (id: string, pkg: string, mode: 'control' | 'view', current: () => boolean) => Promise<void>
  submit: (route?: ChatRoute) => Promise<void>
}

// There is deliberately no retry path through the regular outbox. Each plan
// has one confirmation, on one tunnel, followed by one fresh direct input.
export async function submitChatPlan(target: ChatTarget, withExtras: boolean, deps: ChatPlanDeps) {
  const started = deps.now()
  let plan = await deps.plan(target)
  if (!deps.current()) throw Error(t('Connection changed'))
  if (plan.target === 'choose') throw Error(t('Choose this phone or the execution computer before sending.'))
  if (target !== 'auto' && plan.target !== target) throw Error(t('Check the selected target and send again.'))
  if (plan.target === 'computer') return deps.submit(target === 'computer' ? { phoneTarget: 'computer' } : undefined)
  if (withExtras) throw Error(t('Send phone commands separately from photos and references.'))
  if (plan.target !== 'phone' || typeof plan.planId !== 'string' || !plan.planId ||
      !['agent', 'open', 'screen', 'tap', 'type', 'swipe', 'back', 'handoff', 'help'].includes(plan.action) ||
      typeof plan.active !== 'boolean' || typeof plan.paused !== 'boolean' || !Number.isSafeInteger(plan.ttlMs) ||
      (plan.action === 'open' && !plan.query?.trim()) || (plan.active && !Array.isArray(plan.apps)) ||
      plan.ttlMs <= 0 || plan.ttlMs > 120_000) throw Error(t('Check the selected target and send again.'))
  // Some names run directly into the goal without punctuation. Only
  // Android knows which launcher labels exist. Replace an unsubmitted
  // plan before showing any approval, never retry a submitted command.
  let installed: PhoneApp[] | undefined
  if (plan.action === 'open' && deps.agentText && plan.query) {
    const term = key(plan.query)
    installed = await deps.applications()
    if (!deps.current()) throw Error(t('Connection changed'))
    if (!phoneMatches(installed, term).length && installed.some(app => app.name && term.startsWith(key(app.name)))) {
      const next = await deps.plan(target, true)
      if (!deps.current() || next.target !== 'phone' || next.action !== 'agent' || !next.write ||
          next.active !== plan.active || next.mode !== plan.mode || typeof next.paused !== 'boolean' ||
          !next.planId || typeof next.planId !== 'string' || next.planId === plan.planId ||
          !Number.isSafeInteger(next.ttlMs) || next.ttlMs <= 0 || next.ttlMs > 120_000 ||
          (next.active && !Array.isArray(next.apps))) throw Error(t('Check the selected target and send again.'))
      plan = next
    }
  }
  const expires = started + plan.ttlMs
  const current = () => deps.current() && deps.now() >= started && deps.now() < expires
  const check = () => { if (!current()) throw Error(t('Phone request expired. Check the chat and send again.')) }
  check()
  const phonePlanId = plan.planId
  if (plan.action === 'help' || plan.action === 'handoff') return deps.submit({ phonePlanId })
  if (plan.paused) throw Error(t('Phone control is paused. Resume on the floating bar, then send again.'))
  const mode = plan.action === 'screen' && !plan.write ? 'view' : 'control'
  if (mode === 'control' && plan.mode !== 'control') throw Error(t('View only. Stop the session and grant control to operate the app.'))
  const agent = plan.action === 'agent'
  if (agent && (!plan.write || (plan.active && plan.apps?.length !== 1))) {
    throw Error(t('Stop phone control and choose one app for this task.'))
  }
  const launch = plan.action === 'open' || agent
  if (plan.active && !launch) return deps.submit({ phonePlanId })

  const query = launch ? plan.query ?? '' : ''
  const apps = installed ?? await deps.applications()
  let matches = phoneMatches(apps, query)
  let inferred = false
  if (agent && deps.agentText && (!query || !matches.length)) {
    const term = key(query || deps.agentText)
    const mentioned = apps.filter(app => key(app.name).length >= 2 && term.includes(key(app.name)))
    if (mentioned.length) {
      matches = mentioned
      inferred = true
    }
  }
  check()
  if (!matches.length) throw Error(t(query ? 'No available app named “{name}”. Check the name or install the app.' : 'No available apps on this phone.', { name: query }))
  const allowed = plan.active ? matches.filter(app => plan.apps?.includes(app.package)) : matches
  if (!allowed.length) throw Error(t('This app is outside the current grant. Stop phone control and choose the app again.'))
  const auto = !inferred && plan.active && ((agent && plan.followUp === true && !query) || (matches.length === 1 && exact(matches[0], key(query))))
  const pkg = auto ? allowed[0].package : await deps.choose(plan, allowed, expires)
  if (!pkg) return
  check()
  if (!allowed.some(app => app.package === pkg)) throw Error(t('The selected apps changed. Refresh the list.'))
  if (!plan.active) {
    await deps.start(phonePlanId, pkg, mode, current)
    check()
  }
  await deps.submit(launch ? { phonePlanId, phonePackage: pkg } : { phonePlanId })
}
