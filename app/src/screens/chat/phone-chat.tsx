import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, AppState, FlatList, Image, Keyboard, KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { GodbotNative } from '../../../modules/godbot-native/index.ts'
import { linkManager } from '../../team/link.ts'
import { errorText } from '../../team/link-manager.ts'
import { phoneMatches, submitChatPlan, type ChatRoute, type ChatTarget, type PhoneApp, type PhoneChat, type PhonePlan } from '../../team/phone-plan.ts'
import { planPhoneMessage, startPhoneSession, usePhoneSession } from '../../team/phone-session.ts'
import { t } from '../../ui/i18n.ts'
import { type as fonts, type Palette } from '../../ui/tokens.ts'
import { CheckIcon } from '../../ui/icons.tsx'

interface Approval {
  plan: PhonePlan
  apps: PhoneApp[]
  text: string
  finish: (pkg?: string) => void
}

function AppRow({ app, selected, select, p }: { app: PhoneApp; selected: boolean; select: () => void; p: Palette }) {
  const [uri, setIcon] = useState<string | null>(null)
  useEffect(() => {
    let live = true
    void GodbotNative?.phoneApplicationIcon(app.package).then(icon => { if (live) setIcon(icon) }).catch(() => {})
    return () => { live = false }
  }, [app.package])
  return <Pressable testID={'chat-phone-package-' + app.package} accessibilityRole="radio" accessibilityState={{ checked: selected }}
    style={[styles.app, { backgroundColor: selected ? p.conversationUser : p.hover }]} onPress={select}>
    {uri && <Image source={{ uri }} style={styles.icon} />}
    <View style={{ flex: 1 }}>
      <Text style={[fonts.rowName, { color: p.ink }]}>{app.name}</Text>
      <Text style={[fonts.caption, { color: p.ink2 }]}>{app.package}</Text>
    </View>
    {selected && <CheckIcon size={20} color={p.accent} />}
  </Pressable>
}

function ConfirmPhone({ approval, chat, p }: { approval: Approval; chat: PhoneChat; p: Palette }) {
  const { apps, plan, finish, text } = approval
  const [query, search] = useState('')
  const [selected, select] = useState(apps.length === 1 ? apps[0] : undefined)
  const cancel = () => finish()
  const view = plan.action === 'screen' && !plan.write
  const title = !selected ? t('Choose an app on this phone') : plan.active ? t('Open {name}?', { name: selected.name })
    : t(view ? 'Allow reading {name}?' : 'Allow control of {name}?', { name: selected.name })
  const action = t(plan.active ? 'Open app' : 'Allow and continue')
  return <Modal transparent onRequestClose={cancel}>
    <KeyboardAvoidingView behavior="padding" style={styles.dim}>
      <View style={[styles.sheet, { backgroundColor: p.card }]}>
        <Text accessibilityRole="header" style={[fonts.headerTitle, { color: p.ink }]}>{title}</Text>
        <Text style={[fonts.small, { color: p.ink2 }]}>{chat.bot} · {chat.hostName} · {t('This phone')}</Text>
        <Text numberOfLines={3} style={[fonts.rowPreview, { color: p.ink }]}>{text}</Text>
        {apps.length > 4 && <TextInput placeholder={t('Search apps')} accessibilityLabel={t('Search apps')}
          style={[styles.search, { color: p.ink, backgroundColor: p.hover }]} placeholderTextColor={p.ink2}
          autoCapitalize="none" autoCorrect={false} value={query} onChangeText={next => { search(next); select(undefined) }} />}
        <FlatList keyboardShouldPersistTaps="handled" data={phoneMatches(apps, query)} keyExtractor={item => item.package}
          style={{ flexGrow: 0, maxHeight: 240 }} initialNumToRender={4} windowSize={3}
          ListEmptyComponent={<Text style={[fonts.small, { color: p.ink2 }]}>{t('No matching apps')}</Text>}
          renderItem={({ item }) => <AppRow app={item} selected={selected?.package === item.package} p={p}
            select={() => { Keyboard.dismiss(); select(item) }} />} />
        {!plan.active && <Text style={[fonts.small, { color: p.ink2 }]}>
          {t(view ? 'Read text for up to 10 minutes.' : 'Read text and operate this app for up to 10 minutes.')}
          {' '}{t('Screen text may reach the model and chat history. Pause or stop with the floating bar.')}
        </Text>}
        {plan.action === 'agent' ? <Text style={[fonts.small, { color: p.ink2 }]}>
          {t('The Agent reads each page to decide what to do next in this app. You send any comments yourself.')}
        </Text> : plan.action !== 'open' && <Text style={[fonts.small, { color: p.ink2 }]}>
          {t('The selected app must be in front. You can ask to open it and read its screen together.')}
        </Text>}
        <View style={styles.buttons}>
          <Pressable accessibilityRole="button" onPress={cancel} style={styles.button}><Text style={[fonts.small, { color: p.ink2 }]}>{t('Cancel')}</Text></Pressable>
          <Pressable testID="chat-phone-continue" accessibilityRole="button" accessibilityLabel={action}
            disabled={!selected} onPress={() => finish(selected?.package)}
            style={[styles.button, { backgroundColor: p.accent, opacity: selected ? 1 : 0.4 }]}>
            <Text style={[fonts.rowName, { color: p.accentInk }]}>{action}</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  </Modal>
}

const targets = { auto: 'Automatic', phone: 'This phone', computer: 'Execution computer' } as const

export function usePhoneChat(chat: PhoneChat | undefined, p: Palette) {
  const [target, setTarget] = useState<ChatTarget>('auto')
  const [busy, setBusy] = useState(false)
  const [approval, setApproval] = useState<Approval>()
  const [error, setError] = useState('')
  const focused = useIsFocused()
  const { session } = usePhoneSession()
  const pending = useRef<Approval | undefined>(undefined)
  const attempt = useRef<object | null>(null)
  useLayoutEffect(() => {
    setTarget('auto')
    setError('')
    return () => {
      attempt.current = null
      pending.current?.finish()
      setBusy(false)
    }
  }, [focused, chat?.host, chat?.sessionId, chat?.botId])

  const send = async (text: string, extras: boolean, submit: (route?: ChatRoute) => Promise<void>) => {
    if (!chat || !focused || attempt.current) return
    if (!text || /^\/goal(?:\s|$)/iu.test(text)) {
      if (target === 'phone') {
        setError(t('Send a text command to operate this phone. Goals and attachments use the computer.'))
        return
      }
      setTarget('auto')
      setError('')
      return submit()
    }
    const token = attempt.current = {}
    const { host, hostName, bot, botId } = chat
    const client = linkManager.snapshot().client
    setBusy(true)
    setError('')
    let cancelled = false
    let unlocking = false
    const current = () => !cancelled && attempt.current === token && AppState.currentState === 'active' &&
      !!client && linkManager.snapshot().client === client && linkManager.snapshot().host === host
    const cancel = () => {
      cancelled = true
      if (attempt.current === token) pending.current?.finish()
    }
    const off = linkManager.subscribe(link => { if (link.client !== client) cancel() })
    const foreground = AppState.addEventListener('change', state => {
      // The system unlock dialog may temporarily hide the activity. The
      // grant path checks foreground and native window focus on return.
      if (state !== 'active' && !unlocking) cancel()
    })
    try {
      await submitChatPlan(target, extras, {
        current, now: Date.now,
        plan: (choice, asGoal) => planPhoneMessage(chat, text, choice, asGoal),
        agentText: linkManager.snapshot().hello?.capabilities.includes('phone-agent-v1') ? text : undefined,
        applications: async () => {
          if (GodbotNative?.phoneControlStatus().enabled) return GodbotNative.phoneApplications()
          Alert.alert(t('Phone control'), t('Enable Godbot phone control in Accessibility. Return to this chat and send again.') + '\n\n' + t('The paired Bot can read text and operate the apps you choose during a session. Screen content may reach its model provider and conversation history. Avoid sensitive apps. Pause or stop at any time with the floating bar.'), [
            { text: t('Cancel'), style: 'cancel' },
            { text: t('Accessibility settings'), onPress: () => GodbotNative?.openPhoneAccessibility() },
          ])
          throw Error(t('Check the accessibility service and try again.'))
        },
        choose: (plan, apps, expires) => new Promise(resolve => {
          Keyboard.dismiss()
          const finish = (pkg?: string) => {
            if (pending.current?.finish !== finish) return
            clearTimeout(timer)
            pending.current = undefined
            setApproval(undefined)
            resolve(pkg)
          }
          const timer = setTimeout(() => {
            finish()
            setError(t('Phone request expired. Check the chat and send again.'))
          }, Math.max(0, expires - Date.now()))
          pending.current = { plan, apps, text, finish }
          setApproval(pending.current)
        }),
        start: async (planId, pkg, mode, valid) => {
          unlocking = true
          try {
            await startPhoneSession(host, hostName, bot, {
              planId, mode, apps: [pkg], botId, visual: false,
            }, valid)
          } finally { unlocking = false }
        },
        submit: async route => {
          await submit(route)
          if (attempt.current === token) setTarget('auto')
        },
      })
    } catch (cause) {
      if (attempt.current === token) setError(errorText(cause))
    } finally {
      foreground.remove()
      off()
      if (attempt.current === token) { attempt.current = null; setBusy(false) }
    }
  }
  const active = chat && session?.host === chat.host && session.botId === chat.botId ? session : undefined
  const controls = chat && <>
    {approval && <ConfirmPhone chat={chat} approval={approval} p={p} />}
    {error !== '' && <Text accessibilityRole="alert" style={[fonts.small, { color: p.danger, marginHorizontal: 12 }]}>{error}</Text>}
    <View style={styles.targets}>
      {(Object.keys(targets) as ChatTarget[]).map(choice => <Pressable key={choice} testID={'chat-target-' + choice}
        accessibilityRole="radio" accessibilityState={{ checked: target === choice }} disabled={busy}
        onPress={() => { setTarget(choice); setError('') }}
        style={[styles.target, target === choice && { backgroundColor: p.conversationUser }]}>
        <Text style={[fonts.caption, { color: target === choice ? p.accent : p.ink2 }]}>{t(targets[choice])}</Text>
      </Pressable>)}
      {busy ? <ActivityIndicator size="small" color={p.accent} /> : active &&
        <Text style={[fonts.caption, { color: p.ink2 }]}>{t(active.paused ? 'Paused' : active.record.mode === 'control' ? 'Control on' : 'View only')}</Text>}
    </View>
  </>
  return { busy, send, controls }
}

const styles = StyleSheet.create({
  dim: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.38)', padding: 16 },
  sheet: { maxHeight: '94%', maxWidth: 480, width: '100%', alignSelf: 'center', borderRadius: 22, padding: 18, gap: 10 },
  app: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 12, marginVertical: 2 },
  icon: { height: 32, width: 32 },
  search: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 8 },
  button: { paddingHorizontal: 14, justifyContent: 'center', minHeight: 44, borderRadius: 12 },
  targets: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, marginVertical: 4, flexWrap: 'wrap', gap: 4 },
  target: { paddingHorizontal: 10, minHeight: 36, justifyContent: 'center', borderRadius: 12 },
})
