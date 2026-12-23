import { createElement as h, Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { ContextMenu } from '../../../src/client/team-ui/context-menu.js'
import { useViewport } from '../../../src/client/team-ui/motion.js'
import { detailRequest } from './workbench-bot-model.js'
import { WorkbenchBotDetails } from './WorkbenchBotDetails.js'
import { roomMember } from '../../../src/client/team-ui/sources.js'
import { useRemoteWorkbench } from '../../../src/client/remote-workbenches.js'
import { workbenchSyncCapability } from '../../../src/client/workbench-sync.js'
import { remoteBoardHash, remoteBoardRoute } from '../../../src/client/remote-board-routes.js'
import { workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'
import { ActivityRow } from '../../../src/client/team-ui/activity-row.js'
import { LeftColumn, RemoteTeamSidebar } from '../../../src/client/team-ui/sidebar.js'
import { frameLayout, MIN_CHAT, RAIL_WIDTH, readSidebar } from '../../../src/client/team-ui/frame-layout.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { CommandPalette } from '../../../src/client/team-ui/palette.js'
import { ErrorToast } from '../../../src/client/team-ui/feedback.js'
import { isHex } from '../../../src/client/team-ui/inks.js'
import { readPreferences } from '../../../src/client/team-ui/storage.js'
import { allThemes, effectsOf, flatWidthOf, layoutOf, themeCss, usesConversationLayout, widthOf } from '../../../src/client/team-ui/themes.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'
import { RemoteWorkBoard } from '../../../src/client/work-board-remote.js'
import { WorkBoardShortcut, WorkspaceActionDock, WorkspaceActions } from '../../../src/client/workspace-actions.js'
import { workbenchChatFile, workbenchMarkdownImages } from '../workbench-images.js'
import { ComputerControlsButton } from './ComputerControls.js'
import { targetOnly, workbenchComposerRpc, workbenchConversationSchedules, WorkbenchDialog, WorkbenchFooter, WorkbenchHeader } from './WorkbenchControls.js'
import { useWorkbenchRoster } from './workbench-display.js'
import { useWorkbenchSession } from './workbench-session.js'
import { ReadOnlyComposer, TextComposer } from './Composer.js'
import { isRunning, WORKBENCH_CHAT_FILES, WORKBENCH_CHAT_FILE_CHUNKS } from './composer-model.js'
import { PairedSessionView } from './PairedSessionView.js'
import { PhoneBotsButton, PhoneBotsDialog, phoneLabel, workspaceName } from './PhoneBots.js'
import { PhoneTargetStatus, PhoneWorkbenchFooter, usePhoneWorkbench } from './phone-workbench.js'
import { WorkspaceFrame } from './WorkspaceFrame.js'
import { parseWorkbenchChat, workbenchChatHash, workbenchChatTarget, workbenchConversationOf } from './workbench-location.js'

const activityLabels = { thinking: 'Thinking…', sending: 'Sending…', searching: 'Searching…' }

function followChat(bot) {
  return workbenchChatHash(bot.id, workbenchConversationOf(bot, bot.sessionId)?.id)
}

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
  const names = group.map(member => roomMember(roster, room, member.botId)?.name).filter(Boolean)
  const detail = count > 0 ? t('{count} background tasks', { count }) : names.join(', ')
  const starts = group.map(member => member.since).filter(at => at > 0)
  return h(ActivityRow, {
    bot, room, roster, label, detail, status: true,
    markState: category === 'thinking' && !background ? 'thinking' : 'working',
    at: turnAt ?? (starts.length ? Math.min(...starts) : undefined),
  })
}

export function RemoteWorkspace(props) {
  const source = useRemoteWorkbench(props.selection.selectedPeer.id, true)
  return h(WorkbenchSurface, { ...props, ...source })
}

export function PhoneWorkspace({ workspace, onOpen, remote, ...props }) {
  const source = usePhoneWorkbench(workspace, remote?.id)
  const peer = remote
    ? { id: remote.id + '/phone-' + workspace, name: (remote.name || remote.id) + ' · ' + workspaceName({ workspace }) }
    : { id: 'phone-' + workspace, name: workspaceName({ workspace }) }
  const phone = useMemo(() => ({ workspace, remote }), [workspace, remote])
  return h(WorkbenchSurface, { ...props, ...source, selection: { selectedPeer: peer }, phone, onOpen })
}

function WorkbenchSurface({ selection, manage, local, launchSessions, colorSchemeControl, route = workspaceHash, onNavigate,
  call, result, revision, refresh, phone, onOpen }) {
  const peer = selection.selectedPeer
  const board = remoteBoardRoute(route)
  const showingBoard = !!board
  const chat = parseWorkbenchChat(route)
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
  const [menu, setMenu] = useState(null)
  const closeDetails = useCallback(() => setPanel(null), [])
  const showBot = useCallback((botId, tab, renaming = false) => {
    setDrawer(false)
    setPanel({ botId, tab, renaming })
  }, [])
  const state = result.value
  const full = state?.capabilities?.includes('workbench-session-v1') === true && !state.readOnly
  const connectionError = selection.error || result.error
  const syncEnabled = state?.capabilities?.includes(workbenchSyncCapability) === true
  const markdownImages = state?.capabilities?.includes(workbenchMarkdownImages) === true
  const syncEpoch = connectionError ? null : state?.liveKey?.split(':', 1)[0]
  const canOperate = full && !connectionError && !selection.opening
  const [savedPrefs] = useState(readPreferences)
  const prefs = state?.prefs ?? savedPrefs
  const roster = useWorkbenchRoster(state, prefs, call, revision)
  const session = useWorkbenchSession(peer.id, roster, call, refresh, Boolean(phone))
  const composerRpc = useMemo(() => workbenchComposerRpc(call), [call])
  const conversationSchedules = useMemo(() => workbenchConversationSchedules(call), [call])
  const receipts = state?.capabilities?.includes('workbench-chat-input-status-v1') === true
  const readInputStatus = useCallback((request, signal) => call('chat-input-status', request, signal), [call])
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
  const selectedBot = panel?.botId && bots.find(item => item.id === panel.botId)
  useViewport(!!selectedBot)
  const layout = frameLayout({
    viewport: globalThis.innerWidth, sidebarWidth: width, pref: compact ? 'rail' : 'open', drawer,
    panel: selectedBot ? { view: 'details', yielded: true } : null,
  })
  useEffect(() => {
    if (panel?.botId && !selectedBot) setPanel(null)
  }, [panel, selectedBot])
  const current = entity ? (room ? 'room/' : 'bot/') + entity.id : ''
  const selectedChat = workbenchChatTarget(entity, room, chat)
  const unavailable = !showingBoard && route !== workspaceHash && (!chat || !selectedChat)
  const sessionId = selectedChat?.sessionId
  const target = entity && selectedChat && !unavailable ? {
    ...selectedChat, kind: room ? 'room' : 'bot', botId: bot?.id, bot, roomId: room?.id, title: entity.name,
  } : null

  useEffect(() => {
    if (!showingBoard && !unavailable) lastConversation.current = route
    setDrawer(false)
  }, [route, showingBoard, unavailable])
  const choose = useCallback(key => {
    const group = key.startsWith('room/')
    const id = key.slice(group ? 5 : 4)
    const selected = (group ? rooms : bots).find(item => item.id === id)
    if (selected) onNavigate(group ? workbenchChatHash(selected.id) : followChat(selected))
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
  const forkPart = useCallback(async (botId, sessionId, mode) => {
    const fork = await call('bot-fork-part', { botId, sessionId, mode })
    refresh()
    if (viewRef.current === viewIdentity && fork?.sourceSessionId === sessionId && fork.sessionId) {
      onNavigate(workbenchChatHash(botId, fork.sessionId))
    }
  }, [call, refresh, viewIdentity, onNavigate])
  const openPart = useCallback(async (id, partId) => {
    const bot = bots.find(item => item.id === id)
    const conversation = workbenchConversationOf(bot, partId)
    if (canOperate && bot) {
      await call('bot-open-part', { botId: id, sessionId: partId })
      refresh()
    }
    if (viewRef.current === viewIdentity) {
      onNavigate(conversation?.head === partId && (canOperate || conversation.background || partId === bot?.sessionId)
        ? workbenchChatHash(id, conversation.id) : workspaceChatHash(id, partId))
    }
  }, [bots, canOperate, call, refresh, viewIdentity, onNavigate])
  const followOnSend = useCallback(() => {
    if (chat?.partId && target && !target.isArchivedPart) {
      onNavigate(workbenchChatHash(entity.id, target.conversationId), { replace: true })
    }
  }, [chat?.partId, entity?.id, target?.conversationId, target?.isArchivedPart, onNavigate])
  const actions = useMemo(() => ({
    ...(full ? { ...session.actions, newPart } : {}),
    ...(!phone && bot ? {
      showDetails: (_, tab) => showBot(bot.id, tab),
      ...(canOperate && state?.botManagement ? { phoneControl: (id, params) => detailRequest(call, id)('phone-control', { botId: id, ...params }) } : {}),
    } : {}),
    ...(phone && canOperate ? {
      forkPart,
      showDetails: () => setPanel('details'),
      resume: async botId => {
        await call('resume', { botId, sessionId })
        refresh()
      },
      reopenPart: (id, part) => openPart(id, part).catch(error => session.actions.reportError(error, 'open-session')),
    } : {}),
    openSession, openWorkBoard: navigateBoard, godbot: {
      ...(phone ? { phoneWorkspace: true } : {}),
      ...(full ? { conversationSchedules } : {}),
    },
    openPart,
    openSettings: phone ? undefined : () => setPanel('settings'),
    closePalette: () => setPanel(current => current === 'search' ? null : current),
  }), [full, session.actions, newPart, bot?.id, showBot, state?.botManagement, conversationSchedules, openSession, navigateBoard, openPart, phone, canOperate, forkPart, sessionId, call, refresh])
  const sessionRows = useMemo(() => ({
    byId: Object.fromEntries(Object.entries(roster.partActivity ?? {}).map(([id, at]) => [id, { updatedAt: at }])),
  }), [roster.partActivity])
  const useSessions = useCallback(selector => selector(sessionRows), [sessionRows])
  const conversationLayout = !showingBoard && usesConversationLayout(roster, sessionId)
  // Release the body's layout marker before the returning local header sets it.
  useLayoutEffect(() => {
    document.body.toggleAttribute('data-gb-conversation', conversationLayout)
    return () => document.body.removeAttribute('data-gb-conversation')
  }, [conversationLayout])
  // Follow the chat when it changes, just like the local details drawer.
  // A context-menu selection can be different until the next navigation.
  useLayoutEffect(() => {
    setMenu(null)
    setPanel(previous => previous?.botId && !showingBoard && bot && !phone
      ? previous.botId === bot.id ? previous : { botId: bot.id }
      : null)
  }, [route])
  const remotePhoneError = phone?.remote && !state && connectionError
  useEffect(() => {
    if (remotePhoneError) setPanel(null)
  }, [remotePhoneError])

  const docked = selectedBot ? layout.left === 'open' : wide && !compact
  const showWideSidebar = docked || (drawer && !wide)
  const title = target?.title || t('Remote workbench')
  const activity = result.error ? null : remoteActivity(state, roster, target, room)
  const toggleBoard = () => {
    onNavigate(showingBoard ? lastConversation.current : remoteBoardHash())
    setDrawer(false)
  }
  return h(WorkspaceFrame, {
    ...(phone ? { 'data-godbot-phone-workbench': phone.workspace, 'data-godbot-phone-peer': phone.remote?.id } : { 'data-godbot-remote-workbench': '' }),
    'data-sidebar-collapsed': undefined,
    style: { gridTemplateColumns: `${docked ? width : RAIL_WIDTH}px minmax(0, 1fr)` },
    sidebar: h(Fragment, null,
      drawer && !wide ? h('button', { type: 'button', className: 'gb-remote-scrim', 'aria-label': t('Close'), onClick: () => setDrawer(false) }) : null,
      h(LeftColumn, { mode: docked ? 'open' : showWideSidebar ? 'drawer' : 'rail', width: showWideSidebar ? width : RAIL_WIDTH },
        h(RemoteTeamSidebar, {
          state: result.error ? { ...roster, partsRunning: undefined, work: undefined, activity: undefined } : roster,
          onBotMenu: phone ? undefined : setMenu,
          selected: target && !showingBoard ? current : '', onSelect: choose, wide: showWideSidebar,
          onToggle: wide ? () => setCompact(value => !value) : () => setDrawer(value => !value),
          onSearch: () => setPanel('search'), disabledReason: phone ? phoneLabel('Manage Bots on your phone.', '请在手机上管理团队。') : targetOnly(),
          status: phone && showWideSidebar && h('div', { className: 'gb-phone-workspace' }, peer.name,
            !showingBoard && bot && sessionId && !target?.isArchivedPart && h(PhoneTargetStatus, {
              key: peer.id + sessionId, call, sessionId, revision,
            })),
          dock: phone ? h(WorkspaceActionDock, { wide: showWideSidebar, computerControls: true },
            h(PhoneBotsButton, { wide: showWideSidebar, onOpen: () => setPanel('phone-bots') }),
            h(WorkBoardShortcut, { active: showingBoard, onClick: toggleBoard }))
            : h(WorkspaceActions, { wide: showWideSidebar, disabledReason: targetOnly(),
              computerButton: () => h(Fragment, null,
                h(PhoneBotsButton, { wide: showWideSidebar, onOpen: () => setPanel('phone-bots') }),
                h(ComputerControlsButton, { onOpen: manage })), boardActive: showingBoard,
              onWorkBoard: toggleBoard }),
          footer: phone ? h(PhoneWorkbenchFooter, { wide: showWideSidebar, local, refresh, remote: phone.remote })
            : h(WorkbenchFooter, { selection, result, wide: showWideSidebar, refresh, local, manage,
              settings: panel === 'settings', onSettings: () => setPanel(value => value === 'settings' ? null : 'settings') }),
        }))),
    header: h(Fragment, null, h('style', null, theme), (target || showingBoard) && h(WorkbenchHeader, {
      board: showingBoard, canOperate, call, callMachine: phone ? null : selection.callMachine, peerName: peer.name || peer.id,
      bot, room, sessionId, roster, actions, useSessions, title, detailsOpen: !!selectedBot && selectedBot.id === bot?.id,
      details: () => {
        if (phone || !bot) setPanel('details')
        else if (selectedBot?.id === bot.id) closeDetails()
        else showBot(bot.id)
      }, launchSessions, opening: selection.opening,
    })),
  },
    menu && roster.byId[menu.id] && createPortal(h(ContextMenu, {
      menu: { ...menu, detailsOnly: true }, roster, useWork: session.hooks.useWork,
      actions: {
        closeMenu: () => setMenu(null), reportError: session.actions.reportError,
        openBotDetails: id => showBot(id),
        renameBot: canOperate && state?.botManagement ? id => showBot(id, 'details', true) : undefined,
      },
    }), document.body),
    selectedBot && h(WorkbenchBotDetails, {
      key: JSON.stringify([peer.id, selectedBot.id]), start: panel, selected: selectedBot,
      peer, roster, session, call, callMachine: selection.callMachine, refresh, canOperate,
      layout, useSessions, actions, close: closeDetails, onNavigate, currentId: bot?.id,
    }),
    panel === 'search' && h(CommandPalette, { roster, actions, useSessions, placeholder: t('Search Bots and chats') }),
    (panel === 'phone-bots' || (phone && panel === 'details')) && h(PhoneBotsDialog, {
      remote: phone ? phone.remote : peer,
      target: panel === 'details' && bot ? { workspace: phone.workspace, id: bot.id } : undefined,
      onSaved: refresh, close: () => setPanel(null),
      onOpen: next => { setPanel(null); setDrawer(false); onOpen(next) },
    }),
    !phone && (panel === 'details' || panel === 'settings') && h(WorkbenchDialog, {
      panel, close: closeDetails, room, roster, selection, refresh, manage, colorSchemeControl, showBot,
    }),
    full && h(ErrorToast, { useUi: session.useUi, actions }),
    selection.opening ? h('p', { className: 'gb-remote-notice', role: 'status' },
      t('Connecting to {name}…', { name: selection.opening.name || selection.opening.id })) : null,
    connectionError && !remotePhoneError ? h('p', { className: 'gb-remote-notice bt-error', role: 'alert' }, hostText(connectionError)) : null,
    remotePhoneError ? h('div', { className: 'gb-sv-empty gb-phone-unavailable' },
      h('strong', null, peer.name),
      h('p', { role: 'alert' }, connectionError),
      h('div', { className: 'gb-modal-actions' },
        h('button', { type: 'button', className: 'bt-soft', onClick: local }, phoneLabel('Back to remote workbench', '返回远程工作台')),
        h('button', { type: 'button', className: 'bt-btn bt-btn-primary', onClick: refresh }, t('Refresh'))))
      : !state ? (connectionError
      ? h('div', { className: 'gb-sv-empty', role: 'status' }, t('Connection unavailable'))
      : h(PageLoadingTransition, { variant: 'boot', contained: true, title: peer.name || t('Remote workbench'), label: t('Connecting…') }))
      : showingBoard ? h(RemoteWorkBoard, {
        call, roster, revision, ...board, onNavigate: navigateBoard,
        writable: !state.readOnly && !connectionError && !selection.opening,
      })
        : target ? h(PairedSessionView, {
          key: `${current}/${target.isArchivedPart ? `part:${sessionId}` : target.conversationId ?? entity.id}/${full}`, roster, sessionTarget: target, actions, call, full,
          syncEnabled, syncEpoch, markdownImages, chatFiles: full && state.capabilities.includes(workbenchChatFile), tailWake: revision, liveWork: connectionError ? null : state.work ?? null,
          paneLeft: docked ? width : RAIL_WIDTH, onSending: followOnSend, onRemoteSent: refresh,
          ...(full ? {
            hooks: session.hooks, rosterStore: session.rosterStore, useUi: session.useUi,
            composerCall: call, composerRpc, composerScope: peer.id,
            composerCanAttachFiles: state.capabilities.includes(WORKBENCH_CHAT_FILES),
            composerCanChunkFiles: state.capabilities.includes(WORKBENCH_CHAT_FILE_CHUNKS),
            composerDisabled: Boolean(connectionError || selection.opening),
            composerConnectionError: Boolean(connectionError),
            readInputStatus: receipts ? readInputStatus : undefined,
          } : {}),
          pollInterval: activity ? 700 : 4000, refresh: `${revision}:${state.revision}:${state.liveKey}:${!!activity}`, activity, onResetPart: () => onNavigate(room ? workbenchChatHash(entity.id) : followChat(bot)),
          renderComposer: full ? undefined : ({ mode, target, onSent, loading, error }) => mode === 'writable'
            ? h(TextComposer, {
              name: entity.name, prefs, running: !!activity, disabledReason: targetOnly(), disabled: !!(loading || error || connectionError || selection.opening),
              send: (text, requestId) => call('send', { sessionId: target.sessionId, text, requestId }), onSending: followOnSend, onSent,
            }) : h(ReadOnlyComposer, { mode, roster }),
        })
          : unavailable ? h('div', { className: 'gb-sv-empty' },
            h('p', { role: 'status' }, t('This conversation moved or closed. Reopen it and try again.')),
            h('button', { type: 'button', className: 'gb-soft', onClick: () => onNavigate(workspaceHash) }, t('Return to workbench')))
            : h('div', { className: 'gb-sv-empty' }, t('No Bots or group chats in this workbench.')))
}
