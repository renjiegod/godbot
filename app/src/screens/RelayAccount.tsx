import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, BackHandler, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  fetchRelayProviders, type AccountDeviceRow, type RelayAccountProviders, type RelayAuthProvider, type RelayCredentials,
} from '../team/relay-account.ts'
import { t } from '../ui/i18n.ts'
import { radius, type as typeScale, useTheme } from '../ui/tokens.ts'
import { AccountDevices, BackRow, Row, Section } from './manage.tsx'

interface AccountProps {
  defaultServer: string
  account: { username: string; displayName?: string; deviceId: string; provider?: string; providerName?: string } | null
  devices: AccountDeviceRow[] | null
  busy: boolean
  error: string | null
  onClose: () => void
  onLogin: (login: RelayCredentials) => void
  onLoginWithProvider: (server: string, provider: RelayAuthProvider) => void
  oauthAuthorization: { providerName: string; url: string | null } | null
  onReopenOAuth: () => void
  onCancelOAuth: () => void
  onRefresh: () => void
  onSignOut: () => void
  onRevoke: (id: string) => void
  onOpen: (device: AccountDeviceRow) => void
}

type LoginProps = Pick<AccountProps, 'defaultServer' | 'busy' | 'onLogin' | 'onLoginWithProvider' |
  'oauthAuthorization' | 'onReopenOAuth' | 'onCancelOAuth'>

function Login({ defaultServer, busy, onLogin, oauthAuthorization, onLoginWithProvider, onReopenOAuth, onCancelOAuth }: LoginProps) {
  const { p } = useTheme()
  const [server, setServer] = useState(defaultServer)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [register, setRegister] = useState(false)
  const [relayInfo, setRelayInfo] = useState<{ server: string; info: RelayAccountProviders } | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => {
      void fetchRelayProviders(server, controller.signal).then(info => {
        if (!controller.signal.aborted) setRelayInfo({ server, info })
      }).catch(() => {
        if (!controller.signal.aborted) setRelayInfo(null)
      })
    }, 250)
    return () => { clearTimeout(timer); controller.abort() }
  }, [server])

  const matched = relayInfo?.server === server ? relayInfo.info : null
  const providers = matched?.providers ?? []
  const allowPasswordLogin = matched ? matched.passwordLogin : true
  const allowPasswordRegister = matched ? matched.passwordRegister : true

  useEffect(() => {
    if (!allowPasswordRegister && register) setRegister(false)
  }, [allowPasswordRegister, register])

  const submit = () => {
    if (busy || !allowPasswordLogin || !server.trim() || !username.trim() || !password) return
    const credentials = { server: server.trim(), username: username.trim(), password, register: register && allowPasswordRegister }
    setPassword('')
    onLogin(credentials)
  }
  const ready = !busy && allowPasswordLogin && !!(server.trim() && username.trim() && password)
  const input = [typeScale.settingsRow, styles.input, { color: p.ink, backgroundColor: p.hover }]
  return (
    <View style={styles.login}>
      <Text style={[typeScale.settingsRow, { color: p.ink2 }]}>
        {t('Sign in on each device to use its workbench and remote access.')}
      </Text>
      <Text style={[typeScale.caption, { color: p.ink2 }]}>{t('Relay server')}</Text>
      <TextInput style={input} value={server} onChangeText={setServer} accessibilityLabel={t('Relay server')}
        autoCapitalize="none" autoCorrect={false} keyboardType="url" editable={!busy} />
      {oauthAuthorization ? <View style={styles.githubStatus}>
        <Text accessibilityRole="text" accessibilityLiveRegion="polite" style={[typeScale.settingsRow, { color: p.ink2 }]}>
          {oauthAuthorization.url
            ? t('Finish {name} sign-in in your browser, then return to Godbot.', { name: oauthAuthorization.providerName })
            : t('Starting {name} sign-in…', { name: oauthAuthorization.providerName })}
        </Text>
        {oauthAuthorization.url && <Pressable accessibilityRole="button" onPress={onReopenOAuth}
          style={[styles.action, { borderColor: p.line, borderWidth: 1 }]}>
          <Text style={[typeScale.settingsRow, { color: p.accent }]}>{t('Open {name}', { name: oauthAuthorization.providerName })}</Text>
        </Pressable>}
        <Pressable accessibilityRole="button" onPress={onCancelOAuth} style={styles.action}>
          <Text style={[typeScale.settingsRow, { color: p.accent }]}>{t('Cancel')}</Text>
        </Pressable>
      </View> : providers.map(provider => <Pressable key={provider.id} accessibilityRole="button" disabled={busy}
        onPress={() => { setPassword(''); onLoginWithProvider(server, provider) }}
        style={[styles.action, { borderColor: p.line, borderWidth: 1, opacity: busy ? 0.45 : 1 }]}>
        <Text style={[typeScale.settingsRow, { color: p.accent, fontWeight: '600' }]}>
          {provider.id === 'github' ? t('Sign in with GitHub') : t('Sign in with {name}', { name: provider.name })}
        </Text>
      </Pressable>)}
      {!oauthAuthorization && allowPasswordLogin && <>
        <Text style={[typeScale.caption, { color: p.ink2 }]}>{t('Account name')}</Text>
        <TextInput style={input} value={username} onChangeText={setUsername} accessibilityLabel={t('Account name')}
          autoCapitalize="none" autoCorrect={false} autoComplete="username" maxLength={64} editable={!busy} />
        <Text style={[typeScale.caption, { color: p.ink2 }]}>{t('Password')}</Text>
        <TextInput style={input} value={password} onChangeText={setPassword} accessibilityLabel={t('Password')}
          autoCapitalize="none" autoCorrect={false} secureTextEntry autoComplete={register ? 'password-new' : 'password'}
          returnKeyType="go" onSubmitEditing={submit} maxLength={1024} editable={!busy} />
        <Pressable accessibilityRole="button" disabled={!ready} onPress={submit}
          style={[styles.action, { backgroundColor: p.accent, opacity: ready ? 1 : 0.45 }]}>
          <Text style={[typeScale.settingsRow, { color: p.accentInk, fontWeight: '600' }]}>{t(register && allowPasswordRegister ? 'Create account' : 'Sign in')}</Text>
        </Pressable>
        {allowPasswordRegister && <Pressable accessibilityRole="button" disabled={busy} onPress={() => { setPassword(''); setRegister(!register) }}
          style={styles.action}>
          <Text style={[typeScale.settingsRow, { color: p.accent }]}>{t(register ? 'Use an existing account' : 'Create a relay account')}</Text>
        </Pressable>}
      </>}
    </View>
  )
}

export function RelayAccount(props: AccountProps) {
  const { p } = useTheme()
  const insets = useSafeAreaInsets()
  const { account, devices, busy, error, onClose, onRefresh, onSignOut, onRevoke, onOpen } = props
  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => { onClose(); return true })
    return () => back.remove()
  }, [onClose])
  const revoke = (id: string, name: string) => {
    Alert.alert(t('Revoke access for {name}?', { name }), t('This device will need to sign in again to access this account.'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Revoke access'), style: 'destructive', onPress: () => onRevoke(id) },
    ])
  }
  const accountLabel = account
    ? (account.provider
      ? `${account.displayName || account.username} · ${account.providerName || (account.provider === 'github' ? 'GitHub' : account.provider)}`
      : account.username)
    : ''
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{
      flex: 1, backgroundColor: p.main, paddingTop: insets.top,
    }}>
      <BackRow title={t('Relay account')} onBack={onClose} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} keyboardShouldPersistTaps="handled">
        {account ? <>
          <Section label={t('Relay account')}>
            <Row label={t('Account name')} value={accountLabel} />
            <Row label={t('Refresh devices')} onPress={onRefresh} disabled={busy} />
            <Row label={t('Sign out')} onPress={onSignOut} disabled={busy} />
          </Section>
          <AccountDevices deviceId={account.deviceId} devices={devices} busy={busy} error={error} onOpen={onOpen} onRevoke={revoke} />
        </> : <Login defaultServer={props.defaultServer} busy={busy} onLogin={props.onLogin}
          oauthAuthorization={props.oauthAuthorization} onLoginWithProvider={props.onLoginWithProvider}
          onReopenOAuth={props.onReopenOAuth} onCancelOAuth={props.onCancelOAuth} />}
        {busy && (!account || devices !== null || error) && <ActivityIndicator color={p.accent} style={{ marginTop: 18 }} />}
        {!account && error && <Text accessibilityRole="alert" style={[typeScale.settingsRow, styles.error, { color: p.danger }]}>{t(error)}</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  login: { padding: 20, gap: 10 },
  input: { minHeight: 48, borderRadius: radius.input, paddingHorizontal: 12, paddingVertical: 8 },
  action: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: radius.input },
  githubStatus: { gap: 10 },
  error: { marginHorizontal: 20, marginTop: 15 },
})
