// The Web and Android views render only the bounded fields of the doctor
// contract. In particular a session excerpt is always plain text.
const labels = {
  service: 'Godbot service', database: 'Workspace database', history: 'History database',
  diskFreeMiB: 'Free disk space (MiB)', uptimeSec: 'Uptime (s)', heapMiB: 'Heap (MiB)',
  goroutines: 'Goroutines', activeTurns: 'Active turns', localAgents: 'Local agents',
  signedOutAgents: 'Signed out agents', pairedRelay: 'Pairing relay', accountRelay: 'Account relay',
  connections: 'Connected devices', recentErrors: 'Errors in the last hour', recentWarnings: 'Warnings in the last hour',
  androidApi: 'Android API', hostApi: 'Host API', foreground: 'App state', connection: 'Connection',
  workspace: 'Workbench', keepAlive: 'Background service', battery: 'Battery optimization',
  notifications: 'Notifications', push: 'Push notifications', phoneControl: 'Phone control',
  connectMs: 'Last connection (ms)', retries: 'Link interruptions', framesReceived: 'Frames received',
  bytesSent: 'Bytes sent', bytesReceived: 'Bytes received',
}
const codes = {
  running: 'Running', stopped: 'Stopped', unavailable: 'Unavailable', missing: 'Missing', unreadable: 'Cannot read database',
  schemaMismatch: 'Check database version', disabled: 'Off', online: 'Online', offline: 'Offline',
  connecting: 'Connecting…', blocked: 'Blocked', desktop: 'Computer workbench', mobile: 'Mobile workbench',
  active: 'Foreground', background: 'Background', allowed: 'Allowed', denied: 'Not allowed', restricted: 'Restricted',
  pending: 'Pending', off: 'Off', on: 'On', 'no-fcm': 'FCM unavailable', 'no-server': 'Relay push unavailable',
  'old-computer': 'Update the computer', failed: 'Failed', unknown: 'Unknown', completed: 'Completed',
  interrupted: 'Interrupted', idle: 'Idle', empty: 'No turns yet', ended: 'Finished', unmanaged: 'Managed service unavailable',
}
const errors = {
  FORBIDDEN: 'Check access on the other computer. For device health, enable sharing in Settings → Feedback.',
  TIMEOUT: 'The device did not respond. Check the network and open Godbot there.',
  HOST_OFFLINE: 'The computer is offline. Open Godbot there and retry.',
  UNREACHABLE: 'Check the connection to the relay and the other computer.',
  SHARE_ENDED: 'Sharing ended. Open Diagnostics on the phone and share again.',
  METHOD_NOT_FOUND: 'Update Godbot on the other computer to use diagnostics.',
  INVALID_REPORT: 'Invalid report. Update both devices and retry.',
  BUSY: 'Another check is running. Try again shortly.',
}
const at = value => value ? new Date(value).toLocaleString() : ''
const words = (t, code) => t(codes[code] || code || 'Unknown')
export function doctorError(code, t) {
  return t(errors[code] || 'Could not run diagnostics. Check the connection and versions.')
}
export function doctorSummary(report, t) {
  return t(report.checks.some(c => c.state === 'error') ? 'Problem detected'
    : report.checks.some(c => c.state === 'warn') ? 'Check warnings' : 'Checks passed')
}
export function doctorText(report, t) {
  const lines = [`Godbot ${report.version} · ${report.platform} · ${at(report.at)}`]
  if (report.buildId) lines.push(`Build ${report.buildId}`)
  for (const c of report.checks) {
    const value = c.name === 'battery' && c.code === 'allowed' ? t('Not restricted')
      : c.name === 'history' || c.name === 'database' ? (c.value != null ? t('OK') + ' · v' + c.value : words(t, c.code))
      : c.value ?? words(t, c.code)
    const mark = { ok: '✓', warn: '!', error: '×', info: '·' }[c.state]
    lines.push(`${mark} ${t(labels[c.name] || c.name)}  ${value}`)
  }
  if (report.events?.length) lines.push('', t('Debug timeline'))
  for (const e of report.events || []) {
    lines.push([at(e.at), e.source, e.code, e.status, e.durationMs != null && e.durationMs + ' ms'].filter(Boolean).join(' · '))
  }
  return lines.join('\n')
}
export function matchLabel(m, t) {
  return [m.computer, m.target !== 'local' && m.target.slice(-6),
    m.workspace === 'desktop' ? t('Computer workbench') : t('Mobile workbench') + ' · ' + m.workspace.slice(-6), m.name].filter(Boolean).join(' · ')
}
export function sessionText(view, t) {
  if (view.error) return doctorError(view.error, t)
  const lines = []
  if (view.status === 'not_found') lines.push(t('No matching session in accessible workspaces.'))
  if (view.status === 'ambiguous') lines.push(t('Multiple matches. Select the source to read its history.'))
  if (view.partial) lines.push(t('Some workspaces could not be checked.'))
  if (view.detailError) lines.push(doctorError(view.detailError.error, t))
  for (const row of view.unavailable || []) lines.push(row.computer + ' · ' + doctorError(row.error, t))
  if (view.matches?.length === 1) {
    const m = view.matches[0]
    lines.push(matchLabel(m, t), [words(t, m.status), m.turn && '#' + m.turn, m.model, at(m.lastAt)].filter(Boolean).join(' · '))
    lines.push(`Godbot ${m.version}${m.buildId ? ' · ' + m.buildId : ''}`, m.sessionId)
    if (m.partId && m.partId !== m.sessionId) lines.push(t('Part') + ' · ' + m.partId)
    if (m.queued) lines.push(t('Queued') + ' · ' + m.queued)
    for (const e of [...(m.errors || []), ...(m.items || [])]) {
      const kind = { 'turn-completion': 'Turn', 'turn-status': 'Turn', tool: 'Tool', bot: 'Bot', user: 'User', post: 'Post', diagnostic: 'Diagnostics' }[e.kind]
      lines.push('', [at(e.at), e.turn && '#' + e.turn, t(kind || 'Event'), e.name, e.status && words(t, e.status),
        e.cause, e.code, e.live && t('Live'), e.durationMs && e.durationMs + ' ms',
        e.exitCode != null && 'exit ' + e.exitCode, e.resumedTurn && '→ #' + e.resumedTurn].filter(Boolean).join(' · '))
      if (e.text) lines.push(e.text)
    }
  }
  return lines.join('\n')
}
export function sessionPage(m, sessionId, before) {
  return { sessionId, limit: 20, target: m?.target, workspace: m?.workspace, before }
}
