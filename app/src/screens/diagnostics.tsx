// Modified for Godbot. See NOTICE.
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Alert, AppState, ScrollView, Text, View } from 'react-native'
import * as Clipboard from 'expo-clipboard'
import { doctorError, doctorSummary, doctorText, matchLabel, sessionPage, sessionText } from '../../godbot/shared/doctor.js'
import { useTeam } from '../team/context.tsx'
import { doctorCapability, type PhoneReport } from '../team/doctor.ts'
import { linkManager } from '../team/link.ts'
import { phoneSharing, readPhoneReport } from '../team/phone-doctor.ts'
import { t } from '../ui/i18n.ts'
import { MONO, type as typeScale, useTheme } from '../ui/tokens.ts'
import { Back, LabeledInput, Row, Screen, Section, HostLog } from './settings-pages.tsx'

interface Match { target: string; workspace: string; before?: string }
interface Answer { matches?: Match[]; report?: PhoneReport; error?: string; elapsedMs?: number }

function Evidence({ text }: { text: string }) {
  const { p } = useTheme()
  const [note, setNote] = useState('')
  useEffect(() => { setNote('') }, [text])
  return <View>
    <Text selectable style={[typeScale.small, { fontFamily: MONO, padding: 14, color: p.ink2 }]}>{text}</Text>
    <Row label={note || t('Copy report')} onPress={() => {
      void Clipboard.setStringAsync(text).then(ok => setNote(t(ok ? 'Copied' : 'Could not copy')), () => setNote(t('Could not copy')))
    }} />
  </View>
}

function OnDevice({ localOnly }: { localOnly: boolean }) {
  const { online, computer, hello } = useTeam()
  const [report, setReport] = useState<PhoneReport>()
  const [error, setError] = useState('')
  const [show, setShow] = useState(localOnly)
  const [busy, setBusy] = useState(false)
  const active = useSyncExternalStore(phoneSharing.subscribe, phoneSharing.snapshot)
  const supported = online && hello?.capabilities.includes(doctorCapability)
  const refresh = () => {
    setError('')
    void readPhoneReport(30).then(setReport, () => setError(t('Could not run diagnostics. Check the connection and versions.')))
  }
  useEffect(() => {
    refresh()
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        if (active && active.expires <= Date.now()) phoneSharing.stop()
        refresh()
      }
    })
    return () => sub.remove()
  }, [online, active, computer?.hostDeviceId])
  const share = () => {
    const snap = linkManager.snapshot()
    const client = snap.client
    if (!client || !supported || snap.host !== computer?.hostDeviceId) { setError(t('Connection changed')); return }
    Alert.alert(t('Share phone diagnostics?'), t('For 10 minutes, {name} and its Bots can check Android settings, link statistics and error codes. No screen, chat text or raw logs. Disconnecting ends sharing.', { name: computer?.name || t('Computer') }), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Share for 10 minutes'), onPress: () => {
        setError(''); setBusy(true)
        void phoneSharing.start(client).catch(() => setError(t('Connection changed'))).finally(() => setBusy(false))
      } },
    ])
  }
  return <Section label={t('This phone')}>
    <Row label={report ? doctorSummary(report, t) : t('Checking…')} value={report?.version} expanded={show} onPress={() => { if (!show) refresh(); setShow(!show) }} />
    <Row label={t('Run phone checks')} hint={t('Works offline. Copy this report to a Bot if the link is down.')} onPress={() => { refresh(); setShow(true) }} />
    {show && report && <Evidence text={doctorText(report, t)} />}
    {active ? <Row label={t('Stop sharing diagnostics')} value={'Android · ' + active.target.slice(-6)}
      hint={t('Shared until {time}', { time: new Date(active.expires).toLocaleTimeString() })} onPress={() => phoneSharing.stop()} />
      : !localOnly && <Row label={busy ? t('Connecting…') : t('Share for 10 minutes')} hint={!online ? t('Connect to a computer to share.')
        : !supported ? t('Update Godbot on the other computer to use diagnostics.') : computer?.name}
        onPress={supported && !busy ? share : undefined} />}
    {!!error && <Row label={error} />}
  </Section>
}

function RemoteChecks({ initial }: { initial: string }) {
  const { p } = useTheme()
  const { online, hello, call, computer } = useTeam()
  const [id, setId] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Answer | null>(null)
  const supported = online && hello?.capabilities.includes(doctorCapability)
  const run = async (session: boolean, match?: Match, before?: string) => {
    if (!supported || busy || (session && !id.trim())) return
    setBusy(true); setResult(null)
    const start = linkManager.snapshot().client
    try {
      const v = await call('godbot-doctor', session ? sessionPage(match, id.trim(), before) : { target: 'local', limit: 20 })
      if (start === linkManager.snapshot().client) setResult(v as Answer)
    } catch { setResult({ error: 'UNREACHABLE' }) }
    finally { setBusy(false) }
  }
  const row = result?.matches?.length === 1 ? result.matches[0] : undefined
  return <Section label={t('Session diagnostics')}>
    <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
      <LabeledInput value={id} label={t('Godbot session ID')} accessibilityLabel={t('Godbot session ID')}
        autoCapitalize="none" autoCorrect={false} maxLength={200} editable={!busy} placeholderTextColor={p.ink3}
        onChangeText={text => { setId(text); setResult(null) }} onSubmitEditing={() => { void run(true) }} returnKeyType="search"
        multiline submitBehavior="submit" style={[typeScale.small, { fontFamily: MONO, color: p.ink, paddingVertical: 6 }]} />
    </View>
    <Row label={busy ? t('Checking…') : t('Find session')} hint={!online ? t('Connect to a computer to search.')
      : !supported ? t('Update Godbot on the other computer to use diagnostics.')
        : computer?.mobileHostDeviceId ? t('Search this mobile workbench.') : t('Search authorized workbenches by the exact ID.')}
      onPress={supported && !busy && id.trim() ? () => { void run(true) } : undefined} />
    {supported && <Row label={t('Run computer checks')} value={computer?.name} onPress={busy ? undefined : () => { void run(false) }} />}
    {result && <Evidence text={result.report ? doctorSummary(result.report, t) + '\n' + doctorText(result.report, t)
      : result.error ? doctorError(result.error, t) : sessionText(result, t)} />}
    {result?.matches && result.matches.length > 1 && <View>{result.matches.map(m =>
      <Row key={m.target + m.workspace} label={matchLabel(m, t)} onPress={() => { void run(true, m) }} />)}</View>}
    {row?.before && <Row label={t('Earlier entries')} onPress={() => { void run(true, row, row.before) }} />}
  </Section>
}

export function Diagnostics({ navigation, route, localOnly = false }: { navigation: { goBack(): void }; route?: { params?: { sessionId?: string } }; localOnly?: boolean }) {
  const { computer } = useTeam()
  return <Screen>
    <Back title={t('Diagnostics')} onBack={() => navigation.goBack()} />
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 44 }}>
      {!localOnly && <RemoteChecks key={computer?.hostDeviceId} initial={route?.params?.sessionId || ''} />}
      <OnDevice key={'local-' + computer?.hostDeviceId} localOnly={localOnly} />
      {!localOnly && !computer?.mobileHostDeviceId && <HostLog key={'log-' + computer?.hostDeviceId} />}
    </ScrollView>
  </Screen>
}
