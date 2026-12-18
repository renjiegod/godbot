import { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, AppState, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { GodbotNative, type PhoneDisplayResult } from '../../modules/godbot-native/index.ts'
import { useTeam } from '../team/context.tsx'
import { clearPhoneRecords, phoneInfo, phoneRecords, startPhoneSession, usePhoneSession, type PhoneRecord } from '../team/phone-session.ts'
import type { PhoneInfo } from '../team/phone-control.ts'
import { t } from '../ui/i18n.ts'
import { type as fonts, useTheme } from '../ui/tokens.ts'
import { BackRow, Row, Screen, Section } from './manage.tsx'

const accessNotice = 'The paired Bot can read text and operate the apps you choose during a session. Screen content may reach its model provider and conversation history. Avoid sensitive apps. Pause or stop at any time with the floating bar.'
const operations: Record<string, string> = {
  open: 'Open app',
  screen: 'Read screen',
  screenshot: 'Capture app window',
  tap: 'Tap control',
  type: 'Enter text',
  swipe: 'Swipe',
  back: 'Go back',
  handoff: 'User takeover',
}
const level = (mode: string) => t(mode === 'control' ? 'Allow control' : 'View only')

export function PhoneControl({ route, navigation }: any) {
  const { computer, hello, online } = useTeam()
  const { p } = useTheme()
  const host = computer?.hostDeviceId ?? ''
  const focused = useIsFocused()
  const supported = hello?.capabilities.includes('phone-control-v1')
  const { session, reason, change } = usePhoneSession()
  const [state, setState] = useState(() => GodbotNative?.phoneControlStatus())
  const [apps, setApps] = useState<Array<{ package: string; name: string }>>([])
  const [records, setRecords] = useState<PhoneRecord[]>([])
  const [info, setInfo] = useState<PhoneInfo>()
  const [botId, setBot] = useState<string>(route.params?.botId ?? '')
  const [selected, select] = useState<string[]>([])
  const [query, search] = useState('')
  const [control, setControl] = useState(false)
  const [visual, setVisual] = useState(false)
  const [busy, setBusy] = useState(false)
  const [probe, setProbe] = useState<PhoneDisplayResult>()
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now)
  const generation = useRef(0)
  const bot = info?.bots.find(row => row.botId === botId)
  const mode = control && bot?.mode === 'control' ? 'control' : 'view'
  const visible = apps.filter(item => !query || (item.package + ' ' + item.name).toLowerCase().includes(query.trim().toLowerCase()))
  const refresh = useCallback(() => {
    const gen = ++generation.current
    const status = GodbotNative?.phoneControlStatus()
    setState(status)
    if (!online || !supported || !host) { setInfo(undefined); return }
    void phoneInfo(host).then(next => {
      if (generation.current !== gen) return
      setInfo(next)
      setError('')
    }).catch(err => { if (generation.current === gen) { setInfo(undefined); setError(err.message) } })
    if (status?.enabled && GodbotNative) void GodbotNative.phoneApplications().then(next => {
      if (gen === generation.current) {
        setApps(next)
        select(items => items.filter(id => next.some(app => app.package === id)))
      }
    }).catch(() => {
      if (gen !== generation.current) return
      setApps([]); select([]); setError(t('Could not list apps.'))
    })
  }, [online, supported, host])

  useEffect(() => {
    select([]); setVisual(false); setControl(false); setInfo(undefined); setProbe(undefined); setError('')
    setBot(route.params?.botId ?? '')
  }, [host, route.params?.botId])
  useEffect(() => {
    if (!focused) return
    refresh()
    const sub = AppState.addEventListener('change', next => { if (next === 'active') refresh() })
    return () => { generation.current++; sub.remove() }
  }, [refresh, focused])
  useEffect(() => {
    if (!focused || session) return
    void phoneRecords().then(setRecords)
  }, [focused, session])
  useEffect(() => {
    if (!focused || !session) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [focused, session?.grantId])

  const start = () => {
    if (!bot) return
    const scope = [computer?.name, bot.name, level(mode), visual ? t('Window images and OCR') : t('Text only'),
      apps.filter(app => selected.includes(app.package)).map(a => a.name).join(', ')].join(' · ')
    Alert.alert(t('Allow for 10 minutes?'), scope + '\n\n' + t(accessNotice), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Allow once'), onPress: () => {
        setBusy(true); setError('')
        void startPhoneSession(host, computer?.name ?? '', bot.name, { botId: bot.botId, apps: selected, mode, visual })
          .then(() => { select([]); setControl(false); setVisual(false); setNow(Date.now()) })
          .catch(err => setError(err.message)).finally(() => setBusy(false))
      } },
    ])
  }
  const clearRecords = () => Alert.alert(t('Clear phone control history?'), t('Only the grant records on this phone will be deleted.'), [
    { text: t('Cancel'), style: 'cancel' },
    { text: t('Clear history'), style: 'destructive', onPress: () => {
      void clearPhoneRecords().then(() => setRecords([])).catch(() => setError(t('Could not clear phone control history.')))
    } },
  ])
  const permission = () => Alert.alert(t('Phone control'), t(accessNotice), [
    { text: t('Cancel'), style: 'cancel' },
    { text: t('Accessibility settings'), onPress: () => {
      if (!GodbotNative?.openPhoneAccessibility()) setError(t('Open Accessibility in Android settings.'))
    } },
  ])
  const checkDisplay = () => {
    setBusy(true)
    void GodbotNative?.phoneDisplayProbe(selected).then(setProbe).catch(() => setProbe({ verified: false, reason: 'unavailable' })).finally(() => setBusy(false))
  }
  const button = (title: string, action: () => void, disabled: boolean, danger = false) =>
    <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled} onPress={action}
      style={{ borderRadius: 15, alignItems: 'center', padding: 15, marginTop: 16, opacity: disabled ? 0.45 : 1, backgroundColor: danger ? p.danger : p.accent }}>
      <Text style={[fonts.rowName, { color: danger ? '#fff' : p.accentInk }]}>{title}</Text>
    </Pressable>
  const switchFor = (label: string, value: boolean, onChange: (v: boolean) => void) =>
    <Switch accessibilityLabel={label} disabled={busy} value={value} onValueChange={onChange} trackColor={{ false: p.line2, true: p.accent }} thumbColor={p.knob} />
  const title = t('Phone control')
  return <Screen title={title}>
    <BackRow title={title} onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 64 }} keyboardShouldPersistTaps="handled">
      {session ? <>
        <Section inset={0} label={session.record.host}>
          <Row label={session.record.bot} value={level(session.record.mode)} hint={session.record.visual ? t('Window images and OCR') : t('Text only')} />
          <Row label={session.paused ? t('Paused') : session.action ? t(operations[session.action] ?? 'Phone control') : t('Waiting for instructions')}
            value={Math.max(0, Math.ceil((session.expires - now) / 1000)) + ' s'} hint={t('{count} actions completed', { count: String(session.count) })} />
        </Section>
        <Text style={[fonts.small, { color: p.ink2, marginTop: 14 }]}>{t(session.paused ? 'After resuming, send a new instruction in this Bot’s chat.' : 'Ask the Bot in its current chat. Tap the floating label to move the bar.')}</Text>
        {button(t(session.paused ? 'Resume' : 'Pause'), () => change(session.paused ? 'resume' : 'pause'), false)}
        {button(t('Stop phone control'), () => change('stop'), false, true)}
      </> : <>
        {error ? <View accessibilityRole="alert"><Text style={[fonts.small, { color: p.danger, marginTop: 16 }]}>{error}</Text></View> : null}
        {reason ? <Text style={[fonts.small, { color: p.ink2, marginTop: 12 }]}>{t('Session ended. Start a new session to reconnect.')}</Text> : null}
        <Section inset={0} label={computer?.name ?? title}>
          {!online ? <Row label={t('Not connected to the computer yet.')} /> : !supported || !state ?
            <Row label={t('Update Godbot on this computer to use phone control.')} /> : <>
              <Row label={state.name} value={t('Refresh')} hint={info?.deviceId} onPress={refresh} />
              <Row label={t('Accessibility settings')} value={t(state.enabled ? 'On' : 'Off')} onPress={permission} />
            </>}
        </Section>
        {online && info && state && supported ? <>
          <Section inset={0} label={t('Bot')}>
            {!bot && <Row label={t(computer?.mobileHostDeviceId ? 'This Bot is no longer in your mobile workbench.' : 'Choose this phone in Web → Bot details → Phone control, then refresh.')} onPress={refresh} />}
            {computer?.mobileHostDeviceId
              ? bot && <Row label={bot.name} hint={t('No access granted. Choose apps and unlock to start a session.')} />
              : info.bots.map(row => <Row key={row.botId} label={row.name} value={bot === row ? '✓' : undefined}
                hint={level(row.mode)} disabled={busy} onPress={() => { setBot(row.botId); setControl(false); setVisual(false); select([]) }} />)}
          </Section>
          {bot && state.enabled ? <>
            <Section inset={0} label={t('Access for this session')}>
              {bot.mode === 'control' ? <Row label={t('Allow control')} hint={t('Open apps, tap, type, swipe and go back.')}
                end={switchFor(t('Allow control'), control, setControl)} /> : <Row label={t('View only')} />}
              <Row label={t('Window images and OCR')} hint={t(state.visual ? 'Only the selected app window. Images may reach the model.' : 'Requires Android 14 or later.')}
                end={state.visual ? switchFor(t('Window images and OCR'), visual, setVisual) : undefined} />
            </Section>
            <Text style={[fonts.small, { marginTop: 16, color: p.ink2 }]}>{t(accessNotice)}</Text>
            {button(t('Start phone control') + ' (' + selected.length + ')', start, busy || selected.length === 0)}
            <TextInput placeholder={t('Search apps')} accessibilityLabel={t('Search apps')} value={query} onChangeText={search} autoCapitalize="none"
              placeholderTextColor={p.ink3} style={[fonts.settingsRow, { color: p.ink, marginTop: 20, padding: 12, borderColor: p.line2, borderWidth: 1, borderRadius: 12 }]} />
            <Section inset={0} label={t('Allowed apps')}>
              {visible.length === 0 ? <Row label={t('No results')} /> : visible.map(item => {
                const checked = selected.includes(item.package)
                return <Row key={item.package} label={item.name} hint={item.package}
                  end={switchFor(item.name, checked, on => {
                    setProbe(undefined)
                    if (on && selected.length >= 32) { Alert.alert(t('Choose up to 32 apps.')); return }
                    select(list => on ? [...new Set([...list, item.package])] : list.filter(id => id !== item.package))
                  })} />
              })}
            </Section>
          </> : null}
        </> : null}
        {state && state.sdk >= 34 ? <Section inset={0} label={t('Diagnostics')}>
          <Row label={t('Test a private display')} hint={t('Test a Godbot window off the main screen. No other app is launched.')} disabled={busy} onPress={checkDisplay} />
          {probe && <Row label={t(probe.verified ? (probe.viaService ? 'Verified via accessibility' : 'Verified inside Godbot only') : 'Display test unavailable')}
            hint={['ID ' + (probe.displayId ?? '–'), probe.reason, probe.released ? t('Display released') : '',
              t('Accessible windows') + ' ' + (probe.windows ?? 0), probe.checked ? t('App launch checks passed') + ' ' + probe.allowed + '/' + probe.checked : ''].filter(Boolean).join(' · ')} />}
        </Section> : null}
        {records.length > 0 && <Section inset={0} label={t('Recent grants on this phone')}>
          {records.map(r => <Row key={r.at} label={r.bot + ' · ' + r.host}
            hint={[new Date(r.at).toLocaleString(), level(r.mode), t(r.visual ? 'Window images and OCR' : 'Text only'),
              t('{count} approved apps', { count: String(r.apps) })].join(' · ')} />)}
          <Row label={t('Clear history')} disabled={busy} onPress={clearRecords} />
        </Section>}
      </>}
    </ScrollView>
  </Screen>
}
