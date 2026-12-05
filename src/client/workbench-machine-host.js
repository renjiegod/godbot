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
  const button = (label, action, id) => h('button', { type: 'button', disabled: busy, onClick: () => void act(action, id) }, m(label))
  const enabled = state?.status.enabled
  return h('details', { className: 'gb-wb-disclosure', onToggle: event => setOpen(event.currentTarget.open) },
    h('summary', null, h(Icon, { name: 'terminal', size: 16 }), m('Terminal & desktop on this device')),
    open && h('div', { className: 'gb-wb-access' },
      (actionError || error) && h('p', { role: 'alert', className: 'gb-error' }, actionError || error),
      !state && !error && h('p', { role: 'status' }, m('Checking…')),
      state?.status.supported && button(enabled ? 'Stop accepting session requests' : 'Accept session requests from paired workbenches',
        enabled ? 'disable' : 'enable'),
      enabled && state.sessions.length === 0 && h('p', { role: 'status' }, m('No remote sessions')),
      enabled && state.sessions.length > 0 && h('ul', { className: 'gb-wb-incoming-list' }, state.sessions.map(session =>
        h('li', { key: session.sessionId }, h('div', { className: 'gb-wb-peer-row' },
          h('span', null, h('strong', null, session.controller || session.deviceId),
            h('small', { className: 'gb-wb-muted' }, ' · ', m(session.mode === 'desktop' ? 'Desktop' : 'Terminal'))),
          h('div', { className: 'gb-wb-nav' }, session.state === 'pending'
            ? h(Fragment, null, button('Approve session', 'approve', session.sessionId), button('Deny session', 'deny', session.sessionId))
            : button('Disconnect', 'stop', session.sessionId))))))))
}
