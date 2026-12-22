import { createElement as h, Fragment, lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BrowserDrawerPane, BrowserPanel } from '../../../src/client/browser-viewer.js'
import { conversationToolBindings } from '../../../src/client/conversation-tools.js'
import { m } from '../../../src/client/machine-copy.js'
import { GodbotModal } from '../../../src/client/modal.js'
import { botNativeTarget, nativeMode } from '../../../src/client/native-agent-target.js'
import { BotAgentUsage } from '../../../src/client/provider-agents-usage.js'
import { AgentLogo } from '../../../src/client/team-ui/agent-cards.js'
import { GroupSearch } from '../../../src/client/team-ui/group-search.js'
import { ConversationTools } from '../../../src/client/team-ui/header.js'
import { t } from '../../../src/client/team-ui/i18n.js'

const TerminalPanel = lazy(() => import('../../../src/client/lazy-terminals.js').then(mod => ({ default: mod.TerminalPanel })))

function WorkbenchUsage({ call, botId, name }) {
  const client = useMemo(() => ({
    dispatch({ action, kind, accountId }) {
      if (action !== 'provider-usage' && action !== 'provider-usage-refresh') throw new Error('Unsupported quota request')
      return call('workbench-bot-quota', { botId, kind, accountId, refresh: action === 'provider-usage-refresh' })
    },
  }), [call, botId])
  return h(BotAgentUsage, { client, call, botId, AgentLogo, remoteName: name })
}

// The approval ID belongs to this viewer. A Bot session ID inside a terminal
// open or browser request always refers to the conversation on the target.
export function controlClient(machine, mode, sessionId) {
  const send = (method, request, signal) => machine(method, { sessionId, request }, signal)
  if (mode === 'browser') return { dispatch: request => send('browser.call', request) }
  return {
    terminalOpen: request => send('native.open', request),
    terminalRead: (request, signal) => send('native.read', request, signal),
    terminalWrite: request => send('native.write', request),
    terminalResize: request => send('native.resize', request),
    terminalClose: request => send('native.close', request),
    dispatch({ action, terminalId }) {
      if (action !== 'terminal.history') throw new Error('Unsupported terminal request')
      return send('native.history', { terminalId })
    },
  }
}

export function startControl(callMachine, mode, update) {
  const viewId = crypto.randomUUID()
  const machine = (method, payload, signal) => callMachine(method, payload, viewId, signal)
  let sessionId, timer, stopped = false, ready = false
  function release() {
    if (sessionId) void machine('session.close', { sessionId }).catch(() => {})
    sessionId = undefined
  }
  function stop(error) {
    if (stopped) return
    stopped = true
    clearTimeout(timer)
    release()
    if (error) update({ error })
  }
  async function connect() {
    try {
      if (!sessionId) {
        const hello = await machine('computer.hello', {})
        if (stopped) return
        if (!hello[mode === 'native' ? 'nativeTerminal' : 'browser']) return stop(m('Upgrade the target workbench to use this tool.'))
        if (!hello.enabled) return stop(m('Check Terminal & desktop access on the target computer.'))
      }
      const opening = !sessionId
      const session = sessionId
        ? await machine('session.renew', { sessionId })
        : await machine('session.open', { mode, requestId: crypto.randomUUID() })
      // Closing during session.open must still release the late approval.
      if (stopped) {
        if (opening && session.sessionId && session.state !== 'closed') await machine('session.close', { sessionId: session.sessionId })
        return
      }
      sessionId ??= session.sessionId
      if (!sessionId || session.sessionId !== sessionId || session.mode !== mode) return stop(m('Connection lost'))
      if (session.state === 'approved') {
        if (!ready) {
          const send = (...args) => stopped ? Promise.reject(new Error(m('Session closed'))) : machine(...args)
          update({ client: controlClient(send, mode, sessionId) })
        }
        ready = true
      } else if (session.state === 'pending' && !ready) {
        update({ pending: true })
      } else {
        return stop(m(session.reason === 'denied' ? 'Request declined on the computer' : 'Access ended by the computer'))
      }
      timer = setTimeout(connect, 1200)
    } catch (cause) {
      stop(m(cause.message || 'Connection lost'))
    }
  }
  void connect()
  return stop
}

function NativeDialog({ client, target, close, mode, onModeChange, name }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  // Escape belongs to the CLI. Explicit hand-back is required before closing.
  return h('dialog', { className: 'gb-remote-native', ref: dialog, 'aria-label': target.label, onCancel: event => event.preventDefault() },
    h(Suspense, { fallback: h('p', { role: 'status' }, t('Loading…')) },
      h(TerminalPanel, { client, target, close, mode, onModeChange, remoteName: name })))
}

export function ControlDialog({ callMachine, name, bot, sessionId, target, mode, close, onModeChange, drawer = false }) {
  const kind = mode === 'browser' ? 'browser' : 'native'
  const [attempt, setAttempt] = useState(0)
  const [{ client, pending, error }, setState] = useState({})
  useEffect(() => {
    const stop = startControl(callMachine, kind, setState)
    const suspend = () => {
      if (document.hidden) stop(m('Session ended when this tab went into the background'))
    }
    const leave = () => stop(m('Connection lost'))
    window.addEventListener('pagehide', leave)
    document.addEventListener('visibilitychange', suspend)
    return () => {
      window.removeEventListener('pagehide', leave)
      document.removeEventListener('visibilitychange', suspend)
      stop()
    }
  }, [callMachine, kind, attempt])
  if (!client) return h(drawer ? 'div' : GodbotModal, drawer ? { className: 'bt-browser-empty-mark' }
    : { title: name + ' · ' + (kind === 'browser' ? m('Bot browser') : m('Native terminal')), close, closeLabel: t('Close') },
    error ? h(Fragment, null,
      h('p', { role: 'alert', className: 'bt-error' }, error),
      h('button', { type: 'button', className: 'bt-soft', onClick: () => { setState({}); setAttempt(n => n + 1) } }, t('Retry')))
      : h('p', { role: 'status' }, pending ? m('Waiting for approval on {name}', { name }) : t('Connecting…')))
  if (kind === 'browser') return h(drawer ? BrowserDrawerPane : BrowserPanel, { client, bot, sessionId, close, remoteName: name })
  return h(NativeDialog, { client, target, close, mode, onModeChange, name })
}

// Only the target can resolve a sandbox account or an automatic route. The
// display projection includes nativeAgent only for supported, fixed routes.
function projectedTarget(bot, sessionId, roster) {
  return bot?.nativeAgent && botNativeTarget({
    id: bot.id, name: bot.name, sessionId: bot.sessionId, model: bot.nativeAgent,
  }, sessionId, roster)
}

export function WorkbenchTools({ bot, room, roster, actions, sessionId, useSessions, device, call, callMachine, name, canOperate, opening }) {
  const [mode, setMode] = useState(null)
  const close = () => setMode(null)
  const supports = capability => roster.capabilities?.includes(capability)
  const upgrade = m('Upgrade the target workbench to use this tool.')
  const disabled = opening ? t('Connecting…') : canOperate ? undefined
    : roster.readOnly ? t('This host is read-only.') : supports('workbench-session-v1') ? t('Connection unavailable') : upgrade
  const reason = capability => disabled ?? (supports(capability) ? undefined : upgrade)
  const nativeDisabled = reason('workbench-native-terminal-v1')
  const browserDisabled = disabled ?? (supports('workbench-browser-v1') ? undefined
    : supports('workbench-native-terminal-v1') ? t('Browser controls are unavailable for this conversation here.') : upgrade)
  const groupDisabled = reason('workbench-group-search-v1')
  const target = projectedTarget(bot, sessionId, roster)
  const toolActions = {
    ...actions,
    showDetails: (id, tab) => {
      if (id !== sessionId) return
      if (nativeMode(tab) && target) setMode(nativeMode(tab))
      else actions.showDetails?.(id, tab)
    },
    openGroupSearch: () => setMode('search'),
    closeGroupSearch: close,
    godbot: {
      ...actions.godbot,
      // A local phone workspace is a team scope without a machine transport.
      ...(callMachine === null ? {} : conversationToolBindings(null, {
        nativeDisabled, browserDisabled, computerDisabled: canOperate && roster.botManagement ? undefined : t('Available directly on the target computer.'),
        nativeTarget: projectedTarget, openBrowser: () => setMode('browser'),
      })),
      botAgentUsage: ({ botId }) => h(WorkbenchUsage, { call, botId, name }),
    },
  }
  return h(Fragment, null,
    h(ConversationTools, { bot, room, sessionId, roster, actions: toolActions, useSessions, engine: bot?.engine,
      viewedPart: sessionId, terminalActive: Boolean(roster.nativeTerminals?.[sessionId]),
      disabledReason: room ? groupDisabled : reason('workbench-bot-usage-v1'), newSessionDisabledReason: disabled ?? null, device }),
    mode === 'search' && room && !groupDisabled && createPortal(h(GroupSearch, { call, room, roster, actions: toolActions }), document.body),
    mode && bot && (mode === 'browser' ? !browserDisabled && (bot.sessionId ?? bot.id) === sessionId : !nativeDisabled && target)
      ? createPortal(h(ControlDialog, { callMachine, name, bot, sessionId, target, mode, close, onModeChange: setMode }), document.body) : null)
}
