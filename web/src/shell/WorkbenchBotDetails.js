import { createElement as h, Fragment, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { botDetailControls } from '../../../src/client/bot-detail-controls.js'
import { GodbotModal } from '../../../src/client/modal.js'
import { BotPanel } from '../../../src/client/team-ui/browser-pane.js'
import { hostText, t } from '../../../src/client/team-ui/i18n.js'
import { MemoryDialog } from '../../../src/client/team-ui/memory-panel.js'
import { SectionContext } from '../../../src/client/team-ui/section-context.js'
import { createSource } from '../../../src/client/team-ui/sources.js'
import { teamActions } from '../../../src/client/team-ui/team-actions.js'
import { stripHeader } from '../../../src/client/team-ui/text.js'
import { useWrappedActions } from '../../../src/client/team-ui/wrapped-actions.js'
import { workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'
import { detailActions, detailRequest, detailRoster } from './workbench-bot-model.js'
import { createStoreHook } from './cordis-shim.js'
import { readPairedPage } from './PairedSessionView.js'
import { WorkbenchModelMenu } from './WorkbenchControls.js'
import { ControlDialog } from './WorkbenchTools.js'
import { joinWorkbenchText } from './workbench-timeline.js'

const MainBotsSection = lazy(() => import('../../../src/client/team-ui/settings.js').then(mod => ({ default: mod.MainBotsSection })))
const emptyMap = select => select({})
const detailCapability = 'workbench-bot-details-v1'
const message = cause => hostText(cause?.message || String(cause))

// A manual refresh, a saved edit and a feed update may finish out of order.
// Keep the same mounted editor while re-reading the selected Bot.
function useBotDetail(read, enabled, roster, botId) {
  const [state, setState] = useState({})
  const latest = useRef(0)
  const reload = useCallback(async signal => {
    const ticket = ++latest.current
    try {
      const detail = await read('view', {}, signal)
      if (detail?.bot?.id !== botId) throw new Error(t('Could not read Bot details.'))
      if (ticket === latest.current && !signal?.aborted) setState({ detail })
    } catch (cause) {
      if (ticket === latest.current && !signal?.aborted) setState({ error: message(cause) })
    }
  }, [read, botId])
  useEffect(() => {
    if (!enabled) { setState({}); return }
    const controller = new AbortController()
    void reload(controller.signal)
    return () => { controller.abort(); latest.current++ }
  }, [enabled, reload, roster.revision, roster.liveKey, roster.modelsKey])
  return { ...state, reload }
}

async function conversationMarkdown(call, bot, sessionId) {
  const target = { kind: 'bot', botId: bot.id, sessionId, activePartId: sessionId }
  const pages = [], seen = new Set()
  let cursor
  do {
    const page = await readPairedPage(call, target, cursor)
    pages.push(page.items)
    cursor = page.cursor
    const key = JSON.stringify(cursor)
    if (cursor && seen.has(key)) throw new Error(t('Could not read Bot details.'))
    seen.add(key)
  } while (cursor)
  return joinWorkbenchText(pages.reverse().flat())
    .filter(row => row.text && (row.kind === 'user' || row.kind === 'bot'))
    .map(row => '**' + (row.kind === 'user' ? t('You') : bot.name) + ':** ' + stripHeader(row.text).trim())
    .join('\n\n')
}

function DetailSettings({ page, roster, actions, name, bot, close }) {
  const [error, setError] = useState('')
  const run = async request => {
    try { await request; setError(''); return true }
    catch (cause) { setError(message(cause)); return false }
  }
  if (page === 'automation') return actions.godbot.conversationSchedules({
    conversation: { id: bot.id, sessionId: bot.sessionId }, panel: true, roster, actions, close,
  })
  if (page === 'bots') return h(GodbotModal, { title: t('Bots'), close, closeLabel: t('Close') },
    h(Suspense, { fallback: t('Loading…') }, h(MainBotsSection, { roster, actions, run })),
    error && h('p', { className: 'bt-error', role: 'alert' }, error))
  const library = page === 'capabilities'
  return h(GodbotModal, { title: t(library ? 'Shared capabilities' : 'Settings'), close, closeLabel: t('Close') },
    library && roster.capabilities.map(item => h('div', { className: 'bt-set-row', key: item.name },
      h('span', { className: 'bt-set-copy' }, item.name, h('small', { className: 'bt-set-hint' }, item.description || item.kind)))),
    h('p', { className: 'bt-set-hint' }, t(library ? 'Manage the shared library on {name}.' : 'Manage accounts and providers on {name}.', { name })))
}

function LimitedDetails({ reason, retry, canOperate, bot, roster, actions }) {
  return h(Fragment, null,
    h('p', { role: retry ? 'alert' : 'status', className: retry ? 'bt-error' : 'bt-set-hint' }, reason),
    retry && h('button', { type: 'button', className: 'bt-soft', onClick: retry }, t('Retry')),
    canOperate ? h(WorkbenchModelMenu, { bot, roster, actions }) :
      h('span', { className: 'bt-muted' }, [bot.modelName, bot.effortName].filter(Boolean).join(' · ')))
}

// Mounted by peer and Bot ID. The only transports passed to the shared
// components are the selected peer's team RPC and its separate machine grant.
export function WorkbenchBotDetails({ selected, start, peer, roster, session, call, callMachine, refresh,
  canOperate, layout, useSessions, actions, close, onNavigate, currentId }) {
  const id = selected.id
  const name = peer.name || peer.id
  const supported = roster.capabilities?.includes(detailCapability)
  const enabled = canOperate && supported && roster.botManagement === true
  const read = useMemo(() => detailRequest(call, id), [call, id])
  const { detail, error, reload } = useBotDetail(read, enabled, roster, id)
  const ready = enabled && detail?.bot?.id === id
  const data = useMemo(() => detailRoster(roster, selected, ready ? detail : null), [roster, selected, ready, detail])
  const bot = data.byId[id]
  const part = bot.sessionId || id
  const [ui] = useState(() => createSource({ details: id, view: 'details' }))
  // A second request can target the same tab after the user switched
  // inside the open drawer. Apply each explicit request, even on the same Bot.
  useLayoutEffect(() => {
    ui.set(state => ({ ...state, view: 'details', tab: start.tab, renaming: start.renaming }))
  }, [start, ui])
  const useUi = useMemo(() => createStoreHook(ui), [ui])
  const panel = useUi()
  const [page, setPage] = useState('')
  const mounted = useRef(false)
  useLayoutEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])
  const useSessionStatus = useCallback(select => select(new Map([[part, { running: !!roster.partsRunning?.[part] }]])), [roster.partsRunning, part])
  const useActivity = useCallback(select => select(roster.activity ?? {}), [roster.activity])
  const browser = roster.capabilities?.includes('workbench-browser-v1') && !!callMachine
  const origin = useMemo(() => h('span', { className: 'gb-remote-detail-origin', title: name }, name), [name])
  const controls = useMemo(() => {
    const client = { dispatch: ({ action, ...params }) => read(action, params) }
    return {
      ...botDetailControls(client, read), detailOrigin: origin,
      computerControlHint: t('Manage system permissions and desktop control on {name}.', { name }),
      conversationSchedules: actions.godbot.conversationSchedules,
      automations: () => call('automation-view', { conversation: { id, sessionId: part } }),
      browserDrawerPane: bot => browser
        ? h(ControlDialog, { key: part, callMachine, bot, sessionId: part, name, mode: 'browser', drawer: true })
        : h('p', { className: 'bt-set-hint' }, t('Browser controls are unavailable for this conversation here.')),
    }
  }, [read, origin, actions.godbot.conversationSchedules, call, callMachine, browser, id, part, name])
  const bindings = useMemo(() => {
    const after = async request => {
      try { return await request }
      finally {
        if (mounted.current) { refresh(); await reload() }
      }
    }
    const team = teamActions({ call: read, after, roster: session.rosterStore, ui, partFor: () => part })
    return {
      ...detailActions(team),
      godbot: controls,
      memoryHost: peer.id,
      agentModels: actions.agentModels, efforts: actions.efforts, refreshModels: refresh,
      async readModelList(route, isCurrent) {
        if (route) {
          const rows = await read('local-agent-models', { route })
          if (!isCurrent()) return
          const providerName = session.rosterStore.getSnapshot().models.find(row => row.provider === route)?.providerName ?? route
          refresh()
          return { models: rows.map(row => ({ ...row, ref: route + '/' + row.id, provider: route, providerName, input: row.input ?? row.inputModalities })) }
        }
        const value = await read('models')
        if (isCurrent()) refresh()
        return value
      },
      conversationMarkdown: (bot, sessionId) => conversationMarkdown(call, bot, sessionId),
      connectorSet: (connectorId, patch) => after(read('connector-set', { id: connectorId, enabled: !patch.offFor.includes(id) })),
      setMain: (targetId, main, options) => after(detailRequest(call, targetId)('set-main', { id: targetId, main, ...options })),
      openWorkBoard: actions.openWorkBoard, reportError: actions.reportError,
      async deleteBot(botId) {
        await read('delete-bot', { id: botId })
        if (mounted.current) {
          close()
          if (botId === currentId) onNavigate(workspaceHash)
          refresh()
        }
      },
      openSession: targetId => {
        if (!mounted.current) return
        close()
        onNavigate(workspaceChatHash(targetId))
      },
      openSettings: setPage, openModels: () => setPage('models'),
      closeOverlay: close, closePanel: () => { if (mounted.current) close() },
    }
  }, [call, read, refresh, reload, peer.id, id, part, session.rosterStore, ui, controls,
    actions.agentModels, actions.efforts, actions.openWorkBoard, actions.reportError, close, currentId, onNavigate])
  const panelActions = useWrappedActions(bindings, { openPart: actions.openPart })
  let shownActions = panelActions
  if (!ready) {
    const reason = roster.readOnly ? t('This host is read-only.')
      : !supported ? t('Update {name} to edit all Bot settings.', { name })
        : !canOperate ? t('Connection unavailable')
        : !enabled ? t('On {name}, open Remote Access and allow Bot management for this invitation.', { name })
          : error || t('Loading…')
    shownActions = {
      closeOverlay: close, closePanel: close, conversationMarkdown: panelActions.conversationMarkdown,
      godbot: { detailOrigin: origin, limitedBotDetails: () => h(LimitedDetails, {
        reason, retry: enabled && error ? () => reload() : undefined, canOperate: canOperate && !enabled, bot, roster, actions,
      }) },
    }
  }
  const section = data.sections.find(item => item.id === panel.sectionContext)
  return createPortal(h(Fragment, null,
    h(BotPanel, {
      pane: { id: part, tab: ready ? panel.tab : null, renaming: ready && panel.renaming, view: ready ? panel.view : 'details', side: panel.side },
      room: layout.room, overlay: layout.panel === 'overlay', roster: data, actions: shownActions,
      useSessions, useSessionStatus, useActivity, useWork: session.hooks.useWork, useBrowserTabs: emptyMap, useBrowserPages: emptyMap,
    }),
    ready && panel.memory === id && h(MemoryDialog, { owner: { id, name: bot.name }, actions: panelActions }),
    ready && section && h(SectionContext, { key: section.id, section, actions: panelActions, memoryEnabled: data.memory !== false }),
    ready && page && h(DetailSettings, { page, name, roster: data, bot, actions: panelActions, close: () => setPage('') })), document.body)
}
