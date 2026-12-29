import { createElement as h, useCallback, useEffect, useState } from 'react'
import { call as defaultCall } from './api.js'
import { hostText, t } from './i18n.js'
import { formatWorkGCBytes, isWorkGCUnsupported, quarantinedItemsOf, workGCSummaryOf } from '../../shared/work-gc.js'

export function WorkGCPanel({ call = defaultCall, readOnly = false, compact = false, onCleaned }) {
  const [matchLegacy, setMatchLegacy] = useState(false)
  const [immediate, setImmediate] = useState(false)
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cleaning, setCleaning] = useState(false)
  const [unsupported, setUnsupported] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [showDirty, setShowDirty] = useState(false)

  const scan = useCallback(async (legacy = matchLegacy, imm = immediate) => {
    setLoading(true)
    setError('')
    try {
      const data = await call('work-gc', { op: 'scan', matchLegacy: legacy, immediate: imm })
      setReport(data)
      setUnsupported(false)
    } catch (cause) {
      if (isWorkGCUnsupported(cause)) {
        setUnsupported(true)
      } else {
        setError(hostText(cause?.message ?? String(cause)))
      }
    } finally {
      setLoading(false)
    }
  }, [call, matchLegacy, immediate])

  useEffect(() => {
    void scan(matchLegacy, immediate)
  }, [scan, matchLegacy, immediate])

  const applyCleanup = async () => {
    if (readOnly || cleaning) return
    setCleaning(true)
    setError('')
    setNotice('')
    try {
      const applied = await call('work-gc', { op: 'apply', apply: true, matchLegacy, immediate })
      const appliedSummary = workGCSummaryOf(applied)
      setNotice(t('Cleaned {count} task directories ({size} freed).', {
        count: appliedSummary.cleanedCount,
        size: formatWorkGCBytes(appliedSummary.reclaimedBytes),
      }))
      const refreshed = await call('work-gc', { op: 'scan', matchLegacy, immediate })
      setReport(refreshed)
      onCleaned?.(applied)
    } catch (cause) {
      setError(hostText(cause?.message ?? String(cause)))
    } finally {
      setCleaning(false)
    }
  }

  if (unsupported) {
    return h('div', { className: 'wb-work-gc', style: { fontSize: '12px', opacity: 0.75, padding: compact ? '4px 0' : '8px 0' } },
      t('Update this computer’s Godbot host to manage per-task work directories.'))
  }

  const summary = workGCSummaryOf(report)
  const dirtyItems = quarantinedItemsOf(report)
  const stats = []
  if (summary.reclaimableCount > 0) {
    stats.push(t('{count} reclaimable ({size})', { count: summary.reclaimableCount, size: formatWorkGCBytes(summary.reclaimableBytes) }))
  }
  if (summary.coolingCount > 0) {
    stats.push(t('{count} in 24h cooldown ({size})', { count: summary.coolingCount, size: formatWorkGCBytes(summary.coolingBytes) }))
  }
  if (summary.quarantinedCount > 0) {
    stats.push(t('{count} dirty worktrees quarantined ({size})', { count: summary.quarantinedCount, size: formatWorkGCBytes(summary.quarantinedBytes) }))
  }
  if (summary.activeCount > 0) {
    stats.push(t('{count} in progress ({size})', { count: summary.activeCount, size: formatWorkGCBytes(summary.activeBytes) }))
  }

  const btnClass = compact ? 'wb-btn wb-btn-soft' : 'bt-soft bt-soft-sm'
  const primaryClass = compact ? 'wb-primary' : 'bt-soft bt-soft-sm'

  return h('div', { className: 'wb-work-gc', style: { display: 'flex', flexDirection: 'column', gap: '8px', padding: compact ? '4px 0' : '6px 0' } },
    h('div', { style: { fontSize: '13px', lineHeight: 1.45 } },
      loading && !report
        ? t('Scanning task directories…')
        : stats.length > 0
          ? stats.join(' · ')
          : t('No finished task directories need cleanup.')),
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '12px', alignItems: 'center' } },
      h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' } },
        h('input', {
          type: 'checkbox',
          checked: matchLegacy,
          disabled: loading || cleaning,
          onChange: e => { setNotice(''); setMatchLegacy(e.target.checked) },
        }),
        t('Include legacy gb* folders')),
      h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' } },
        h('input', {
          type: 'checkbox',
          checked: immediate,
          disabled: loading || cleaning,
          onChange: e => { setNotice(''); setImmediate(e.target.checked) },
        }),
        t('Skip 24h reopen cooldown'))),
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' } },
      h('button', {
        type: 'button',
        className: btnClass,
        disabled: loading || cleaning,
        onClick: () => { void scan(matchLegacy, immediate) },
      }, t('Rescan')),
      h('button', {
        type: 'button',
        className: primaryClass,
        disabled: readOnly || loading || cleaning || summary.reclaimableCount === 0,
        onClick: () => { void applyCleanup() },
      }, cleaning ? t('Cleaning…') : t('Clean up safely')),
      dirtyItems.length > 0 ? h('button', {
        type: 'button',
        className: btnClass,
        onClick: () => setShowDirty(v => !v),
      }, showDirty ? t('Hide dirty worktrees') : t('View dirty worktrees ({count})', { count: dirtyItems.length })) : null),
    notice ? h('div', { role: 'status', style: { fontSize: '12px', opacity: 0.9 } }, notice) : null,
    error ? h('div', { role: 'alert', style: { fontSize: '12px', color: 'var(--bt-danger, #d93025)' } }, error) : null,
    showDirty && dirtyItems.length > 0 ? h('div', {
      style: {
        display: 'flex', flexDirection: 'column', gap: '6px', padding: '8px 10px',
        borderRadius: '8px', border: '1px solid var(--bt-line, rgba(127,127,127,0.22))',
        maxHeight: '220px', overflowY: 'auto', fontSize: '12px',
      },
    }, ...dirtyItems.map(item => h('div', { key: item.path, style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
      h('div', { style: { fontWeight: 600 } },
        `${item.cardId}${item.title ? ' · ' + item.title : ''} (${formatWorkGCBytes(item.bytes)})`),
      h('div', { style: { fontFamily: 'monospace', fontSize: '11px', opacity: 0.8, wordBreak: 'break-all' } }, item.path),
      item.reason ? h('div', { style: { opacity: 0.85 } }, item.reason) : null,
      ...(item.worktrees ?? []).filter(wt => wt.dirty || wt.unmerged || wt.broken).map(wt => h('div', {
        key: wt.path,
        style: { paddingLeft: '8px', fontSize: '11px', opacity: 0.82 },
      },
      `${wt.branch ? '[' + wt.branch + '] ' : ''}${wt.dirty ? t('Uncommitted changes') : ''}${wt.dirty && wt.unmerged ? ' · ' : ''}${wt.unmerged ? t('Unmerged commits') : ''}`,
      wt.dirtyFiles?.length ? h('div', { style: { fontFamily: 'monospace', opacity: 0.75 } }, wt.dirtyFiles.slice(0, 3).join(', ')) : null))))) : null,
  )
}
