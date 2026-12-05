import { Fragment, createElement as h, useEffect, useState } from 'react'
import { Icon } from './chat-ui.js'
import { m } from './machine-copy.js'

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
  const button = (label, action, id, accessibleName) => h('button', {
    type: 'button', disabled: busy, 'aria-label': accessibleName, onClick: () => void act(action, id),
  }, m(label))
  const enabled = state?.status.enabled
  const permissions = state?.status.desktopPermissions
  const sessions = state?.sessions ?? []
  function permission(label, granted, pane, settingsLabel) {
    return h('div', null,
      h('p', { role: 'status' }, m(label), ' · ', m(granted ? 'Granted' : 'Permission needed')),
      !granted && h('div', { className: 'gb-wb-nav' },
        button('Request permission', 'desktop-permission', pane, m('Request permission') + ' · ' + m(label)),
        button(settingsLabel, 'desktop-settings', pane)))
  }
  function row(session) {
    const id = session.sessionId
    const pending = session.state === 'pending'
    return h('li', { key: id }, h('div', { className: 'gb-wb-peer-row' },
      h('span', null, h('strong', null, session.controller || session.deviceId),
        h('small', { className: 'gb-wb-muted' }, ' · ', m(session.mode === 'desktop' ? 'Desktop' : 'Terminal'))),
      h('div', { className: 'gb-wb-nav' },
        pending ? h(Fragment, null,
          button(session.mode === 'desktop' ? 'Share primary display' : 'Approve session', 'approve', id),
          button('Deny session', 'deny', id))
          : h(Fragment, null,
            session.controlRequestId && h(Fragment, null,
              button('Approve keyboard and pointer', 'approve-control', session.controlRequestId),
              button('Deny control', 'deny-control', session.controlRequestId)),
            session.control && button('Revoke control', 'revoke-control', id),
            button('Disconnect', 'stop', id)))))
  }
  return h('details', { className: 'gb-wb-disclosure', onToggle: event => setOpen(event.currentTarget.open) },
    h('summary', null, h(Icon, { name: 'terminal', size: 16 }), m('Terminal & desktop on this device')),
    open && h('div', { className: 'gb-wb-access' },
      (actionError || error) && h('p', { role: 'alert', className: 'gb-error' }, m((actionError || error).replace(/^bot\/refused · /u, ''))),
      !state && !error && h('p', { role: 'status' }, m('Checking…')),
      state?.status.supported && button(enabled ? 'Stop accepting session requests' : 'Accept session requests from paired workbenches',
        enabled ? 'disable' : 'enable'),
      enabled && state.status.desktopSupported && state.status.desktopReason &&
        h('p', { role: 'status' }, m(state.status.desktopReason)),
      permissions?.console === 'unlocked' && h(Fragment, null,
        permission('Screen Recording', permissions.screenRecordingAvailable, 'screen', 'Open Screen Recording settings'),
        permission('Keyboard and pointer control', permissions.accessibilityAvailable, 'accessibility', 'Open Accessibility settings'),
        h('div', { className: 'gb-wb-nav' }, button('Show Godbot in Finder', 'desktop-reveal'))),
      !permissions && enabled && state.status.desktopReason === 'Allow Screen Recording for Godbot on the target Mac' &&
        button('Open Screen Recording settings', 'desktop-settings', 'screen'),
      !permissions && enabled && state.status.desktop && !state.status.control &&
        button('Open Accessibility settings', 'desktop-settings', 'accessibility'),
      enabled && sessions.length === 0 && h('p', { role: 'status' }, m('No remote sessions')),
      enabled && sessions.length > 0 && h('ul', { className: 'gb-wb-incoming-list' }, sessions.map(row))))
}
