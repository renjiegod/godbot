import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ed25519 } from '@noble/curves/ed25519'
import { toBase64Url } from '../../godbot/link/index.ts'
import {
  cancelRelayOAuth, completeRelayOAuth, fetchRelayProviders, oauthLoginError, startRelayOAuth,
} from './relay-account.ts'

const server = 'wss://relay.corp.test/v1/link'
const accountId = '5e16d87e-3c63-45fb-9630-c21573068b50'
const phoneId = '22364e87-1715-4b5b-aac4-712ca1fd37cc'
const flowToken = 'a'.repeat(43)
const token = 'b'.repeat(43)
const signingSeed = new Uint8Array(32).fill(9)
const accountKey = toBase64Url(ed25519.getPublicKey(signingSeed))

const oidcProvider = {
  id: 'corp-sso',
  type: 'oidc',
  name: 'Corp SSO',
  authorizeOrigin: 'https://idp.corp.test',
  authorizePath: '/oauth2/authorize',
}

test('Enterprise OIDC provider discovery, policy flags, and generic auth flow', async t => {
  const paths: string[] = []
  let pollCount = 0
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    const pathname = new URL(url).pathname
    paths.push(pathname)
    switch (pathname) {
      case '/v1/account/providers':
        return Response.json({
          github: false,
          passwordLogin: false,
          passwordRegister: false,
          requireAccount: true,
          providers: [oidcProvider],
        })
      case '/v1/account/auth/corp-sso/start':
        return Response.json({
          flowToken,
          authorizationURL: 'https://idp.corp.test/oauth2/authorize?client_id=godbot&scope=openid+email&state=s1&code_challenge=c1&code_challenge_method=S256',
          expiresInMs: 600_000,
          pollAfterMs: 1_000,
        })
      case '/v1/account/auth/corp-sso/complete':
        return Response.json(++pollCount === 1
          ? { status: 'pending' }
          : {
              status: 'complete',
              session: {
                accountId,
                deviceId: phoneId,
                username: 'alice@corp.test',
                displayName: 'Alice Chen',
                email: 'alice@corp.test',
                token,
                accountKey,
                provider: 'corp-sso',
                providerName: 'Corp SSO',
              },
            })
      default:
        throw new Error('unexpected path: ' + pathname)
    }
  })

  const info = await fetchRelayProviders(server)
  assert.equal(info.github, false)
  assert.equal(info.passwordLogin, false)
  assert.equal(info.passwordRegister, false)
  assert.equal(info.requireAccount, true)
  assert.deepEqual(info.providers, [oidcProvider])

  const flow = await startRelayOAuth(server, oidcProvider, 'Corp Phone')
  assert.equal(flow.providerId, 'corp-sso')
  assert.equal(await completeRelayOAuth(flow), null)
  const signedIn = await completeRelayOAuth(flow)
  assert.ok(signedIn)
  assert.equal(signedIn.provider, 'corp-sso')
  assert.equal(signedIn.providerName, 'Corp SSO')
  assert.equal(signedIn.email, 'alice@corp.test')
  assert.deepEqual(paths, [
    '/v1/account/providers',
    '/v1/account/auth/corp-sso/start',
    '/v1/account/auth/corp-sso/complete',
    '/v1/account/auth/corp-sso/complete',
  ])
})

test('Generic OAuth rejects origin mismatch and maps enterprise policy error codes', async t => {
  const requests: { path: string; method?: string }[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    const path = new URL(url).pathname
    requests.push({ path, method: init.method })
    if (path.endsWith('/flow')) return new Response(null, { status: 204 })
    return Response.json({
      flowToken,
      authorizationURL: 'https://evil.example/oauth2/authorize?state=s1',
      expiresInMs: 600_000,
      pollAfterMs: 1_000,
    })
  })
  await assert.rejects(() => startRelayOAuth(server, oidcProvider, 'Phone'), {
    message: 'The relay returned an invalid authorization address.',
  })
  assert.deepEqual(requests, [
    { path: '/v1/account/auth/corp-sso/start', method: 'POST' },
    { path: '/v1/account/auth/corp-sso/flow', method: 'DELETE' },
  ])
  assert.equal(oauthLoginError({ code: 'DOMAIN_NOT_ALLOWED' }), 'Your email domain is not allowed on this relay.')
  assert.equal(oauthLoginError({ code: 'ORG_NOT_ALLOWED' }), 'Your organization or group is not allowed on this relay.')
  assert.equal(oauthLoginError({ code: 'PASSWORD_LOGIN_DISABLED' }), 'Password sign-in is disabled on this relay.')
  await cancelRelayOAuth({ server, providerId: 'corp-sso', legacyGitHub: false, flowToken })
})
