// Shared Work-GC formatting and summary helpers for Godbot Web and Android.

export function formatWorkGCBytes(bytes) {
  const n = Number(bytes) || 0
  if (n <= 0) return '0 B'
  if (n < 1024) return `${Math.round(n)} B`
  const units = ['KB', 'MB', 'GB', 'TB']
  let val = n / 1024
  let idx = 0
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024
    idx++
  }
  return `${val >= 100 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`
}

export function isWorkGCUnsupported(error) {
  const code = String(error?.code ?? '')
  const msg = String(error?.message ?? error ?? '')
  if (code === 'bot/unknown') return true
  return /unknown endpoint|unsupported endpoint|not implemented/i.test(msg)
}

export function quarantinedItemsOf(report) {
  return (report?.items ?? []).filter(item => item?.status === 'quarantined' || item?.status === 'partial')
}

export function reclaimableItemsOf(report) {
  return (report?.items ?? []).filter(item => item?.status === 'reclaimable')
}

export function workGCSummaryOf(report) {
  const s = report?.summary ?? {}
  return {
    totalCount: Number(s.totalCount) || 0,
    totalBytes: Number(s.totalBytes) || 0,
    reclaimableCount: Number(s.reclaimableCount) || 0,
    reclaimableBytes: Number(s.reclaimableBytes) || 0,
    coolingCount: Number(s.coolingCount) || 0,
    coolingBytes: Number(s.coolingBytes) || 0,
    quarantinedCount: Number(s.quarantinedCount) || 0,
    quarantinedBytes: Number(s.quarantinedBytes) || 0,
    activeCount: (Number(s.activeCount) || 0) + (Number(s.occupiedCount) || 0),
    activeBytes: (Number(s.activeBytes) || 0) + (Number(s.occupiedBytes) || 0),
    cleanedCount: Number(s.cleanedCount) || 0,
    reclaimedBytes: Number(s.reclaimedBytes) || 0,
  }
}
