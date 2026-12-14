import { createElement as h, useEffect, useState } from 'react'
import { Icon } from './chat-ui.js'
import { m } from './machine-copy.js'
import style from './workbench-machine-host.css'

export function WorkbenchMachineHost({ client }) {
  const [state, setState] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  useEffect(() => {
    if (busy) return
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
      if (active) timer = setTimeout(load, 1800)
    }
    void load()
    return () => { active = false; clearTimeout(timer) }
  }, [client, busy])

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
  return h(WorkbenchMachineHostView, { state, busy, error, actionError, act })
}

export function WorkbenchMachineHostView({ state, busy, error, actionError, act }) {
  const button = (label, action, id, props) => h('button', {
    type: 'button', disabled: busy, onClick: () => void act(action, id), ...props,
  }, m(label))
  const { enabled, unattended, unattendedConfigured, accountReady, desktopPermissions: permissions } = state?.status ?? {}
  const restartRequired = permissions?.reason === 'Restart the Godbot service on this Mac after the update'
  const sessions = state?.sessions ?? []
  function permission(label, granted, pane, settingsLabel) {
    return h('li', { className: 'gb-wb-host-perm-row' },
      h('div', { className: 'gb-wb-host-perm-info', role: 'status' },
        h('span', { className: 'gb-wb-host-perm-name' }, m(label)),
        h('span', { className: 'gb-wb-host-state', 'data-state': granted ? 'ready' : 'pending' },
          m(granted ? 'Granted' : restartRequired ? 'Restart required' : 'Permission needed'))),
      !granted && !restartRequired && h('div', { className: 'gb-wb-host-perm-actions' },
        button('Request permission', 'desktop-permission', pane, {
          className: 'gb-wb-btn-xs gb-wb-soft-accent',
          'aria-label': m('Request permission') + ' · ' + m(label),
        }),
        button(settingsLabel, 'desktop-settings', pane, { className: 'gb-wb-btn-xs' })))
  }
  function row(session) {
    const id = session.sessionId
    const pending = session.state === 'pending'
    const desktop = session.mode === 'desktop'
    const mode = session.mode === 'native' ? m('Native terminal') : session.mode === 'browser' ? m('Bot browser')
      : m(desktop ? 'Desktop' : 'Terminal')
    const connection = pending ? 'Waiting for approval' : 'Connected'
    return h('li', { key: id, className: 'gb-wb-host-item', 'data-pending': pending || undefined },
      h('div', { className: 'gb-wb-host-item-head' },
        h('div', { className: 'gb-wb-host-session', role: 'status' },
          h('span', { className: 'gb-wb-host-session-icon' },
            h(Icon, { name: desktop ? 'monitor' : session.mode === 'browser' ? 'globe' : 'terminal', size: 15 })),
          h('div', null,
            h('strong', null, session.controller || session.deviceId),
            h('small', { className: 'gb-wb-muted' }, mode))),
        h('div', { className: 'gb-wb-host-item-actions' },
          h('span', { role: 'status', className: 'gb-wb-host-state', 'data-state': pending ? 'pending' : 'ready' },
            m(connection)),
          !pending && session.control && button('Revoke control', 'revoke-control', id, { className: 'gb-wb-btn-xs' }),
          !pending && button('Disconnect', 'stop', id, { className: 'gb-wb-destructive gb-wb-btn-xs' }))),
      pending && h('div', { className: 'gb-wb-nav' },
        button(desktop ? 'Share primary display' : 'Approve session', 'approve', id, { className: 'gb-wb-primary gb-wb-btn-xs' }),
        button('Deny session', 'deny', id, { className: 'gb-wb-btn-xs' })),
      !pending && session.controlRequestId && h('div', { className: 'gb-wb-host-control' },
        h('strong', null, m('Keyboard and pointer control')),
        h('div', { className: 'gb-wb-nav' },
          button('Approve keyboard and pointer', 'approve-control', session.controlRequestId, { className: 'gb-wb-primary gb-wb-btn-xs' }),
          button('Deny control', 'deny-control', session.controlRequestId, { className: 'gb-wb-btn-xs' }))))
  }
  return h('div', { className: 'gb-wb-host-access' },
    h('style', null, style),
    h('div', { className: 'gb-wb-host-top' },
      h('div', { className: 'gb-wb-host-heading' },
        h('span', { className: 'gb-wb-device-icon gb-wb-host-badge', 'data-active': unattended || undefined },
          h(Icon, { name: 'terminal', size: 17 })),
        h('div', { className: 'gb-wb-host-titles' },
          h('strong', { className: 'gb-wb-host-title' }, m('Terminal & desktop on this device')),
          enabled && h('span', {
            role: 'status',
            className: 'gb-wb-host-state',
            'data-state': unattended ? 'ready' : 'pending',
          }, m(unattended ? 'Unattended access is on'
            : unattendedConfigured ? 'Unattended access is paused' : 'Sessions require individual approval')))),
      state?.status.supported && h('div', { className: 'gb-wb-host-cta' },
        !unattended && button('Enable unattended access', 'enable-unattended', undefined, {
          className: 'gb-wb-primary gb-wb-btn-sm',
          disabled: busy || !accountReady,
        }),
        enabled && button(unattendedConfigured ? 'Turn off unattended access' : 'Stop accepting session requests', 'disable', undefined, {
          className: 'gb-wb-btn-sm',
        }))),
    (actionError || error) && h('p', { role: 'alert', className: 'gb-error' }, m((actionError || error).replace(/^bot\/refused · /u, ''))),
    !state && !error && h('p', { role: 'status', className: 'gb-wb-muted' }, m('Checking…')),
    state?.status.supported && h('p', { className: 'gb-wb-muted gb-wb-host-desc' }, m(accountReady
      ? 'When enabled, devices on this relay account can open terminals, Bot browsers and desktops without local approval. Desktop and input still require system permissions.'
      : 'Sign in to a relay account to enable unattended access.')),
    restartRequired
      ? h('p', { role: 'status', className: 'gb-wb-host-note' },
          m('After the update, restart Godbot before requesting permissions again. Wait for tasks to finish, then run this command in Terminal on this Mac.'),
          h('br'), h('code', null, 'godbot restart'))
      : enabled && state.status.desktopSupported && state.status.desktopReason &&
        h('p', { role: 'status', className: 'gb-wb-host-note' }, m(state.status.desktopReason)),
    permissions?.console === 'unlocked' && h('div', { className: 'gb-wb-host-perms' },
      h('div', { className: 'gb-wb-host-subhead' },
        h('span', { className: 'gb-wb-host-sublabel' }, m('System permissions')),
        h('button', {
          type: 'button',
          className: 'gb-wb-host-finder',
          disabled: busy,
          onClick: () => void act('desktop-reveal'),
        }, h(Icon, { name: 'folder', size: 13 }), m('Show Godbot in Finder'))),
      h('ul', { className: 'gb-wb-host-perm-list' },
        permission('Screen Recording', permissions.screenRecordingAvailable, 'screen', 'Open Screen Recording settings'),
        permission('Keyboard and pointer control', permissions.accessibilityAvailable, 'accessibility', 'Open Accessibility settings'))),
    !permissions && enabled && state.status.desktopReason === 'Allow Screen Recording for Godbot on the target Mac' &&
      h('div', { className: 'gb-wb-nav' }, button('Open Screen Recording settings', 'desktop-settings', 'screen', { className: 'gb-wb-btn-xs' })),
    !permissions && enabled && state.status.desktop && !state.status.control &&
      h('div', { className: 'gb-wb-nav' }, button('Open Accessibility settings', 'desktop-settings', 'accessibility', { className: 'gb-wb-btn-xs' })),
    enabled && sessions.length === 0 && h('p', { role: 'status', className: 'gb-wb-host-idle' }, m('No remote sessions')),
    enabled && sessions.length > 0 && h('ul', { className: 'gb-wb-host-list' }, sessions.map(row)))
}
