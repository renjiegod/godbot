import { useCallback, useEffect, useState } from 'react'
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native'
import { useTeam } from '../team/context.tsx'
import { hostText, t } from '../ui/i18n.ts'
import { radius, type as typeScale, useTheme } from '../ui/tokens.ts'
import { formatWorkGCBytes, isWorkGCUnsupported, quarantinedItemsOf, workGCSummaryOf } from '../../godbot/shared/work-gc.js'

interface WorktreeRow {
  path: string
  branch?: string
  dirty?: boolean
  unmerged?: boolean
  broken?: boolean
  dirtyFiles?: string[]
}

interface WorkGCItem {
  cardId: string
  title?: string
  path: string
  status: string
  reason?: string
  bytes: number
  worktrees?: WorktreeRow[]
}

interface WorkGCReport {
  summary?: Record<string, number>
  items?: WorkGCItem[]
}

export function WorkGCSection({ readOnly = false }: { readOnly?: boolean }) {
  const { p } = useTheme()
  const { call, online, team } = useTeam()
  const locked = readOnly || !online || Boolean(team?.readOnly)

  const [matchLegacy, setMatchLegacy] = useState(false)
  const [immediate, setImmediate] = useState(false)
  const [report, setReport] = useState<WorkGCReport | null>(null)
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
      setReport(data as WorkGCReport)
      setUnsupported(false)
    } catch (cause) {
      if (isWorkGCUnsupported(cause)) {
        setUnsupported(true)
      } else {
        const msg = (cause as { message?: string })?.message ?? String(cause)
        setError(hostText(msg))
      }
    } finally {
      setLoading(false)
    }
  }, [call, matchLegacy, immediate])

  useEffect(() => {
    if (online) void scan(matchLegacy, immediate)
  }, [online, scan, matchLegacy, immediate])

  const applyCleanup = async () => {
    if (locked || cleaning) return
    setCleaning(true)
    setError('')
    setNotice('')
    try {
      const applied = await call('work-gc', { op: 'apply', apply: true, matchLegacy, immediate }) as WorkGCReport
      const appliedSummary = workGCSummaryOf(applied)
      setNotice(t('Cleaned {count} task directories ({size} freed).', {
        count: appliedSummary.cleanedCount,
        size: formatWorkGCBytes(appliedSummary.reclaimedBytes),
      }))
      const refreshed = await call('work-gc', { op: 'scan', matchLegacy, immediate })
      setReport(refreshed as WorkGCReport)
    } catch (cause) {
      const msg = (cause as { message?: string })?.message ?? String(cause)
      setError(hostText(msg))
    } finally {
      setCleaning(false)
    }
  }

  if (unsupported) {
    return (
      <View style={styles.wrap}>
        <Text style={[typeScale.small, { color: p.ink3 }]}>
          {t('Update this computer’s Godbot host to manage per-task work directories.')}
        </Text>
      </View>
    )
  }

  const summary = workGCSummaryOf(report)
  const dirtyItems = quarantinedItemsOf(report) as WorkGCItem[]
  const stats: string[] = []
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

  const canClean = !locked && !loading && !cleaning && summary.reclaimableCount > 0

  return (
    <View style={styles.wrap}>
      <Text style={[typeScale.small, { color: p.ink2 }]}>
        {t('Isolated .godbot/work/GB-<n> worktrees and temporary scripts from completed tasks.')}
      </Text>
      <Text style={[typeScale.settingsRow, { color: p.ink }]}>
        {loading && !report
          ? t('Scanning task directories…')
          : stats.length > 0
            ? stats.join(' · ')
            : t('No finished task directories need cleanup.')}
      </Text>

      <View style={[styles.toggleRow, { borderColor: p.line }]}>
        <Text style={[typeScale.small, { color: p.ink, flex: 1 }]}>{t('Include legacy gb* folders')}</Text>
        <Switch
          accessibilityLabel={t('Include legacy gb* folders')}
          value={matchLegacy}
          disabled={loading || cleaning}
          onValueChange={v => { setNotice(''); setMatchLegacy(v) }}
          trackColor={{ false: p.line2, true: p.accent }}
          thumbColor={p.knob}
        />
      </View>

      <View style={[styles.toggleRow, { borderColor: p.line }]}>
        <Text style={[typeScale.small, { color: p.ink, flex: 1 }]}>{t('Skip 24h reopen cooldown')}</Text>
        <Switch
          accessibilityLabel={t('Skip 24h reopen cooldown')}
          value={immediate}
          disabled={loading || cleaning}
          onValueChange={v => { setNotice(''); setImmediate(v) }}
          trackColor={{ false: p.line2, true: p.accent }}
          thumbColor={p.knob}
        />
      </View>

      <View style={styles.btnRow}>
        <Pressable
          accessibilityRole="button"
          disabled={loading || cleaning}
          onPress={() => { void scan(matchLegacy, immediate) }}
          style={({ pressed }) => [styles.btn, { backgroundColor: p.bubble, borderColor: p.line, opacity: (loading || cleaning) ? 0.5 : pressed ? 0.8 : 1 }]}
        >
          <Text style={[typeScale.small, { color: p.ink, fontWeight: '600' }]}>{t('Rescan')}</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={!canClean}
          onPress={() => { void applyCleanup() }}
          style={({ pressed }) => [styles.btn, { backgroundColor: p.accent, borderColor: p.accent, opacity: !canClean ? 0.45 : pressed ? 0.82 : 1 }]}
        >
          <Text style={[typeScale.small, { color: p.accentInk, fontWeight: '600' }]}>
            {cleaning ? t('Cleaning…') : t('Clean up safely')}
          </Text>
        </Pressable>

        {dirtyItems.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowDirty(v => !v)}
            style={({ pressed }) => [styles.btn, { backgroundColor: p.bubble, borderColor: p.line, opacity: pressed ? 0.8 : 1 }]}
          >
            <Text style={[typeScale.small, { color: p.ink, fontWeight: '500' }]}>
              {showDirty ? t('Hide dirty worktrees') : t('View dirty worktrees ({count})', { count: dirtyItems.length })}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {notice ? <Text accessibilityLiveRegion="polite" style={[typeScale.small, { color: p.ink2 }]}>{notice}</Text> : null}
      {error ? <Text accessibilityLiveRegion="polite" style={[typeScale.small, { color: p.danger }]}>{error}</Text> : null}

      {showDirty && dirtyItems.length > 0 ? (
        <View style={[styles.dirtyBox, { borderColor: p.line, backgroundColor: p.bubble }]}>
          {dirtyItems.map(item => (
            <View key={item.path} style={{ gap: 2 }}>
              <Text style={[typeScale.small, { color: p.ink, fontWeight: '600' }]}>
                {`${item.cardId}${item.title ? ' · ' + item.title : ''} (${formatWorkGCBytes(item.bytes)})`}
              </Text>
              <Text style={[typeScale.caption, { color: p.ink3, fontFamily: 'monospace' }]}>{item.path}</Text>
              {item.reason ? <Text style={[typeScale.caption, { color: p.ink2 }]}>{item.reason}</Text> : null}
              {(item.worktrees ?? []).filter(wt => wt.dirty || wt.unmerged || wt.broken).map(wt => (
                <View key={wt.path} style={{ paddingLeft: 8, gap: 1 }}>
                  <Text style={[typeScale.caption, { color: p.ink2 }]}>
                    {`${wt.branch ? '[' + wt.branch + '] ' : ''}${wt.dirty ? t('Uncommitted changes') : ''}${wt.dirty && wt.unmerged ? ' · ' : ''}${wt.unmerged ? t('Unmerged commits') : ''}`}
                  </Text>
                  {wt.dirtyFiles?.length ? (
                    <Text style={[typeScale.caption, { color: p.ink3, fontFamily: 'monospace' }]}>
                      {wt.dirtyFiles.slice(0, 3).join(', ')}
                    </Text>
                  ) : null}
                </View>
              ))}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingVertical: 12, gap: 9 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingVertical: 2 },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginTop: 2 },
  btn: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, borderWidth: StyleSheet.hairlineWidth },
  dirtyBox: { padding: 10, borderRadius: radius.row, borderWidth: StyleSheet.hairlineWidth, gap: 8 },
})
