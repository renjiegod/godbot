import { createElement as h, useEffect, useState } from 'react'
import { doctorError, doctorSummary, doctorText, matchLabel, sessionPage, sessionText } from '../../shared/doctor.js'
import { dateLocale, t } from './i18n.js'

const button = (label, onClick, disabled = false, primary = false) =>
  h('button', { type: 'button', disabled, onClick, className: primary ? 'bt-fb-primary' : 'bt-soft bt-soft-sm' }, label)

function Evidence({ text, title, copy, Row, older }) {
  const [copied, setCopied] = useState(null)
  useEffect(() => { setCopied(null) }, [text])
  return [
    h(Row, { key: 'title', label: title, hint: copied === false ? t('Could not copy. Select the text below and copy it.') : '' },
      older && button(t('Earlier entries'), older),
      button(copied ? t('Copied') : t('Copy report'), async () => setCopied(await copy(text)))),
    h('div', { key: 'result', className: 'bt-set-row bt-fb-preview' },
      h('pre', { key: text, tabIndex: 0, 'aria-label': title }, text)),
  ]
}

// Never attach these private results to the issue report on the same page.
export function DoctorPanel({ doctor, Section, Row, copy }) {
  const [id, setId] = useState('')
  const [target, setTarget] = useState('local')
  const [targets, setTargets] = useState([{ id: 'local' }])
  const [invites, setInvites] = useState([])
  const [partial, setPartial] = useState(false)
  const [busy, setBusy] = useState('')
  const [session, setSession] = useState(null)
  const [health, setHealth] = useState(null)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now)
  const run = async (op, action) => {
    if (busy) return
    setBusy(op)
    setError('')
    try { await action() } catch { setError(t('Could not run diagnostics. Check the connection and versions.')) }
    finally { setBusy('') }
  }
  const refresh = () => run('list', async () => {
    const [list, access] = await Promise.all([doctor({}), doctor({ action: 'access' })])
    setPartial(list.partial)
    setTargets(list.targets)
    setInvites(access.invitations)
    if (!list.targets.some(m => m.id === target)) { setTarget('local'); setHealth(null) }
    setNow(Date.now())
  })
  useEffect(() => { refresh() }, [])
  useEffect(() => {
    const expires = [...invites, ...targets].map(s => s.expiresAt).filter(v => v > now)
    if (!expires.length) return
    const timer = setTimeout(() => setNow(Date.now()), Math.max(0, Math.min(...expires) - Date.now()) + 50)
    return () => clearTimeout(timer)
  }, [invites, targets, now])
  const change = (key, allow) => run('access', async () => {
    const reply = await doctor({ action: 'access', id: key, allow })
    setInvites(reply.invitations)
    setNow(Date.now())
  })
  const lookup = (match, before) => run('session', async () => {
    setSession(null)
    setSession(await doctor(sessionPage(match, id.trim(), before)))
  })
  const inspect = limit => run('device', async () => {
    setHealth(null)
    setHealth(await doctor({ target, limit }))
  })
  const source = m => m.id === 'local' ? t('This computer') : (m.kind === 'android' ? 'Android' : m.name || t('Computer')) + ' · ' + m.id.slice(-6)
  const expired = m => !!m.expiresAt && now >= m.expiresAt
  const selected = targets.find(m => m.id === target)
  const match = session?.matches?.length === 1 && session.matches[0]
  return [
    h(Section, { key: 'session', title: t('Session diagnostics') },
      h('form', { className: 'bt-set-row bt-doctor-search', onSubmit: event => { event.preventDefault(); if (id.trim()) lookup() } },
        h('input', { className: 'bt-input', disabled: !!busy, value: id, placeholder: t('Godbot session ID'), 'aria-label': t('Godbot session ID'),
          spellCheck: false, autoComplete: 'off', maxLength: 200, onChange: e => { setId(e.target.value); setSession(null) } }),
        h('button', { className: 'bt-fb-primary', type: 'submit', disabled: !id.trim() || !!busy }, busy === 'session' ? t('Checking…') : t('Find session'))),
      h('div', { className: 'bt-doctor-hint' }, t('Paste the ID from Chat tools, or send it to a Bot in a private chat. Only accessible workspaces are searched.')),
      session?.matches?.length > 1 && session.matches.map(m => h(Row, { key: m.target + m.workspace, label: matchLabel(m, t), hint: m.target },
        button(t('Show'), () => lookup(m), !!busy))),
      session && h(Evidence, { text: sessionText(session, t), title: t('Session results'), copy, Row, older: match?.before && (() => lookup(match, match.before)) })),
    h(Section, { key: 'device', title: t('Device diagnostics'), action: button(t('Refresh'), refresh, !!busy) },
      h('div', { className: 'bt-set-row bt-doctor-search' },
        h('select', { className: 'bt-input', 'aria-label': t('Choose device'), value: target, disabled: !!busy,
          onChange: e => { setTarget(e.target.value); setHealth(null) } },
        targets.map(m => h('option', { key: m.id, value: m.id, disabled: expired(m) }, source(m) + (expired(m) ? ' · ' + t('Expired') : '')))),
        button(busy === 'device' ? t('Checking…') : t('Run checks'), () => inspect(0), !!busy || !selected || expired(selected), true),
        button(t('Debug'), () => inspect(30), !!busy || !selected || expired(selected))),
      h('div', { className: 'bt-doctor-hint' }, partial ? t('Some workspaces could not be checked.')
        : t('Debug includes recent error codes and connection changes. For Android, start sharing in Chat tools → Diagnostics, then refresh.')),
      health?.error && h(Row, { label: doctorError(health.error, t) }),
      health?.report && h(Evidence, { text: doctorText(health.report, t), title: doctorSummary(health.report, t) + ' · ' + health.elapsedMs + ' ms', copy, Row })),
    invites.length > 0 && h(Section, { key: 'sharing', title: t('Share this computer’s diagnostics') },
      h('div', { className: 'bt-doctor-hint' }, t('Invited workbenches can check versions, service status and error codes for 10 minutes. No raw logs or commands.')),
      invites.map(m => {
        const active = m.expiresAt > now
        return h(Row, { key: m.id, label: m.name + ' · ' + m.suffix,
          hint: active ? t('Shared until {time}', { time: new Date(m.expiresAt).toLocaleTimeString(dateLocale()) }) : t('Off') },
        button(t(active ? 'Stop sharing diagnostics' : 'Share for 10 minutes'), () => change(m.id, !active), !!busy))
      })),
    error && h('div', { key: 'error', role: 'alert', className: 'bt-note bt-fb-note' }, error),
  ]
}
