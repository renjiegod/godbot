import { useIsFocused } from '@react-navigation/native'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { DEMO, useTeam } from '../team/context.tsx'
import {
  agentAccounts, hasUsage, LOCAL_AGENT_USAGE, matchesUsageScope, QUOTA_REFRESH, quotaKind, quotaMeter, quotaWindowLabel, readQuota, sortAgents, usagePeriods,
  type AccountQuota, type LocalAgent, type LocalAgentUsageView, type UsagePeriod, type UsageTotals,
} from '../team/local-agent-usage.ts'
import { t } from '../ui/i18n.ts'
import { type as typeScale, useTheme } from '../ui/tokens.ts'
import { Back, Row, Screen, Section } from './settings-pages.tsx'

const periods = Object.keys(usagePeriods) as UsagePeriod[]
const fmt = (value: number) => value.toLocaleString()
const tokenText = (totals?: UsageTotals) => totals?.reports
  ? totals.tokens === 1 ? t('1 token') : t('{count} tokens', { count: fmt(totals.tokens) })
  : totals?.unreported ? t('Tokens unreported') : t('No usage yet')
const missingCalls = (totals?: UsageTotals) => totals?.unreported
  ? totals.unreported === 1 ? t('1 call without a token count') : t('{count} calls without token counts', { count: fmt(totals.unreported) })
  : undefined
const dateFormat = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
const localDate = (date: string) => dateFormat.format(new Date(date))
const tokenParts = [['Tokens in', 'input'], ['Tokens out', 'output'], ['Cache reads', 'cacheRead'], ['Cache writes', 'cacheWrite']] as const

function UsageNote({ children }: { children: React.ReactNode }) {
  const { p } = useTheme()
  return <Text style={[typeScale.small, { color: p.ink2 }]}>{children}</Text>
}

function TokenBreakdown({ totals }: { totals?: UsageTotals }) {
  if (!totals?.reports) return null
  return <View style={styles.parts}>
    {tokenParts.map(([label, key]) => <UsageNote key={key}>{t(label)} {fmt(totals[key])}</UsageNote>)}
  </View>
}

const quotaState = {
  unchecked: 'Quota has not been checked',
  'signed-out': 'Account signed out',
  unavailable: 'Quota unavailable',
  stale: 'Previous quota reading',
  available: '',
} as const

const quotaReason: Record<string, string> = {
  expired: 'Quota expired. Refresh to check again.',
  'identity-changed': 'Account changed. Refresh quota.',
  'not-reported': 'The provider did not report a quota.',
  'source-unavailable': 'Could not read quota. Try again.',
  unsupported: 'Provider quota unavailable for this agent',
  'not-authenticated': 'Account signed out',
}

function OfficialQuota({ route, id, available, asOf }: { route: string; id: string | null; available: boolean; asOf: string }) {
  const { call, hello, online } = useTeam()
  const { p } = useTheme()
  const [quota, setQuota] = useState<AccountQuota | null>(null)
  const [failed, setFailed] = useState(false)
  const [pending, setPending] = useState<'read' | 'refresh' | null>(null)
  const request = useRef(0)
  const refreshing = useRef(false)
  const canRefresh = hello?.capabilities.includes(QUOTA_REFRESH)
  const load = useCallback(async (refresh: boolean) => {
    if (refreshing.current) return
    const ticket = ++request.current
    refreshing.current = refresh
    setPending(refresh ? 'refresh' : 'read')
    setFailed(false)
    try {
      const snapshot = await readQuota(call, route, id, refresh)
      if (ticket === request.current) setQuota(snapshot)
    } catch {
      if (ticket === request.current) {
        setQuota(null)
        setFailed(true)
      }
    } finally {
      if (ticket === request.current) {
        refreshing.current = false
        setPending(null)
      }
    }
  }, [call, route, id])
  useEffect(() => {
    return () => {
      request.current++
      refreshing.current = false
    }
  }, [available, online, load])
  useEffect(() => {
    if (available && online && quotaKind(route)) void load(false)
  }, [available, online, route, load, asOf])

  if (!quotaKind(route)) return <UsageNote>{t('Provider quota unavailable for this agent')}</UsageNote>
  if (!online || !available) return <UsageNote>{t('Quota unavailable')}</UsageNote>
  const data = quota?.status === 'available' || quota?.status === 'stale' ? quota : null
  const credits = data?.credits
  const status = (quota?.reason && quotaReason[quota.reason]) || (quota && quotaState[quota.status])
  return <View style={styles.quota}>
    <View style={styles.heading}>
      <Text style={[typeScale.settingsRow, { color: p.ink, fontWeight: '600' }]}>{t('Provider quota')}</Text>
      {canRefresh ? <Pressable accessibilityRole="button" disabled={!!pending} accessibilityState={{ disabled: !!pending }}
        style={styles.refresh} onPress={() => void load(true)}>
        <Text style={[typeScale.small, { color: pending ? p.ink3 : p.accent }]}>{t(pending === 'refresh' ? 'Refreshing quota…' : 'Refresh quota')}</Text>
      </Pressable> : null}
    </View>
    {data?.plan ? <UsageNote>{data.plan}</UsageNote> : null}
    {failed ? <UsageNote>{t('Could not read quota. Try again.')}</UsageNote>
      : !quota ? <UsageNote>{t('Reading saved quota…')}</UsageNote>
      : status ? <UsageNote>{quota.status === 'stale' && data?.windows.length ? t('Previous quota reading') + ' · ' : ''}{t(status)}</UsageNote> : null}
    {data?.windows.map(window => {
      const meter = quotaMeter(window)
      const limited = meter && (meter.remaining ? meter.value <= 10 : meter.value >= 90)
      const label = quotaWindowLabel(data.source, window, t)
      const figure = window.disabled ? t('Disabled') : meter
        ? t(meter.remaining ? '{count}% remaining' : '{count}% used', { count: fmt(meter.value) }) : ''
      return <View key={window.id} style={styles.quota}>
        <View style={styles.heading}>
          <Text style={[typeScale.small, { color: p.ink }]}>{label}</Text>
          {figure ? <Text style={[typeScale.small, { color: limited ? p.danger : p.ink, fontWeight: '600' }]}>{figure}</Text> : null}
        </View>
        {meter ? <View style={[styles.bar, { backgroundColor: p.line2 }]}>
          <View style={[styles.bar, { backgroundColor: limited ? p.danger : p.accent, width: `${meter.value}%` }]} />
        </View> : null}
        {!window.disabled && typeof window.remainingAmount === 'number' ? <UsageNote>{t('{count} remaining', { count: fmt(window.remainingAmount) })}</UsageNote> : null}
        {window.resetsAt ? <UsageNote>{t('Resets {time}', { time: localDate(window.resetsAt) })}</UsageNote> : null}
      </View>
    })}
    {credits?.unlimited === true ? <UsageNote>{t('Unlimited credits')}</UsageNote>
      : typeof credits?.balance === 'number' ? <UsageNote>{t('{count} credits', { count: fmt(credits.balance) })}</UsageNote>
      : typeof credits?.hasCredits === 'boolean' ? <UsageNote>{t(credits.hasCredits ? 'Credits available' : 'No credits available')}</UsageNote> : null}
    {quota?.updatedAt ? <UsageNote>{t('Quota checked {time}', { time: localDate(quota.updatedAt) })}</UsageNote> : null}
    {quota?.checkedAt && quota.checkedAt !== quota.updatedAt ? <UsageNote>{t('Last checked {time}', { time: localDate(quota.checkedAt) })}</UsageNote> : null}
    {!canRefresh ? <UsageNote>{t('Update Godbot on this computer to refresh quota here.')}</UsageNote> : null}
  </View>
}

function AgentDetails({ agent, period, asOf, online }: { agent: LocalAgent; period: UsagePeriod; asOf: string; online: boolean }) {
  const { p } = useTheme()
  const accounts = agentAccounts(agent, period)
  return <View style={[styles.details, { backgroundColor: p.hover }]}>
    {accounts.length > 1 ? <TokenBreakdown totals={agent.periods?.[period]} /> : null}
    {accounts.map(account => {
      const totals = account.usage?.periods[period]
      const name = account.usage?.attribution === 'unknown' ? t('Unknown account')
        : account.name ?? (account.historical ? t('Host history') : t('On this computer'))
      return <View key={account.key} style={styles.account}>
        <Text style={[typeScale.settingsRow, { color: p.ink }]}>{name} · {tokenText(totals)}</Text>
        {account.historical ? <UsageNote>{t('Historical usage')}</UsageNote> : null}
        {missingCalls(totals) ? <UsageNote>{missingCalls(totals)}</UsageNote> : null}
        <TokenBreakdown totals={totals} />
        {account.usage?.models.filter(model => hasUsage(model.periods[period])).map(model =>
          <UsageNote key={model.model ?? ''}>{model.model ?? t('Unknown model')} · {tokenText(model.periods[period])}</UsageNote>)}
        {agent.quotaSupported && !account.historical && online
          ? <OfficialQuota asOf={asOf} route={agent.route} id={account.id} available={account.available} />
          : null}
      </View>
    })}
    {agent.quotaSupported === false ? <UsageNote>{t('Provider quota unavailable for this agent')}</UsageNote> : null}
  </View>
}

function BotBreakdown({ view, period }: { view: LocalAgentUsageView; period: UsagePeriod }) {
  const { providers, history } = view
  const [expanded, setExpanded] = useState(false)
  const totals = view.totals[period]
  return <>
    <Section label={t('Local agent usage')}>
      <Row label={t('Godbot session tokens')} value={tokenText(totals)} hint={missingCalls(totals)} />
      {totals.reports ? <View style={styles.details}><TokenBreakdown totals={totals} /></View> : null}
    </Section>
    {providers.filter(provider => hasUsage(provider.periods?.[period])).map(provider =>
      <Section key={provider.route} label={provider.name}>
        {provider.accounts?.filter(account => hasUsage(account.periods[period])).map(account =>
          <View key={JSON.stringify([account.attribution, account.accountId])} style={styles.details}>
            <UsageNote>{account.attribution === 'unknown' ? t('Unknown account') : account.name ?? account.accountId ?? t('On this computer')} · {tokenText(account.periods[period])}</UsageNote>
            {account.models.filter(model => hasUsage(model.periods[period])).map(model =>
              <UsageNote key={model.model ?? ''}>{model.model ?? t('Unknown model')} · {tokenText(model.periods[period])}</UsageNote>)}
          </View>)}
      </Section>)}
    {history?.some(hasUsage) ? <Section label={t('Last 7 days')}>
      <Row label={t('Daily usage (UTC)')} expanded={expanded} onPress={() => setExpanded(!expanded)} />
      {expanded ? history.map(day => <Row key={day.date} label={day.date} value={tokenText(day)} />) : null}
    </Section> : null}
  </>
}

function LocalAgentUsagePanel({ online, canRead, botId, openAll }: {
  online: boolean; canRead: boolean; botId?: string; openAll?: () => void
}) {
  const { call } = useTeam()
  const { p } = useTheme()
  const focused = useIsFocused()
  const [view, setView] = useState<LocalAgentUsageView | null>(null)
  const [period, setPeriod] = useState<UsagePeriod>('week')
  const [route, setRoute] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [unsupported, setUnsupported] = useState(false)
  const request = useRef(0)
  const refresh = useCallback(async (refreshHistory = false) => {
    const ticket = ++request.current
    setLoading(true)
    setError(false)
    try {
      const deadline = Date.now() + 60_000
      while (ticket === request.current) {
        const value = await call(LOCAL_AGENT_USAGE, { botId, refreshHistory }) as LocalAgentUsageView
        if (ticket !== request.current) break
        const matches = matchesUsageScope(value, botId)
        setUnsupported(!matches)
        setView(matches ? value : null)
        if (!matches) break
        if (!refreshHistory || !value.historyScanning || Date.now() >= deadline) break
        await new Promise(resolve => setTimeout(resolve, 700))
      }
    } catch {
      if (ticket === request.current) setError(true)
    } finally {
      if (ticket === request.current) setLoading(false)
    }
  }, [call, botId])
  useEffect(() => {
    if (focused && online && canRead) void refresh()
    else setLoading(false)
    return () => { request.current++ }
  }, [focused, online, canRead, refresh])
  const agents = useMemo(() => sortAgents(view?.providers ?? [], period), [view, period])
  const agent = view?.agent
  const totals = view?.totals[period]
  const canRefresh = online && canRead && !loading
  return <ScrollView contentContainerStyle={styles.scroll}>
    {botId && agent && view ? <Section label={[agent.name, agent.accountName ?? agent.accountId ?? t('On this computer')].join(' · ')}>
      <View style={styles.details}>
        {agent.quotaSupported && quotaKind(agent.route) ? <>
          <OfficialQuota key={JSON.stringify([agent.route, agent.accountId])} route={agent.route} id={agent.accountId} available={agent.available} asOf={view.asOf} />
          <UsageNote>{t('Quota is shared by all Bots using this account.')}</UsageNote>
        </> : <UsageNote>{t('Provider quota unavailable for this agent')}</UsageNote>}
      </View>
    </Section> : null}
    <View style={styles.toolbar}>
      <View style={[styles.periods, { backgroundColor: p.hover }]} accessibilityRole="radiogroup">
        {periods.map(key => <Pressable key={key} accessibilityRole="radio" accessibilityState={{ checked: key === period }}
          onPress={() => setPeriod(key)} style={[styles.period, key === period && { backgroundColor: p.card }]}>
          <Text style={[typeScale.small, { color: key === period ? p.ink : p.ink2, textAlign: 'center' }]}>{t(usagePeriods[key])}</Text>
        </Pressable>)}
      </View>
      {loading ? <ActivityIndicator color={p.accent} /> : null}
      <Pressable accessibilityRole="button" disabled={!canRefresh} onPress={() => void refresh(true)} style={styles.refresh}>
        <Text style={[typeScale.small, { color: canRefresh ? p.accent : p.ink3 }]}>{t('Refresh usage')}</Text>
      </Pressable>
    </View>
    <View style={styles.notice}>
      {!online ? <UsageNote>{t('Connect to the computer to refresh usage.')}</UsageNote> : null}
      {unsupported ? <UsageNote>{t('Update Godbot on this computer to see local agent usage.')}</UsageNote> : null}
      {error ? <UsageNote>{t('Could not load local agent usage.')}</UsageNote> : null}
      {view?.historyScanning ? <UsageNote>{t('Session history is still being indexed.')}</UsageNote> : null}
      {view?.ledgerStatus === 'unavailable' ? <UsageNote>{t('Some usage records are unavailable.')}</UsageNote> : null}
      {view?.asOf ? <UsageNote>{t('Usage updated {time}', { time: localDate(view.asOf) })}</UsageNote> : null}
    </View>
    {view && botId !== undefined ? <BotBreakdown view={view} period={period} /> : view ? <>
      <Section label={t('All local agents')}>
        <Row label={t('Godbot session tokens')} value={tokenText(totals)} hint={missingCalls(totals)} />
      </Section>
      {agents.length > 0 ? <Section label={t('Local agents')}>
        {agents.map(agent => {
          const active = route === agent.route
          const interval = agent.periods?.[period]
          const status = agent.archived ? t('Historical usage') : !agent.available ? t('CLI not detected') : ''
          const hint = [status, agent.available && agent.quotaSupported && quotaKind(agent.route) ? t('Provider quota') : undefined, interval?.reports ? missingCalls(interval) : undefined].filter(Boolean).join(' · ')
          return <View key={agent.route}>
            <Row label={agent.name} value={tokenText(interval)} hint={hint} expanded={active}
              onPress={() => setRoute(active ? '' : agent.route)} />
            {active ? <AgentDetails agent={agent} period={period} asOf={view.asOf} online={online} /> : null}
          </View>
        })}
      </Section> : null}
    </> : null}
    {openAll ? <Section label={t('Team')}><Row label={t('All local agents')} onPress={openAll} /></Section> : null}
  </ScrollView>
}

export function LocalUsageContent({ botId, openAll }: { botId?: string; openAll?: () => void }) {
  const { online, hello, computer } = useTeam()
  const canRead = DEMO || hello?.capabilities.includes(LOCAL_AGENT_USAGE) === true
  return hello && !canRead
    ? <View style={styles.notice}><UsageNote>{t('Update Godbot on this computer to see local agent usage.')}</UsageNote></View>
    : <LocalAgentUsagePanel key={JSON.stringify([computer?.hostDeviceId, hello?.boot, botId])} online={online} canRead={canRead} botId={botId} openAll={openAll} />
}

export function LocalAgentUsage({ navigation }: { navigation: { goBack: () => void } }) {
  return <Screen>
    <Back title={t('Local agent usage')} onBack={navigation.goBack} />
    <LocalUsageContent />
  </Screen>
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 40 },
  toolbar: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginHorizontal: 14, marginTop: 10 },
  periods: { flexDirection: 'row', padding: 2, borderRadius: 9, flexGrow: 1 },
  period: { flex: 1, minHeight: 36, paddingHorizontal: 5, paddingVertical: 4, alignItems: 'center', justifyContent: 'center', borderRadius: 7 },
  refresh: { minHeight: 44, justifyContent: 'center' },
  notice: { paddingHorizontal: 18, marginTop: 8, gap: 4 },
  parts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  details: { paddingHorizontal: 16, paddingVertical: 10, gap: 12 },
  account: { gap: 4 },
  quota: { gap: 6 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 8 },
  bar: { height: 6, borderRadius: 3 },
})
