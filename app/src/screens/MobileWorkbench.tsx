import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { BackHandler, Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { lookOf } from '../../godbot/client/team-ui/characters.js'
import { Sheet, SheetHeader } from '../nav/sheet.tsx'
import type { Bot, TeamState } from '../connection.ts'
import type { ComputerActions } from '../nav/computers.ts'
import type { PhoneIdentity, SavedComputer } from '../store.ts'
import { TeamProvider, useTeam } from '../team/context.tsx'
import { errorText } from '../team/link.ts'
import { creationMemory } from '../team/local-agents.ts'
import type { BoardLink } from '../team/work-board-link.ts'
import { loadDirectory, offlineSources, saveDirectory, saveSources, type OfflineSource } from '../team/mobile-directory.ts'
import { mobileAgents, mobileRoster, verifiedCreation, type MobileBot, type MobileTarget } from '../team/mobile-workbench.ts'
import { ActionButton } from '../ui/buttons.tsx'
import { CheckIcon, MonitorIcon, PairIcon, PencilIcon } from '../ui/icons.tsx'
import { t } from '../ui/i18n.ts'
import { Avatar } from '../ui/marks.tsx'
import { type as font, useTheme } from '../ui/tokens.ts'
import { cliStatus, useDiscoveredAgents } from './local-agents.tsx'
import { BackRow, CharacterPicker, CreationMemoryChoice, PermissionPicker, Row, Screen, Section } from './manage.tsx'
import { MobileHome } from './mobile-home.tsx'
import { ModelPicker, useModelDraft } from './model-menu.tsx'

export type MobilePage =
  | { kind: 'home' }
  | { kind: 'create'; name: string; target?: string; shape?: string; color?: string }
  | { kind: 'chat'; target: string; botId: string; details?: boolean }
  | { kind: 'board'; target: string; link: BoardLink }
export interface MobileSource { computer: SavedComputer; target: MobileTarget; online?: boolean }
interface Props {
  page: MobilePage
  navigate: (next: MobilePage) => void
  sources: MobileSource[]
  identity: PhoneIdentity
  actions: ComputerActions
  desktop: (computer: SavedComputer) => void
  children: ReactNode
}
type MobileChat = Extract<MobilePage, { kind: 'chat' }>
type Index = Record<string, MobileBot[]>
type Remember = (key: string, bots: MobileBot[]) => void

function computerName(row: MobileSource, all: MobileSource[]) {
  const label = row.computer.name || t('Computer')
  return all.filter(item => item.computer.name === row.computer.name).length > 1 || !row.computer.name
    ? label + ' · ' + row.computer.hostDeviceId.slice(-8) : label
}

// A relay presence refresh can replace every device object. Pin the verified
// connection for the lifetime of this identity, including creation → chat.
function MobileConnection({ target, identity, children, remember }: {
  target: MobileTarget; identity: PhoneIdentity; children: ReactNode; remember: Remember
}) {
  const [pinned] = useState(target)
  return <TeamProvider computer={pinned} identity={identity}>
    <RosterSync target={pinned.hostDeviceId} remember={remember} />
    {children}
  </TeamProvider>
}

function RosterSync({ target, remember }: { target: string; remember: Remember }) {
  const { team, online } = useTeam()
  const previous = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (!team?.bots || !online) return
    const bots = mobileRoster(team)
    const signature = JSON.stringify(bots)
    if (signature === previous.current) return
    previous.current = signature
    remember(target, bots)
  }, [target, team, online, remember])
  return null
}

export function MobileWorkbench({ page, navigate, sources, identity, actions, desktop, children }: Props) {
  const { p } = useTheme()
  // Match the drawer's selection when returning from a chat. No transcript or
  // extra preference is stored, and a Bot ID alone cannot select another host.
  const [recent, setRecent] = useState<MobileChat>()
  useEffect(() => { if (page.kind === 'chat') setRecent(page) }, [page])
  const [index, setIndex] = useState<Index>({})
  const [warning, setWarning] = useState('')
  const account = actions.accountDirectory
  const [offline, setOffline] = useState<{ session: string; rows: OfflineSource[] }>()
  const cached = account && account.devices === null && offline?.session === account.deviceId ? offline.rows : []
  useEffect(() => {
    if (!account) return
    let live = true
    const session = account.deviceId
    if (account.devices === null) {
      void offlineSources(session).then(rows => { if (live) setOffline({ session, rows }) }).catch(() => {})
    } else {
      const rows = sources.filter(row => row.computer.relayAccount?.sessionId === session)
        .map(row => ({ id: row.target.hostDeviceId, name: computerName(row, sources) }))
      void saveSources(session, rows).catch(() => setWarning(t('Could not save the Bot list on this phone.')))
    }
    return () => { live = false }
  }, [account?.deviceId, account?.devices, sources])
  const keys = [...sources.map(row => row.target.hostDeviceId), ...cached.map(row => row.id)].join(',')
  const active = page.kind === 'home' ? undefined : sources.find(item => item.target.hostDeviceId === page.target)
  const home = () => navigate({ kind: 'home' })
  useEffect(() => {
    let live = true
    for (const id of keys.split(',').filter(Boolean)) {
      void loadDirectory(id).then(rows => {
        if (live) setIndex(old => old[id] ? old : { ...old, [id]: rows })
      }).catch(() => { if (live) setWarning(t('Could not load the saved Bot list. Refresh to try again.')) })
    }
    return () => { live = false }
  }, [keys])
  const remember = useCallback<Remember>((id, rows) => {
    setIndex(old => ({ ...old, [id]: rows }))
    void saveDirectory(id, rows).catch(() => setWarning(t('Could not save the Bot list on this phone.')))
  }, [])
  useEffect(() => {
    if (page.kind === 'home' || (page.kind !== 'create' && active)) return
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { home(); return true })
    return () => sub.remove()
  }, [page.kind, !!active])
  if (page.kind === 'home') return <Home recent={recent} sources={sources} cached={cached} index={index} actions={actions}
    navigate={navigate} warning={warning} desktop={desktop} identity={identity} remember={remember} />
  const content = page.kind === 'create'
    ? <Create page={page} navigate={navigate} sources={sources} active={active} actions={actions} remember={remember} />
    : active ? children : <Screen title={t('Mobile workbench')}>
      <BackRow title={t('Mobile workbench')} onBack={home} />
      <Text style={[styles.note, { color: p.ink2 }]}>{t('This computer is no longer available. Check your pairing or relay account.')}</Text>
    </Screen>
  return active ? <MobileConnection key={active.target.hostDeviceId} target={active.target} identity={identity} remember={remember}>
    {content}
  </MobileConnection> : content
}

// The relay accepts one connection per phone identity. Refresh workspaces
// sequentially and keep the last verified local list on any failure.
function RefreshOne({ done }: { done: (error?: string) => void }) {
  const { online, team, error } = useTeam()
  useEffect(() => {
    if (error || (online && team?.bots)) { done(error ?? undefined); return }
    const timer = setTimeout(() => done(t('Connection timed out')), 15_000)
    return () => clearTimeout(timer)
  }, [online, !!team?.bots, error, done])
  return null
}

function Home({ recent, sources, cached, index, actions, navigate, desktop, identity, remember, warning }:
  Pick<Props, 'sources' | 'actions' | 'navigate' | 'desktop' | 'identity'> & { recent?: MobileChat; index: Index; remember: Remember; warning: string; cached: OfflineSource[] }) {
  const [queue, setQueue] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const rows = [
    ...sources.map(source => ({ id: source.target.hostDeviceId, name: computerName(source, sources), online: source.online, computer: source.computer })),
    ...cached.map(row => ({ ...row, online: false })),
  ]
  const current = queue[0]
  const syncing = sources.find(row => row.target.hostDeviceId === current)
  const done = useCallback((error?: string) => {
    setQueue(rest => rest[0] === current ? rest.slice(1) : rest)
    if (error) setErrors(previous => ({ ...previous, [current]: error }))
  }, [current])
  useEffect(() => { if (current && !syncing) done() }, [current, !!syncing, done])
  const create = () => navigate({ kind: 'create', name: '', target: sources.length === 1 ? sources[0].target.hostDeviceId : undefined })
  return <>
    <MobileHome recent={recent} rows={rows} index={index} actions={actions} desktop={desktop} create={create}
      open={(target, botId, details) => navigate({ kind: 'chat', target, botId, details })}
      errors={errors} warning={warning} refreshing={queue.length > 0 || !!actions.accountDirectory?.busy}
      refresh={() => {
        setErrors({})
        setQueue(sources.map(row => row.target.hostDeviceId))
        actions.accountDirectory?.onRefresh?.()
      }} />
    {syncing && <MobileConnection key={current} target={syncing.target} identity={identity} remember={remember}>
      <RefreshOne done={done} />
    </MobileConnection>}
  </>
}

function Connections({ actions }: { actions: ComputerActions }) {
  return <Section label={t('Connections')}>
    <Row label={t(actions.accountName ? 'Relay account' : 'Sign in to relay account')} value={actions.accountName} onPress={actions.account} />
    <Row label={t('Pair a computer')} hint={t('Scan a team QR code or paste a pairing link.')} onPress={actions.add} />
    <Row label={t('Remote Access')} onPress={() => actions.machines()} />
  </Section>
}

function Choice({ label, hint, selected, disabled, onPress, icon }: {
  label: string; hint: string; icon?: ReactNode; selected: boolean; disabled: boolean; onPress: () => void
}) {
  const { p } = useTheme()
  return <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected, disabled }} disabled={disabled}
    accessibilityLabel={[label, hint, selected ? t('Selected') : ''].filter(Boolean).join(', ')}
    onPress={onPress} style={({ pressed }) => [styles.choice, {
      backgroundColor: selected ? p.conversationUser : pressed ? p.hover : p.card,
    }]}>
    {icon}
    <View style={{ flex: 1, gap: 2 }}>
      <Text style={[font.settingsRow, { color: disabled ? p.ink2 : p.ink, fontWeight: selected ? '600' : '400' }]}>{label}</Text>
      <Text style={[font.small, { color: p.ink2 }]}>{hint}</Text>
    </View>
    <View style={{ height: 22, width: 22, borderRadius: 11, borderWidth: 1.5, borderColor: selected ? p.accent : p.line2,
      backgroundColor: selected ? p.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
      {selected && <CheckIcon size={15} color={p.accentInk} />}
    </View>
  </Pressable>
}

function Create({ page, navigate, sources, active, actions, remember }: Pick<Props, 'navigate' | 'sources' | 'actions'> &
  { page: Extract<MobilePage, {kind:'create'}>; active?: MobileSource; remember: Remember }) {
  const { p, dark } = useTheme()
  const { team, online, error, call } = useTeam()
  const { agents, available, error: discoveryError, loading, reload } = useDiscoveredAgents(!!active)
  const [editingLook, setEditingLook] = useState(false)
  const [model, pick] = useState('')
  const { draft, reset } = useModelDraft()
  const [acceptedRoute, setAcceptedRoute] = useState<string>()
  const [permission, setPermission] = useState('workspace-write')
  const permissions = team?.permissions?.options ?? []
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  const request = useRef(false)
  const mounted = useRef(true)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  const options = mobileAgents(agents)
  const selected = options.find(agent => model.startsWith(agent.route + '/') && agent.signedIn !== false)
  const memory = creationMemory(selected?.route ?? '', options, acceptedRoute)
  const name = page.name.trim()
  const look = lookOf({ id: name || 'mobile', avatar: { shape: page.shape }, color: page.color })
  const clash = team?.bots?.some(bot => bot.name.toLowerCase() === name.toLowerCase())
  const valid = !!name && !/[@\n\t\r]/.test(name)
  const canCreate = active && online && team && !team.readOnly && selected && permissions.some(item => item.value === permission) && valid && !clash && !busy && !discoveryError && !!memory.payload
  const create = async () => {
    if (!active || !canCreate || request.current) return
    request.current = true
    Keyboard.dismiss()
    setFailure(''); setBusy(true)
    try {
      const created = await call('create-bot', {
        ...memory.payload,
        name, model, permission, avatar: { shape: look.shape }, color: look.color,
        ...(draft.effort ? { effort: draft.effort } : {}),
        ...(Object.keys(draft.modelOptions ?? {}).length ? { modelOptions: draft.modelOptions } : {}),
      }) as Bot
      if (!mounted.current) return
      const verified = await call('state', { avatars: 'ref', sessionOrder: true }) as TeamState
      if (!mounted.current) return
      if (!verifiedCreation(created, verified, name, model, permission)) throw new Error(t('Could not confirm creation. Refresh your Bot list before trying again.'))
      remember(active.target.hostDeviceId, mobileRoster(verified))
      navigate({ kind: 'chat', target: active.target.hostDeviceId, botId: created.id })
    } catch (err) {
      if (mounted.current) setFailure(errorText(err))
    } finally {
      request.current = false
      if (mounted.current) setBusy(false)
    }
  }
  return <Sheet>
    <SheetHeader title={t('Create new Bot')} left={{ label: t('Cancel'), onPress: () => navigate({ kind: 'home' }) }}
      right={{ label: t(busy ? 'Creating…' : 'Create'), disabled: !canCreate, strong: true, onPress: () => void create() }} />
    {!!failure && <Text accessibilityRole="alert" style={[styles.note, { color: p.danger }]}>{failure}</Text>}
    <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" contentContainerStyle={{ paddingBottom: 64 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('Appearance')} accessibilityState={{ expanded: editingLook }}
        disabled={busy} onPress={() => { Keyboard.dismiss(); setEditingLook(!editingLook) }} style={styles.preview}>
        <Avatar size={72} dark={dark} ring={p.main} bot={{ name, id: name || 'mobile', avatar: { shape: look.shape }, color: look.color }} />
        <View style={[styles.edit, { backgroundColor: p.card, borderColor: p.line }]}>
          <PencilIcon size={14} color={p.accent} />
        </View>
      </Pressable>
      {editingLook && !busy && <CharacterPicker shape={look.shape} color={look.color}
        setShape={shape => navigate({ ...page, shape })} setColor={color => navigate({ ...page, color })} />}
      <Section label={t('Name')}>
        <TextInput accessibilityLabel={t('Bot name')} style={[font.settingsRow, { paddingHorizontal: 16, minHeight: 48, color: p.ink }]}
          value={page.name} maxLength={40} autoCapitalize="none" editable={!busy} placeholder={t('Bot name')} placeholderTextColor={p.ink3}
          onChangeText={value => navigate({ ...page, name: value })} />
        {clash || (name && !valid) ? <Text style={[styles.note, { color: p.danger }]}>{t(clash ? 'Another Bot has this name.' : 'Choose a name without @ or line breaks.')}</Text> : null}
      </Section>
      {sources.length === 0 ? <>
        <Text style={[styles.note, { color: p.ink2 }]}>{t('Sign in with the same relay account as your computer or scan its team QR code to find Agents.')}</Text>
        <Connections actions={actions} />
      </> : <>
        <Section label={t('Run on')}>
          {sources.map(source => <Choice key={source.target.hostDeviceId} label={computerName(source, sources)} icon={<MonitorIcon color={source === active ? p.accent : p.ink2} />}
            hint={[source.computer.relayAccount ? t('Relay account') : t('Paired'), source.online === false ? t('Offline') : ''].filter(Boolean).join(' · ')}
            selected={source === active}
            disabled={busy} onPress={() => { Keyboard.dismiss(); navigate({ ...page, target: source.target.hostDeviceId }) }} />)}
        </Section>
        <Section label={t('Local agents')}>
          {!active ? <Row label={t('Choose a computer to see its local Agents.')} /> :
            !online || error ? <Row label={error ?? t('Connecting…')} /> :
            discoveryError ? <Row label={t('Try again')} hint={discoveryError} onPress={reload} /> :
            loading ? <Row label={t('Looking for agent CLIs…')} /> :
            !options.length ? <Row label={t(available === false ? 'This computer does not report local agents.' : 'No agent CLIs found')} value={t('Retry')} onPress={reload} /> :
            options.map(agent => <Choice key={agent.route} label={agent.name}
              hint={[agent.version, cliStatus(agent)].filter(Boolean).join(' · ')}
              selected={selected === agent} disabled={busy || agent.signedIn === false}
              onPress={() => { Keyboard.dismiss(); reset(); setPermission('workspace-write'); setAcceptedRoute(undefined); setFailure(''); pick(agent.route + '/default') }} />)}
        </Section>
        {online && options.some(agent => agent.signedIn === false) && <Row label={t('Sign in on the computer, then refresh.')}
          value={t('Refresh')} onPress={reload} />}
        {selected && online ? <View style={{ paddingHorizontal: 14, marginTop: 16 }}>
          <Text style={[font.caption, { color: p.ink2, marginBottom: 6 }]}>{t('Model')}</Text>
          <ModelPicker key={selected.route} current={model} agentRoute={selected.route} draft={draft}
            onPick={ref => { reset(); pick(ref) }} />
          <Text style={[font.caption, { color: p.ink2, marginTop: 14, marginBottom: 6 }]}>{t('Computer permissions')}</Text>
          {permissions.length ? <PermissionPicker options={permissions} saved={permission} repick={false} disabled={busy}
            onPick={setPermission} /> : <Text style={[font.small, { color: p.danger }]}>{t('This computer did not report its permissions.')}</Text>}
          {permission === 'danger-full-access' && <Text style={[font.small, { color: p.danger, marginTop: 8 }]}>
            {t('Full access lets this Agent change files outside the workspace without asking.')}
          </Text>}
        </View> : null}
        {selected && memory.required && <CreationMemoryChoice busy={busy} on={!!memory.payload}
          onChange={on => setAcceptedRoute(on ? selected.route : undefined)} />}
        {team?.readOnly ? <Text accessibilityRole="alert" style={[styles.note, { color: p.danger }]}>{team.readOnly}</Text> : null}
        <Text style={[styles.note, { color: p.ink2 }]}>{t('Chat history and files stay on the selected computer, separate from its team. Phone control requires your permission each time.')}</Text>
        <ActionButton label={t('Pair another computer')} icon={<PairIcon size={18} />} variant="ghost"
          style={{ marginTop: 10 }} disabled={busy} onPress={actions.add} />
      </>}
    </ScrollView>
  </Sheet>
}

const styles = StyleSheet.create({
  preview: { alignSelf: 'center', marginTop: 8 },
  edit: { position: 'absolute', right: -3, bottom: 0, borderWidth: StyleSheet.hairlineWidth, borderRadius: 13, width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  note: { marginHorizontal: 18, marginTop: 12, fontSize: 14, lineHeight: 20 },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 16, minHeight: 56 },
})
