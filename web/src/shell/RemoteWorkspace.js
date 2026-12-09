import { createElement as h, Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useRemoteWorkbench } from '../../../src/client/remote-workbenches.js'
import { remoteBoardHash, remoteBoardRoute } from '../../../src/client/remote-board-routes.js'
import { parseWorkspaceHash, workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'
import { ActivityRow } from '../../../src/client/team-ui/activity-row.js'
import { LeftColumn, RemoteTeamSidebar } from '../../../src/client/team-ui/sidebar.js'
import { MIN_CHAT, RAIL_WIDTH, readSidebar } from '../../../src/client/team-ui/frame-layout.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { CommandPalette } from '../../../src/client/team-ui/palette.js'
import { ErrorToast } from '../../../src/client/team-ui/feedback.js'
import { isHex } from '../../../src/client/team-ui/inks.js'
import { readPreferences } from '../../../src/client/team-ui/storage.js'
import { allThemes, effectsOf, flatWidthOf, layoutOf, themeCss, usesConversationLayout, widthOf } from '../../../src/client/team-ui/themes.js'
import { RemoteWorkBoard } from '../../../src/client/work-board-remote.js'
import { conversationToolBindings } from '../../../src/client/conversation-tools.js'
import { WorkspaceActions } from '../../../src/client/workspace-actions.js'
import { ComputerControlsButton } from './ComputerControls.js'
import { targetOnly, workbenchComposerRpc, workbenchConversationSchedules, WorkbenchDialog, WorkbenchFooter, WorkbenchHeader } from './WorkbenchControls.js'
import { useWorkbenchRoster } from './workbench-display.js'
import { useWorkbenchSession } from './workbench-session.js'
import { ReadOnlyComposer, TextComposer } from './Composer.js'
import { isRunning } from './composer-model.js'
import { PairedSessionView } from './PairedSessionView.js'
import { WorkspaceFrame } from './WorkspaceFrame.js'

const activityLabels = { thinking: 'Thinking…', sending: 'Sending…', searching: 'Searching…' }

function remoteActivity(state, roster, target, room) {
  if (!target || !isRunning(roster, state?.work, target)) return null
  const { bot, sessionId } = target
  const work = state.work
  const group = room ? work?.rooms?.[room.id] ?? [] : []
  const turnAt = work?.turns?.[sessionId]
  const background = Boolean(bot && work && turnAt === undefined)
  const category = bot && sessionId === target.activePartId ? state.activity?.[bot.id] : undefined
  const label = background ? t('Working in the background') : t(activityLabels[category] ?? 'Running')
  const count = work?.background?.[sessionId]
  const names = group.map(member => roster.byId[member.botId]?.name).filter(Boolean)
  const detail = count > 0 ? t('{count} background tasks', { count }) : names.join(', ')
  const starts = group.map(member => member.since).filter(at => at > 0)
  return h(ActivityRow, {
    bot, room, roster, label, detail, status: true,
    markState: category === 'thinking' && !background ? 'thinking' : 'working',
    at: turnAt ?? (starts.length ? Math.min(...starts) : undefined),
  })
}

export function RemoteWorkspace({ selection, manage, local, launchSessions, colorSchemeControl, route = workspaceHash, onNavigate }) {
  const peer = selection.selectedPeer
  const { call, result, revision, refresh } = useRemoteWorkbench(peer.id, true)
  const board = remoteBoardRoute(route)
  const showingBoard = !!board
  const chat = parseWorkspaceHash(route).chat
  const lastConversation = useRef(workspaceHash)
  const [drawer, setDrawer] = useState(false)
  const [{ width, pref }] = useState(readSidebar)
  const [compact, setCompact] = useState(pref !== 'open')
  const viewport = useMemo(() => globalThis.matchMedia?.(`(min-width: ${width + MIN_CHAT}px)`), [width])
  const subscribeViewport = useCallback(listener => {
    viewport?.addEventListener('change', listener)
    return () => viewport?.removeEventListener('change', listener)
  }, [viewport])
  const isWideViewport = useCallback(() => viewport?.matches ?? true, [viewport])
  const wide = useSyncExternalStore(subscribeViewport, isWideViewport, isWideViewport)
  const [panel, setPanel] = useState(null)
  const state = result.value
  const full = state?.capabilities?.includes('workbench-session-v1') === true && !state.readOnly
  const connectionError = selection.error || result.error
  const canOperate = full && !connectionError && !selection.opening
  const [savedPrefs] = useState(readPreferences)
  const prefs = state?.prefs ?? savedPrefs
  const roster = useWorkbenchRoster(state, prefs, call, revision)
  const session = useWorkbenchSession(peer.id, roster, call, refresh)
  const composerRpc = useMemo(() => workbenchComposerRpc(call), [call])
  const conversationSchedules = useMemo(() => workbenchConversationSchedules(call), [call])
  const { bots, rooms } = roster
  const theme = useMemo(() => {
    const themes = allThemes()
    return themeCss(Object.hasOwn(themes, prefs.theme) ? themes[prefs.theme] : themes.deepseek, isHex(prefs.accent) ? prefs.accent : undefined)
  }, [prefs.theme, prefs.accent])
  useEffect(() => {
    const body = document.body
    body.dataset.btMotion = ['quiet', 'lively'].includes(prefs.motion) ? prefs.motion : 'normal'
    body.dataset.btLayout = layoutOf(prefs)
    body.dataset.btEffects = effectsOf(prefs)
    body.style.setProperty('--bt-msg-w', String(widthOf(prefs) / 100))
    body.style.setProperty('--bt-flat-w', String(flatWidthOf(prefs) / 100))
    return () => {
      delete body.dataset.btMotion
      delete body.dataset.btLayout
      delete body.dataset.btEffects
      body.style.removeProperty('--bt-msg-w')
      body.style.removeProperty('--bt-flat-w')
    }
  }, [prefs])
  useEffect(() => {
    if (!drawer || wide) return undefined
    const closeOnEscape = event => {
      if (event.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) setDrawer(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [drawer, wide])

  const bot = chat ? bots.find(item => item.id === chat.sessionId) : bots.find(item => item.id === state?.mainBotId) || bots[0]
  const room = chat ? rooms.find(item => item.id === chat.sessionId) : !bot ? rooms[0] : null
  const entity = room || bot
  const current = entity ? (room ? 'room/' : 'bot/') + entity.id : ''
  const activePart = entity?.sessionId || entity?.id
  const conversations = bot?.conversations || []
  const part = chat?.partId
  const viewed = part && conversations.find(item => item.head === part || item.parts?.includes(part))
  const unavailable = !showingBoard && route !== workspaceHash && (
    !chat || !entity || (part && part !== activePart && !viewed && !room)
  )
  const sessionId = part || activePart
  const target = entity && !unavailable ? {
    kind: room ? 'room' : 'bot', botId: bot?.id, bot, roomId: room?.id,
    sessionId, activePartId: activePart,
    threadHead: viewed?.head === sessionId ? sessionId : undefined,
    isArchivedPart: sessionId !== activePart && !(viewed?.background && viewed.head === sessionId),
    title: entity.name,
  } : null

  useEffect(() => {
    if (!showingBoard && !unavailable) lastConversation.current = route
    setDrawer(false)
  }, [route, showingBoard, unavailable])
  const choose = useCallback(key => {
    const group = key.startsWith('room/')
    const id = key.slice(group ? 5 : 4)
    const selected = (group ? rooms : bots).find(item => item.id === id)
    if (selected) onNavigate(workspaceChatHash(selected.id, selected.sessionId || selected.id))
    setDrawer(false)
  }, [bots, rooms, onNavigate])
  const navigateBoard = useCallback(next => onNavigate(remoteBoardHash(next)), [onNavigate])
  const openSession = useCallback(id => {
    if (bots.some(bot => bot.id === id)) choose('bot/' + id)
    else if (rooms.some(room => room.id === id)) choose('room/' + id)
  }, [bots, rooms, choose])
  const viewRef = useRef(null)
  const viewIdentity = useMemo(() => ({ route, peerId: peer.id }), [route, peer.id])
  useEffect(() => {
    viewRef.current = viewIdentity
    return () => { viewRef.current = null }
  }, [viewIdentity])
  const newPart = useCallback(async botId => {
    const started = await session.actions.newPart(botId)
    if (started && viewRef.current === viewIdentity) onNavigate(workspaceChatHash(botId))
  }, [session.actions, viewIdentity, onNavigate])
  const openPart = useCallback(async (id, partId) => {
    if (canOperate && roster.byId[id]?.id === id) {
      await call('bot-open-part', { botId: id, sessionId: partId })
      refresh()
    }
    if (viewRef.current === viewIdentity) onNavigate(workspaceChatHash(id, partId))
  }, [canOperate, roster.byId, call, refresh, viewIdentity, onNavigate])
  const actions = useMemo(() => ({
    ...(full ? { ...session.actions, newPart } : {}),
    openSession, openWorkBoard: navigateBoard, godbot: {
      ...conversationToolBindings(null, targetOnly()),
      ...(full ? { conversationSchedules } : {}),
    },
    openPart,
    openSettings: () => setPanel('settings'),
    closePalette: () => setPanel(current => current === 'search' ? null : current),
  }), [full, session.actions, newPart, conversationSchedules, openSession, navigateBoard, openPart])
  const sessionRows = useMemo(() => ({
    byId: Object.fromEntries(Object.entries(roster.partActivity ?? {}).map(([id, at]) => [id, { updatedAt: at }])),
  }), [roster.partActivity])
  const useSessions = useCallback(selector => selector(sessionRows), [sessionRows])
  const conversationLayout = !showingBoard && usesConversationLayout(roster, sessionId)
  useEffect(() => {
    document.body.toggleAttribute('data-gb-conversation', conversationLayout)
    return () => document.body.removeAttribute('data-gb-conversation')
  }, [conversationLayout])
  useEffect(() => { setPanel(null) }, [route])

  const docked = wide && !compact
  const showWideSidebar = docked || (drawer && !wide)
  const title = target?.title || t('Remote workbench')
  const activity = result.error ? null : remoteActivity(state, roster, target, room)
  return h(WorkspaceFrame, {
    'data-godbot-remote-workbench': '',
    'data-sidebar-collapsed': undefined,
    style: { gridTemplateColumns: `${docked ? width : RAIL_WIDTH}px minmax(0, 1fr)` },
    sidebar: h(Fragment, null,
      drawer && !wide ? h('button', { type: 'button', className: 'gb-remote-scrim', 'aria-label': t('Close'), onClick: () => setDrawer(false) }) : null,
      h(LeftColumn, { mode: docked ? 'open' : showWideSidebar ? 'drawer' : 'rail', width: showWideSidebar ? width : RAIL_WIDTH },
        h(RemoteTeamSidebar, {
          state: result.error ? { ...roster, partsRunning: undefined, work: undefined, activity: undefined } : roster,
          selected: target && !showingBoard ? current : '', onSelect: choose, wide: showWideSidebar,
          onToggle: wide ? () => setCompact(value => !value) : () => setDrawer(value => !value),
          onSearch: () => setPanel('search'), disabledReason: targetOnly(),
          dock: h(WorkspaceActions, { wide: showWideSidebar, disabledReason: targetOnly(),
            computerButton: () => h(ComputerControlsButton, { onOpen: manage }), boardActive: showingBoard,
            onWorkBoard: () => {
              onNavigate(showingBoard ? lastConversation.current : remoteBoardHash())
              setDrawer(false)
            } }),
          footer: h(WorkbenchFooter, { selection, result, wide: showWideSidebar, refresh, local, manage,
            settings: panel === 'settings', onSettings: () => setPanel(value => value === 'settings' ? null : 'settings') }),
        }))),
    header: h(Fragment, null, h('style', null, theme), (target || showingBoard) && h(WorkbenchHeader, {
      board: showingBoard, canOperate,
      bot, room, sessionId, roster, actions, useSessions, title, details: () => setPanel('details'), launchSessions, opening: selection.opening,
    })),
  },
    panel === 'search' && h(CommandPalette, { roster, actions, useSessions, placeholder: t('Search Bots and chats') }),
    (panel === 'details' || panel === 'settings') && h(WorkbenchDialog, {
      panel, close: () => setPanel(null), bot, room, roster, selection, refresh, manage, colorSchemeControl, canOperate, actions,
    }),
    full && h(ErrorToast, { useUi: session.useUi, actions }),
    selection.opening ? h('p', { className: 'gb-remote-notice', role: 'status' },
      t('Connecting to {name}…', { name: selection.opening.name || selection.opening.id })) : null,
    connectionError ? h('p', { className: 'gb-remote-notice bt-error', role: 'alert' }, hostText(connectionError)) : null,
    !state ? h('div', { className: 'gb-sv-empty', role: 'status' }, connectionError ? t('Connection unavailable') : t('Connecting…'))
      : showingBoard ? h(RemoteWorkBoard, {
        call, roster, revision, ...board, onNavigate: navigateBoard,
        writable: !state.readOnly && !connectionError && !selection.opening,
      })
        : target ? h(PairedSessionView, {
          key: `${current}/${sessionId}/${full}`, roster, sessionTarget: target, actions, call, full,
          paneLeft: docked ? width : RAIL_WIDTH,
          ...(full ? {
            hooks: session.hooks, rosterStore: session.rosterStore, useUi: session.useUi,
            composerCall: call, composerRpc, composerScope: peer.id,
            composerDisabled: Boolean(connectionError || selection.opening),
          } : {}),
          pollInterval: activity ? 700 : 4000, refresh: `${revision}:${state.revision}:${state.liveKey}:${!!activity}`, activity, onResetPart: () => onNavigate(workspaceChatHash(entity.id, activePart)),
          renderComposer: full ? undefined : ({ mode, target, onSent, loading, error }) => mode === 'writable'
            ? h(TextComposer, {
              name: entity.name, prefs, running: !!activity, disabledReason: targetOnly(), disabled: !!(loading || error || connectionError || selection.opening),
              send: (text, requestId) => call('send', { sessionId: target.sessionId, text, requestId }), onSent,
            }) : h(ReadOnlyComposer, { mode, roster }),
        })
          : unavailable ? h('div', { className: 'gb-sv-empty' },
            h('p', { role: 'status' }, t('This conversation moved or closed. Reopen it and try again.')),
            h('button', { type: 'button', className: 'gb-soft', onClick: () => onNavigate(workspaceHash) }, t('Return to workbench')))
            : h('div', { className: 'gb-sv-empty' }, t('No Bots or group chats in this workbench.')))
}
