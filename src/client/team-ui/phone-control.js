import { createElement as h, useEffect, useRef, useState } from 'react'
import { t } from './i18n.js'

const operation = action => t(({
  open: 'Open app',
  screen: 'Read screen',
  screenshot: 'Capture app window',
  tap: 'Tap control',
  type: 'Enter text',
  swipe: 'Swipe',
  back: 'Go back',
  handoff: 'User takeover',
})[action] ?? 'Phone control')
const levels = { off: 'Off', view: 'View only', control: 'Allow control' }

// The phone grants the actual session. A browser can set a ceiling and
// revoke, but cannot start, resume or add apps for the person holding it.
export function PhoneControlPane({ bot, actions }) {
  const [view, setView] = useState(null)
  const [draft, setDraft] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const latest = useRef(0)
  const call = useRef(actions.phoneControl)
  call.current = actions.phoneControl
  const request = async options => {
    const ticket = ++latest.current
    try {
      const next = await call.current(bot.id, options)
      if (ticket !== latest.current) return
      if (!next?.policy || !Array.isArray(next.devices)) throw new Error(t('Update Godbot on this computer to use phone control.'))
      setView(next)
      if (options.action !== 'view') setDraft(null)
      setError('')
    } catch (failure) {
      if (ticket === latest.current) {
        setError(failure.message || t('Connection unavailable'))
        setView(null)
      }
    }
  }
  useEffect(() => {
    if (busy) return
    let timer
    let closed = false
    const read = async () => {
      if (!document.hidden) await request({ action: 'view' })
      if (!closed) timer = setTimeout(read, 2500)
    }
    void read()
    return () => { closed = true; clearTimeout(timer) }
  }, [bot.id, busy])
  const write = async options => {
    if (busy) return
    setBusy(true)
    try { await request(options) } finally { setBusy(false) }
  }
  const policy = draft ?? view?.policy ?? { mode: 'off', deviceId: '' }
  const available = view?.devices.some(d => d.deviceId === policy.deviceId)
  const changed = view && (policy.mode !== view.policy.mode || (policy.mode !== 'off' && policy.deviceId !== view.policy.deviceId))
  const status = view?.paused ? t('Paused') : view?.pending ? operation(view.pending) : view?.active ? t('Waiting for instructions')
    : view?.policy.mode === 'off' ? t('Off') : t('Waiting for phone approval')
  return h('section', { className: 'bt-phone-control' },
    h('div', { className: 'bt-section-title' }, t('Phone control')),
    error && h('div', { role: 'alert' }, error),
    !view ? h('button', { className: 'bt-soft', type: 'button', disabled: busy, onClick: () => request({ action: 'view' }) }, error ? t('Retry') : t('Connecting…'))
      : h('div', { className: 'bt-phone-control' },
        h('div', { className: 'bt-phone-status', 'data-on': view.active, role: 'status' },
          h('strong', null, status),
          view.active && h('small', null, [t(levels[view.mode]), view.visual ? t('Window images and OCR') : t('Text only'),
            t('{count} approved apps', { count: view.appCount }), t('{count} actions completed', { count: view.completed }), view.last && operation(view.last),
            t('Expires at {time}', { time: new Date(view.expiresAt).toLocaleTimeString() })].filter(Boolean).join(' · ')),
          view.paused && h('small', null, t('After resuming, send a new instruction in this Bot’s chat.')),
          view.active && h('button', { className: 'bt-soft', type: 'button', disabled: busy, onClick: () => write({ action: 'stop' }) }, t('Stop phone control'))),
        h('small', null, t('Open Settings → Phone control on Android. Select the phone and access level here, then approve the Bot and apps on the phone.')),
        h('label', null, t('Phone'),
          h('select', { className: 'bt-select', value: policy.deviceId, disabled: busy,
            onChange: e => setDraft({ ...policy, deviceId: e.target.value }) },
          h('option', { value: '' }, t('Select a phone')),
          !available && policy.deviceId && h('option', { value: policy.deviceId, disabled: true }, t('Offline') + ' · ' + policy.deviceId),
          view.devices.map(device => h('option', { key: device.deviceId, value: device.deviceId }, device.deviceId.slice(-8) + ' · ' + device.name)))),
        !view.devices.length && h('small', null, t('No phone has opened Phone control on this workbench.')),
        h('label', null, t('Phone access level'),
          h('select', { className: 'bt-select', value: policy.mode, disabled: busy, onChange: e => setDraft({ ...policy, mode: e.target.value }) },
            Object.entries(levels).map(([value, label]) => h('option', { key: value, value }, t(label))))),
        h('small', null, t('Changes end any active session. The phone can restrict access further or stop at any time.')),
        h('button', { className: 'bt-soft', type: 'button', disabled: busy || !changed || (policy.mode !== 'off' && !available),
          onClick: () => write({ action: 'configure', ...policy }) }, t('Save'))))
}
