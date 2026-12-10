import { Fragment, createElement as h, useEffect, useState } from 'react'
import { Icon } from './chat-ui.js'
import { m } from './machine-copy.js'
import style from './workbench-machine-host.css'

export function WorkbenchMachineHost({ client }) {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  useEffect(() => {
    if (!open || busy) return
    let active = true
    let timer
    async function load() {
      try {
        const status = await client.machineHost({ action: 'workbench-status' })
        const sessions = status.enabled ? await client.machineHost({ action: 'workbench-sessions' }) : []
        if (active) {
          setState({ status, sessions })
          setError('')
        }
      } catch (error) {
        if (active) setError(error.message || String(error))
      }
      if (active) timer = setTimeout(load, 1400)
    }
    void load()
    return () => { active = false; clearTimeout(timer) }
  }, [client, open, busy])

  async function act(action, id) {
    setBusy(true)
    setActionError('')
    try {
      await client.machineHost({ action: 'workbench-' + action, id })
    } catch (error) {
      setActionError(error.message || String(error))
    } finally {
      setBusy(false)
    }
  }
  const button = (label, action, id, props) => h('button', {
    type: 'button', disabled: busy, onClick: () => void act(action, id), ...props,
  }, m(label))
  const { enabled, unattended, unattendedConfigured, accountReady, desktopPermissions: permissions } = state?.status ?? {}
  const sessions = state?.sessions ?? []
  function permission(label, granted, pane, settingsLabel) {
    return h('li', { className: 'gb-wb-host-item' },
      h('div', { className: 'gb-wb-host-item-head', role: 'status' },
        h('strong', null, m(label)),
        h('span', { className: 'gb-wb-host-state', 'data-state': granted ? 'ready' : 'pending' },
          m(granted ? 'Granted' : 'Permission needed'))),
      !granted && h('div', { className: 'gb-wb-nav' },
        button('Request permission', 'desktop-permission', pane, { 'aria-label': m('Request permission') + ' · ' + m(label) }),
        button(settingsLabel, 'desktop-settings', pane)))
  }
  function row(session) {
    const id = session.sessionId
    const pending = session.state === 'pending'
    const desktop = session.mode === 'desktop'
    const connection = pending ? 'Waiting for approval' : 'Connected'
    return h('li', { key: id, className: 'gb-wb-host-item', 'data-pending': pending || undefined },
      h('div', { className: 'gb-wb-host-item-head', role: 'status' },
        h('div', { className: 'gb-wb-host-session' },
          h(Icon, { name: desktop ? 'monitor' : 'terminal', size: 16 }),
          h('div', null,
            h('strong', null, session.controller || session.deviceId),
            h('small', { className: 'gb-wb-muted' }, m(desktop ? 'Desktop' : 'Terminal')))),
        h('span', { className: 'gb-wb-host-state', 'data-state': pending ? 'pending' : 'ready' },
          m(connection))),
      pending
        ? h('div', { className: 'gb-wb-nav' },
          button(desktop ? 'Share primary display' : 'Approve session', 'approve', id, { className: 'gb-wb-primary' }),
          button('Deny session', 'deny', id))
        : h(Fragment, null,
          session.controlRequestId && h('div', { className: 'gb-wb-host-control' },
            h('strong', null, m('Keyboard and pointer control')),
            h('div', { className: 'gb-wb-nav' },
              button('Approve keyboard and pointer', 'approve-control', session.controlRequestId),
              button('Deny control', 'deny-control', session.controlRequestId))),
          h('div', { className: 'gb-wb-nav' },
            session.control && button('Revoke control', 'revoke-control', id),
            button('Disconnect', 'stop', id, { className: 'gb-wb-destructive' }))))
  }
  return h('details', { className: 'gb-wb-disclosure', onToggle: event => setOpen(event.currentTarget.open) },
    h('summary', null, h(Icon, { name: 'terminal', size: 16 }), m('Terminal & desktop on this device')),
    open && h('div', { className: 'gb-wb-access gb-wb-host-access' },
      h('style', null, style),
      (actionError || error) && h('p', { role: 'alert', className: 'gb-error' }, m((actionError || error).replace(/^bot\/refused · /u, ''))),
      !state && !error && h('p', { role: 'status' }, m('Checking…')),
      state?.status.supported && h(Fragment, null,
        enabled && h('p', { role: 'status' }, m(unattended ? 'Unattended access is on'
          : unattendedConfigured ? 'Unattended access is paused' : 'Sessions require individual approval')),
        h('p', { className: 'gb-wb-muted' }, m(accountReady
          ? 'When enabled, devices on this relay account can open a terminal or desktop without local approval. Desktop and input still require system permissions.'
          : 'Sign in to a relay account to enable unattended access.')),
        h('div', { className: 'gb-wb-nav' },
          !unattended && button('Enable unattended access', 'enable-unattended', undefined, { disabled: busy || !accountReady }),
          enabled && button(unattendedConfigured ? 'Turn off unattended access' : 'Stop accepting session requests', 'disable'))),
      enabled && state.status.desktopSupported && state.status.desktopReason &&
        h('p', { role: 'status' }, m(state.status.desktopReason)),
      permissions?.console === 'unlocked' && h(Fragment, null,
        h('ul', { className: 'gb-wb-host-list' },
          permission('Screen Recording', permissions.screenRecordingAvailable, 'screen', 'Open Screen Recording settings'),
          permission('Keyboard and pointer control', permissions.accessibilityAvailable, 'accessibility', 'Open Accessibility settings')),
        h('div', { className: 'gb-wb-nav' }, button('Show Godbot in Finder', 'desktop-reveal'))),
      !permissions && enabled && state.status.desktopReason === 'Allow Screen Recording for Godbot on the target Mac' &&
        button('Open Screen Recording settings', 'desktop-settings', 'screen'),
      !permissions && enabled && state.status.desktop && !state.status.control &&
        button('Open Accessibility settings', 'desktop-settings', 'accessibility'),
      enabled && sessions.length === 0 && h('p', { role: 'status' }, m('No remote sessions')),
      enabled && sessions.length > 0 && h('ul', { className: 'gb-wb-host-list' }, sessions.map(row))))
}
