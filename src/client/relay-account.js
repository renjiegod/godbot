import { Fragment, createElement as h, useEffect, useRef, useState } from 'react'
import { Icon } from './chat-ui.js'
import { GitHubMark } from './team-ui/connector-marks.js'
import { hostText, t } from './team-ui/i18n.js'
import { reserveWindow } from './team-ui/open-window.js'
import style from './relay-account.css'

export function hasRelayAccountUI() {
  return globalThis.window?.__GODBOT_HOST_IDENTITY__?.mode === 'standalone'
}

async function request(action, fields, signal) {
  const response = await fetch('/api/godbot/rpc/account', {
    method: 'POST',
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { 'content-type': 'application/json' },
    signal,
    body: JSON.stringify({ action, ...fields }),
  })
  const reply = await response.json().catch(() => null)
  if (!response.ok || !reply?.ok) throw new Error(reply?.error?.message
    ? hostText(reply.error.message)
    : t('Could not reach the Godbot account service.'))
  return reply.value
}

const accountChanges = new EventTarget()

export function useGitHubAccountAvatar(enabled) {
  const [avatar, setAvatar] = useState('')
  useEffect(() => {
    if (!enabled) return
    let current
    const refresh = async () => {
      current?.abort()
      current = new AbortController()
      const { signal } = current
      try {
        const { githubUsername } = await request('profile', null, signal)
        if (signal.aborted) return
        const valid = typeof githubUsername === 'string' && /^[a-z0-9][a-z0-9_-]{0,38}$/i.test(githubUsername)
        setAvatar(valid ? `https://github.com/${githubUsername}.png?size=64` : '')
      } catch {
        if (!signal.aborted) setAvatar('')
      }
    }
    void refresh()
    accountChanges.addEventListener('change', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      current.abort()
      accountChanges.removeEventListener('change', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [enabled])
  return enabled ? avatar : ''
}

const button = (label, onClick, props) => h('button', { type: 'button', onClick, ...props }, label)

function oauthAuthorizationURL(value, provider) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password || url.hash) return ''
    if (provider?.authorizeOrigin && url.origin !== provider.authorizeOrigin) return ''
    if (provider?.authorizePath && url.pathname !== provider.authorizePath) return ''
    return url.href
  } catch {}
  return ''
}

function normalizeProviders(server, result) {
  const list = Array.isArray(result?.providers)
    ? result.providers.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string')
    : []
  if (!list.length && result?.github === true) {
    list.push({
      id: 'github', type: 'github', name: 'GitHub',
      authorizeOrigin: 'https://github.com', authorizePath: '/login/oauth/authorize',
    })
  }
  return {
    server,
    github: result?.github === true || list.some(p => p.id === 'github'),
    passwordLogin: result?.passwordLogin !== false,
    passwordRegister: result?.passwordLogin !== false && result?.passwordRegister !== false,
    requireAccount: result?.requireAccount === true,
    providers: list,
  }
}

function closeOAuthFlow(flow, cancel) {
  if (!flow) return
  flow.controller.abort()
  clearTimeout(flow.timer)
  try { flow.window.close() } catch {}
  if (cancel && flow.token) void request('oauth-cancel', { flowToken: flow.token }).catch(() => {})
}

function Devices({ account, busy, onRename, onRevoke }) {
  const [confirm, setConfirm] = useState(null)
  const [edit, setEdit] = useState(null)
  const devices = account.devices ?? []
  return h('details', { className: 'gb-account-devices' },
    h('summary', null,
      h('span', null, t('Manage devices')),
      devices.length > 0 && h('span', { className: 'gb-account-count', 'aria-hidden': true }, devices.length)),
    !devices.length && h('p', { className: 'gb-account-hint gb-account-devices-empty' }, t('No account devices are available.')),
    devices.length > 0 && h('ul', null, devices.map(device => {
      const current = account.deviceId === device.id
      const name = device.name || device.id
      const selected = confirm === device.id
      const editing = edit?.id === device.id
      const draft = editing ? edit.name.trim() : ''
      const canSave = !busy && draft && draft !== device.name
      return h('li', { key: device.id },
        h('div', { className: 'gb-account-device-row' },
          h('div', { className: 'gb-account-device-meta' },
            h('strong', null, name),
            h('div', { className: 'gb-account-hint gb-account-device-status', 'data-online': !!device.online },
              [current && t('This device'), t(device.online ? 'Online' : 'Offline')].filter(Boolean).join(' · '))),
          !editing && !selected && h('div', { className: 'gb-account-actions' },
            button(t('Rename'), () => {
              setConfirm(null)
              setEdit({ id: device.id, name: device.name || '' })
            }, { className: 'gb-account-btn-xs', disabled: busy, 'aria-label': t('Rename device {name}', { name }) }),
            !current && button(t('Remove device'), () => {
              setEdit(null)
              setConfirm(device.id)
            }, { className: 'gb-account-btn-xs gb-account-btn-danger', disabled: busy, 'aria-label': t('Remove device {name}', { name }) }))),
        editing && h('form', {
          className: 'gb-account-device-edit', onSubmit: async event => {
            event.preventDefault()
            if (canSave && await onRename(device.id, draft)) setEdit(null)
          },
        },
        h('label', null, t('Device name'), h('input', {
          type: 'text', value: edit.name, autoFocus: true, disabled: busy, required: true,
          onChange: event => setEdit({ id: device.id, name: event.target.value }),
        })),
        h('div', { className: 'gb-account-actions' },
          button(t('Cancel'), () => setEdit(null), { className: 'gb-account-btn-xs', disabled: busy }),
          h('button', { type: 'submit', className: 'gb-account-primary gb-account-btn-xs', disabled: !canSave }, t('Save')))),
        selected && h('div', { className: 'gb-account-confirm' },
          h('p', null, t('Remove {name} from your account? Its account sessions will end.', { name })),
          h('div', { className: 'gb-account-actions' },
            button(t('Cancel'), () => setConfirm(null), { className: 'gb-account-btn-xs', disabled: busy }),
            button(t('Remove device'), async () => {
              if (await onRevoke(device.id)) setConfirm(null)
            }, { className: 'gb-account-btn-xs gb-account-btn-danger', disabled: busy }))))
    })))
}

export function RelayAccountPanel({ initialServer = '', onChanged }) {
  const [account, setAccount] = useState(null)
  const [editingServer, setEditingServer] = useState(null)
  const [username, setUsername] = useState('')
  const [registering, setRegistering] = useState(false)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  const [revision, setRevision] = useState(0)
  const [providers, setProviders] = useState(null)
  const [activeProvider, setActiveProvider] = useState(null)
  const [authorizationURL, setAuthorizationURL] = useState('')
  const operation = useRef(null)
  const oauthFlow = useRef(null)
  const read = useRef(null)
  const signedIn = !!account?.username
  const server = editingServer ?? (account?.server || initialServer)
  const serverAddress = server.trim()
  const accountReady = !!account
  const matchedProviders = providers?.server === serverAddress ? providers : null
  const externalProviders = matchedProviders?.providers ?? []
  const allowPasswordLogin = matchedProviders ? matchedProviders.passwordLogin : true
  const allowPasswordRegister = matchedProviders ? matchedProviders.passwordRegister : true

  useEffect(() => () => {
    operation.current?.abort()
    closeOAuthFlow(oauthFlow.current, true)
  }, [])

  useEffect(() => {
    if (!allowPasswordRegister && registering) setRegistering(false)
  }, [allowPasswordRegister, registering])

  useEffect(() => {
    if (!accountReady || signedIn || !serverAddress) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const result = await request('providers', { server: serverAddress }, controller.signal)
        if (!controller.signal.aborted) setProviders(normalizeProviders(serverAddress, result))
      } catch {
        if (!controller.signal.aborted) setProviders(normalizeProviders(serverAddress, null))
      }
    }, 300)
    return () => { controller.abort(); clearTimeout(timer) }
  }, [accountReady, signedIn, serverAddress])

  useEffect(() => {
    if (busy) return
    const controller = new AbortController()
    read.current = controller
    let timer
    const load = async () => {
      try {
        const result = await request('status', null, controller.signal)
        if (!controller.signal.aborted) {
          setAccount(result)
          setLoadError('')
        }
      } catch (failure) {
        if (!controller.signal.aborted) setLoadError(failure.message)
      }
      if (!controller.signal.aborted && signedIn) timer = setTimeout(load, 10000)
    }
    void load()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [signedIn, busy, revision])

  async function mutate(action, fields) {
    if (operation.current || oauthFlow.current) return false
    const controller = new AbortController()
    operation.current = controller
    read.current?.abort()
    setBusy(action)
    setError('')
    try {
      const result = await request(action, fields, controller.signal)
      if (controller.signal.aborted) return false
      setAccount(result)
      setLoadError('')
      accountChanges.dispatchEvent(new Event('change'))
      onChanged?.()
      return true
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure.message)
      return false
    } finally {
      operation.current = null
      if (!controller.signal.aborted) setBusy('')
    }
  }

  function finishOAuth(flow, result, failure) {
    if (!flow || oauthFlow.current !== flow || flow.controller.signal.aborted) return
    oauthFlow.current = null
    closeOAuthFlow(flow, !result)
    setAuthorizationURL('')
    setActiveProvider(null)
    setBusy('')
    if (failure) setError(failure.message)
    if (result) {
      setAccount(result)
      setLoadError('')
      accountChanges.dispatchEvent(new Event('change'))
      onChanged?.()
    }
  }

  async function pollOAuth(flow) {
    if (flow.controller.signal.aborted) return
    if (Date.now() >= flow.deadline) {
      finishOAuth(flow, null, new Error(flow.provider.id === 'github'
        ? t('GitHub sign-in expired. Try again.')
        : t('Sign-in expired. Try again.')))
      return
    }
    try {
      const result = await request('oauth-complete', { flowToken: flow.token }, flow.controller.signal)
      if (flow.controller.signal.aborted) return
      if (result?.pending === true) {
        flow.timer = setTimeout(() => void pollOAuth(flow), flow.interval)
        return
      }
      if (!result?.provider || !result.username) {
        throw new Error(t('Could not finish signing in.'))
      }
      finishOAuth(flow, result)
    } catch (failure) {
      finishOAuth(flow, null, failure)
    }
  }

  async function startOAuth(provider) {
    if (!provider || operation.current || oauthFlow.current) return
    const flow = { controller: new AbortController(), window: reserveWindow(), provider }
    oauthFlow.current = flow
    read.current?.abort()
    setActiveProvider(provider)
    setBusy('oauth')
    setError('')
    try {
      const result = await request('oauth-start', { server: serverAddress, provider: provider.id }, flow.controller.signal)
      if (flow.controller.signal.aborted) return
      flow.token = result?.flowToken
      const url = oauthAuthorizationURL(result?.authorizationURL, provider)
      if (!flow.token || !url || !Number.isFinite(result.expiresInMs) || result.expiresInMs <= 0) {
        throw new Error(t('Could not start signing in.'))
      }
      flow.deadline = Date.now() + result.expiresInMs
      flow.interval = Math.max(500, result.pollAfterMs || 1000)
      setAuthorizationURL(url)
      try { flow.window.go(url) } catch {}
      flow.timer = setTimeout(() => void pollOAuth(flow), flow.interval)
    } catch (failure) {
      finishOAuth(flow, null, failure)
    }
  }

  const submit = event => {
    event.preventDefault()
    if (operation.current || !allowPasswordLogin) return
    const passwordInput = event.currentTarget.elements.namedItem('password')
    const password = passwordInput.value
    if (!server.trim() || !username.trim() || !password) return
    passwordInput.value = ''
    const action = registering && allowPasswordRegister ? 'register' : 'login'
    void mutate(action, { server: server.trim(), username: username.trim(), password })
  }

  const signedInLabel = account?.provider === 'github'
    ? '@' + account.username
    : [account?.displayName || account?.username, account?.providerName || account?.provider].filter(Boolean).join(' · ')

  return h('section', { className: 'gb-account', 'aria-label': t('Relay account'), 'aria-busy': !!busy },
    h('style', null, style),
    h('div', { className: 'gb-account-heading' },
      h('h3', null, t('Relay account')),
      signedIn && button(t('Sign out'), () => void mutate('logout'), { className: 'gb-account-btn-xs', disabled: !!busy })),
    h('div', { className: 'gb-account-card' },
      signedIn ? h(Fragment, null,
        h('div', { className: 'gb-account-signed-in' },
          h('span', { className: 'gb-account-badge' },
            account.provider === 'github' ? h(GitHubMark) : h(Icon, { name: 'globe', size: 16 })),
          h('div', { className: 'gb-account-identity' },
            h('strong', null, signedInLabel),
            account.email && account.email !== account.username && h('span', { className: 'gb-account-hint' }, account.email),
            h('span', { className: 'gb-account-hint gb-account-server' }, account.server))),
        h(Devices, {
          key: account.deviceId, account, busy: !!busy,
          onRename: (deviceId, name) => mutate('rename', { deviceId, name }),
          onRevoke: deviceId => mutate('revoke', { deviceId }),
        }))
        : account ? h(Fragment, null,
          h('p', { className: 'gb-account-hint' }, t('Sign in on your other devices to access their workbenches and available remote sessions.')),
          h('form', { className: 'gb-account-form', onSubmit: submit },
            h('label', { className: 'gb-account-relay' }, t('Relay server'), h('input', {
              type: 'url', value: server, placeholder: 'wss://relay.example.org/v1/link', required: true, spellCheck: false,
              disabled: !!busy, onChange: event => setEditingServer(event.target.value),
            })),
            (externalProviders.length > 0 || busy === 'oauth') && h('div', { className: 'gb-account-github' },
              busy === 'oauth' ? h(Fragment, null,
                h('p', { role: 'status', className: 'gb-account-hint' }, t('Finish signing in in your browser.')),
                h('div', { className: 'gb-account-actions' },
                  authorizationURL && h('a', {
                    href: authorizationURL, target: '_blank', rel: 'noopener noreferrer',
                  }, activeProvider?.id === 'github' ? t('Open GitHub sign-in') : t('Open {name} sign-in', { name: activeProvider?.name || 'SSO' })),
                  button(t('Cancel'), () => finishOAuth(oauthFlow.current, null)))) :
                externalProviders.map(provider => button(
                  h(Fragment, null,
                    provider.type === 'github' ? h(GitHubMark) : h(Icon, { name: 'globe', size: 16 }),
                    provider.id === 'github' ? t('Sign in with GitHub') : t('Sign in with {name}', { name: provider.name })),
                  () => void startOAuth(provider),
                  { key: provider.id, className: 'gb-account-github-button', disabled: !!busy }))),
            allowPasswordLogin && h(Fragment, null,
              h('label', null, t('Username'), h('input', {
                type: 'text', value: username, autoComplete: 'username', required: true, spellCheck: false, autoCapitalize: 'none',
                disabled: !!busy, onChange: event => setUsername(event.target.value),
              })),
              h('label', null, t('Password'), h('input', {
                key: registering ? 'new' : 'current', type: 'password', name: 'password', required: true,
                autoComplete: registering ? 'new-password' : 'current-password', disabled: !!busy,
              })),
              h('div', { className: 'gb-account-actions' },
                h('button', { type: 'submit', className: 'gb-account-primary', disabled: !!busy },
                  t(registering && allowPasswordRegister ? 'Create account' : 'Sign in')),
                allowPasswordRegister && button(t(registering ? 'Use an existing account' : 'Create an account'), () => {
                  setRegistering(value => !value)
                  setError('')
                }, { disabled: !!busy })))))
          : !loadError && h('p', { role: 'status', className: 'gb-account-hint' }, t('Connecting…')),
      (error || loadError || account?.error) && h('p', { role: 'alert', className: 'gb-account-error' },
        error || loadError || hostText(account.error)),
      !account && loadError && h('div', { className: 'gb-account-actions' },
        button(t('Retry'), () => setRevision(value => value + 1)))))
}
