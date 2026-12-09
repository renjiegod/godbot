import { createElement as h, Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Icon } from '../../../src/client/chat-ui.js'
import { m } from '../../../src/client/machine-copy.js'
import { useRemoteWorkbench, WorkbenchChoices } from '../../../src/client/remote-workbenches.js'
import { remoteBoardHash, remoteBoardRoute } from '../../../src/client/remote-board-routes.js'
import { parseWorkspaceHash, workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'
import { ActivityRow } from '../../../src/client/team-ui/activity-row.js'
import { LeftColumn, RemoteTeamSidebar } from '../../../src/client/team-ui/sidebar.js'
import { MIN_CHAT, RAIL_WIDTH, readSidebar } from '../../../src/client/team-ui/frame-layout.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { BotMark, RoomAvatar } from '../../../src/client/team-ui/mark.js'
import { isHex } from '../../../src/client/team-ui/inks.js'
import { readPreferences } from '../../../src/client/team-ui/storage.js'
import { allThemes, effectsOf, flatWidthOf, layoutOf, themeCss, widthOf } from '../../../src/client/team-ui/themes.js'
import { RemoteWorkBoard } from '../../../src/client/work-board-remote.js'
import { WorkBoardShortcut, WorkspaceActionDock } from '../../../src/client/workspace-actions.js'
import { ReadOnlyComposer, TextComposer } from './Composer.js'
import { isRunning } from './composer-model.js'
import { SessionView } from './SessionView.js'
import { WorkspaceFrame } from './WorkspaceFrame.js'

const EMPTY_ROWS = []
const byId = rows => Object.fromEntries(rows.map(row => [row.id, row]))

function WorkspaceAction({ label, icon, onClick, className = 'gb-workspace-action', ...props }) {
  return h('button', {
    type: 'button', className, 'aria-label': label, title: label, onClick, ...props,
  }, h(Icon, { name: icon, size: 17 }))
}

function MachineControls({ selection, result, manage, local, launchSessions }) {
  const { selectedPeer: peer, choices, opening, open } = selection
  const status = result.error ? 'error' : result.value ? 'connected' : 'pending'
  const name = peer.name || peer.id
  const statusLabel = t(status === 'connected' ? 'Connected' : status === 'error' ? 'Connection unavailable' : 'Connecting…')
  return h('div', { className: 'gb-remote-controls' },
    h('div', {
      className: 'gb-remote-machine', title: t('Remote workbench'), 'data-state': status,
    },
      choices.length > 1
        ? h('select', { value: peer.id, disabled: !!opening, 'aria-label': t('Switch workbench'), onChange: e => void open(e.target.value) },
          h(WorkbenchChoices, { peers: choices }))
        : h('span', { className: 'gb-remote-machine-name', title: name }, name),
      h('span', { className: 'gb-remote-status', role: 'status', title: statusLabel },
        h('span', { className: 'gb-sr-only' }, statusLabel))),
    h('div', { className: 'gb-chat-tools' },
      h(WorkspaceAction, { label: m('Terminal & desktop'), className: 'bt-icon-btn', icon: 'terminal', onClick: launchSessions, disabled: !!opening }),
      h(WorkspaceAction, { label: t('Manage access'), className: 'bt-icon-btn', icon: 'monitor', onClick: manage, 'aria-haspopup': 'dialog' }),
      h(WorkspaceAction, { label: m('This device'), className: 'bt-icon-btn', icon: 'back', onClick: local })))
}

// The workbench grant supplies text history. Full-file links, action cards and
// execution details require endpoints on the host that owns the conversation.
const transcriptKinds = new Set(['user', 'bot', 'post', 'event', 'divider', 'turn-status'])
function transcript(page) {
  const items = (page?.items || []).filter(item => transcriptKinds.has(item.kind))
    .map(({ file, whole, changes, work, nativeReport, delegatedTools, ...row }) => row)
  return { ...page, items }
}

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

export function RemoteWorkspace({ selection, manage, local, launchSessions, route = workspaceHash, onNavigate }) {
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
  const heading = useRef(null)
  const [prefs] = useState(readPreferences)
  const [theme] = useState(() => {
    const themes = allThemes()
    return themeCss(themes[prefs.theme] ?? themes.deepseek, isHex(prefs.accent) ? prefs.accent : undefined)
  })
  useEffect(() => {
    const body = document.body
    body.dataset.btLayout = layoutOf(prefs)
    body.dataset.btEffects = effectsOf(prefs)
    body.style.setProperty('--bt-msg-w', String(widthOf(prefs) / 100))
    body.style.setProperty('--bt-flat-w', String(flatWidthOf(prefs) / 100))
    return () => {
      delete body.dataset.btLayout
      delete body.dataset.btEffects
      body.style.removeProperty('--bt-msg-w')
      body.style.removeProperty('--bt-flat-w')
    }
  }, [prefs])
  useEffect(() => { heading.current?.focus() }, [])
  useEffect(() => {
    if (!drawer || wide) return undefined
    const closeOnEscape = event => {
      if (event.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) setDrawer(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [drawer, wide])

  const state = result.value
  const bots = state?.bots || EMPTY_ROWS
  const rooms = useMemo(() => state?.rooms?.map(room => ({ ...room, members: room.members ?? [] })) || EMPTY_ROWS, [state?.rooms])
  const roster = { ready: !!state, prefs, bots, rooms, byId: byId(bots), roomsById: byId(rooms), readOnly: state?.readOnly, partsRunning: state?.partsRunning }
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
  const intermediatePart = bot && viewed && viewed.head !== sessionId
  const target = entity && !unavailable ? {
    kind: room ? 'room' : 'bot', botId: bot?.id, bot, roomId: room?.id,
    sessionId, activePartId: activePart,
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
  const actions = useMemo(() => ({ openSession, openWorkBoard: navigateBoard }), [openSession, navigateBoard])
  const readPage = useCallback(async (target, cursor) => {
    const room = target.kind === 'room'
    const payload = room ? { roomId: target.roomId } : { botId: target.botId }
    if (target.sessionId !== target.activePartId) payload.partId = target.sessionId
    if (cursor) payload.cursor = cursor
    return transcript(await call(room ? 'room-chat' : 'chat', payload))
  }, [call])

  const docked = wide && !compact
  const showWideSidebar = docked || (drawer && !wide)
  const title = target?.title || t('Remote workbench')
  const connectionError = selection.error || result.error
  const activity = result.error ? null : remoteActivity(state, roster, target, room)
  return h(WorkspaceFrame, {
    'data-godbot-remote-workbench': '',
    'data-sidebar-collapsed': undefined,
    style: { gridTemplateColumns: `${docked ? width : RAIL_WIDTH}px minmax(0, 1fr)` },
    sidebar: h(Fragment, null,
      drawer && !wide ? h('button', { type: 'button', className: 'gb-remote-scrim', 'aria-label': t('Close'), onClick: () => setDrawer(false) }) : null,
      h(LeftColumn, { mode: docked ? 'open' : showWideSidebar ? 'drawer' : 'rail', width: showWideSidebar ? width : RAIL_WIDTH },
        h(RemoteTeamSidebar, {
          state: result.error && state ? { ...state, partsRunning: undefined, work: undefined, activity: undefined } : state,
          selected: target && !showingBoard ? current : '', onSelect: choose, wide: showWideSidebar,
          onToggle: wide ? () => setCompact(value => !value) : () => setDrawer(value => !value),
          dock: h(WorkspaceActionDock, { wide: showWideSidebar },
            h(WorkBoardShortcut, { active: showingBoard, onClick: () => {
              onNavigate(showingBoard ? lastConversation.current : remoteBoardHash())
              setDrawer(false)
            } }),
            h(WorkspaceAction, { label: t('Refresh'), icon: 'refresh', onClick: refresh })),
        }))),
    header: h('div', { className: 'gb-remote-header' },
      h('style', null, theme),
      h('div', { className: 'gb-chat-bar gb-remote-toolbar' },
        !showingBoard ? h('div', { className: 'gb-chat-heading gb-remote-title' },
          target?.roomId ? h(RoomAvatar, { room, roster, size: 20 }) : target?.botId ? h(BotMark, { bot, size: 20 }) : null,
          h('h1', { ref: heading, tabIndex: -1, title }, title),
          target && (conversations.length > 1 || intermediatePart) ? h('select', {
            className: 'gb-remote-parts', value: sessionId, 'aria-label': t('Conversation'), onChange: event =>
              onNavigate(workspaceChatHash(entity.id, event.target.value)),
          }, intermediatePart ? h('option', { value: sessionId }, state.partTitles?.[sessionId] || sessionId) : null,
          conversations.map(item => {
            const label = state.partTitles?.[item.head] || (item.current ? t('Current conversation') : item.head)
            const running = !result.error && roster.partsRunning?.[item.head] === true
            return h('option', { key: item.head, value: item.head }, running ? `${label} · ${t('Running')}` : label)
          })) : null) : null,
        h(MachineControls, { selection, result, manage, local, launchSessions }))),
  },
    selection.opening ? h('p', { className: 'gb-remote-notice', role: 'status' },
      t('Connecting to {name}…', { name: selection.opening.name || selection.opening.id })) : null,
    connectionError ? h('p', { className: 'gb-remote-notice bt-error', role: 'alert' }, hostText(connectionError)) : null,
    !state ? h('div', { className: 'gb-sv-empty', role: 'status' }, connectionError ? t('Connection unavailable') : t('Connecting…'))
      : showingBoard ? h(RemoteWorkBoard, {
        call, roster, revision, ...board, onNavigate: navigateBoard,
        writable: !state.readOnly && !connectionError && !selection.opening,
      })
        : target ? h(SessionView, {
          key: current + '/' + sessionId, roster, sessionTarget: target, actions, readPage,
          pollInterval: 4000, refresh: `${revision}:${!!activity}`, activity, onResetPart: () => onNavigate(workspaceChatHash(entity.id, activePart)),
          renderComposer: ({ mode, target, onSent, loading, error }) => mode === 'writable'
            ? h(TextComposer, {
              name: entity.name, prefs, disabled: !!(loading || error || connectionError || selection.opening),
              send: (text, requestId) => call('send', { sessionId: target.sessionId, text, requestId }), onSent,
            }) : h(ReadOnlyComposer, { mode, roster }),
        })
          : unavailable ? h('div', { className: 'gb-sv-empty' },
            h('p', { role: 'status' }, t('This conversation moved or closed. Reopen it and try again.')),
            h('button', { type: 'button', className: 'gb-soft', onClick: () => onNavigate(workspaceHash) }, t('Return to workbench')))
            : h('div', { className: 'gb-sv-empty' }, t('No Bots or group chats in this workbench.')))
}
