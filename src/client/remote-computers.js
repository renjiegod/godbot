import { Fragment, createElement as h, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { lazy, Suspense } from './team-ui/react-compat.js'
import { GodbotModal } from './modal.js'
import { Icon } from './chat-ui.js'
import { MachineConfirmation } from './machine-confirm.js'
import { RemoteWorkbenches } from './remote-workbenches.js'
import { hasRelayAccountUI } from './relay-account.js'
import { t } from './team-ui/i18n.js'
import { PageLoadingTransition } from './team-ui/loading-transition.js'
import { LocalMachineHost } from './machine-local-host.js'
import { MachineDesktop } from './machine-desktop.js'
import { m } from './machine-copy.js'
import style from './remote-computers.css'

const LazyMachineTerminal = lazy(() => import('./lazy-terminals.js').then(mod => ({ default: mod.MachineTerminal })))

const button = (label, fn, options = {}) => h('button', { type: 'button', onClick: fn, ...options }, label)
const message = (e) => e?.message || String(e)
const unpaired = (reason) => /NOT_PAIRED|DEVICE_REVOKED|not paired/i.test(reason)
function endMessage(reason) {
  if (unpaired(reason) || /^(revoked|owner_stopped|remote_access_disabled|desktop_ended)$/.test(reason))
    return m('Access ended by the computer')
  if (reason === 'denied') return m('Request declined on the computer')
  if (reason === 'local_management') return m('Sharing paused for a private prompt')
  if (/^(expired|disconnected|tunnel_closed|host_stopped)$|transport closed|desktop connection ended/i.test(reason))
    return m('Connection lost')
  return m(reason)
}
const uuid = () => globalThis.crypto.randomUUID()
const initial = {
  machines: [],
  devicesLoaded: false,
  target: null,
  hello: null,
  session: null,
  status: '',
  recovery: null,
  busy: false,
  pairing: false,
  thisComputer: false,
  confirm: null,
}

function MachineDrawer({ children, close }) {
  const drawer = useRef(null)
  useLayoutEffect(() => {
    const node = drawer.current
    node.showModal()
    return () => node.close()
  }, [])
  return h(
    'dialog',
    {
      ref: drawer,
      className: 'gb-machine-drawer',
      'aria-label': m('Remote devices'),
      onCancel: (event) => {
        event.preventDefault()
        event.stopPropagation()
        close()
      },
    },
    children,
    button(m('Close'), close),
  )
}

export function RemoteComputerSessions({ client, close, back, workbench, callWorkbench, device, onDevice }) {
  const [view, setView] = useState(() => workbench
    ? { ...initial, target: workbench, busy: true }
    : { ...initial, thisComputer: device === 'local' }),
    [offer, setOffer] = useState(''),
    [review, setReview] = useState(null)
  const [viewId] = useState(uuid)
  const [relayOnly, setRelayOnly] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [workbenches, setWorkbenches] = useState(false)
  const heading = useRef(null)
  const listRequest = useRef(0)
  const restoreDevice = useRef(device && device !== 'local')
  const live = useRef(true),
    current = useRef(view),
    run = useRef(0)
  const update = useCallback((patch) => {
    if (!live.current) return
    current.current = { ...current.current, ...patch }
    setView(current.current)
  }, [])
  const local = useCallback(
    async (action, params = {}) => {
      if (!callWorkbench) return client.machine({ viewId, action, ...params })
      if (action === 'connect') return callWorkbench('computer.hello', {}, viewId)
      if (action !== 'rpc') return
      const result = await callWorkbench(params.method, params.params, viewId)
      return params.reportConnectionRequired ? { session: result } : result
    },
    [client, viewId, callWorkbench],
  )
  const leave = useCallback(() => {
    if (!callWorkbench) {
      void local('leave').catch(() => {})
      return
    }
    const session = current.current.session
    if (session && session.state !== 'exited') {
      void local('rpc', { method: 'session.close', params: { sessionId: session.sessionId } }).catch(() => {})
    }
  }, [local, callWorkbench])
  const refresh = useCallback(async () => {
    if (callWorkbench) return
    const version = ++listRequest.current
    const machines = await local('list')
    if (version === listRequest.current) update({ machines, devicesLoaded: true })
  }, [local, update, callWorkbench])
  useEffect(() => {
    live.current = true
    let active = true
    let timer
    const poll = async initial => {
      if (!current.current.busy) {
        try { await refresh() }
        catch (error) { if (active && initial) update({ status: message(error) }) }
      }
      if (active && hasRelayAccountUI()) timer = setTimeout(poll, 8000)
    }
    if (callWorkbench) {
      const operation = run.current
      void local('connect').then(
        hello => { if (active && operation === run.current) update({ hello, busy: false }) },
        error => { if (active && operation === run.current) update({ status: message(error), busy: false }) },
      )
    } else void poll(true)
    return () => {
      active = false
      live.current = false
      run.current++
      listRequest.current++
      clearTimeout(timer)
      leave()
    }
  }, [refresh, local, update, leave, callWorkbench])
  const drop = useCallback(
    async (status = m('Session ended'), recovery = null) => {
      ++run.current
      const { target, session } = current.current
      update({ session: null, status, recovery, confirm: null, busy: false })
      if (session && session.state !== 'exited' && target)
        await local('rpc', {
          id: target.id,
          method: 'session.close',
          params: { sessionId: session.sessionId },
        }).catch(() => {})
    },
    [local, update],
  )
  useEffect(() => {
    const suspend = () => {
      if (document.hidden) {
        const hadSession = Boolean(current.current.session && current.current.session.state !== 'exited')
        void drop(hadSession ? m('Session ended when this tab went into the background') : '')
        leave()
        update({ hello: null, busy: false })
      }
    }
    document.addEventListener('visibilitychange', suspend)
    window.addEventListener('pagehide', leave)
    return () => {
      document.removeEventListener('visibilitychange', suspend)
      window.removeEventListener('pagehide', leave)
    }
  }, [drop, leave, update])
  const id = view.target?.id,
    sid = view.session?.sessionId
  const rpc = useCallback(
    (method, params = {}) => local('rpc', { id, method, params: { ...params, sessionId: sid } }),
    [local, id, sid],
  )
  const failed = useCallback(
    (reason) => {
      if (current.current.session?.sessionId === sid && current.current.session.state !== 'exited') {
        const mode = current.current.session.mode
        update({ hello: null })
        void drop(endMessage(reason), { mode, reason, unpaired: unpaired(reason) })
      }
    },
    [drop, sid, update],
  )
  const shellExited = useCallback(
    (exitCode) => {
      const session = current.current.session
      if (!session || session.sessionId !== sid) return
      update({ session: { ...session, state: 'exited', exitCode } })
      void rpc('session.close').catch(() => {})
    },
    [rpc, sid, update],
  )
  const exited = view.session?.state === 'exited'
  useEffect(() => {
    if (!sid || exited) return
    let active = true,
      timer
    async function heartbeat() {
      try {
        if (document.hidden) return
        const status = await rpc('session.renew')
        if (!active || current.current.session?.state === 'exited') return
        if (status.state === 'closed' || status.state === 'denied') {
          failed(status.reason || 'Access ended by the computer')
          return
        }
        if (status.state)
          update({ session: { ...current.current.session, ...status, controlPending: !!status.controlPending } })
        timer = setTimeout(heartbeat, 1300)
      } catch (e) {
        if (active) failed(message(e))
      }
    }
    timer = setTimeout(heartbeat, 900)
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [sid, exited, rpc, failed, update])
  useEffect(() => {
    if (!view.pairing) heading.current?.focus()
  }, [id, view.pairing, view.thisComputer])
  async function work(fn) {
    if (current.current.busy) return
    const token = ++run.current
    const still = () => live.current && token === run.current
    update({ busy: true, status: '', confirm: null })
    try {
      await fn(still)
    } catch (e) {
      if (still()) update({ status: endMessage(message(e)) })
    } finally {
      if (still()) update({ busy: false })
    }
  }
  async function connect(machine) {
    await drop('')
    setDrawer(false)
    update({ target: machine, hello: null, pairing: false, thisComputer: false })
    await work(async (still) => {
      let hello
      try {
        hello = await local('connect', { id: machine.id })
      } catch (error) {
        if (still() && unpaired(message(error))) update({ recovery: { unpaired: true } })
        throw error
      }
      if (still()) update({ hello })
      await refresh()
    })
  }
  useEffect(() => {
    if (!restoreDevice.current || !view.devicesLoaded) return
    restoreDevice.current = false
    const machine = view.machines.find(item => item.id === device)
    if (machine) void connect(machine)
    else update({ status: t('Connection unavailable') })
  }, [device, view.devicesLoaded, view.machines])
  async function pair() {
    await work(async (still) => {
      let result
      try {
        result = await local('pair', { offer })
      } catch (error) {
        if (still() && /NOT_PAIRED|not paired|offer expired|offer has been used/i.test(message(error))) {
          setReview(null)
          setOffer('')
          throw new Error(m('Get a new offer on the computer'))
        }
        throw error
      }
      if (!still()) return
      setOffer('')
      setReview(null)
      update({ target: result.machine, hello: result.hello, pairing: false })
      await refresh()
      if (still()) onDevice?.(result.machine.id)
    })
  }
  function pairPage() {
    setDrawer(false)
    setOffer('')
    setReview(null)
    update({ pairing: true, thisComputer: false, status: '', recovery: null, confirm: null })
  }
  async function start(mode, reconnect = false) {
    await work(async (still) => {
      const account = current.current.hello?.account
      const params = { mode, requestId: uuid() }
      const open = () => local('rpc', { id, method: 'session.open', params, reportConnectionRequired: true })
      async function reconnectHost() {
        update({ hello: null, recovery: { mode, reason: 'disconnected' } })
        let hello
        try {
          hello = await local('connect', { id })
        } catch (error) {
          if (still() && unpaired(message(error))) update({ recovery: { unpaired: true } })
          throw error
        }
        if (!still()) return false
        update({ hello, recovery: null })
        void refresh().catch(() => {})
        // If the shell account changed, show the new account for confirmation.
        return hello[mode] && (mode !== 'terminal' || hello.account === account)
      }
      if (reconnect && !(await reconnectHost())) return
      let result = await open()
      if (!reconnect && result.connectionRequired && still()) {
        if (!(await reconnectHost())) return
        result = await open()
      }
      if (result.connectionRequired) {
        if (still()) update({ hello: null, recovery: { mode, reason: 'disconnected' }, status: m('Connection lost') })
        return
      }
      const { session } = result
      if (!still()) {
        await local('rpc', { id, method: 'session.close', params: { sessionId: session.sessionId } }).catch(
          () => {},
        )
        return
      }
      if (['denied', 'closed'].includes(session.state))
        throw new Error(session.reason || 'Access denied by the computer')
      update({ session, status: '', recovery: null })
    })
  }
  function confirm(text, fn) {
    update({ confirm: { text, fn } })
  }
  function switchMachine(machine) {
    setDrawer(false)
    if (id === machine.id && view.hello && !view.pairing) return
    const open = () => {
      if (onDevice && device !== machine.id) onDevice(machine.id)
      else return connect(machine)
    }
    if (view.session && !exited)
      confirm(
        view.session.mode === 'terminal'
          ? m('End the shell as {account} on {name} and switch devices?', {
              account: view.hello?.account,
              name: view.target.name,
            })
          : m('End this session and switch devices?'),
        open,
      )
    else void open()
  }
  function thisComputer() {
    setDrawer(false)
    if (view.thisComputer) return
    const open = async () => {
      if (onDevice) {
        onDevice('local')
        return
      }
      const token = run.current + 1
      await drop('')
      if (!live.current || token !== run.current) return
      if (id) void local('leave').catch(() => {})
      setOffer('')
      setReview(null)
      update({ thisComputer: true, pairing: false, target: null, hello: null })
    }
    if (view.session && !exited) confirm(m('End this session and open this device’s settings?'), open)
    else void open()
  }
  function add() {
    setDrawer(false)
    if (view.session && !exited)
      confirm(m('End this session and pair another device?'), async () => {
        await drop('')
        pairPage()
      })
    else pairPage()
  }
  async function forget() {
    await drop('')
    await work(async (still) => {
      await local('forget', { id })
      if (still()) {
        update({ target: null, hello: null })
        onDevice?.('', { replace: true })
      }
      await refresh()
    })
  }
  async function control() {
    await work(async (still) => {
      const s = await rpc(
        view.session.control || view.session.controlPending ? 'desktop.releaseControl' : 'desktop.requestControl',
      )
      if (still()) update({ session: { ...current.current.session, ...s, controlPending: !!s.controlPending } })
    })
  }
  const busy = view.busy,
    machine = view.machines.find((item) => item.id === id) || view.target,
    hello = view.hello,
    session = view.session
  function pairing() {
    return h(
      'section',
      { className: 'gb-machine-form' },
      h('div', { className: 'gb-machine-form-head' },
        h('span', { className: 'gb-machine-hero-icon' }, h(Icon, { name: 'add', size: 20 })),
        h('h3', null, review ? m('Trust this device?') : m('Pair a device'))),
      review
        ? h(
            'div',
            { className: 'gb-machine-review-box' },
            h('strong', null, review.name),
            h('span', { className: 'gb-machine-review-server' }, review.server),
            h('p', null, m('Compare this fingerprint on the computer: '), h('code', null, review.fingerprint)),
          )
        : h(
            Fragment,
            null,
            h('p', { className: 'gb-machine-muted' }, m('Create a pairing offer in Godbot Computer Host on the target, then paste it here.')),
            h(
              'label',
              { className: 'gb-machine-field' },
              h('span', null, m('Pairing offer')),
              h('input', {
                type: 'password',
                value: offer,
                onChange: (e) => setOffer(e.target.value),
                autoComplete: 'off',
                spellCheck: false,
                placeholder: 'godbot://computer-pair?…',
              }),
            ),
          ),
      h(
        'div',
        { className: 'gb-machine-buttons gb-machine-form-actions' },
        button(
          m('Cancel'),
          () => {
            if (busy && review) return
            setOffer('')
            setReview(null)
            ++run.current
            update({ pairing: false, status: '', busy: false })
          },
          { disabled: busy && !!review },
        ),
        button(
          review ? m('Pair device') : m('Review offer'),
          review
            ? pair
            : () =>
                void work(async (still) => {
                  const r = await local('inspect', { offer })
                  if (still()) setReview(r)
                }),
          { className: 'gb-machine-primary', disabled: busy || !offer.trim() },
        ),
      ),
    )
  }
  function machineDetails() {
    if (workbench) return null
    return h(
      'details',
      { className: 'gb-machine-meta-details' },
      h('summary', null, m('Device details')),
      h('div', { className: 'gb-machine-meta-body' },
        machine.server && h('p', { className: 'gb-machine-meta-code' }, machine.server),
        machine.fingerprint && h('p', null, m('Host fingerprint') + ' · ', h('code', null, machine.fingerprint)),
        machine.lastSeen && h('p', null, m('Last connected') + ' · ' + new Date(machine.lastSeen).toLocaleString()),
        h('p', { className: 'gb-machine-muted' }, machine.account === true
          ? t('Manage access to this device in your Godbot account.')
          : m('To revoke this controller, remove it from Paired controllers on the computer.')),
        h(
          'label',
          { className: 'gb-machine-checkbox' },
          h('input', { type: 'checkbox', checked: relayOnly, onChange: (e) => setRelayOnly(e.target.checked) }),
          h('span', null, m('Require TURN for desktop video')),
        ),
        machine.account !== true && h(
          'div',
          { className: 'gb-machine-meta-actions' },
          button(m('Forget device'), () =>
            confirm(m('Forget {name} on this controller?', { name: machine.name }), forget),
          { className: 'gb-machine-danger-subtle' }),
        )),
    )
  }
  function sessionPane() {
    if (!hello)
      return h(
        'section',
        { className: 'gb-machine-probe-card' },
        h(
          'p',
          { className: 'gb-machine-muted' },
          busy
            ? m('Connecting to {name}…', { name: machine.name })
            : m('Check availability to see the modes supported by this host.'),
        ),
        h('div', { className: 'gb-machine-probe-actions' },
          busy
            ? button(m('Cancel'), () => {
                void drop(m('Request canceled'))
                void local('leave').catch(() => {})
              })
            : !workbench && view.recovery?.unpaired && machine.account !== true
              ? button(m('Pair again'), pairPage, { className: 'gb-machine-primary', disabled: busy })
              : view.recovery?.mode === 'desktop'
                ? button(m('Retry desktop'), () => start('desktop', true), { className: 'gb-machine-primary', disabled: busy })
                : button(m(view.recovery ? 'Reconnect' : 'Check availability'), () => connect(machine), {
                    className: 'gb-machine-primary',
                    disabled: busy,
                  })),
        view.recovery?.reason &&
          h(
            'details',
            { className: 'gb-machine-meta-details' },
            h('summary', null, m('Session details')),
            h('div', { className: 'gb-machine-meta-body' },
              h('p', null, endMessage(view.recovery.reason))),
          ),
        machineDetails(),
      )
    if (!session)
      return h(
        'section',
        { className: 'gb-machine-ready' },
        h('div', { className: 'gb-machine-ready-head' },
          h('h4', null, m('Available sessions')),
          button(m('Check again'), () => connect(machine), { className: 'gb-machine-btn-xs', disabled: busy })),
        h(
          'div',
          { className: 'gb-machine-cards' },
          h(
            'div',
            { className: 'gb-machine-mode-card' },
            h('span', { className: 'gb-machine-card-icon', 'data-ready': hello.desktop || undefined },
              h(Icon, { name: 'monitor', size: 20 })),
            h('h4', null, m('Desktop')),
            h(
              'p',
              null,
              hello.desktop
                ? m('View the selected display. Request keyboard and pointer access during the session.')
                : m(hello.desktopReason || 'No graphical session'),
            ),
            button(m('View desktop'), () => start('desktop'), {
              disabled: busy || !hello.desktop,
              className: hello.desktop ? 'gb-machine-primary' : undefined,
            }),
          ),
          h(
            'div',
            { className: 'gb-machine-mode-card' },
            h('span', { className: 'gb-machine-card-icon', 'data-ready': hello.terminal || undefined },
              h(Icon, { name: 'terminal', size: 20 })),
            h('h4', null, m('Terminal')),
            h(
              'p',
              null,
              hello.terminal
                ? m('Interactive shell as {account}', { account: hello.account })
                : m('Terminal access is unavailable.'),
            ),
            button(
              m('Open terminal'),
              () =>
                confirm(
                  m('Open a shell as {account} on {name}?', { account: hello.account, name: machine.name }),
                  () => start('terminal'),
                ),
              {
                disabled: busy || !hello.terminal,
                className: hello.terminal && !hello.desktop ? 'gb-machine-primary' : undefined,
              },
            ),
          ),
        ),
        machineDetails(),
      )
    if (session.state === 'pending')
      return h(
        'section',
        { className: 'gb-machine-empty', role: 'status' },
        h('span', { className: 'gb-machine-hero-icon' }, h(Icon, { name: 'clock', size: 22 })),
        h('h4', null, m('Waiting for approval on {name}', { name: machine.name })),
        button(m('Cancel request'), () => void drop(m('Request canceled'))),
      )
    if (session.mode === 'terminal')
      return h(
        Fragment,
        null,
        h(
          'div',
          { className: 'gb-machine-bar' },
          h('strong', null, m('Terminal')),
          h('span', null, hello.account),
        ),
        h(Suspense, { fallback: h(PageLoadingTransition, { variant: 'panel', label: t('Loading…') }) },
          h(LazyMachineTerminal, { key: sid, rpc, onEnd: failed, onExit: shellExited })),
        exited &&
          h(
            'div',
            { className: 'gb-machine-bar' },
            h(
              'strong',
              { role: 'status' },
              m('Shell ended · exit {code}', { code: session.exitCode ?? m('Unknown') }),
            ),
            button(
              m('Open new terminal'),
              () =>
                confirm(
                  m('Open a shell as {account} on {name}?', { account: hello.account, name: machine.name }),
                  () => start('terminal'),
                ),
              { disabled: busy },
            ),
          ),
      )
    return h(MachineDesktop, {
      key: sid,
      rpc,
      session,
      onEnd: failed,
      control: session.control,
      requestControl: control,
      canControl: session.controlAvailable ?? hello.control,
      targetName: machine.name,
      disconnect: () => void drop(),
      permissionHint:
        hello.os === 'macOS'
          ? m('Allow Accessibility on {name} to control the desktop.', { name: machine.name })
          : null,
      relayOnly,
    })
  }
  const askLeave = (dismiss) => {
    if (session && !exited) confirm(m('End this remote session?'), dismiss)
    else dismiss()
  }
  const savedList = () =>
    h(
      'nav',
      { className: 'gb-machine-list', 'aria-label': m('Saved devices') },
      button(
        h(Fragment, null,
          h('span', { className: 'gb-machine-nav-icon' }, h(Icon, { name: 'sliders', size: 16 })),
          h('span', { className: 'gb-machine-nav-copy' }, h('strong', null, m('This device')))),
        thisComputer,
        {
          className: view.thisComputer ? 'selected gb-local-host-nav' : 'gb-local-host-nav',
          'aria-current': view.thisComputer ? 'page' : undefined,
          disabled: busy,
        },
      ),
      !back && globalThis.window?.__GODBOT_HOST_IDENTITY__?.mode === 'standalone' &&
        button(
          h(Fragment, null,
            h('span', { className: 'gb-machine-nav-icon' }, h(Icon, { name: 'board', size: 16 })),
            h('span', { className: 'gb-machine-nav-copy' }, h('strong', null, t('Remote workbenches')))),
          () => { setDrawer(false); setWorkbenches(true) },
          { className: 'gb-local-host-nav', disabled: busy || (!!session && !exited) },
        ),
      h('div', { className: 'gb-machine-list-rule', 'aria-hidden': true }),
      h(
        'div',
        { className: 'gb-machine-list-title' },
        h('strong', null, m('Remote devices')),
        button(h(Icon, { name: 'add', size: 15 }), add, {
          className: 'gb-machine-add-btn',
          title: m('Pair device'),
          'aria-label': m('Pair device'),
          disabled: busy,
        }),
      ),
      view.machines.map((item) => {
        const selected = id === item.id && !view.pairing && !view.thisComputer
        const currentHello = selected ? hello : null
        const facts = currentHello || item
        const modes = [facts.desktop && m('Desktop'), facts.terminal && m('Terminal')].filter(Boolean)
        const activeSession = Boolean(currentHello && session && !exited)
        const online = activeSession || (item.account === true ? !!item.online : Boolean(currentHello))
        const reachability =
          activeSession
            ? m('Connected')
            : item.account === true
              ? t(item.online ? 'On your account · online' : 'On your account · offline')
              : item.lastSeen
                ? m('Last connected') + ' · ' + new Date(item.lastSeen).toLocaleString()
                : m('Check availability')
        const name = item.name || item.id
        const meta = [item.os, ...modes].filter(Boolean).join(' · ')
        return h(
          'button',
          {
            key: item.id,
            className: selected ? 'selected gb-machine-item' : 'gb-machine-item',
            'aria-current': selected ? 'true' : undefined,
            disabled: busy || item.account === true && !item.online,
            title: name,
            onClick: () => switchMachine(item),
          },
          h('span', { className: 'gb-machine-nav-icon', 'data-online': online || undefined },
            h(Icon, { name: 'monitor', size: 16 })),
          h(
            'span',
            { className: 'gb-machine-nav-copy' },
            h('strong', null, name),
            meta && h('small', null, meta),
            h('small', {
              className: 'gb-machine-reachability',
              'data-state': activeSession || (item.account === true && item.online) ? 'online' : item.account === true ? 'offline' : undefined,
            }, reachability),
          ),
        )
      }),
    )
  return h(
    GodbotModal,
    {
      title: m(workbench ? 'Terminal & desktop' : back ? 'Standalone devices' : 'Remote Access'),
      wide: true,
      close: () => askLeave(close),
      headerAside: back && button(
        h(Fragment, null, h(Icon, { name: 'back', size: 14 }), m(workbench ? 'Back to Remote Workbench' : 'Back to Remote Access')),
        () => askLeave(back),
        { className: 'gb-computer-controls-back' },
      ),
    },
    h('style', null, style),
    workbenches && h(RemoteWorkbenches, { close: () => setWorkbenches(false) }),
    h(
      'div',
      { className: 'gb-machines', 'data-workbench': workbench ? '' : undefined },
      !workbench && h('div', { className: 'gb-machine-wide-nav' }, savedList()),
      !workbench && h(
        'div',
        { className: 'gb-machine-compact-nav' },
        button(h(Fragment, null, h(Icon, { name: 'monitor', size: 15 }), m('Devices')), () => setDrawer(true), {
          'aria-expanded': drawer,
          'aria-haspopup': 'dialog',
        }),
      ),
      drawer && h(MachineDrawer, { close: () => setDrawer(false) }, savedList()),
      h(
        'div',
        { className: 'gb-machine-work' },
        view.confirm &&
          h(MachineConfirmation, {
            text: view.confirm.text,
            cancel: () => update({ confirm: null }),
            confirm: () => {
              const fn = view.confirm.fn
              update({ confirm: null })
              void fn()
            },
          }),
        view.status && h('div', { className: 'gb-machine-status', role: 'status' }, m(view.status)),
        view.thisComputer
          ? h(LocalMachineHost, { client, heading })
          : view.pairing
          ? pairing()
          : !machine
            ? h(
                'section',
                { className: 'gb-machine-empty' },
                h('span', { className: 'gb-machine-hero-icon' }, h(Icon, { name: 'monitor', size: 22 })),
                h(
                  'h3',
                  { tabIndex: -1, ref: heading },
                  view.machines.length ? m('Select a device') : m('Pair your first device'),
                ),
                h('p', { className: 'gb-machine-muted' }, m('View a desktop or open a terminal on a paired Mac or Linux computer.')),
                button(m('Pair device'), add, { className: 'gb-machine-primary' }),
              )
            : h(
                'div',
                { className: 'gb-machine-detail-stack' },
                h(
                  'div',
                  { className: 'gb-machine-title' },
                  h(
                    'div',
                    { className: 'gb-machine-header-identity' },
                    h('span', { className: 'gb-machine-card-icon', 'data-ready': Boolean(hello) || undefined },
                      h(Icon, { name: 'monitor', size: 20 })),
                    h(
                      'div',
                      { className: 'gb-machine-header-copy' },
                      h('h3', { tabIndex: -1, ref: heading }, machine.name || m('Computer')),
                      h(
                        'small',
                        null,
                        [
                          hello?.os || machine.os,
                          typeof (hello?.account ?? machine.account) === 'string' && (hello?.account || machine.account),
                          hello && session && !exited
                            ? m('Connected')
                            : hello
                              ? m('Available at last check')
                              : m('Saved device'),
                        ]
                          .filter(Boolean)
                          .join(' · '),
                      ),
                    ),
                  ),
                  session && button(exited ? m('Back to device') : m('Disconnect'), () => void drop('')),
                ),
                session &&
                  hello &&
                  h(
                    'nav',
                    { className: 'gb-machine-modes', 'aria-label': m('Available sessions') },
                    ['desktop', 'terminal'].map((mode) =>
                      h(
                        'button',
                        {
                          key: mode,
                          type: 'button',
                          'aria-pressed': session.mode === mode,
                          disabled: busy || !hello[mode],
                          onClick: () => {
                            if (session.mode === mode) return
                            const title =
                              mode === 'terminal'
                                ? m('Switch to a shell as {account} on {name}?', {
                                    account: hello.account,
                                    name: machine.name,
                                  })
                                : m('End this shell and open the desktop?')
                            confirm(title, async () => {
                              await drop('')
                              await start(mode)
                            })
                          },
                        },
                        h(Icon, { name: mode === 'terminal' ? 'terminal' : 'monitor', size: 15 }),
                        m(mode === 'terminal' ? 'Terminal' : 'Desktop'),
                      ),
                    ),
                  ),
                sessionPane(),
              ),
      ),
    ),
  )
}
export function RemoteComputersButton({ client }) {
  const [open, setOpen] = useState(false)
  return h(
    Fragment,
    null,
    button(
      h(Icon, { name: 'monitor', size: 17 }),
      () => setOpen(true),
      {
        className: 'gb-workspace-action',
        title: m('Remote Access'),
        'aria-label': m('Remote Access'),
        'aria-haspopup': 'dialog',
      },
    ),
    open && h(RemoteComputerSessions, { client, close: () => setOpen(false) }),
  )
}
