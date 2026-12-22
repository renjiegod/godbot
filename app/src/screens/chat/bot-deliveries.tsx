import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTeam } from '../../team/context.tsx'
import type { DeliveryProgress } from '../../connection.ts'
import { messageClock, t } from '../../ui/i18n.ts'
import { type, useTheme } from '../../ui/tokens.ts'

const labels = {
  queued: 'Queued', accepted: 'Engine accepted', blocked: 'Delivery blocked', replied: 'Replied', stopped: 'Stopped',
} as const

interface Delivery {
  id: string
  from: string
  to: string
  state: keyof typeof labels
  reason?: string
  failureCode?: string
  failureStatus?: number
  resolution?: { action: string; at: number }
  progress?: DeliveryProgress
  text: string
}

export function BotDeliveries({ botId, sessionId }: { botId: string; sessionId: string }) {
  const [open, setOpen] = useState(false)
  const head = useTeam().team?.inboxBlocks?.[sessionId]
  const { p } = useTheme()
  return <>
    <Pressable accessibilityRole="button" testID="bot-deliveries-open" onPress={() => setOpen(true)} style={styles.entry}>
      <Text style={[type.caption, { color: head ? p.danger : p.accent }]}>{head
        ? t('Bot message #{sequence} has no confirmed receipt', { sequence: head.sequence }) : t('Bot message delivery')}</Text>
    </Pressable>
    <Modal visible={open} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setOpen(false)}>
      {open ? <DeliveryList key={sessionId} botId={botId} sessionId={sessionId} onClose={() => setOpen(false)} /> : null}
    </Modal>
  </>
}

function DeliveryList({ botId, sessionId, onClose }: { botId: string; sessionId: string; onClose: () => void }) {
  const { team, call } = useTeam()
  const { p } = useTheme()
  const insets = useSafeAreaInsets()
  const [rows, setRows] = useState<Delivery[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const head = team?.inboxBlocks?.[sessionId]
  const confirmStop = () => {
    if (!head?.attemptToken || head.botId !== botId || busy) return
    const { id, attemptToken } = head
    Alert.alert(t('Stop waiting for this message'),
      t('This message may already have run. Stop waiting for this message only and allow later messages to proceed?') + '\n\n' + id, [
        { text: t('Cancel'), style: 'cancel' },
        { text: t('Stop waiting for this message'), style: 'destructive', onPress: () => {
          setBusy(true)
          void call('bot-delivery-stop', { botId, sessionId, id, attemptToken })
            .catch(() => Alert.alert(t('Could not stop waiting. Check the latest delivery status.')))
            .finally(() => setBusy(false))
        } },
      ])
  }

  const revision = team?.revision
  useEffect(() => {
    let cancelled = false
    void call('bot-deliveries', { botId, sessionId }).then(recent => {
      if (!cancelled) {
        setRows(recent as Delivery[])
        setFailed(false)
      }
    }).catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [botId, sessionId, call, revision])

  const name = (id: string) => team?.bots.find(bot => bot.id === id)?.name ?? id
  return <View style={[styles.sheet, { backgroundColor: p.main, paddingTop: Math.max(insets.top, 12), paddingBottom: insets.bottom }]}>
    <View style={styles.header}>
      <Text accessibilityRole="header" style={[type.settingsRow, { color: p.ink, fontWeight: '600' }]}>{t('Bot message delivery')}</Text>
      <Pressable onPress={onClose} accessibilityRole="button" style={styles.close}>
        <Text style={[type.settingsRow, { color: p.accent }]}>{t('Done')}</Text>
      </Pressable>
    </View>
    {failed ? <Text accessibilityRole="alert" style={[type.caption, styles.message, { color: p.danger }]}>{t('Could not read message delivery')}</Text> : null}
    {rows === null && !failed ? <ActivityIndicator color={p.accent} /> : null}
    {rows?.length === 0 ? <Text style={[type.caption, styles.message, { color: p.ink3 }]}>{t('No messages yet')}</Text> : null}
    <ScrollView contentContainerStyle={styles.list}>
      {rows?.map(row => <View key={row.id} style={[styles.row, { borderColor: p.line }]}>
        <Text style={[type.caption, { color: p.ink2 }]}>{name(row.from)} → {name(row.to)}</Text>
        <Text selectable style={[type.bubble, { color: p.ink }]}>{row.text}</Text>
        <Text testID={'bot-delivery-' + row.state} style={[type.caption, { color: row.state === 'blocked' ? p.danger : p.ink2 }]}>
          {t(labels[row.state])}{row.reason ? ' · ' + row.reason : ''}{row.failureCode ? ' · ' + [row.failureCode, row.failureStatus].filter(Boolean).join(' ') : ''}
          {row.resolution?.action === 'stop' ? ' · ' + t('Owner stopped waiting') + ' · ' + messageClock(row.resolution.at) : ''}
        </Text>
        {row.reason === 'ENGINE_RECEIPT_UNKNOWN' && <Text style={[type.caption, { color: p.ink2 }]}>
          {head?.id === row.id ? t('No automatic resend. {count} more messages are waiting.', { count: head.waiting })
            : t('Receipt unconfirmed. Later messages wait. No automatic resend.')}
        </Text>}
        {head?.id === row.id && head.attemptToken && row.reason === 'ENGINE_RECEIPT_UNKNOWN' ?
          <Pressable testID="bot-delivery-stop" accessibilityRole="button" disabled={busy} onPress={confirmStop} style={styles.entry}>
            <Text style={[type.settingsRow, { color: p.danger }]}>{t('Stop waiting for this message')}</Text>
          </Pressable> : null}
        {row.progress ? <Text selectable style={[type.caption, { color: p.ink2 }]}>
          {messageClock(row.progress.at)} · {row.progress.blocked ? t('Blocked · {text}', { text: row.progress.text }) : row.progress.text}
        </Text> : null}
      </View>)}
    </ScrollView>
  </View>
}

const styles = StyleSheet.create({
  entry: { alignSelf: 'flex-end', minHeight: 36, justifyContent: 'center', paddingHorizontal: 16 },
  sheet: { flex: 1 },
  header: { minHeight: 52, paddingLeft: 18, paddingRight: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  close: { padding: 12 },
  message: { paddingHorizontal: 18, paddingVertical: 8 },
  list: { paddingHorizontal: 18 },
  row: { borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 12, gap: 5 },
})
