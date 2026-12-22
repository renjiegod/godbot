import { createElement as h, useCallback, useEffect, useId, useRef, useState } from 'react'
import { CheckIcon } from './icons.js'
import { Icon } from '../chat-ui.js'
import { useDockHold } from './card-hold.js'
import { heldCardKey, isMainOf } from './sources.js'
import { CellEmpty } from './cell-empty.js'
import { lookOf } from './characters.js'
import { standaloneHost } from '#godbot-client-platform'
import { t } from './i18n.js'
import { toolArgs } from './text.js'

// -------------------------------------------------------------------------
// Computer use: a Bot's Computer drawer, its Control card,
// the app-access card, the handoff card's computer variant, and the bar that
// lists who holds a lease.

export const LEVELS = [
  ['off', 'Off'],
  ['view', 'View only'],
  ['background', 'Background'],
  ['foreground', 'Foreground'],
]
function levelId(computer, bot) {
  const perBot = computer?.perBot === true
  if ((perBot && bot.private !== true) || (standaloneHost && !perBot)) return 'off'
  const level = computer?.bots?.[bot.id]?.level ?? (perBot ? bot.computer?.nativeLevel : undefined) ?? bot.computer?.level
  return LEVELS.some(([id]) => id === level) ? level : perBot ? 'foreground' : 'background'
}

export function computerEnabled(computer, bot) {
  if (computer?.perBot === true) {
    return ['loading', 'ready'].includes(computer.provider?.state) && levelId(computer, bot) !== 'off'
  }
  return !standaloneHost && computer?.enabled === true && levelId(computer, bot) !== 'off'
}

function LevelPicker({ computer, bot, actions, run, disabled }) {
  const [saving, setSaving] = useState(false)
  const choices = computer.levels ? LEVELS.filter(([id]) => computer.levels.includes(id)) : LEVELS
  const level = levelId(computer, bot)
  const change = async event => {
    const next = event.target.value
    setSaving(true)
    try {
      await run(actions.computerSetLevel(bot.id, next, computer.perBot === true))
    } finally {
      setSaving(false)
    }
  }
  return h('select', {
    className: 'bt-select bt-level-pick', 'aria-label': t('Computer use level'), value: level,
    disabled: disabled || saving || choices.length < 2, onChange: change,
  }, choices.map(([id, label]) => h('option', { key: id, value: id }, t(label))))
}

const PROVIDER_TEXT = {
  loading: 'Loading the provider…',
  ready: 'Ready',
  error: 'Could not load the provider',
  missing: 'The provider package is not installed',
  occupied: 'Another computer-use provider is running',
  unsupported: 'Computer use is not available on this platform',
}

// A missing provider package: what to install, and the command to copy.
function InstallRow({ install }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { void navigator.clipboard?.writeText(install.command).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }, () => {}) }
  return h('div', { className: 'bt-kv' },
    h('span', null, t('Run {command}, then restart DSH.', { command: install.command })),
    h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: copy }, copied ? t('Copied') : t('Copy command')))
}

function ComputerProvider({ computer, actions, run, readOnly }) {
  const [system, setSystem] = useState(undefined)
  const [checking, setChecking] = useState(false)
  const probe = useRef(0)
  const provider = system?.provider ?? computer.provider ?? { state: 'loading' }
  const canProbe = computer.macos === true && actions.computerSystemStatus !== undefined
  const refresh = useCallback(async () => {
    const current = ++probe.current
    setChecking(true)
    const value = await actions.computerSystemStatus().catch(() => null)
    if (probe.current === current) {
      setSystem(value)
      setChecking(false)
    }
  }, [actions])
  useEffect(() => {
    if (!canProbe) return undefined
    void refresh()
    window.addEventListener('focus', refresh)
    return () => {
      ++probe.current
      window.removeEventListener('focus', refresh)
    }
  }, [canProbe, computer.provider?.state, refresh])
  const consoleLocked = system?.managedComputerHost === true && system.console !== 'unlocked'
  const canRequest = !readOnly && actions.computerPermission &&
    (computer.perBot !== true || system?.canRequestPermissions === true)
  const permissionRow = (key, label) => {
    const state = system?.[key]?.state ?? system?.[key]
    const granted = state === 'granted' || state === true
    const checked = !consoleLocked && state !== undefined
    return h('div', { key, className: 'bt-kv' }, h('span', null, t(label)),
      h('span', { className: 'gb-computer-permission' },
        h('span', { className: 'bt-perm-state', 'data-on': checked && granted || undefined },
          !checked ? t('Not checked') : granted ? t('Allowed') : t('Not allowed')),
        checked && !granted && canRequest
          ? h('button', {
              type: 'button', className: 'bt-soft bt-soft-sm',
              'aria-label': t('Grant {permission}', { permission: t(label) }),
              onClick: () => run(actions.computerPermission(key)).then(refresh),
            }, t('Grant')) : null))
  }
  const retry = computer.perBot === true ? canProbe && refresh
    : !readOnly && actions.computerProviderRetry && (() => run(actions.computerProviderRetry()))
  const canRetry = retry && (['error', 'missing', 'occupied'].includes(provider.state) || system === null && provider.state === 'loading')
  const permissions = canProbe && (provider.state === 'ready' || system?.managedComputerHost === true)
  const providerLabel = computer.perBot === true && provider.state === 'missing'
    ? 'A compatible signed Godbot desktop app is required.'
    : (system === null || !canProbe) && provider.state === 'loading' ? 'Not checked'
      : PROVIDER_TEXT[provider.state] ?? PROVIDER_TEXT.error
  return h('div', { className: 'gb-computer-settings' },
    h('div', { className: 'bt-section-title' }, t('Computer provider')),
    h('div', { className: 'bt-kv' },
      h('span', { role: 'status' }, t(providerLabel)),
      canRetry ? h('button', { type: 'button', className: 'bt-soft bt-soft-sm', disabled: checking, onClick: retry }, t('Retry')) : null),
    provider.message ? h('p', { className: 'bt-set-hint' }, provider.message) : null,
    provider.state === 'missing' && provider.install?.command ? h(InstallRow, { install: provider.install }) : null,
    permissions ? [
      system?.permissionApp ? h('div', { key: 'app', className: 'bt-section-title' }, system.permissionApp) : null,
      permissionRow('accessibility', 'Accessibility'),
      permissionRow('screenRecording', 'Screen Recording'),
      consoleLocked ? h('p', { key: 'console', className: 'bt-set-hint' }, t('Unlock the Mac to check computer permissions.')) : null,
    ] : null)
}

// The drawer's Computer page: what the Bot does on the computer right now.
function ComputerView({ bot, actions, hooks, readOnly }) {
  const live = hooks.useComputer?.(map => map) ?? {}
  const entry = live.bots?.[bot.id] ?? { state: 'idle', steps: [] }
  const [shot, setShot] = useState(null)
  useEffect(() => {
    const id = entry.lastShot?.attachmentId
    if (id === undefined || !actions.computerShot) { setShot(null); return undefined }
    let current = true
    void Promise.resolve(actions.computerShot(id)).then(value => { if (current) setShot(value) }, () => {})
    return () => { current = false }
  }, [entry.lastShot?.attachmentId])
  const controlLabel = { idle: 'Idle', bot: 'Operating', user: 'You have the computer', waiting: 'Waiting for you' }[entry.state] ?? 'Idle'
  return h('div', { className: 'bt-cview' },
    h('div', { className: 'bt-cview-head' },
      h('span', { className: 'bt-cview-state', 'data-state': entry.state }, t(controlLabel)),
      entry.app ? h('span', { className: 'bt-cview-app' }, entry.app) : null),
    shot?.dataUrl ? h('img', { className: 'bt-cview-shot', src: shot.dataUrl, alt: t('Latest screenshot') }) : null,
    !readOnly && entry.waitingFor === 'user-idle'
      ? h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => void actions.computerAllowForeground(bot.id) }, t('Let it continue'))
      : null,
    readOnly ? null : h('div', { className: 'bt-cview-actions' },
      h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => void actions.computerStop(bot.id) }, t('Stop')),
      entry.state !== 'user'
        ? h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => void actions.computerTakeover(bot.id) }, t('Take over the computer'))
        : h('button', { type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => void actions.computerHandback(bot.id) }, t('Hand back'))),
    entry.steps.length > 0 ? h('div', { className: 'bt-cview-steps' },
      h('div', { className: 'bt-section-title' }, t('Recent steps')),
      [...entry.steps].reverse().map((step, index) => h('div', { key: index, className: 'bt-cview-step', 'data-ok': step.ok === false ? 'no' : undefined },
        h('span', { className: 'bt-cview-step-what' }, [step.app, step.action].filter(Boolean).join(' · ')),
        step.ok === false ? h('span', { className: 'bt-cview-step-err', title: step.error }, t('failed')) : null))) : null)
}

// ---- The app-access card: "Allow {bot} to use {app}?" ----
export function PendingAppAccess({ ask, actions, inline }) {
  const [closed, setClosed] = useState(false)
  const busyRef = useRef(false)
  const titleId = useId()
  const keep = useDockHold(ask.sessionId, 'computer-app', ask.id, actions, inline)
  const answer = (choice) => {
    if (busyRef.current) return
    busyRef.current = true
    keep()
    setClosed(true)
    void Promise.resolve(actions.computerAppAnswer(ask.id, choice)).catch((error) => {
      setClosed(false)
      actions.reportError?.(error, 'computer')
    })
  }
  return h('div', {
    className: inline ? 'bt-q-inline' : 'bt-q-dock',
    style: closed ? { display: 'none' } : undefined,
    onFocusCapture: keep,
    onPointerDownCapture: keep,
  },
    h('section', { className: inline ? 'bt-q' : 'bt-q bt-q-raised', role: 'group', 'aria-labelledby': titleId },
      h('div', { className: 'bt-q-head' },
        h('div', { className: 'bt-q-text' },
          h('p', { className: 'bt-q-title', id: titleId }, t('Allow {name} to use {app}?', { name: ask.botName ?? 'a Bot', app: ask.appName })))),
      h('div', { className: 'bt-q-foot' },
        h('button', { type: 'button', className: 'bt-q-btn', onClick: () => answer('deny') }, t('Deny')),
        h('button', { type: 'button', className: 'bt-q-btn', onClick: () => answer('once') }, t('This time')),
        h('button', { type: 'button', className: 'bt-q-submit', onClick: () => answer('always') }, t('Always')))))
}

// One line per computer call: the app and the action. A screenshot result adds a
// thumbnail that opens larger on click.
const ACTION_NAMES = { click: 'Click', doubleClick: 'Double click', rightClick: 'Right click', drag: 'Drag', typeText: 'Type', pressKey: 'Key', hotkey: 'Hotkey', scroll: 'Scroll', screenshot: 'Screenshot', getScreenSize: 'Screen size', getCapabilities: 'Capabilities', listApps: 'List apps', listWindows: 'List windows', getState: 'State', getAccessibilityTree: 'Accessibility tree', launchApp: 'Launch', killApp: 'Kill', bringToFront: 'Bring to front', invokeMenu: 'Menu', setValue: 'Set value', getWindowState: 'Window state', verifyState: 'Verify state' }
const actionName = (method) => {
  const known = ACTION_NAMES[method]
  if (known !== undefined) return known
  const words = String(method ?? '').replace(/^cua_driver_native__/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').trim()
  return words === '' ? 'Computer' : words[0].toUpperCase() + words.slice(1)
}
export function ComputerCallRow({ sessionId, call, roster, actions, hooks }) {
  const { value: argValue } = toolArgs(call)
  const method = argValue('method') ?? String(call?.name ?? '').replace(/^cua_driver_native__/, '')
  const stepApp = hooks?.useComputer?.(map => (map.bots?.[roster.byId[sessionId]?.id]?.steps ?? []).find(step => step.callId === call?.callId)?.app)
  const selector = argValue('params')?.selector
  // getApp names its target in the selector; a step record names the app later calls act on.
  const app = stepApp ?? (method === 'getApp' && typeof selector === 'string' && selector !== '' ? selector : undefined)
  const shot = (call?.content ?? []).find(block => (block?.type === 'image' || block?.type === 'file') && block.attachment !== undefined)?.attachment
  const [url, setUrl] = useState(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const id = shot?.attachmentId
    if (id === undefined || !actions.computerShot) { setUrl(null); return undefined }
    let current = true
    void Promise.resolve(actions.computerShot(id)).then(value => { if (current) setUrl(value?.dataUrl ?? null) }, () => {})
    return () => { current = false }
  }, [shot?.attachmentId])
  return h('div', { className: 'bt-cstep' },
    h('span', { className: 'bt-cstep-label' }, app !== undefined ? `${app} · ${actionName(method)}` : actionName(method)),
    url !== null ? h('button', { type: 'button', className: open ? 'bt-cstep-shot bt-cstep-shot-open' : 'bt-cstep-shot', onClick: () => setOpen(value => !value) },
      h('img', { src: url, alt: actionName(method) })) : null)
}

// The call the ask waits on: drawn at it in the chat, like the handoff card.
export function AppAccessCall({ sessionId, callId, roster, actions, heldCards, hooks }) {
  const bot = roster.byId[sessionId]
  const ask = hooks.useComputer?.(map => Object.values(map.asks ?? {}).find(item => item.callId === callId))
  if (!bot || ask === undefined || !actions.computerAppAnswer) return h(CellEmpty)
  if (heldCards?.[heldCardKey('computer-app', ask.id)] > 0) return h(CellEmpty)
  return h(PendingAppAccess, { key: ask.id, ask: { ...ask, botName: bot.name }, actions, inline: true })
}

// An app ask docked above the composer of the Bot's own chat: its call is a
// hidden group Session's, or a turn the transcript does not draw.
export function AppAccessDock({ sessionId, useRoster, useCards, useHeldCards, useComputer, actions }) {
  const bot = useRoster(value => value.byId[sessionId])
  const ask = useComputer?.(map => (bot ? Object.values(map.asks ?? {}).find(item => item.botId === bot.id) : undefined))
  const drawn = useCards?.(state => ask?.callId !== undefined && state[sessionId]?.[ask.callId] > 0) === true
  const held = useHeldCards?.(state => state[sessionId]?.[heldCardKey('computer-app', ask?.id)] > 0) === true
  if (!bot || ask === undefined || !actions.computerAppAnswer || (drawn && !held)) return null
  return h(PendingAppAccess, { key: ask.id, ask: { ...ask, botName: bot.name }, actions, inline: false })
}

// ---- The handoff card's computer variant ----
const HANDOFF_TITLES = {
  login: 'Sign-in needed',
  payment: 'Payment needed',
  captcha: 'Verification needed',
  confirm: 'Needs your confirmation',
  other: 'Help needed on the computer',
}
const handoffTitle = hold => t(HANDOFF_TITLES[hold.reason] ?? HANDOFF_TITLES.other)

export function PendingComputerHandoff({ sessionId, bot, hold, actions, inline }) {
  const [closed, setClosed] = useState(false)
  const busyRef = useRef(false)
  const titleId = useId()
  const keep = useDockHold(sessionId, 'handoff', hold.callId ?? hold.id, actions, inline)
  const taken = hold.by === 'user'
  const run = (make, close) => {
    if (busyRef.current) return
    busyRef.current = true
    keep()
    if (close) setClosed(true)
    void Promise.resolve().then(make).catch((error) => {
      setClosed(false)
      actions.reportError?.(error, 'handoff')
    }).finally(() => { busyRef.current = false })
  }
  const answer = outcome => run(() => actions.computerHoldAnswer(bot.id, { callId: hold.callId ?? hold.id, outcome }), true)
  const takeOver = () => run(async () => {
    await actions.computerTakeover(bot.id)
    actions.openDetails?.(sessionId, 'computer')
  }, false)
  return h('div', {
    className: inline ? 'bt-q-inline' : 'bt-q-dock',
    style: closed ? { display: 'none' } : undefined,
    onFocusCapture: keep,
    onPointerDownCapture: keep,
  },
    h('section', { className: inline ? 'bt-q bt-handoff' : 'bt-q bt-q-raised bt-handoff', role: 'group', 'aria-labelledby': titleId },
      h('div', { className: 'bt-q-head' },
        h('div', { className: 'bt-q-text' },
          h('p', { className: 'bt-q-title', id: titleId }, handoffTitle(hold)),
          hold.note ? h('div', { className: 'bt-q-detail' }, hold.note) : null,
          taken ? h('div', { className: 'bt-handoff-state', role: 'status' },
            h('span', { className: 'bt-handoff-dot', 'aria-hidden': true }),
            t('You control the computer')) : null))),
    h('div', { className: 'bt-q-foot' },
      h('button', { type: 'button', className: 'bt-q-btn', onClick: () => answer('skip') }, t('Skip')),
      taken ? null : h('button', { type: 'button', className: 'bt-q-btn', onClick: takeOver }, t('Take over')),
      h('button', { type: 'button', className: 'bt-q-submit', onClick: () => answer('done') }, t("I'm done"))))
}

export function ComputerHandoffCall({ sessionId, callId, roster, actions, heldCards, hooks }) {
  const bot = roster.byId[sessionId]
  const hold = hooks.useComputer?.(map => (bot ? map.holds?.[bot.id] : undefined))
  if (!bot || hold?.callId !== callId || !actions.computerHoldAnswer) return h(CellEmpty, { className: 'bt-q-gone' })
  if (heldCards?.[heldCardKey('handoff', callId)] > 0) return h(CellEmpty)
  return h(PendingComputerHandoff, { key: callId, sessionId, bot, hold, actions, inline: true })
}

export function ComputerHandoffDock({ sessionId, useRoster, useCards, useHeldCards, useComputer, actions }) {
  const bot = useRoster(value => value.byId[sessionId])
  const hold = useComputer?.(map => (bot ? map.holds?.[bot.id] : undefined))
  const holdKey = hold?.callId ?? hold?.id
  const drawn = useCards?.(state => state[sessionId]?.[holdKey] > 0) === true
  const held = useHeldCards?.(state => state[sessionId]?.[heldCardKey('handoff', holdKey)] > 0) === true
  if (!bot || holdKey === undefined || !actions.computerHoldAnswer || (drawn && !held)) return null
  return h(PendingComputerHandoff, { key: JSON.stringify([sessionId, holdKey]), sessionId, bot, hold, actions, inline: false })
}

// The settled card, for a persisted computer handoff reply.
export function SettledComputerHandoff({ handoff }) {
  const skipped = handoff.outcome === 'skipped'
  const returned = handoff.outcome === 'returned'
  const title = t(HANDOFF_TITLES[handoff.reason] ?? HANDOFF_TITLES.other)
  return h('div', { className: 'bt-q-inline' },
    h('div', { className: skipped ? 'bt-q bt-q-settled bt-q-dismissed' : 'bt-q bt-q-settled', role: 'group', 'aria-label': title },
      h('div', { className: 'bt-q-head' },
        h('div', { className: 'bt-q-text' }, h('p', { className: 'bt-q-title' }, title)),
        skipped || returned
          ? h('span', { className: 'bt-q-badge' }, t(skipped ? 'Skipped' : 'Returned'))
          : h('span', { className: 'bt-q-check', title: t('Done') }, h(CheckIcon)))))
}

// ---- The indicator: who is on the computer, with a Stop for each. ----
export function ComputerHeaderButton({ bot, sessionId, actions, useComputer, disabledReason }) {
  const live = useComputer?.(map => map) ?? {}
  const entry = live.bots?.[bot.id] ?? { state: 'idle' }
  const isOperating = entry.state === 'bot' || entry.waitingFor === 'user-idle'
  const stateLabel = {
    idle: t('Idle'),
    bot: t('Operating'),
    user: t('You have the computer'),
    waiting: t('Waiting for you'),
  }[entry.state] ?? t('Idle')
  const title = `${t('Computer use')} (${stateLabel})`

  return h('button', {
    type: 'button',
    className: `bt-icon-btn bt-head-search gb-computer-btn${isOperating ? ' bt-active' : ''}`,
    'aria-label': title, title: disabledReason ?? title, disabled: !!disabledReason, 'aria-description': disabledReason,
    onClick: () => actions.showDetails(sessionId, 'computer'),
  },
    h(Icon, { name: 'monitor', size: 17 }),
    isOperating ? h('span', { className: 'gb-computer-dot' }) : null)
}

export function ComputerDrawerPane({ bot, roster, actions, run, hooks, Switch }) {
  const computer = roster.computer ?? {}
  const perBot = computer.perBot === true
  const native = standaloneHost || perBot
  const readOnly = Boolean(roster.readOnly)
  const main = native && isMainOf(roster, bot.id)
  const eligible = !native || (!main && bot.private === true)
  const enabled = eligible && computerEnabled(computer, bot)
  const apps = Object.entries(computer.bots?.[bot.id]?.apps ?? bot.computer?.apps ?? {})
  const legacySwitch = !native && actions.computerSetEnabled
  const legacyEnabled = !native && computer.enabled === true
  return h('div', { className: 'gb-computer-drawer-pane' },
    h('div', { className: 'gb-computer-settings' },
      h('div', { className: 'bt-section-title' }, t('Computer use')),
      legacySwitch ? h('div', { className: 'bt-kv' },
        h('span', null, t('Let Bots use the computer')),
        h(Switch, {
          label: t('Let Bots use the computer'), on: computer.enabled === true, disabled: readOnly,
          onChange: on => run(actions.computerSetEnabled(on)),
        })) : null,
      h('div', { className: 'bt-kv' },
        h('span', null, t('Computer use level')),
        h(LevelPicker, { computer, bot, actions, run, disabled: readOnly || !eligible || !(perBot || legacyEnabled) })),
      native ? h('p', { className: 'bt-set-hint' }, t(main
        ? "Desktop access requires a private Bot. Open another Bot's details to set it up."
        : bot.private === true ? "Desktop access is available in this Bot's own private chat."
          : 'Enable {setting} in Bot details to use desktop access.', { setting: t('Private') })) : null),
    perBot || legacyEnabled ? h(ComputerProvider, { computer, actions, run, readOnly })
      : native ? h('p', { className: 'bt-set-hint', role: 'status' }, t(PROVIDER_TEXT.unsupported)) : null,
    apps.length > 0 ? h('div', { className: 'gb-computer-settings' },
      h('div', { className: 'bt-section-title' }, t('Allowed apps')),
      apps.map(([key, app]) => h('div', { key, className: 'bt-kv' },
        h('span', null, app?.name ?? key),
        readOnly ? null : h('button', {
          type: 'button', className: 'bt-soft bt-soft-sm', onClick: () => run(actions.computerRevokeApp(bot.id, key)),
        }, t('Revoke'))))) : null,
    actions.godbot?.computerControlHint ? h('p', { className: 'bt-set-hint' }, actions.godbot.computerControlHint) : null,
    enabled && actions.computerTakeover ? h(ComputerView, { bot, actions, hooks, readOnly }) : null)
}

export function ComputerIndicator({ useComputer, useRoster, actions }) {
  const live = useComputer?.(map => map) ?? {}
  const roster = useRoster(value => value)
  const leases = live.leases ?? []
  const waiting = Object.entries(live.bots ?? {}).filter(([, entry]) => entry.waitingFor === 'user-idle')
  if (leases.length === 0 && waiting.length === 0) return null
  const botOf = id => roster.byId[id]
  const nameOf = id => botOf(id)?.name ?? t('a Bot')
  const avatarOf = (id) => {
    const look = lookOf(botOf(id))
    if (typeof look.image === 'string' && look.image.startsWith('data:image/')) return h('img', { className: 'bt-cbar-ava', src: look.image, alt: '' })
    return h('span', { className: 'bt-cbar-ava bt-cbar-ava-dot', style: { background: look.color } }, String(nameOf(id)).slice(0, 1))
  }
  const entries = [
    ...leases.map(entry => ({ key: `l:${entry.botId}`, botId: entry.botId, waiting: false, app: entry.kind === 'foreground' ? t('In the foreground') : entry.appName })),
    ...waiting.map(([botId]) => ({ key: `w:${botId}`, botId, waiting: true, app: t('waits for the computer') })),
  ]
  return h('div', { className: 'bt-cbar', role: 'status' },
    h('span', { className: 'bt-cbar-live', title: t('Computer use') }),
    ...entries.flatMap((entry, index) => [
      index > 0 ? h('span', { key: `s${index}`, className: 'bt-cbar-sep' }) : null,
      h('span', { key: entry.key, className: entry.waiting ? 'bt-cbar-entry bt-cbar-wait' : 'bt-cbar-entry' },
        avatarOf(entry.botId),
        h('span', { className: 'bt-cbar-text' },
          h('b', { className: 'bt-cbar-name' }, nameOf(entry.botId)),
          h('i', { className: 'bt-cbar-app' }, entry.app)),
        entry.waiting
          ? h('button', { type: 'button', className: 'bt-cbar-go', onClick: () => void actions.computerAllowForeground(entry.botId) }, t('Let it continue'))
          : h('button', { type: 'button', className: 'bt-cbar-stop', 'aria-label': t('Stop'), title: t('Stop'), onClick: () => void actions.computerStop(entry.botId) },
              h('span', { className: 'bt-cbar-stopsq' }))),
    ]),
    leases.length > 1 ? h('button', { type: 'button', className: 'bt-cbar-all', onClick: () => void actions.computerStop(null, true) }, t('Stop all')) : null)
}

export const COMPUTER_CSS = `
.bt-level-pick{max-width:min(200px,55%)}
.bt-perm-state{font-size:13px;color:var(--bt-ink-2)}
.bt-perm-state[data-on]{color:var(--bt-green)}
.bt-cview{display:flex;flex-direction:column;gap:12px}
.bt-cview-head{display:flex;align-items:center;gap:8px}
.bt-cview-state{font-size:13px;font-weight:500}
.bt-cview-state[data-state=user]{color:var(--bt-accent)}
.bt-cview-app{font-size:13px;color:var(--bt-ink-2)}
.bt-cview-shot{max-width:100%;border-radius:8px;border:1px solid var(--bt-line)}
.bt-cview-actions{display:flex;gap:8px}
.bt-cview-steps{display:flex;flex-direction:column;gap:4px}
.bt-cview-step{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--bt-ink-2)}
.bt-cview-step[data-ok=no]{color:var(--bt-danger)}
.bt-cview-step-err{font-size:11px}
.bt-cbar{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:8px;max-width:min(760px,calc(100vw - 32px));padding:6px 12px;border-radius:999px;background:var(--bt-glass-bg);border:.5px solid var(--bt-glass-rim);box-shadow:var(--bt-glass-shadow);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-size:12.5px}
.bt-cbar-live{flex:none;width:7px;height:7px;border-radius:50%;background:var(--bt-danger);box-shadow:0 0 0 3px var(--bt-danger-glow)}
.bt-cbar-sep{flex:none;width:1px;height:14px;background:var(--bt-line);opacity:.7}
.bt-cbar-entry{display:flex;align-items:center;gap:6px;min-width:0}
.bt-cbar-ava{flex:none;width:16px;height:16px;border-radius:50%;object-fit:cover}
.bt-cbar-ava-dot{display:inline-flex;align-items:center;justify-content:center;color:var(--bt-mark-ink);font-size:9px;font-weight:600;line-height:1}
.bt-cbar-text{display:flex;align-items:baseline;gap:5px;min-width:0;overflow:hidden}
.bt-cbar-name{flex:none;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt-cbar-app{font-style:normal;color:var(--bt-ink-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px}
.bt-cbar-stop{flex:none;width:22px;height:22px;border:0;border-radius:50%;background:var(--bt-hover);color:var(--bt-ink-2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.bt-cbar-stopsq{width:8px;height:8px;border-radius:4px;background:currentColor}
.bt-cbar-stop:hover{background:var(--bt-danger);color:var(--bt-mark-ink)}
.bt-cbar-go,.bt-cbar-all{flex:none;border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap;border:1px solid var(--bt-line-2)}
.bt-cbar-go{background:var(--bt-accent-soft);color:var(--bt-accent);border-color:var(--bt-accent-soft)}
.bt-cbar-all{background:var(--bt-danger-soft);color:var(--bt-danger);border-color:var(--bt-danger-soft)}
.bt-cstep{display:flex;align-items:center;gap:10px;padding:3px 0;color:var(--bt-ink-2);font-size:12.5px}
.bt-cstep-shot{flex:none;border:1px solid var(--bt-line);border-radius:8px;padding:0;background:none;cursor:zoom-in;overflow:hidden;max-height:40px}
.bt-cstep-shot img{display:block;max-height:40px;max-width:72px;object-fit:cover}
.bt-cstep-shot-open{max-height:none;cursor:zoom-out}
.bt-cstep-shot-open img{max-height:280px;max-width:480px}
.gb-computer-btn{position:relative}
.gb-computer-dot{position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:var(--bt-green,#10b981);box-shadow:0 0 0 1.5px var(--bt-main)}
.gb-computer-drawer-pane{display:flex;flex-direction:column;gap:14px}
.gb-computer-settings{display:flex;flex-direction:column;gap:6px}
.gb-computer-settings .bt-kv{align-items:center;overflow-wrap:anywhere}
.gb-computer-permission{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px}
`
