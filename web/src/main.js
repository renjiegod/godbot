import { createElement as h, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { callRpc, createFeedClient, installReadOnlyNavigationBridge } from './transport/http-client.js'
import { createStandaloneContext } from './shell/cordis-shim.js'
import { applyColorScheme, readColorSchemePref } from './shell/color-scheme.js'
import { LoginView } from './shell/LoginView.js'
import { setHostVersion } from './platform.js'
import { PageLoadingTransition } from '../../src/client/team-ui/loading-transition.js'

let appShellModulePromise = null
function loadAppShellModule() {
  if (!appShellModulePromise) {
    appShellModulePromise = import('./shell/AppShell.js').catch((err) => {
      appShellModulePromise = null
      throw err
    })
  }
  return appShellModulePromise
}

const INITIAL_AUTH_ERRORS = {
  invalid_token: '一次性登录令牌无效或已过期，请从 godbot serve 终端重新获取。',
  forbidden: '当前会话尚未登录或已失效，请重新验证。',
}

function readInitialLoginError() {
  try {
    const url = new URL(window.location.href)
    const code = url.searchParams.get('error')
    if (code) return INITIAL_AUTH_ERRORS[code] || code
  } catch { /* ignore */ }
  return ''
}

function normalizeAuthedUrl() {
  try {
    const url = new URL(window.location.href)
    if (url.pathname === '/login' || url.searchParams.has('error') || url.searchParams.has('token')) {
      const hash = url.hash || '#/godbot'
      url.searchParams.delete('error')
      url.searchParams.delete('token')
      window.history.replaceState(null, '', `/${url.search}${hash}`)
    } else if (!url.hash || url.hash === '#') {
      window.history.replaceState(null, '', `${url.pathname}${url.search}#/godbot`)
    }
  } catch { /* ignore */ }
}

function createStandaloneConnection(feed) {
  return {
    rpc: {
      call(_endpoint, method, params, signal) {
        return callRpc(method, params, signal)
      },
    },
    state: feed.state,
    reconnect: feed.reconnect,
    feed,
  }
}

function StandaloneRoot() {
  const [state, setState] = useState({ phase: 'loading', error: '' })
  const activeContext = state.ctx
  const feedRef = useRef(null)
  const navBridgeRef = useRef(null)

  const cleanupRuntime = useCallback(() => {
    navBridgeRef.current?.()
    navBridgeRef.current = null
    feedRef.current?.close?.()
    feedRef.current = null
  }, [])

  const boot = useCallback(async () => {
    cleanupRuntime()
    setState({ phase: 'loading', error: '' })
    try {
      // Avoid a sequential session-check waterfall: /api/godbot/snapshot enforces
      // session authentication and returns 401 (bot/forbidden) when unauthenticated.
      // On non-login paths, preload AppShell in parallel with the snapshot request.
      const shellWarm = typeof window !== 'undefined' && window.location.pathname !== '/login'
        ? loadAppShellModule().catch(() => null)
        : null
      const snapRes = await callRpc('godbot/snapshot', { args: {} })
      if (!snapRes?.ok) {
        if (snapRes?.error?.code === 'bot/forbidden') {
          setState({ phase: 'login', error: readInitialLoginError() })
          return
        }
        throw new Error(snapRes?.error?.message || 'Unable to load host snapshot')
      }

      const shellModule = (await shellWarm) || (await loadAppShellModule())
      const snapshot = snapRes.value ?? {}
      const rawMode = snapshot?.workspaceRuntime?.rawMode ?? snapshot?.workspaceRuntime?.mode ?? 'standalone'
      const hostIdentity = {
        version: snapshot.version || 'dev',
        buildId: snapshot.buildId || '',
        clientSha256: snapshot.clientSha256 || '',
        mode: rawMode,
      }
      setHostVersion(hostIdentity.version)
      window.__GODBOT_HOST_IDENTITY__ = hostIdentity
      normalizeAuthedUrl()

      const feed = createFeedClient({
        onUnauthorized: () => {
          cleanupRuntime()
          setState({ phase: 'login', error: '登录会话已失效，请重新验证。' })
        },
      })
      feedRef.current = feed
      const connection = createStandaloneConnection(feed)
      const ctx = createStandaloneContext({ connection, feed, initialSnapshot: snapshot })
      const baseHooks = shellModule.createAppBaseHooks(ctx)

      navBridgeRef.current = installReadOnlyNavigationBridge(
        () => true,
        (botId, sessionId) => {
          const snap = ctx.sessions.list.getSnapshot()
          const targetKey = botId || Object.keys(snap.byId || {}).find(k => (snap.byId[k]?.retainedBy?.mainView ?? 0) > 0) || snap.ids?.[0] || ''
          ctx.sessions.setViewedPart(targetKey, sessionId)
        },
      )

      setState({
        phase: 'ready',
        AppShell: shellModule.AppShell,
        ctx,
        feed,
        snapshot,
        hostIdentity,
        baseHooks,
      })
    } catch (err) {
      cleanupRuntime()
      setState({
        phase: 'error',
        error: err?.message || '无法连接 Godbot 宿主。',
      })
    }
  }, [cleanupRuntime])

  useEffect(() => {
    void boot()
    return cleanupRuntime
  }, [boot, cleanupRuntime])

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    const syncSystem = () => {
      if (readColorSchemePref() === 'system') {
        applyColorScheme('system')
        activeContext?.emit('theme/change')
      }
    }
    syncSystem()
    media?.addEventListener?.('change', syncSystem)
    return () => media?.removeEventListener?.('change', syncSystem)
  }, [activeContext])

  if (state.phase === 'loading') {
    return h(PageLoadingTransition, {
      variant: 'boot',
      title: 'Godbot',
      label: '正在连接 Godbot…',
    })
  }
  if (state.phase === 'login') {
    return h(LoginView, {
      initialError: state.error,
      onAuthenticated: () => { void boot() },
    })
  }
  if (state.phase === 'error') {
    return h('div', { className: 'gb-login-screen' },
      h('main', { className: 'gb-login-card', role: 'main' },
        h('h1', { className: 'gb-login-titles' }, 'Godbot'),
        h('div', { className: 'gb-login-error', role: 'alert', style: { marginTop: 14 } }, state.error),
        h('button', { type: 'button', className: 'gb-login-submit', style: { marginTop: 14, width: '100%' }, onClick: () => { void boot() } }, '重试连接')))
  }

  return h(state.AppShell, {
    ctx: state.ctx,
    feed: state.feed,
    snapshot: state.snapshot,
    hostIdentity: state.hostIdentity,
    baseHooks: state.baseHooks,
  })
}

applyColorScheme(readColorSchemePref())

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(h(StandaloneRoot))
}
