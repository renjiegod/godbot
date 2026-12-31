import { createElement as h, Fragment, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { executionStyle } from '../../../src/client/execution-history.js'
import { createClient } from '../../../src/client/model.js'
import { mountTeamSurface, installTeamControlStyles } from '../../../src/client/team-surface.js'
import { installWorkbenchSurfaceStyles } from '../../../src/client/team-ui/index.js'
import { EMPTY_ROSTER } from '../../../src/client/team-ui/sources.js'
import { hostText, installLocale, t } from '../../../src/client/team-ui/i18n.js'
import { m } from '../../../src/client/machine-copy.js'
import { installStyles } from '../../../src/client/team-ui/styles.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'
import { useWorkbenchSelection } from '../../../src/client/remote-workbenches.js'
import controlsCss from '../../../src/client/workspace-controls.css'
import modalCss from '../../../src/client/modal.css'
import inboxCss from '../../../src/client/workspace-inbox.css'
import runtimeCss from '../../../src/client/workspace-runtime.css'
import {
  buildStandaloneBaseHooks,
  createSlotRenderer,
  createStoreHook,
  SlotOutlet,
} from './cordis-shim.js'
import { applyColorScheme, readColorSchemePref, THEME_PREF_KEY } from './color-scheme.js'
import { SessionView } from './SessionView.js'
import { WorkspaceFrame } from './WorkspaceFrame.js'
import { PhoneBotsButton, PhoneBotsDialog } from './PhoneBots.js'
import { ClusterButton } from './ClusterButton.js'
import { ComputerControls, ComputerControlsButton } from './ComputerControls.js'
import { resolveSessionTarget } from './session-helpers.js'
import { createLocalNavigation } from './local-navigation.js'
import { navigateWorkbench, parseWorkbenchLocation, phoneParentHash, phoneWorkbenchHash, readWorkbenchLocation, remoteWorkbenchHash, subscribeWorkbenchLocation, workbenchChatHash } from './workbench-location.js'

export { applyColorScheme, readColorSchemePref }

const LazyRemoteWorkspace = lazy(() => import('./RemoteWorkspace.js').then(mod => ({ default: mod.RemoteWorkspace })))
const LazyPhoneWorkspace = lazy(() => import('./RemoteWorkspace.js').then(mod => ({ default: mod.PhoneWorkspace })))
const LazyWorkspaceReview = lazy(() => import('./WorkspaceReview.js').then(mod => ({ default: mod.WorkspaceReview })))

const SCHEME_LABELS = {
  en: { label: 'Color scheme', system: 'Follow system', light: 'Light', dark: 'Dark' },
  zh: { label: '显示模式', system: '跟随系统', light: '浅色', dark: '深色' },
  'zh-TW': { label: '顯示模式', system: '跟隨系統', light: '淺色', dark: '深色' },
}

function ColorSchemeSetting({ ctx }) {
  const [scheme, setScheme] = useState(readColorSchemePref)
  const locale = ctx.get('locale')
  const activeLocale = useSyncExternalStore(
    locale.subscribe,
    () => locale.getLocale().active,
    () => locale.getLocale().active,
  )
  const labels = SCHEME_LABELS[activeLocale] ?? SCHEME_LABELS.en

  const onSchemeChange = (next) => {
    setScheme(next)
    try { localStorage.setItem(THEME_PREF_KEY, next) } catch { /* ignore */ }
    applyColorScheme(next)
    ctx.emit('theme/change')
  }

  return h('div', { className: 'bt-set-row', 'data-standalone-appearance': '' },
    h('div', { className: 'bt-set-copy' }, h('span', null, labels.label)),
    h('div', { className: 'bt-set-control' },
      h('select', {
        className: 'bt-select',
        'aria-label': labels.label,
        value: scheme,
        onChange: e => onSchemeChange(e.target.value),
      },
        h('option', { value: 'system' }, labels.system),
        h('option', { value: 'light' }, labels.light),
        h('option', { value: 'dark' }, labels.dark))))
}

function StandaloneGeneralSettings({ ctx, snapshot, hostIdentity }) {
  const locale = ctx.get('locale')
  const activeLocale = useSyncExternalStore(
    locale.subscribe,
    () => locale.getLocale().active,
    () => locale.getLocale().active,
  )

  return h(Fragment, null,
    h('div', { className: 'bt-set-row', 'data-standalone-locale': '' },
      h('div', { className: 'bt-set-copy' },
        h('span', null, '界面语言 (Language)'),
        h('span', { className: 'bt-set-hint' }, '实时切换工作台语言')),
      h('div', { className: 'bt-set-control' },
        h('select', {
          className: 'bt-select',
          'aria-label': '界面语言',
          value: activeLocale.startsWith('en') ? 'en' : activeLocale === 'zh-TW' ? 'zh-TW' : 'zh',
          onChange: e => locale.setLanguage(e.target.value),
        },
        h('option', { value: 'zh' }, '简体中文'),
        h('option', { value: 'zh-TW' }, '繁體中文'),
        h('option', { value: 'en' }, 'English')))),
    h('div', { className: 'bt-set-row', 'data-host-identity': '' },
      h('div', { className: 'bt-set-copy' },
        h('span', null, '宿主构建标识 (Host identity)'),
        h('span', { className: 'bt-set-hint' },
          `version=${hostIdentity?.version ?? snapshot?.version ?? 'unknown'} · build=${hostIdentity?.buildId ?? 'unknown'} · assets=${String(hostIdentity?.clientSha256 ?? '').slice(0, 12) || 'n/a'}`))))
}

function TeamSessionSync({ ctx, useRoster }) {
  const roster = useRoster(v => v)
  useEffect(() => {
    if (roster?.ready) {
      ctx.sessions.syncFromSnapshot(roster.bots, roster.rooms, roster.partActivity, roster.agents, roster.partTitles)
    }
  }, [ctx, roster])
  return null
}

function TeamSessionBridge({ ctx, feed, client, hostIdentity }) {
  const useRosterHook = useMemo(() => {
    const entries = ctx.slots.entries('sidebar.workspaces')
    const primary = entries[0]
    const injected = typeof primary?.inject === 'function' ? primary.inject() : null
    const rosterStore = injected?.hooks?.roster
    const uiStore = injected?.hooks?.ui
    const actions = injected?.actions
    // The team's live stores, as hooks: the composer's approval, question and queue
    // docks read them the way the DSH shell's slots do.
    const hook = name => (injected?.hooks?.[name] ? createStoreHook(injected.hooks[name]) : undefined)
    const hooks = {
      useRoster: hook('roster'),
      useWork: hook('work'),
      useCards: hook('cards'),
      useHeldCards: hook('heldCards'),
      workStore: injected?.hooks?.work,
    }
    return { rosterStore, uiStore, actions, hooks }
  }, [ctx, ctx.slots.getVersion('sidebar.workspaces')])

  const roster = useSyncExternalStore(
    useRosterHook.rosterStore?.subscribe ?? (() => () => {}),
    useRosterHook.rosterStore?.getSnapshot ?? (() => EMPTY_ROSTER),
    useRosterHook.rosterStore?.getSnapshot ?? (() => EMPTY_ROSTER),
  )

  const useUi = useMemo(() => {
    const store = useRosterHook.uiStore
    if (store) return createStoreHook(store)
    return (selector = v => v) => selector({})
  }, [useRosterHook.uiStore])

  const activeTarget = useSyncExternalStore(
    ctx.sessions.activeTarget.subscribe,
    ctx.sessions.activeTarget.getSnapshot,
    ctx.sessions.activeTarget.getSnapshot,
  )

  useEffect(() => {
    if (roster?.ready) {
      ctx.sessions.syncFromSnapshot(roster.bots, roster.rooms, roster.partActivity, roster.agents, roster.partTitles)
      const list = ctx.sessions.list.getSnapshot()
      const currentMain = Object.values(list.byId).find(s => (s?.retainedBy?.mainView ?? 0) > 0)?.id
      if (!currentMain && roster.mainBotId) {
        const bot = roster.byId[roster.mainBotId]
        ctx.sessions.setMainSession(bot?.sessionId ?? roster.mainBotId)
      }
    }
  }, [ctx, roster])

  // The shell's running status follows the host's turns, so the shared activity row
  // shows the Bot at work while a turn runs and only background work after it.
  const workStore = useRosterHook.hooks.workStore
  useEffect(() => {
    if (!workStore) return undefined
    const sync = () => ctx.sessions.syncRunning(workStore.getSnapshot()?.turns)
    sync()
    return workStore.subscribe(sync)
  }, [ctx, workStore, roster?.ready])

  const viewedPart = resolveSessionTarget(roster, activeTarget)?.sessionId
  useEffect(() => { ctx.sessions.setCompletionUnread(viewedPart, false) }, [ctx, viewedPart])

  useEffect(() => {
    if (!feed || !useRosterHook.rosterStore) return undefined
    return feed.subscribe('notice', (notice) => {
      if (notice?.kind !== 'message' && notice?.kind !== 'group') return
      const selected = resolveSessionTarget(useRosterHook.rosterStore.getSnapshot(), ctx.sessions.activeTarget.getSnapshot())
      if (notice.sessionId !== selected?.sessionId) ctx.sessions.setCompletionUnread(notice.sessionId, true)
    })
  }, [ctx, feed, useRosterHook.rosterStore])

  const actions = useMemo(() => ({
    ...(useRosterHook.actions ?? {}),
    godbot: {
      ...(useRosterHook.actions?.godbot ?? {}),
      updateSessionMeta: ctx.sessions.updateSessionMeta,
      hostIdentity,
    },
  }), [useRosterHook.actions, ctx, hostIdentity])

  const onResetPart = useCallback((activePartId) => {
    const targetId = activeTarget?.sessionId || activePartId
    if (targetId) ctx.sessions.setViewedPart(targetId, null)
  }, [activeTarget?.sessionId, ctx])

  return h(SessionView, {
    roster,
    rosterStore: useRosterHook.rosterStore,
    hooks: useRosterHook.hooks,
    activeTarget,
    client,
    actions,
    useUi,
    feed,
    onResetPart,
  })
}

export function AppShell(props) {
  const { ctx } = props
  const location = useSyncExternalStore(subscribeWorkbenchLocation, readWorkbenchLocation)
  const route = parseWorkbenchLocation(location)
  const client = useMemo(() => createClient(ctx.connection), [ctx])
  const setComputerPage = useCallback(panel => {
    const current = parseWorkbenchLocation(readWorkbenchLocation())
    const returning = !panel || panel === 'workbenches' && ['desktop', 'cluster'].includes(current.panel)
    navigateWorkbench({ panel }, { replace: returning, backToPanelParent: returning })
  }, [])
  const openPicker = useCallback(() => setComputerPage('workbenches'), [setComputerPage])
  const openInbox = useCallback(() => setComputerPage('inbox'), [setComputerPage])
  const openTransfer = useCallback(() => setComputerPage('transfer'), [setComputerPage])
  const selectRemote = useCallback(target => {
    const current = parseWorkbenchLocation(readWorkbenchLocation())
    navigateWorkbench({
      hash: remoteWorkbenchHash(target.id, target.id === current.peerId ? current.hash : undefined), panel: '',
      localHash: current.isRemote ? undefined : current.hash,
    }, { replace: current.panel === 'workbenches' })
  }, [])
  const selection = useWorkbenchSelection(route.panel === 'workbenches', {
    peerId: route.peerId, location, onSelected: selectRemote,
  })
  const navigateHash = useCallback((hash, options) => navigateWorkbench({ hash }, options), [])
  const navigateRemote = useCallback((hash, options) =>
    navigateHash(remoteWorkbenchHash(route.peerId, hash), options), [navigateHash, route.peerId])
  const phonePeer = route.isRemote ? route.peerId : undefined
  const navigatePhone = useCallback((hash, options) => {
    const current = parseWorkbenchLocation(readWorkbenchLocation())
    if (current.isPhone && current.workspace === route.workspace && (current.isRemote ? current.peerId : undefined) === phonePeer) {
      navigateHash(phoneWorkbenchHash(route.workspace, hash, phonePeer), options)
    }
  }, [navigateHash, route.workspace, phonePeer])
  const openPhone = useCallback(bot => {
    const current = parseWorkbenchLocation(readWorkbenchLocation())
    if ((current.isRemote ? current.peerId : undefined) !== phonePeer || current.workspace !== route.workspace) return
    navigateWorkbench({
      hash: phoneWorkbenchHash(bot.workspace, workbenchChatHash(bot.id), phonePeer), panel: '',
      localHash: current.isPhone || current.isRemote ? undefined : current.hash,
      phoneParent: current.isRemote && !current.isPhone ? { peerId: current.peerId, hash: current.hash } : undefined,
    })
  }, [phonePeer, route.workspace])
  const goLocal = () => {
    const previous = window.history.state?.godbotLocalHash
    const hash = typeof previous === 'string' && previous.startsWith('#') ? previous : '#/godbot'
    navigateWorkbench({ hash, panel: '' }, { replace: route.panel === 'workbenches' })
  }
  const remote = selection.selectedPeer

  useLayoutEffect(() => installLocale(ctx.get('locale')), [ctx])

  useEffect(() => {
    const style = installStyles(controlsCss + executionStyle + modalCss + inboxCss + runtimeCss, 'workspace-controls')
    return () => style.remove()
  }, [])

  useLayoutEffect(() => {
    if (!route.isRemote && !route.isPhone) return
    const releaseSurface = installWorkbenchSurfaceStyles()
    const releaseControls = installTeamControlStyles()
    return () => { releaseControls(); releaseSurface() }
  }, [route.isRemote, route.isPhone])

  // Unmount the local workspace while switched, including its document-level
  // menus, keyboard shortcuts, and routes.
  return h(Fragment, null,
    route.isPhone && (!route.isRemote || remote) ? h(Suspense, {
      fallback: h(PageLoadingTransition, { variant: 'boot', title: 'Godbot', label: t('Loading…') }),
    }, h(LazyPhoneWorkspace, {
      key: [route.peerId, route.workspace].join('/'), workspace: route.workspace, route: route.hash,
      remote: route.isRemote ? remote : null, onNavigate: navigatePhone, onOpen: openPhone,
      local: () => navigateWorkbench({ hash: phoneParentHash(route, window.history.state), panel: '' }),
    })) : route.isRemote
      ? (remote ? h(Suspense, {
        fallback: h(PageLoadingTransition, { variant: 'boot', title: remote.name || t('Remote workbench'), label: t('Connecting…') }),
      }, h(LazyRemoteWorkspace, {
        key: remote.id, selection, manage: openPicker, local: goLocal, onOpen: openPhone,
        colorSchemeControl: h(ColorSchemeSetting, { ctx }),
        launchSessions: () => setComputerPage('remote-session'),
        route: route.hash, onNavigate: navigateRemote,
      })) : h(RemoteWorkbenchStatus, { route, selection, openPicker, goLocal }))
      : h(LocalWorkspace, { ...props, client, openPhone, openPicker, openInbox, openTransfer, hash: route.hash, navigateHash }),
    h(ComputerControls, { client, route, setPage: setComputerPage, selection, goLocal }))
}

function RemoteWorkbenchStatus({ route, selection, openPicker, goLocal }) {
  const error = !route.peerId || selection.restoreError
  const name = selection.choices.find(peer => peer.id === route.peerId)?.name
  const actions = h(Fragment, null,
    selection.restoreError && h('button', { type: 'button', className: 'bt-soft', onClick: selection.retry }, t('Refresh')),
    h('button', { type: 'button', className: 'bt-soft', onClick: openPicker }, m('Remote Access')),
    h('button', { type: 'button', className: 'bt-soft', onClick: goLocal }, m('This device')))
  return h(WorkspaceFrame, {
    'data-godbot-remote-workbench': '',
    header: h('h1', null, name || t('Remote workbench')),
  }, error
    ? h('div', { className: 'gb-sv-empty' },
      h('p', { role: 'alert' },
        selection.restoreError ? hostText(selection.restoreError) : t('Connection unavailable')),
      h('div', { className: 'gb-chat-tools' }, actions))
    : h(PageLoadingTransition, {
      variant: 'boot',
      contained: true,
      title: name || t('Remote workbench'),
      label: t('Connecting…'),
      actions,
    }))
}

function LocalWorkspace({ ctx, feed, snapshot, hostIdentity, baseHooks, client, openPhone, openPicker, openInbox, openTransfer, hash, navigateHash }) {
  const [mounted, setMounted] = useState(false)
  const [headerLeading, setHeaderLeading] = useState(null)
  const sidebarSlotProps = useMemo(() => ({ wide: true, headerLeading }), [headerLeading])
  const [phoneBotsOpen, setPhoneBotsOpen] = useState(false)
  const renderSlot = useMemo(() => createSlotRenderer(ctx.slots, baseHooks), [ctx.slots, baseHooks])
  const locationRoute = useMemo(() => createLocalNavigation(ctx, navigateHash), [ctx, navigateHash])

  useLayoutEffect(() => locationRoute.receive(hash), [locationRoute, hash])

  // Register standalone settings and the base header before mounting the team surface.
  // Use layout effect so slot registration completes before first paint without a blank frame.
  useLayoutEffect(() => {
    const offHeaderBase = ctx.slots.register({
      name: 'conversation.session.header',
      priority: 0,
      inject: () => {
        const target = ctx.sessions.activeTarget.getSnapshot()
        return {
          sessionId: target?.partId || target?.sessionId || '',
          hooks: baseHooks,
        }
      },
    }, () => null)

    const offColorScheme = ctx.slots.register({
      name: 'settings.general.item',
      id: 'color-scheme',
      order: 1,
    }, () => h(ColorSchemeSetting, { ctx }))
    const offGeneral = ctx.slots.register({
      name: 'settings.general.item',
      id: 'standalone-info',
      order: 2,
    }, () => h(StandaloneGeneralSettings, { ctx, snapshot, hostIdentity }))

    const stopNavigation = locationRoute.bind()
    const unmountSurface = mountTeamSurface(ctx, client, {
      manageLocale: false,
      locationRoute,
      clusterButton: props => h(ClusterButton, props),
      computerButton: ({ wide }) => h(Fragment, null,
        h(PhoneBotsButton, { wide, onOpen: () => setPhoneBotsOpen(true) }),
        h(ComputerControlsButton, { onOpen: openPicker })),
      onInbox: openInbox,
      onTransfer: openTransfer,
    })

    setMounted(true)

    return () => {
      setMounted(false)
      stopNavigation()
      unmountSurface?.()
      offGeneral()
      offColorScheme()
      offHeaderBase()
    }
  }, [ctx, client, baseHooks, snapshot, hostIdentity, openPicker, openInbox, openTransfer, locationRoute])

  const activeTarget = useSyncExternalStore(
    ctx.sessions.activeTarget.subscribe,
    ctx.sessions.activeTarget.getSnapshot,
    ctx.sessions.activeTarget.getSnapshot,
  )
  const activeSessionId = activeTarget?.partId || activeTarget?.sessionId || ''

  const workspaceSlotVersion = useSyncExternalStore(
    l => ctx.slots.subscribe('sidebar.workspaces', l),
    () => ctx.slots.getVersion('sidebar.workspaces'),
    () => ctx.slots.getVersion('sidebar.workspaces'),
  )
  const settingsSlotVersion = useSyncExternalStore(
    l => ctx.slots.subscribe('sidebar.settings', l),
    () => ctx.slots.getVersion('sidebar.settings'),
    () => ctx.slots.getVersion('sidebar.settings'),
  )
  void workspaceSlotVersion
  void settingsSlotVersion

  const sidebarEntry = ctx.slots.entries('sidebar.workspaces')[0]
  const rosterStore = sidebarEntry?.inject?.()?.hooks?.roster

  const settingsSlotProps = useMemo(() => ({ wide: true, renderSlot }), [renderSlot])
  const headerSlotProps = useMemo(() => (activeSessionId ? { sessionId: activeSessionId } : null), [activeSessionId])
  const workspaceReviewState = ctx.get('workspaceReview')
  const hasReview = useSyncExternalStore(
    workspaceReviewState.subscribe,
    () => workspaceReviewState.getSnapshot() !== null,
    () => workspaceReviewState.getSnapshot() !== null,
  )

  return h(Fragment, null,
  h(WorkspaceFrame, {
    sidebar: h(Fragment, null,
      h(SlotOutlet, { slots: ctx.slots, name: 'sidebar.workspaces', baseHooks, props: sidebarSlotProps }),
      h('div', { className: 'gb_footArea' },
        h('div', { className: 'gb_footerActions' }),
        h('div', { className: 'gb_settingsArea' },
          h(SlotOutlet, {
            slots: ctx.slots,
            name: 'sidebar.settings',
            baseHooks,
            props: settingsSlotProps,
          })))),
    header: h(Fragment, null,
      h('div', { className: 'gb_headerLeading', ref: setHeaderLeading }),
      headerSlotProps ? h(SlotOutlet, {
        slots: ctx.slots,
        name: 'conversation.session.header',
        baseHooks,
        props: headerSlotProps,
      }) : null),
  }, mounted ? h(TeamSessionBridge, { ctx, feed, client, hostIdentity }) : h(PageLoadingTransition, {
    variant: 'boot',
    contained: true,
    title: 'Godbot',
    label: t('Setting up your Main Bot…'),
  })),
  h(SlotOutlet, { slots: ctx.slots, name: 'shell.overlay', baseHooks }),
  phoneBotsOpen && h(PhoneBotsDialog, { close: () => setPhoneBotsOpen(false), onOpen: openPhone }),
  hasReview ? h(Suspense, { fallback: h(PageLoadingTransition, { variant: 'panel', overlay: true, label: t('Loading…') }) },
    h(LazyWorkspaceReview, { state: workspaceReviewState })) : null,
  rosterStore && !mounted ? h(TeamSessionSync, {
    ctx,
    useRoster: (sel) => useSyncExternalStore(rosterStore.subscribe, () => sel(rosterStore.getSnapshot()), () => sel(rosterStore.getSnapshot())),
  }) : null)
}

export function createAppBaseHooks(ctx) {
  return buildStandaloneBaseHooks(ctx)
}
