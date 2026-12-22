import { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, BackHandler, FlatList, Modal, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { ComputerActions } from '../nav/computers.ts'
import type { SavedComputer } from '../store.ts'
import { mobileListing, type MobileBot, type MobileHostRow } from '../team/mobile-workbench.ts'
import { ActionButton, IconButton } from '../ui/buttons.tsx'
import { Diagnostics } from './diagnostics.tsx'
import { GaugeIcon, ChevronRightIcon, MonitorIcon, PairIcon, PeopleIcon, PlusIcon, RefreshIcon, SearchIcon, TransferIcon } from '../ui/icons.tsx'
import { t } from '../ui/i18n.ts'
import { Avatar, Mark } from '../ui/marks.tsx'
import { radius, type as font, useTheme } from '../ui/tokens.ts'
import { DockButton, WorkbenchDock, WorkbenchFooter, WorkbenchHeader, WorkbenchSearch, roster, selectedTile } from '../ui/workbench.tsx'

interface Props {
  recent?: { target: string; botId: string }
  rows: MobileHostRow[]
  index: Record<string, MobileBot[]>
  actions: ComputerActions
  desktop: (computer: SavedComputer) => void
  open: (target: string, botId: string, details?: boolean) => void
  create: () => void
  refresh: () => void
  refreshing: boolean
  errors: Record<string, string>
  warning: string
}

export function MobileHome({ recent, rows, index, actions, desktop, open, create, refresh, refreshing, errors, warning }: Props) {
  const { p } = useTheme()
  const insets = useSafeAreaInsets()
  const { width, fontScale } = useWindowDimensions()
  const [search, setSearch] = useState<string | null>(null)
  const [doctor, setDoctor] = useState(false)
  const [hideBots, setHideBots] = useState(false)
  const [hideComputers, setHideComputers] = useState(false)
  const searching = search !== null && rows.length > 0
  const query = searching ? search.trim() : ''
  const filtering = !!query
  const { bots, computers } = mobileListing(rows, index, query)
  const account = actions.accountDirectory
  const accountLabel = t(actions.accountName ? 'Relay account' : 'Sign in to relay account')
  const firstVisit = !rows.length && !account
  const waiting = (!rows.length && account?.devices === null && !account.error)
    || (!warning && rows.some(row => !index[row.id]))
  const hidden = rows.some(row => index[row.id]?.some(bot => bot.hidden))
  const collapsed = bots.length > 0 && hideBots && !filtering
  const empty = waiting ? <ActivityIndicator style={styles.center} color={p.accent} />
    : !filtering && hidden ? <Text style={[styles.notice, { color: p.ink2 }]}>{t('Search by name to find hidden Bots.')}</Text>
    : !filtering ? <Welcome connected={!!computers.length} actions={actions} create={create} />
    : !computers.length ? <Text accessibilityLiveRegion="polite" style={[styles.notice, { color: p.ink2 }]}>{t('No results')}</Text>
    : undefined

  useEffect(() => {
    if (!searching) return
    const back = BackHandler.addEventListener('hardwareBackPress', () => { setSearch(null); return true })
    return () => back.remove()
  }, [searching])

  return <View style={[styles.page, { backgroundColor: p.sidebar, paddingLeft: insets.left, paddingRight: insets.right }]}>
    <WorkbenchHeader subtitle={t('Mobile workbench')}>
      {!firstVisit && <IconButton label={t(refreshing ? 'Refreshing…' : 'Refresh')} disabled={refreshing} onPress={refresh}>
        {refreshing ? <ActivityIndicator color={p.accent} /> : <RefreshIcon />}
      </IconButton>}
      {rows.length > 0 && <IconButton label={t('Search')} selected={searching} onPress={() => setSearch(searching ? null : '')}>
        <SearchIcon size={16} color={searching ? p.accent : p.ink2} />
      </IconButton>}
      <IconButton label={t('Create new Bot')} onPress={create}><PlusIcon size={16} /></IconButton>
    </WorkbenchHeader>
    {searching && <WorkbenchSearch value={search} onChangeText={setSearch} placeholder={t(width < 300 * fontScale ? 'Bots, Agents, computers' : 'Search Bots, Agents or computers')} />}
    <FlatList
      key={searching ? 'search' : 'directory'}
      keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
      contentContainerStyle={styles.content}
      data={collapsed ? [] : bots}
      keyExtractor={({ row, bot }) => row.id + '/' + bot.id}
      ListHeaderComponent={<>
        {!!warning && <Text accessibilityRole="alert" style={[styles.notice, { color: p.danger }]}>{warning}</Text>}
        {!!account?.error && <Text accessibilityRole="alert" style={[styles.notice, { color: p.ink2 }]}>{t(account.error)}</Text>}
        {bots.length > 0 && <Heading title={t('My Bots')} count={bots.length} collapsed={collapsed}
          toggle={filtering ? undefined : () => setHideBots(!hideBots)} />}
      </>}
      renderItem={({ item: { row, bot } }) => <BotRow row={row} bot={bot} failed={!!errors[row.id]} open={open}
        recent={recent?.target === row.id && recent.botId === bot.id} />}
      ListEmptyComponent={collapsed ? undefined : empty}
      ListFooterComponent={computers.length ? <>
        <Heading title={t('Computer workbenches')} count={computers.length} collapsed={!filtering && hideComputers}
          toggle={filtering ? undefined : () => setHideComputers(!hideComputers)} />
        {(!hideComputers || filtering) && computers.map(row =>
          <ComputerRow key={row.id} row={row} error={errors[row.id]} onPress={() => desktop(row.computer)} />)}
      </> : undefined}
    />
    <View style={firstVisit ? { paddingBottom: insets.bottom + 8 } : undefined}>
      <WorkbenchDock>
        <DockButton label={t('File Transfer')} showLabel onPress={actions.transfers}><TransferIcon size={18} /></DockButton>
        <DockButton label={t('Remote Access')} showLabel onPress={() => actions.machines()}><MonitorIcon size={18} /></DockButton>
        <DockButton label={t('Diagnostics')} showLabel onPress={() => setDoctor(true)}><GaugeIcon size={18} /></DockButton>
      </WorkbenchDock>
      {doctor && <Modal onRequestClose={() => setDoctor(false)} animationType="slide">
        <Diagnostics localOnly navigation={{ goBack: () => setDoctor(false) }} />
      </Modal>}
    </View>
    {!firstVisit && <WorkbenchFooter end={
      <IconButton label={t('Pair a computer')} size="lg" onPress={actions.add}><PairIcon /></IconButton>
    }>
      <Pressable accessibilityRole="button" accessibilityLabel={accountLabel} accessibilityHint={actions.accountName}
        onPress={actions.account} style={({ pressed }) => [roster.hostRow, pressed && { backgroundColor: p.btnTonalActive }]}>
        <PeopleIcon size={18} />
        <Text style={[font.small, { color: p.ink, fontWeight: '500', flexShrink: 1 }]}>{accountLabel}</Text>
        <Text style={[roster.body, font.small, { color: p.ink2, textAlign: 'right' }]} numberOfLines={1}>{actions.accountName}</Text>
        <ChevronRightIcon size={14} />
      </Pressable>
    </WorkbenchFooter>}
  </View>
}

function Heading({ title, count, collapsed, toggle }: { title: string; count: number; collapsed: boolean; toggle?: () => void }) {
  const { p } = useTheme()
  return <View style={roster.sectionHeader}>
    <Pressable accessibilityRole={toggle ? 'button' : 'header'} accessibilityLabel={title} accessibilityValue={{ text: String(count) }}
      accessibilityState={toggle ? { expanded: !collapsed } : undefined} onPress={toggle} disabled={!toggle}
      style={({ pressed }) => [roster.sectionToggle, pressed && { backgroundColor: p.hover }]}>
      {toggle && <View style={{ transform: [{ rotate: collapsed ? '0deg' : '90deg' }] }}><ChevronRightIcon size={16} /></View>}
      <View style={[roster.sectionMark, { backgroundColor: p.accent }]} />
      <Text style={[font.small, { color: p.ink, fontWeight: '600', flexShrink: 1 }]}>{title}</Text>
      <Text style={[font.caption, { color: p.ink2 }]}>{count}</Text>
    </Pressable>
  </View>
}

function BotRow({ row, bot, open, failed, recent }: {
  row: MobileHostRow; bot: MobileBot; open: Props['open']; failed: boolean; recent: boolean
}) {
  const { p, dark } = useTheme()
  // Keep the native touch target mounted through release. Removing the
  // pressed row mid-gesture can swallow the first tap on the next screen.
  const details = useRef(false)
  const status = row.online === false ? t('Offline') : failed ? t('Refresh failed') : ''
  const flag = bot.hidden ? t('Hidden') : bot.pinned ? t('Pinned') : ''
  const label = [bot.name, row.name, bot.agent, status, flag, recent && t('Last opened')].filter(Boolean).join(', ')
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={!row.computer}
    accessibilityHint={t('Long press for Bot details')}
    onPressIn={() => { details.current = false }}
    onLongPress={() => { details.current = true }}
    onPressOut={() => {
      if (!details.current) return
      details.current = false
      open(row.id, bot.id, true)
    }}
    accessibilityActions={[{ name: 'longpress', label: t('Bot details') }]}
    onAccessibilityAction={event => { if (event.nativeEvent.actionName === 'longpress' && row.computer) open(row.id, bot.id, true) }}
    accessibilityState={{ disabled: !row.computer }} onPress={() => open(row.id, bot.id)}
    style={({ pressed }) => [roster.row, styles.bot, recent && selectedTile(p, dark), pressed && { backgroundColor: p.hover }]}>
    <Avatar size={36} dark={dark} ring={p.sidebar} bot={{ ...bot, avatar: { shape: bot.shape } }} />
    <View style={roster.body}>
      <View style={roster.name}>
        <Text style={[font.rowName, { color: p.ink, flexShrink: 1, fontWeight: recent ? '600' : '400' }]} numberOfLines={1}>{bot.name}</Text>
        {!!bot.agent && <Text style={[roster.engine, { color: p.tagInk, backgroundColor: p.tagBg }]} numberOfLines={1}>{bot.agent}</Text>}
      </View>
      <Text style={[font.rowPreview, { color: p.ink2 }]} numberOfLines={1} ellipsizeMode="middle">{[row.name, flag].filter(Boolean).join(' · ')}</Text>
    </View>
    {!!status && <Text style={[font.caption, { color: p.ink2 }]}>{status}</Text>}
  </Pressable>
}

function ComputerRow({ row, error, onPress }: { row: MobileHostRow; error?: string; onPress: () => void }) {
  const { p } = useTheme()
  const status = t(row.online === undefined ? 'Paired' : row.online ? 'Online' : 'Offline')
  return <Pressable accessibilityRole="button" accessibilityLabel={[row.name, t('Open the existing computer team'), error || status].join(', ')}
    onPress={onPress} style={({ pressed }) => [roster.row, pressed && { backgroundColor: p.hover }]}>
    <View style={[styles.monitor, { backgroundColor: p.btnTonal, borderColor: p.btnBorder }]}><MonitorIcon /></View>
    <View style={roster.body}>
      <Text style={[font.rowName, { color: p.ink }]} numberOfLines={1} ellipsizeMode="middle">{row.name}</Text>
      {!!error && <Text style={[font.small, { color: p.danger }]}>{error}</Text>}
    </View>
    {!error && <>
      {row.online !== undefined && <View style={[roster.hostDot, { backgroundColor: row.online ? p.green : p.ink3 }]} />}
      <Text style={[font.caption, { color: p.ink2 }]}>{status}</Text>
    </>}
    <ChevronRightIcon size={14} />
  </Pressable>
}

function Welcome({ connected, actions, create }: Pick<Props, 'actions' | 'create'> & { connected: boolean }) {
  const { p, dark } = useTheme()
  const signedIn = !!actions.accountName
  const hint = connected ? 'Choose a local Agent on a connected computer. Bots from different computers appear here together.'
    : signedIn ? 'Sign in on your computer with the same relay account, or scan its team QR code.'
    : 'Sign in with the same relay account as your computer or scan its team QR code to find Agents.'
  return <View style={[styles.welcome, !connected && styles.center]}>
    <View style={styles.characters} importantForAccessibility="no-hide-descendants">
      <Mark size={42} look={{ shape: 'star', color: 'magenta' }} dark={dark} />
      <Mark size={68} look={{ shape: 'godbot', color: 'cyan' }} dark={dark} />
      <Mark size={42} look={{ shape: 'kitty', color: 'cyan' }} dark={dark} />
    </View>
    <Text style={[font.headerTitle, styles.title, { color: p.ink }]}>{t(connected ? 'Create your first mobile Bot' : 'Connect your computer')}</Text>
    <Text style={[font.rowPreview, styles.hint, { color: p.ink2 }]}>{t(hint)}</Text>
    {connected ? <ActionButton label={t('Create new Bot')} variant="primary" onPress={create} style={styles.start}
      icon={<PlusIcon size={18} color={p.accentInk} />} /> : <>
      {!signedIn && <ActionButton label={t('Sign in to relay account')} variant="primary" style={styles.start}
        icon={<PeopleIcon size={18} color={p.accentInk} />} onPress={actions.account} />}
      <ActionButton label={t('Pair a computer')} variant={signedIn ? 'primary' : 'surface'} style={styles.start}
        icon={<PairIcon size={18} color={signedIn ? p.accentInk : p.ink} />} onPress={actions.add} />
    </>}
  </View>
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { flexGrow: 1, paddingBottom: 12 },
  center: { flexGrow: 1, justifyContent: 'center' },
  welcome: { alignSelf: 'center', width: '100%', maxWidth: 380, paddingHorizontal: 30, paddingVertical: 32, alignItems: 'center', gap: 10 },
  characters: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, marginBottom: 10 },
  title: { fontSize: 21, lineHeight: 28, textAlign: 'center' },
  hint: { textAlign: 'center', marginBottom: 12, lineHeight: 21 },
  start: { alignSelf: 'stretch', minHeight: 46 },
  bot: { borderWidth: StyleSheet.hairlineWidth, borderColor: 'transparent', borderRadius: radius.card },
  monitor: { width: 36, height: 36, borderRadius: radius.row, borderWidth: StyleSheet.hairlineWidth, alignItems: 'center', justifyContent: 'center' },
  notice: { ...font.rowPreview, marginHorizontal: 18, marginVertical: 8 },
})
