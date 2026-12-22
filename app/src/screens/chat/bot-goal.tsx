import { useEffect, useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { BotGoal } from '../../connection.ts'
import { ActionButton } from '../../ui/buttons.tsx'
import { hostText, t } from '../../ui/i18n.ts'
import { GoalIcon } from '../../ui/icons.tsx'
import { radius, rgba, type as textStyle, useTheme, type Palette } from '../../ui/tokens.ts'
import { canStartBotGoal, goalPhase, type GoalPhase } from './composer-toolbar.ts'

type Draft = Pick<BotGoal, 'objective' | 'acceptance'> & { revision: number | null; fresh: boolean }

// The same words as the goal chip in Godbot's Web composer.
function statusOf(goal: BotGoal | undefined, waitReason?: string) {
  if (goal === undefined) return ''
  switch (goal.status) {
    case 'completed': return t('Goal reached')
    case 'stopped': return goal.activity ? t('Stopping') : t('Goal ended')
    case 'paused': return goal.activity ? t('Pausing') : t('Paused')
    case 'blocked': return t('Needs you')
    default:
      if (goal.activity === 'waiting') return t('Waiting for you')
      if (goal.activity === 'running') return t('Working')
      return waitReason ? hostText(waitReason) : t('Queued')
  }
}

function phaseTone(phase: GoalPhase | 'draft', p: Palette): { color: string; tinted: boolean } {
  switch (phase) {
    case 'running': return { color: p.accent, tinted: true }
    case 'waiting':
    case 'paused': return { color: p.star, tinted: true }
    case 'blocked': return { color: p.danger, tinted: true }
    case 'completed': return { color: p.green, tinted: true }
    default: return { color: p.ink2, tinted: false }
  }
}

type Props = {
  botId: string; sessionId: string; goal?: BotGoal; waitReason?: string; canWrite: boolean
  open: boolean; compose?: boolean
  onOpen: () => void; onClose: () => void; refresh: () => void
  call: (endpoint: string, payload?: unknown) => Promise<unknown>; p: Palette
}

export function BotGoalCard({ botId, sessionId, goal, waitReason, canWrite, open, compose = false, onOpen, onClose, refresh, call, p }: Props) {
  const { dark } = useTheme()
  const insets = useSafeAreaInsets()
  const [draft, setDraft] = useState<Draft | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const status = statusOf(goal, waitReason)
  const canStart = canStartBotGoal(goal, canWrite)
  const canEdit = goal !== undefined && !['completed', 'stopped'].includes(goal.status)
  const phase: GoalPhase | 'draft' = draft?.fresh || goal === undefined ? 'draft' : goalPhase(goal)
  const tone = phaseTone(phase, p)

  useEffect(() => {
    if (!open || !compose || !canStart) return
    setError(null)
    setDraft({ objective: '', acceptance: '', revision: goal?.revision ?? null, fresh: true })
  }, [open, compose, canStart, goal?.revision])

  const edit = (fresh: boolean) => {
    setError(null)
    setDraft({
      objective: fresh ? '' : goal?.objective ?? '',
      acceptance: fresh ? '' : goal?.acceptance ?? '',
      revision: goal?.revision ?? null,
      fresh,
    })
  }
  function close() {
    setError(null); setDraft(null); onClose()
  }
  async function send(action: string) {
    if (pending || !canWrite) return
    setPending(true)
    setError(null)
    try {
      await call('bot-goal-control', {
        botId, sessionId, action, goalId: goal?.id, revision: goal?.revision ?? null,
        requestId: Date.now() + '-' + Math.random(),
        ...(draft && (action === 'start' || action === 'edit') ? {
          objective: draft.objective, acceptance: draft.acceptance, revision: draft.revision,
        } : {}),
      })
      refresh()
      if (action === 'start') {
        setDraft(null)
        onClose()
      } else if (action === 'edit') {
        setDraft(null)
      }
    } catch (failure) {
      setError(hostText(failure instanceof Error ? failure.message : String(failure)))
      refresh()
    } finally { setPending(false) }
  }

  const chipTone = goal ? phaseTone(goalPhase(goal), p) : null
  const facts = goal ? [
    goal.acceptance ? [t('Finished when'), goal.acceptance] : null,
    goal.reason && goal.activity !== 'queued' ? [t('Note'), hostText(goal.reason)] : null,
    goal.checkpoint?.summary ? [t('Latest progress'), goal.checkpoint.summary] : null,
    goal.checkpoint?.next ? [t('Next step'), goal.checkpoint.next] : null,
    goal.checkpoint?.evidence ? [t('Evidence'), goal.checkpoint.evidence] : null,
  ].filter((entry): entry is [string, string] => entry !== null) : []

  return <>
    {goal && chipTone ? (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('Goal')}
        accessibilityState={{ expanded: open }}
        hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
        onPress={onOpen}
        style={({ pressed }) => [
          styles.chip,
          {
            backgroundColor: chipTone.tinted
              ? rgba(chipTone.color, dark ? (pressed ? 0.24 : 0.16) : (pressed ? 0.14 : 0.08))
              : pressed ? p.btnTonalActive : p.btnTonal,
            borderColor: chipTone.tinted
              ? rgba(chipTone.color, dark ? 0.36 : 0.26)
              : p.btnBorder,
          },
          pressed && styles.pressed,
        ]}
      >
        <GoalIcon size={15} color={chipTone.color} />
        <View style={[styles.dot, { backgroundColor: chipTone.color }]} />
        <Text numberOfLines={1} style={[textStyle.caption, { color: chipTone.color, fontWeight: '600', flexShrink: 0 }]}>
          {status}
        </Text>
        {goal.objective ? (
          <Text numberOfLines={1} style={[textStyle.caption, { color: p.ink2, flexShrink: 1 }]}>
            {'· ' + goal.objective}
          </Text>
        ) : null}
      </Pressable>
    ) : null}
    <Modal visible={open} onRequestClose={close} presentationStyle="pageSheet" animationType="slide">
      <View style={{ flex: 1, backgroundColor: p.main, paddingTop: Math.max(12, insets.top) }}>
        <View style={[styles.header, { borderBottomColor: p.line }]}>
          <View style={styles.headerTitle}>
            <GoalIcon size={18} color={tone.color} />
            <Text style={[textStyle.headerTitle, { color: p.ink }]}>{t('Goal')}</Text>
            {goal && !draft?.fresh ? (
              <View style={[styles.badge, {
                backgroundColor: tone.tinted ? rgba(tone.color, dark ? 0.2 : 0.11) : p.btnTonal,
              }]}>
                <View style={[styles.dot, { backgroundColor: tone.color }]} />
                <Text numberOfLines={1} style={[textStyle.caption, { color: tone.color, fontWeight: '600' }]}>{status}</Text>
              </View>
            ) : null}
          </View>
          <Pressable accessibilityRole="button" onPress={close} hitSlop={8} style={styles.closeBtn}>
            <Text style={[textStyle.settingsRow, { color: p.accent, fontWeight: '500' }]}>{t('Close')}</Text>
          </Pressable>
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}
          contentContainerStyle={[styles.sheet, { paddingBottom: Math.max(28, insets.bottom + 16) }]}>
          {draft && canWrite ? <>
            <View style={styles.fieldGroup}>
              <Text style={[textStyle.caption, { color: p.ink2, fontWeight: '500' }]}>{t('Objective')}</Text>
              <TextInput
                accessibilityLabel={t('Objective')}
                multiline
                maxLength={4000}
                value={draft.objective}
                placeholder={t('Describe the goal')}
                placeholderTextColor={p.ink3}
                onChangeText={objective => setDraft({ ...draft, objective })}
                style={[textStyle.settingsRow, styles.field, styles.objectiveField, { color: p.ink, backgroundColor: p.card, borderColor: p.line2 }]}
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text style={[textStyle.caption, { color: p.ink2, fontWeight: '500' }]}>{t('Finished when (optional)')}</Text>
              <TextInput
                accessibilityLabel={t('Finished when')}
                multiline
                maxLength={2000}
                value={draft.acceptance}
                placeholder={t('How to tell it is done. Leave it empty to judge by the goal itself')}
                placeholderTextColor={p.ink3}
                onChangeText={acceptance => setDraft({ ...draft, acceptance })}
                style={[textStyle.settingsRow, styles.field, { color: p.ink, backgroundColor: p.card, borderColor: p.line2 }]}
              />
            </View>
            <View style={styles.actions}>
              <ActionButton
                label={t(draft.fresh ? 'Start goal' : 'Save')}
                variant="primary"
                disabled={pending || !draft.objective.trim()}
                onPress={() => void send(draft.fresh ? 'start' : 'edit')}
              />
              <ActionButton
                label={t('Cancel')}
                variant="tonal"
                disabled={pending}
                onPress={() => { if (draft.fresh && (compose || !goal)) close(); else setDraft(null) }}
              />
            </View>
          </> : <>
            {goal ? (
              <View style={[styles.detailCard, { backgroundColor: p.card, borderColor: p.line }]}>
                <Text selectable style={[textStyle.bubble, { color: p.ink, fontWeight: '500' }]}>{goal.objective}</Text>
                {goal.turns > 0 ? (
                  <Text style={[textStyle.caption, { color: p.ink3 }]}>{t('Turn {n}', { n: goal.turns })}</Text>
                ) : null}
                {facts.length > 0 ? (
                  <View style={[styles.facts, { borderTopColor: p.line }]}>
                    {facts.map(([label, value]) => (
                      <View key={label} style={styles.factRow}>
                        <Text style={[textStyle.caption, { color: p.ink3 }]}>{label}</Text>
                        <Text selectable style={[textStyle.small, { color: p.ink }]}>{value}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ) : null}
            {canWrite ? <View style={styles.actions}>
              {canStart ? <ActionButton label={t('Start goal')} variant="primary" disabled={pending} onPress={() => edit(true)} /> : null}
              {canEdit && goal.status === 'active' ? <ActionButton label={t('Pause goal')} variant="tonal" disabled={pending} onPress={() => void send('pause')} /> : null}
              {canEdit && goal.status !== 'active' ? <ActionButton label={t('Resume goal')} variant="primary" disabled={pending || Boolean(goal.activity)} onPress={() => void send('resume')} /> : null}
              {canEdit ? <ActionButton label={t('Edit goal')} variant="tonal" disabled={pending} onPress={() => edit(false)} /> : null}
              {canEdit ? <ActionButton label={t('Stop goal')} variant="danger" disabled={pending} onPress={() => void send('stop')} /> : null}
            </View> : null}
          </>}
          {error ? <Text accessibilityRole="alert" style={[textStyle.small, { color: p.danger }]}>{error}</Text> : null}
        </ScrollView>
      </View>
    </Modal>
  </>
}

const styles = StyleSheet.create({
  chip: {
    height: 36,
    borderRadius: 18,
    paddingLeft: 10,
    paddingRight: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: StyleSheet.hairlineWidth,
    flexShrink: 1,
    minWidth: 0,
  },
  pressed: { transform: [{ scale: 0.97 }] },
  dot: { width: 6, height: 6, borderRadius: 3, flexShrink: 0 },
  header: {
    minHeight: 52,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headerTitle: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
    flexShrink: 1,
  },
  closeBtn: { minHeight: 40, justifyContent: 'center', paddingLeft: 8 },
  sheet: { padding: 16, gap: 16 },
  fieldGroup: { gap: 6 },
  field: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.card,
    minHeight: 52,
    paddingVertical: 10,
    paddingHorizontal: 12,
    textAlignVertical: 'top',
  },
  objectiveField: { minHeight: 92 },
  detailCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.dialog,
    padding: 14,
    gap: 10,
  },
  facts: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    gap: 10,
  },
  factRow: { gap: 2 },
  actions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
})
