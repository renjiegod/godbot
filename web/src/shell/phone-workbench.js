import { createElement as h, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../../../src/client/chat-ui.js'
import { SidebarFooter } from '../../../src/client/team-ui/sidebar.js'
import { t } from '../../../src/client/team-ui/i18n.js'
import { createWorkbenchSyncReader, observeWorkbench } from '../../../src/client/workbench-sync.js'
import { callTeam } from '../transport/http-client.js'
import { phoneError, phoneLabel, remotePhoneCall } from './PhoneBots.js'

// A child workspace has its own roster, queue and transcript even when its
// Bot IDs match the desktop's. Bind once, including for late async callbacks.
export function phoneWorkbenchCall(workspace, peerId) {
  const transport = peerId === undefined ? callTeam : remotePhoneCall(peerId)
  return async (endpoint, payload, signal) => {
    if (!workspace) throw new Error(phoneLabel('Invalid phone workspace.', '手机工作台地址无效。'))
    return transport('phone-workbench', { workspace, endpoint, payload }, signal)
  }
}

export function usePhoneWorkbench(workspace, peerId) {
  const call = useMemo(() => phoneWorkbenchCall(workspace, peerId), [workspace, peerId])
  const [result, setResult] = useState({ value: null, error: '' })
  const [revision, setRevision] = useState(0)
  const observer = useRef(null)
  const refresh = useCallback(() => {
    setRevision(n => n + 1)
    observer.current?.refresh()
  }, [])
  useEffect(() => {
    const reader = createWorkbenchSyncReader()
    const read = (sync, signal) => call('state', { liveStatus: true, display: true, controls: true, sync }, signal)
    // Neither bridge waits on the desktop's unrelated event feed.
    const loop = observeWorkbench(async signal => {
      try {
        const value = await reader.read(read, { signal })
        if (!signal.aborted) setResult(prev => prev.value === value && !prev.error ? prev : { value, error: '' })
      } catch (error) {
        if (!signal.aborted) {
          if (peerId) reader.reset()
          setResult(prev => ({ value: peerId ? null : prev.value, error: phoneError(error, peerId) }))
        }
      }
    }, () => 1500, reconnect => {
      if (reconnect) reader.reset()
      setRevision(n => n + 1)
    })
    observer.current = loop
    return () => {
      loop.close()
      observer.current = null
    }
  }, [call, peerId])
  return { call, result, revision, refresh }
}

export function PhoneWorkbenchFooter({ wide, local, refresh, remote }) {
  const back = remote ? phoneLabel('Back to remote workbench', '返回远程工作台') : phoneLabel('Back to computer', '返回电脑工作台')
  return h(SidebarFooter, { wide,
    leading: h('button', {
      type: 'button', className: wide ? 'bt-soft bt-soft-sm' : 'bt-round', 'data-phone-back': '',
      'aria-label': back, title: back, onClick: local,
    }, h(Icon, { name: 'back', size: 17 }), wide && back),
    settings: h('button', {
      type: 'button', className: 'bt-round', 'aria-label': t('Refresh'), title: t('Refresh'), onClick: refresh,
    }, h(Icon, { name: 'refresh', size: 17 })),
  })
}

// The browser can see the current ceiling in use but cannot grant
// control or borrow an active session from Android.
export function phoneTargetText(status) {
  if (!status) return phoneLabel('Status unavailable', '状态不可用')
  if (!status.online) return phoneLabel('Disconnected', '未连接')
  if (status.paused) return phoneLabel('Paused', '已暂停')
  if (!status.active) return phoneLabel('No grant', '未授权')
  return status.mode === 'control' ? phoneLabel('Control active', '允许操控') : phoneLabel('View only', '仅可查看')
}

export function PhoneTargetStatus({ call, sessionId, revision }) {
  const [status, setStatus] = useState(null)
  useEffect(() => {
    // Consent can expire without changing the team's revision.
    const watch = observeWorkbench(async signal => {
      try {
        const value = await call('phone-status', { sessionId }, signal)
        if (!signal.aborted) setStatus(value)
      } catch {
        if (!signal.aborted) setStatus(null)
      }
    }, () => 2000)
    return () => watch.close()
  }, [call, sessionId, revision])
  return h('div', { 'data-phone-target': '' },
    h('div', { role: 'status' }, 'Android · ', phoneTargetText(status)),
    phoneLabel('Confirm app actions on your phone.', '操作应用请在手机上确认。'))
}
