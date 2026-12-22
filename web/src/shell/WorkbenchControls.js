import { createElement as h, Fragment, lazy, Suspense, useMemo, useState } from 'react'
import { roomMembers } from '../../../src/client/team-ui/sources.js'
import { AutomationSetupPage } from '../../../src/client/automation-setup.js'
import { Icon } from '../../../src/client/chat-ui.js'
import { m } from '../../../src/client/machine-copy.js'
import { GodbotModal } from '../../../src/client/modal.js'
import { WorkbenchChoices } from '../../../src/client/remote-workbenches.js'
import { AgentBadge } from '../../../src/client/team-ui/agent-badge.js'
import { conversationOfPart, conversationTitle } from '../../../src/client/team-ui/bot-sessions.js'
import { BotHeaderModel, ConversationBar, GoArrow } from '../../../src/client/team-ui/header.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { botState, BotAvatar, RoomAvatar } from '../../../src/client/team-ui/mark.js'
import { ModelMenu } from '../../../src/client/team-ui/model-menu.js'
import { effortName } from '../../../src/client/team-ui/model-options.js'
import { AccountLauncher, SidebarFooter } from '../../../src/client/team-ui/sidebar.js'
import { WorkbenchTools } from './WorkbenchTools.js'

export const targetOnly = () => t('Available directly on the target computer.')

function Tool({ label, icon, action, disabledReason, className = 'bt-icon-btn' }) {
  return h('button', {
    type: 'button', className, 'aria-label': label, title: disabledReason ? label + ' · ' + disabledReason : label,
    disabled: Boolean(disabledReason), 'aria-description': disabledReason, onClick: action,
  }, typeof icon === 'string' ? h(Icon, { name: icon, size: 17 }) : icon)
}

export function WorkbenchHeader({ bot, room, sessionId, roster, actions, useSessions, details, detailsOpen, launchSessions, opening, title, board, canOperate, call, callMachine, peerName }) {
  const computer = launchSessions && h(Tool, { label: m('Terminal & desktop'), icon: 'monitor', action: launchSessions, disabledReason: opening ? t('Connecting…') : undefined })
  if (board) return h('div', { className: 'gb-remote-board-tools' }, computer)
  const name = room?.name || bot?.name || title
  const currentTitle = conversationTitle(sessionId, { bot, room, roster, title: roster.partTitles?.[sessionId] })
  const heading = h(Fragment, null,
    h('button', { type: 'button', className: 'bt-pill', 'aria-label': t('View conversation details'), 'aria-expanded': detailsOpen, onClick: details },
      bot ? h(BotAvatar, { bot, size: 24, badge: false,
        state: botState(roster.partsRunning?.[sessionId], roster.activity?.[bot.id], !!roster.questions?.[sessionId]) }) : room ? h(RoomAvatar, { room, roster, size: 24 }) : null,
      h('span', { className: 'bt-pill-name' }, name, bot?.engine && h(AgentBadge, { engine: bot.engine })),
      h('span', { className: 'bt-pill-go', 'aria-hidden': true }, h(GoArrow))),
    bot && (canOperate ? h(BotHeaderModel, { bot, roster, actions, sessionId, onOpen: actions.showDetails ? () => actions.showDetails(sessionId, 'details') : details })
      : bot.modelName && h('span', { className: 'gb-bot-model' },
        h('span', { className: 'gb-bot-model-copy' }, h('span', { className: 'gb-bot-model-name' }, bot.modelName),
          bot.effortName && h('span', { className: 'gb-bot-model-effort' }, effortName({ id: bot.effortName }) || bot.effortName)))))
  return h('div', { className: 'bt-head' },
    h(ConversationBar, { heading, title: currentTitle, conversationId: (bot && conversationOfPart(bot, sessionId)?.id) || sessionId },
      h(WorkbenchTools, { key: JSON.stringify([sessionId, canOperate]), bot, room, sessionId, roster, actions, useSessions,
        canOperate, opening, device: computer, call, callMachine, name: peerName })))
}

export function WorkbenchFooter({ selection, result, wide, refresh, local, manage, settings, onSettings }) {
  const { selectedPeer: peer, choices, opening, open } = selection
  const status = result.error ? 'error' : result.value ? 'connected' : 'pending'
  const connection = t(status === 'connected' ? 'Connected' : status === 'error' ? 'Connection unavailable' : 'Connecting…')
  const name = peer.name || peer.id
  const machine = h('div', { className: 'gb-remote-machine', 'data-state': status, title: name + ' · ' + connection },
    choices.length > 1 && wide
      ? h('select', { value: peer.id, disabled: !!opening, 'aria-label': t('Switch workbench'), onChange: e => void open(e.target.value) }, h(WorkbenchChoices, { peers: choices }))
      : h('button', { type: 'button', onClick: manage, 'aria-label': t('Switch workbench'), title: name, className: 'gb-remote-machine-name' }, wide ? name : h(Icon, { name: 'monitor', size: 16 })),
    h('span', { className: 'gb-remote-status', role: 'status' }, h('span', { className: 'gb-sr-only' }, connection)))
  return h(SidebarFooter, { wide, leading: machine,
    plugins: h(Tool, { label: m('This device'), icon: 'back', action: local, className: 'bt-round' }),
    settings: h(AccountLauncher, { seat: false, settingsOpen: settings, openSettings: onSettings, actions: { closeSettings: onSettings } }),
    railNew: result.error && h(Tool, { label: t('Refresh'), icon: 'refresh', action: refresh, className: 'bt-round' }) })
}

const BotSettingsList = lazy(() => import('../../../src/client/team-ui/settings.js').then(mod => ({ default: mod.BotSettingsList })))

export function WorkbenchDialog({ panel, close, room, roster, selection, refresh, manage, colorSchemeControl, showBot }) {
  const details = panel === 'details'
  const peer = selection.selectedPeer
  return h(GodbotModal, { title: details ? (room?.name || t('Conversation')) : t('Settings'), close, closeLabel: t('Close') },
    details && room && h('p', { className: 'bt-set-hint' }, roomMembers(roster, room).map(member => member.name).join(', ')),
    h('div', { className: 'bt-set-row' }, h('span', null, t('Remote workbench')), h('strong', null, peer.name || peer.id)),
    !details && colorSchemeControl,
    !details && roster.bots.length > 0 && h(Suspense, { fallback: t('Loading…') },
      h(BotSettingsList, { roster, onOpen: showBot })),
    h('div', { className: 'gb-remote-dialog-actions' },
      h('button', { type: 'button', className: 'bt-soft', onClick: () => { close(); manage() } }, t('Manage access')),
      h('button', { type: 'button', className: 'bt-soft', onClick: refresh }, t('Refresh'))))
}

export function WorkbenchModelMenu({ bot, roster, actions }) {
  const { agentModels, efforts, refreshModels, updateBot } = actions
  const [error, setError] = useState('')
  const modelActions = useMemo(() => ({ agentModels, efforts, refreshModels, updateBot }),
    [agentModels, efforts, refreshModels, updateBot])
  async function run(request) {
    setError('')
    try {
      return await request
    } catch (cause) {
      setError(hostText(cause?.message || String(cause)))
    }
  }
  return h(Fragment, null,
    h(ModelMenu, { bot, roster, actions: modelActions, wide: true, inline: true, run }),
    error && h('p', { className: 'bt-error', role: 'alert' }, error))
}

const scheduleEndpoints = Object.freeze({
  'automation.setup.view': 'automation-view',
  'automation.setup.create': 'automation-create',
  'automation.setup.change': 'automation-change',
  'automation.setup.history': 'automation-history',
})

function WorkbenchSchedules({ call, conversation, actions, close, ...props }) {
  const { id, sessionId } = conversation
  const client = useMemo(() => ({
    dispatch({ action, ...fields }) {
      if (!Object.hasOwn(scheduleEndpoints, action)) throw new Error('Unsupported workbench request')
      return call(scheduleEndpoints[action], { ...fields, conversation: { id, sessionId } })
    },
  }), [call, id, sessionId])
  return h(AutomationSetupPage, {
    ...props, client, conversation, close,
    actions: { ...actions, closeSettings: close, openSession: partId => actions.openPart(id, partId) },
  })
}

export function workbenchConversationSchedules(call) {
  return props => h(WorkbenchSchedules, { ...props, call })
}

export function workbenchComposerRpc(call) {
  return async (method, { request }) => {
    try {
      if (method === 'session/state') return { ok: true, value: await call('workbench-session-state', request) }
      if (method !== 'session/updateQueue') throw new Error('Unsupported workbench request')
      if (request.action?.kind === 'steer') {
        const { sessionId, itemId } = request
        return { ok: true, value: await call('chat-queue-steer', { sessionId, itemId }) }
      }
      return { ok: true, value: await call('chat-queue-update', request) }
    } catch (error) {
      if (!error?.code) throw error
      return { ok: false, error: { code: error.code, message: error.message } }
    }
  }
}
