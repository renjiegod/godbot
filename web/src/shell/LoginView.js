import { createElement as h, useEffect, useRef, useState } from 'react'
import { reserveWindow } from '../../../src/client/team-ui/open-window.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'
import { webIconUrl } from '../platform.js'
import { accountLogin, redeemLoginToken } from '../transport/http-client.js'

function LinkLogin({ onAuthenticated }) {
  const field = useRef(null)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await redeemLoginToken(input)
      onAuthenticated()
    } catch (err) {
      setError(err?.message || '登录失败，请检查一次性登录链接或令牌。')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    const input = field.current
    if (!error || !input?.closest('details[open]')) return
    // Do not steal focus from another sign-in method after a slow response.
    if (document.activeElement === document.body || input.form.contains(document.activeElement)) input.select()
  }, [error])

  return h('details', { className: 'gb-login-recovery',
    onToggle: event => { if (event.currentTarget.open) field.current?.focus() },
  },
    h('summary', null, '使用本机登录链接'),
    h('form', { className: 'gb-login-form', onSubmit: submit },
      h('label', { className: 'gb-login-label' }, '一次性登录链接或令牌',
        h('input', {
          ref: field, type: 'password',
          'aria-invalid': !!error,
          'aria-describedby': error ? 'gb-link-error' : undefined,
          className: 'gb-login-input',
          value: input,
          onChange: e => { setInput(e.target.value); setError('') },
          autoComplete: 'off',
          disabled: busy,
        })),
      error && h('div', { className: 'gb-login-error', id: 'gb-link-error', role: 'alert' }, error),
      h('button', {
        type: 'submit', className: 'gb-login-submit', disabled: busy || !input.trim(),
      }, busy ? '正在验证…' : '进入工作台')))
}

function PasswordLogin({ onAuthenticated }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const { username, password } = event.currentTarget.elements
    setBusy(true)
    setError('')
    try {
      await accountLogin('password', { username: username.value, password: password.value })
      onAuthenticated()
    } catch (err) {
      setError(err.message)
    } finally {
      password.value = ''
      setBusy(false)
    }
  }

  return h('form', { className: 'gb-login-form', onSubmit: submit, onInput: () => setError('') },
    h('label', { className: 'gb-login-label' }, 'Godbot 用户名',
      h('input', {
        className: 'gb-login-input', name: 'username', autoComplete: 'username', autoCapitalize: 'none',
        spellCheck: false, maxLength: 64, disabled: busy, required: true,
      })),
    h('label', { className: 'gb-login-label' }, '密码',
      h('input', {
        className: 'gb-login-input', name: 'password', type: 'password', autoComplete: 'current-password',
        maxLength: 1024, disabled: busy, required: true,
      })),
    error && h('div', { className: 'gb-login-error', role: 'alert' }, error),
    h('button', { type: 'submit', className: 'gb-login-submit', disabled: busy },
      busy ? '正在登录…' : '登录'))
}

function stopOAuth(flow, cancel) {
  if (!flow) return
  flow.controller.abort()
  clearTimeout(flow.timer)
  flow.popup.close()
  if (cancel && flow.token) void accountLogin('oauth-cancel', { flowToken: flow.token }).catch(() => {})
}

function OAuthLogin({ provider, providerName, onAuthenticated }) {
  const active = useRef(null)
  const [busy, setBusy] = useState(false)
  const [url, setURL] = useState('')
  const [error, setError] = useState('')
  const label = providerName || (provider === 'github' ? 'GitHub' : provider || 'SSO')

  useEffect(() => () => stopOAuth(active.current, true), [])

  function finish(flow, error = '', authenticated = false) {
    if (!flow || active.current !== flow || flow.controller.signal.aborted) return
    active.current = null
    stopOAuth(flow, !authenticated)
    setBusy(false)
    setURL('')
    setError(error)
    if (authenticated) onAuthenticated()
  }

  async function poll(flow) {
    if (Date.now() >= flow.deadline) {
      finish(flow, `${label} 登录已过期，请重试。`)
      return
    }
    try {
      const result = await accountLogin('oauth-complete', { flowToken: flow.token }, flow.controller.signal)
      if (flow.controller.signal.aborted) return
      if (result?.pending) {
        flow.timer = setTimeout(() => void poll(flow), flow.interval)
      } else {
        finish(flow, '', true)
      }
    } catch (err) {
      finish(flow, err.message)
    }
  }

  async function start() {
    if (active.current) return
    const flow = { popup: reserveWindow(), controller: new AbortController() }
    active.current = flow
    setBusy(true)
    setError('')
    try {
      const result = await accountLogin('oauth-start', {}, flow.controller.signal)
      if (flow.controller.signal.aborted) return
      flow.token = result.flowToken
      flow.interval = result.pollAfterMs
      flow.deadline = Date.now() + result.expiresInMs
      setURL(result.authorizationURL)
      try { flow.popup.go(result.authorizationURL) } catch { /* The link can reopen it. */ }
      flow.timer = setTimeout(() => void poll(flow), flow.interval)
    } catch (err) {
      finish(flow, err.message)
    }
  }

  return h('div', { className: 'gb-login-form' },
    busy ? h('div', { className: 'gb-login-actions' },
      url ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, `打开 ${label} 登录`)
        : h('span', { role: 'status' }, `正在连接 ${label}…`),
      h('button', { type: 'button', onClick: () => finish(active.current) }, '取消'))
      : h('button', { type: 'button', className: 'gb-login-submit', onClick: start }, `使用 ${label} 登录`),
    error && h('div', { className: 'gb-login-error', role: 'alert' }, error))
}

export function LoginView({ onAuthenticated, initialError = '' }) {
  const [account, setAccount] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    accountLogin(undefined, undefined, controller.signal).then(result => {
      if (!controller.signal.aborted) setAccount(result)
    }).catch(failure => {
      if (!controller.signal.aborted) setError(failure.message)
    })
    return () => controller.abort()
  }, [attempt])

  return h('div', { className: 'gb-theme gb-login-screen', 'data-godbot-login': '' },
    h('main', { className: 'gb-login-card' },
      h('header', { className: 'gb-login-head' },
        h('img', { className: 'gb-login-mark', src: webIconUrl, width: 44, height: 44, alt: '' }),
        h('div', { className: 'gb-login-titles' },
          h('h1', null, 'Godbot'),
          h('p', { className: 'gb-login-sub' }, '登录工作台'))),
      initialError && h('div', { className: 'gb-login-error', role: 'alert' }, initialError),
      error && h('div', { className: 'gb-login-error', role: 'alert' }, error,
        h('button', { type: 'button', className: 'gb-login-retry',
          onClick: () => { setError(''); setAttempt(value => value + 1) },
        }, '重试')),
      account === null && !error && h('div', { className: 'gb-login-desc' },
        h(PageLoadingTransition, { variant: 'inline', label: '正在检查账号登录…' })),
      account?.provider === '' && account.canLink && h('p', { className: 'gb-login-desc' },
        '在宿主电脑运行 ', h('code', null, 'godbot open'), ' 打开工作台。首次登录后，可在「远程访问」中关联 Godbot 账号。'),
      account?.provider === 'password' && h(PasswordLogin, { onAuthenticated }),
      account?.provider && account.provider !== 'password' && h(OAuthLogin, {
        provider: account.provider, providerName: account.providerName, onAuthenticated,
      }),
      h(LinkLogin, { onAuthenticated })))
}
