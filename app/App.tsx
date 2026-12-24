import 'react-native-gesture-handler'
import { StatusBar } from 'expo-status-bar'
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Linking, Modal, Text, useColorScheme, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { DefaultTheme, NavigationContainer, StackActions, useNavigationContainerRef, type NavigationState } from '@react-navigation/native'
import { setLang, t } from './src/ui/i18n.ts'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { loadComputer, loadIdentity, listComputers, onPrefsChange, readPrefs, writePrefs, selectAccountComputer, setActiveComputer, type PhoneIdentity, type SavedComputer } from './src/store.ts'
import { ComputersCtx, type ComputerActions } from './src/nav/computers.ts'
import { errorText } from './src/team/link.ts'
import { isPairingLink } from './src/team/pairing-link.ts'
import { parseBoardLink, type BoardLink } from './src/team/work-board-link.ts'
import { pauseKeepAlive, syncKeepAlive } from './src/team/keepalive.ts'
import { loadSeen } from './src/team/seen.ts'
import { DEMO, DemoProvider, TeamProvider, useTeam } from './src/team/context.tsx'
import { ErrorBoundary } from './src/ui/error-boundary.tsx'
import { palette, ThemeContext, useTheme } from './src/ui/tokens.ts'
import { MobileWorkbench, type MobilePage, type MobileSource } from './src/screens/MobileWorkbench.tsx'
import { mobileTarget } from './src/team/mobile-workbench.ts'
import { Pair } from './src/screens/Pair.tsx'
import { RelayAccount } from './src/screens/RelayAccount.tsx'
import { FileTransfer } from './src/screens/FileTransfer.tsx'
import ShellB from './src/nav/ShellB.tsx'
import { RemoteComputers } from './src/machine/Computers.tsx'
import { type SavedMachine } from './src/machine/model.ts'
import { accountComputer, accountDeviceRow, accountMachines, DEFAULT_RELAY, type AccountDeviceRow } from './src/team/relay-account.ts'
import { useRelayAccount } from './src/team/use-relay-account.ts'
import { pruneExpiredTransferCache } from './src/team/transfers.ts'

// Colors follow the computer's prefs plus the phone's light/dark mode. The
// local appearance pref overrides the system scheme.
function useDark(): boolean {
  const system = useColorScheme() === 'dark'
  const [override, setOverride] = useState<string | null>(null)
  useEffect(() => {
    void readPrefs().then(prefs => setOverride(prefs.theme ?? 'system'))
    return onPrefsChange(() => void readPrefs().then(prefs => setOverride(prefs.theme ?? 'system')))
  }, [])
  return override === 'dark' || (override !== 'light' && system)
}

// The phone's language pref; undefined until read, so the first frame is not in the wrong language.
function useLang(): string | undefined {
  const [lang, setLangState] = useState<string | undefined>(undefined)
  useEffect(() => {
    const apply = (prefs: Record<string, string>) => {
      const next = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'system'
      setLang(next)
      setLangState(next)
    }
    void readPrefs().then(apply)
    return onPrefsChange(() => void readPrefs().then(apply))
  }, [])
  return lang
}

function ThemeProvider({ children, appearance }: { children: React.ReactNode; appearance?: {theme?: string; accent?: string} }) {
  const dark = useDark()
  const { team } = useTeam()
  const value = useMemo(() => ({ dark, p: palette(dark, appearance?.theme ?? team?.prefs?.theme, appearance?.accent ?? team?.prefs?.accent) }), [dark, appearance?.theme, appearance?.accent, team?.prefs?.theme, team?.prefs?.accent])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// The navigator lives inside the palette provider so its container theme can
// follow the computer's theme instead of flashing the default white.
function ThemedShell({ lang }: { lang?: string }) {
  const dark = useDark()
  // A language change re-mounts the navigator so every screen reads the new
  // strings; the saved navigation state keeps the user where they were.
  const navState = useRef<NavigationState | undefined>(undefined)
  const { team, computer } = useTeam()
  const navigation = useNavigationContainerRef()
  const { boardLink: link, consumeBoardLink } = useContext(ComputersCtx)
  const handled = useRef<BoardLink | null>(null)
  const openComment = useCallback(() => {
    if (!link || handled.current === link || !navigation.isReady()) return
    handled.current = link
    consumeBoardLink?.()
    if (link.host !== computer?.hostDeviceId) {
      Alert.alert(t('Work board'), t('This link belongs to another paired computer.'))
      return
    }
    navigation.dispatch(StackActions.push('WorkBoard', 'viewId' in link ? { viewId: link.viewId } : { id: link.id, comment: link.comment }))
  }, [computer?.hostDeviceId, navigation, link, consumeBoardLink])
  useEffect(openComment, [openComment])
  const value = useMemo(() => ({ dark, p: palette(dark, team?.prefs?.theme, team?.prefs?.accent) }), [dark, team?.prefs?.theme, team?.prefs?.accent])
  const navTheme = useMemo(() => ({
    dark,
    colors: {
      primary: value.p.accent,
      background: value.p.main,
      card: value.p.sidebar,
      text: value.p.ink,
      border: value.p.line,
      notification: value.p.accent,
    },
    fonts: DefaultTheme.fonts,
  }), [dark, value])
  return (
    <ThemeContext.Provider value={value}>
      <NavigationContainer key={lang} ref={navigation} onReady={openComment} theme={navTheme} initialState={navState.current} onStateChange={state => { navState.current = state }}>
        <ErrorBoundary>
          <ShellB />
        </ErrorBoundary>
      </NavigationContainer>
    </ThemeContext.Provider>
  )
}

function Linked({ computer, identity, lang }: { computer: SavedComputer; identity: PhoneIdentity; lang?: string }) {
  // "Keep connected in background" comes back on with the app, and names the computer.
  useEffect(() => { void syncKeepAlive(computer.name).catch(() => {}) }, [computer.name])
  return (
    <TeamProvider computer={computer} identity={identity}>
      <ThemedShell lang={lang} />
    </TeamProvider>
  )
}

const desktopKey = (host: SavedComputer) => host.hostDeviceId + '/' + (host.relayAccount?.sessionId ?? '')

function Boot() {
  const { p } = useTheme()
  const [identity, setIdentity] = useState<PhoneIdentity | null>(null)
  const [computer, setComputer] = useState<SavedComputer | null | undefined>(undefined)
  const [mobile, setMobile] = useState<MobilePage | null>({ kind: 'home' })
  const [pairedHosts, setPairedHosts] = useState<SavedComputer[]>()
  const [boardLink, setBoardLink] = useState<BoardLink | null>(null)
  const [bootError, setBootError] = useState<string | null>(null)
  const [appearance, setAppearance] = useState<{theme?:string; accent?:string}>()
  const [machines, setMachines] = useState(false)
  const [initialMachine, setInitialMachine] = useState<SavedMachine | null>(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const [adding, setAdding] = useState(false)
  const [offer, setOffer] = useState<string | null>(null)
  const [seenReady, setSeenReady] = useState(false)
  const lang = useLang()
  const relay = useRelayAccount(!DEMO)
  const account = relay.session
  const devices = relay.devices
  const accountTargets = useMemo(() => account && devices ? accountMachines(account, devices) : [], [account, devices])
  const openFirstAccountTeam = useRef(false)
  const machineBusy = useRef(false)
  const noteSession = useCallback((active: boolean) => { machineBusy.current = active }, [])

  // With no computer left (the last one was forgotten) there is nothing to keep a link to.
  useEffect(() => { if (computer === null) pauseKeepAlive() }, [computer])

  useEffect(() => {
    void loadSeen().finally(() => setSeenReady(true))
    void pruneExpiredTransferCache().catch(() => {})
    if (DEMO) return
    Promise.all([loadIdentity(), loadComputer(), readPrefs()])
      .then(([nextIdentity, saved, prefs]) => {
        if (saved && prefs.lastDesktop === desktopKey(saved)) setMobile(null)
        setIdentity(nextIdentity); setComputer(saved ?? null)
      })
      .catch(failure => setBootError(errorText(failure)))
  }, [])

  useEffect(() => {
    if (!identity || computer === undefined) return
    if (!computer && mobile === null) { setMobile({ kind: 'home' }); return }
    const lastDesktop = mobile === null && computer ? desktopKey(computer) : ''
    void readPrefs().then(prefs => {
      if ((prefs.lastDesktop ?? '') !== lastDesktop) return writePrefs({ lastDesktop })
    }).catch(() => {})
  }, [identity, computer, mobile === null])

  useEffect(() => {
    if (!identity || adding || mobile === null) return
    let live = true
    void listComputers().then(({ computers }) => { if (live) setPairedHosts(computers) })
      .catch(error => { if (live) setBootError(errorText(error)) })
    return () => { live = false }
  }, [identity, adding, mobile === null])

  const sources = useMemo<MobileSource[]>(() => {
    if (!identity) return []
    const manual: MobileSource[] = (pairedHosts ?? []).map(host => ({ computer: host, target: mobileTarget(host, identity.deviceId) }))
    if (!account || !devices) return manual
    for (const device of devices) {
      const host = accountComputer(account, device, 'team-host')
      if (!host) continue
      manual.push({ computer: host, target: mobileTarget(host, account.teamIdentity.deviceId),
        online: device.links.some(link => link.deviceId === host.hostDeviceId && link.online === true) })
    }
    return manual
  }, [identity, pairedHosts, account, devices])

  useEffect(() => {
    if (!relay.ready || computer === undefined || (account && !devices)) return
    if (mobile && account && openFirstAccountTeam.current) {
      openFirstAccountTeam.current = false
      setAccountOpen(false)
      setAdding(false)
    }
    if (mobile && !computer?.relayAccount) return
    if (computer && !computer.relayAccount) return
    const teams = account && devices ? devices.flatMap(device => {
      const target = accountComputer(account, device, 'team-host')
      return target ? [{ target, online: device.links.some(link => link.deviceId === target.hostDeviceId && link.online === true) }] : []
    }) : []
    if (computer && teams.some(({ target }) => target.hostDeviceId === computer.hostDeviceId &&
      target.relayAccount?.sessionId === computer.relayAccount?.sessionId && target.hostKey === computer.hostKey)) return
    const selected = (teams.find(team => team.online) ?? teams[0])?.target ?? null
    if (!computer && !selected) return
    let live = true
    void selectAccountComputer(selected, account?.deviceId ?? computer?.relayAccount?.sessionId).then(loadComputer).then(next => {
      if (!live) return
      setComputer(next ?? null)
      if (selected && openFirstAccountTeam.current) {
        openFirstAccountTeam.current = false
        setAccountOpen(false)
      }
    }).catch(failure => { if (live) setBootError(errorText(failure)) })
    return () => { live = false }
  }, [account, computer, devices, relay.ready, mobile === null])

  // Read links once at the root, including cold launches without a navigator.
  // A phone board link may only select its exact, authenticated workspace.
  useEffect(() => {
    if (!boardLink || DEMO || mobile?.kind !== 'home' || !identity || computer === undefined ||
        adding || accountOpen || machines || !relay.ready || !pairedHosts) return
    if (boardLink.host === computer?.hostDeviceId) {
      setMobile(null) // the linked desktop navigator will consume the link
      return
    }
    if (sources.some(row => row.target.hostDeviceId === boardLink.host)) {
      setMobile({ kind: 'board', target: boardLink.host, link: boardLink })
    } else {
      if (account && devices === null && !relay.error) return
      Alert.alert(t('Work board'), t('This link belongs to another paired computer.'))
    }
    setBoardLink(null)
  }, [boardLink, mobile, identity, computer, adding, accountOpen, machines, relay.ready, relay.error, pairedHosts, account, devices, sources])

  // A pairing link opened from the system camera arrives on whatever screen is showing.
  useEffect(() => {
    // Pair.tsx asks the person to confirm the computer before anything is sent.
    const open = (url?: string | null) => {
      const link = parseBoardLink(url)
      if (link) { setBoardLink(link); return }
      if (!isPairingLink(url)) return
      const review = () => { setOffer(url); setAdding(true) }
      if (machineBusy.current) {
        Alert.alert(t('End this session?'), t('Pair another computer'), [
          { text: t('Stay'), style: 'cancel' }, { text: t('End session'), onPress: review },
        ])
      } else review()
    }
    void Linking.getInitialURL().then(open)
    const subscription = Linking.addEventListener('url', event => open(event.url))
    return () => subscription.remove()
  }, [])

  const activateTeam = !mobile || (mobile.kind === 'home' && !!offer)
  const paired = useCallback((next: SavedComputer) => {
    setAdding(false); setMachines(false)
    if (activateTeam || !computer) setComputer(next)
    // A direct team pairing link opens the linked team. In the mobile creation
    // flow keep the draft and select the newly authorized execution target.
    if (mobile?.kind === 'create' && identity) setMobile({ ...mobile, target: mobileTarget(next, identity.deviceId).hostDeviceId })
    else if (activateTeam) setMobile(null)
    setOffer(null)
  }, [mobile, identity, activateTeam, computer])
  const desktop = useCallback((target: SavedComputer) => {
    const select = target.relayAccount
      ? selectAccountComputer(target, target.relayAccount.sessionId) : setActiveComputer(target.hostDeviceId)
    void select.then(loadComputer).then(next => {
      if (next?.hostDeviceId !== target.hostDeviceId || next.hostKey !== target.hostKey ||
        next.relayAccount?.sessionId !== target.relayAccount?.sessionId) throw new Error(t('Connection changed'))
      setComputer(next); setMobile(null); setAdding(false); setOffer(null)
    }).catch(error => Alert.alert(t('Connections'), errorText(error)))
  }, [])
  const openMachines = useCallback(() => { setInitialMachine(null); setAdding(false); setOffer(null); setMachines(true) }, [])
  const closeAccount = useCallback(() => { relay.cancelGitHub(); openFirstAccountTeam.current = false; setAccountOpen(false) }, [relay.cancelGitHub])
  const openAccountDevice = useCallback((row: AccountDeviceRow) => {
    const device = devices?.find(item => item.deviceId === row.id)
    if (!account || !device) return
    if (row.kind === 'machine') {
      const target = accountComputer(account, device, 'computer-host')
      const machine = accountTargets.find(item => item.hostDeviceId === target?.hostDeviceId)
      if (machine) { openMachines(); setInitialMachine(machine); closeAccount() }
    } else if (row.kind === 'workbench') {
      const target = accountComputer(account, device, 'team-host')
      if (!target) return
      void selectAccountComputer(target, account.deviceId).then(loadComputer).then(next => {
        if (next?.relayAccount?.sessionId === account.deviceId && next.hostDeviceId === target.hostDeviceId) {
          setComputer(next); setMobile(null); setAdding(false); setOffer(null); closeAccount()
        }
      }).catch(failure => setBootError(errorText(failure)))
    }
  }, [account, accountTargets, closeAccount, devices, openMachines])

  const home = useCallback(() => setMobile({ kind: 'home' }), [])
  const consumeBoardLink = useCallback(() => setBoardLink(null), [])
  const actions = useMemo<ComputerActions>(() => ({
    home,
    mobileBotId: mobile?.kind === 'chat' ? mobile.botId : undefined,
    noteMobileChat: (target, botId) => setMobile(page =>
      page?.kind === 'chat' && page.target === target && page.botId !== botId ? { kind: 'chat', target, botId } : page),
    mobileDetails: mobile?.kind === 'chat' && mobile.details === true,
    mobileBoard: mobile?.kind === 'board' ? mobile.link : undefined,
    boardLink,
    consumeBoardLink,
    add: () => setAdding(true),
    account: () => setAccountOpen(true),
    transfers: () => setTransferOpen(true),
    accountName: account?.username,
    accountDirectory: account ? {
      deviceId: account.deviceId,
      devices: devices?.filter(device => device.links.length > 0).map(accountDeviceRow) ?? null,
      busy: relay.busy,
      error: relay.error,
      onOpen: openAccountDevice,
      onRefresh: () => relay.refresh(),
    } : undefined,
    machines: colors => { setAppearance(colors); setInitialMachine(null); setMachines(true) },
    switchTo: id => void setActiveComputer(id).then(loadComputer).then(next => setComputer(next ?? null)),
    reload: () => void loadComputer().then(next => setComputer(next ?? null)),
  }), [account, devices, openAccountDevice, relay.busy, relay.error, relay.refresh, mobile, boardLink, home, consumeBoardLink])

  if (DEMO && lang !== undefined && seenReady) {
    return <ComputersCtx.Provider value={actions}><DemoProvider><ThemedShell lang={lang} /></DemoProvider></ComputersCtx.Provider>
  }
  if (bootError !== null) return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: p.main }}><Text style={{ color: p.danger }}>{bootError}</Text></View>
  if (identity === null || computer === undefined || lang === undefined || !seenReady || !relay.ready) return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: p.main }}><ActivityIndicator color={p.accent} /></View>
  let content: React.ReactNode
  if (accountOpen) content = <ThemeProvider><RelayAccount defaultServer={computer?.server ?? DEFAULT_RELAY} account={account}
    devices={devices?.map(accountDeviceRow) ?? null} busy={relay.busy} error={relay.error} onClose={closeAccount}
    onLogin={credentials => { openFirstAccountTeam.current = (mobile !== null || computer === null) && !machines; relay.login(credentials) }}
    onLoginWithProvider={(server, provider) => { openFirstAccountTeam.current = (mobile !== null || computer === null) && !machines; relay.loginWithProvider(server, provider) }}
    oauthAuthorization={relay.oauthAuthorization} onReopenOAuth={relay.reopenOAuth} onCancelOAuth={relay.cancelOAuth}
    onRefresh={() => relay.refresh()} onSignOut={relay.signOut} onRevoke={relay.revoke} onOpen={openAccountDevice} /></ThemeProvider>
  else if (machines && !adding) content = <ThemeProvider appearance={appearance}><RemoteComputers identity={identity} initial={initialMachine}
    accountDevices={accountTargets} accountName={account?.username}
    onAccount={() => { setInitialMachine(null); setAccountOpen(true) }} onTransfers={actions.transfers} onSession={noteSession}
    onPair={() => setAdding(true)} onBack={() => { setInitialMachine(null);setMachines(false) }}/></ThemeProvider>
  else if (adding) content = <ThemeProvider><Pair identity={identity} offer={offer} machineEntry={machines} activateTeam={activateTeam} onPaired={paired}
    accountName={account?.username} onAccount={actions.account} onTransfers={actions.transfers}
    onMachine={value => {setInitialMachine(value);setMachines(true);setAdding(false);setOffer(null)}}
    onMachines={openMachines} onCancel={() => { setAdding(false); setOffer(null) }} /></ThemeProvider>
  else if (mobile || !computer) content = <ComputersCtx.Provider value={actions}><ThemeProvider>
    <MobileWorkbench page={mobile ?? { kind: 'home' }} navigate={setMobile} desktop={desktop} actions={actions} sources={sources} identity={identity}>
      <ThemedShell lang={lang} />
    </MobileWorkbench>
  </ThemeProvider></ComputersCtx.Provider>
  else content = <ComputersCtx.Provider value={actions}><Linked key={computer.hostDeviceId + (computer.relayAccount?.sessionId ?? '')} computer={computer} identity={identity} lang={lang} /></ComputersCtx.Provider>
  const closeTransfer = () => setTransferOpen(false)
  return <>
    {content}
    {transferOpen && <Modal onRequestClose={closeTransfer} statusBarTranslucent navigationBarTranslucent>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <ThemeProvider><FileTransfer account={account} onClose={closeTransfer}
            onSignIn={() => { closeTransfer(); setAccountOpen(true) }} /></ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Modal>}
  </>
}

export default function App() {
  const dark = useDark()
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <Boot />
        </ErrorBoundary>
        <StatusBar style={dark ? 'light' : 'dark'} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
