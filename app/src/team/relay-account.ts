import {
  deriveRelayAccount, deviceIdFor, fromBase64Url, generateKeyPair, randomToken, relayAccountRequest, relayAccountServer,
  relayAuthAuthorizationURL, relayGitHubAuthorizationURL, signRelayAccountLink, toBase64Url, verifyRelayAccountLink,
  type RelayAccountDevice, type RelayAccountLink, type RelayAccountProviders, type RelayAccountSession as Session,
  type RelayAuthFlow, type RelayAuthPoll, type RelayAuthProvider,
} from '../../godbot/link/index.ts'
import type { SavedMachine } from '../machine/model.ts'
import type { PhoneIdentity, SavedComputer } from '../store.ts'

export const DEFAULT_RELAY = 'wss://123.57.160.164/v1/link'
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/
const bearerToken = /^[A-Za-z0-9_-]{32,256}$/
const gitHubUsername = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,38}$/
const providerIdPattern = /^[a-z0-9][a-z0-9_-]{0,31}$/

export type { RelayAccountProviders, RelayAuthProvider }

export interface RelayAccountSession extends Session {
  server: string
  teamIdentity: PhoneIdentity
  machineIdentity: PhoneIdentity
}

export interface RelayCredentials {
  server: string
  username: string
  password: string
  register: boolean
}

export interface AccountDeviceRow {
  id: string
  name: string
  online: boolean
  kind: 'workbench' | 'machine' | 'controller'
  hostDeviceId?: string
}

export interface PendingOAuthLogin {
  server: string
  providerId: string
  providerName: string
  legacyGitHub: boolean
  flowToken: string
  authorizationURL: string
  expiresAt: number
  pollAfterMs: number
  teamIdentity: PhoneIdentity
  machineIdentity: PhoneIdentity
}

export type PendingGitHubLogin = PendingOAuthLogin

function newIdentity(): PhoneIdentity {
  const keys = generateKeyPair()
  return { deviceId: deviceIdFor(keys.publicKey), ...keys, accessToken: randomToken() }
}

async function request<T>(server: string, path: string, options: Parameters<typeof relayAccountRequest>[2] = {}): Promise<T> {
  const controller = new AbortController()
  const abort = () => controller.abort()
  const timer = setTimeout(abort, 12_000)
  if (options.signal?.aborted) abort()
  else options.signal?.addEventListener('abort', abort, { once: true })
  try {
    return await relayAccountRequest<T>(server, path, { ...options, signal: controller.signal })
  } finally {
    options.signal?.removeEventListener('abort', abort)
    clearTimeout(timer)
  }
}

function selectedRelay(address: string): string {
  try { return relayAccountServer(address) } catch { throw new Error('Enter a valid relay server address.') }
}

function linkFor(identity: PhoneIdentity, kind: 'team-client' | 'computer-client') {
  return { deviceId: identity.deviceId, identityKey: identity.publicKey, kind, role: 'client' as const }
}

export async function signInToRelay({ server: address, username, password, register }: RelayCredentials, name: string) {
  const server = selectedRelay(address)
  const proof = await deriveRelayAccount(server, username, password)
  const session = await request<Session>(server, register ? '/v1/account/register' : '/v1/account/login', {
    method: 'POST',
    body: {
      username: proof.username, loginProof: proof.loginProof, name,
      ...(register ? { accountKey: proof.accountKey } : {}),
    },
  })
  if (session?.provider !== undefined || session?.username !== proof.username || !uuid.test(session.accountId) || !uuid.test(session.deviceId) ||
      typeof session.token !== 'string' || !bearerToken.test(session.token)) {
    throw new Error('The relay returned an invalid account session.')
  }
  if (session.accountKey !== proof.accountKey) throw new Error('The relay account identity could not be verified.')
  const enrolled = {
    accountId: session.accountId, username: session.username, deviceId: session.deviceId, token: session.token,
    accountKey: proof.accountKey, server, teamIdentity: newIdentity(), machineIdentity: newIdentity(),
  }
  const registration = (identity: PhoneIdentity, kind: 'team-client' | 'computer-client') => {
    const link = linkFor(identity, kind)
    return {
      ...link, accessToken: identity.accessToken,
      signature: signRelayAccountLink(proof.signingSeed, session.accountId, session.deviceId, link),
    }
  }
  try {
    await request(server, '/v1/account/devices/links', {
      method: 'POST', token: session.token,
      body: { links: [registration(enrolled.teamIdentity, 'team-client'), registration(enrolled.machineIdentity, 'computer-client')] },
    })
  } catch (failure) {
    await revokeRelayDevice(enrolled, enrolled.deviceId).catch(() => {})
    throw failure
  }
  return enrolled
}

export async function fetchRelayProviders(address: string, signal?: AbortSignal): Promise<RelayAccountProviders> {
  const response = await request<{
    github?: unknown
    passwordLogin?: unknown
    passwordRegister?: unknown
    requireAccount?: unknown
    providers?: unknown
  }>(selectedRelay(address), '/v1/account/providers', { signal })
  const providers: RelayAuthProvider[] = []
  if (Array.isArray(response?.providers)) {
    for (const item of response.providers) {
      if (!item || typeof item !== 'object') continue
      const candidate = item as Record<string, unknown>
      if (typeof candidate.id === 'string' && providerIdPattern.test(candidate.id) &&
          typeof candidate.type === 'string' && typeof candidate.name === 'string' && candidate.name.trim() &&
          typeof candidate.authorizeOrigin === 'string') {
        providers.push({
          id: candidate.id,
          type: candidate.type,
          name: candidate.name.trim(),
          authorizeOrigin: candidate.authorizeOrigin,
          ...(typeof candidate.authorizePath === 'string' ? { authorizePath: candidate.authorizePath } : {}),
        })
      }
    }
  }
  const github = response?.github === true || providers.some(item => item.id === 'github')
  if (providers.length === 0 && github) {
    providers.push({
      id: 'github', type: 'github', name: 'GitHub',
      authorizeOrigin: 'https://github.com', authorizePath: '/login/oauth/authorize',
    })
  }
  const passwordLogin = response?.passwordLogin !== false
  const passwordRegister = passwordLogin && response?.passwordRegister !== false
  return {
    github,
    passwordLogin,
    passwordRegister,
    requireAccount: response?.requireAccount === true,
    providers,
  }
}

export async function relaySupportsGitHub(address: string, signal?: AbortSignal): Promise<boolean> {
  const info = await fetchRelayProviders(address, signal)
  return info.github
}

function authPrefix(providerId: string, legacyGitHub: boolean): string {
  return legacyGitHub && providerId === 'github' ? '/v1/account/github' : `/v1/account/auth/${providerId}`
}

export async function startRelayOAuth(
  address: string,
  provider: RelayAuthProvider,
  name: string,
  signal?: AbortSignal,
): Promise<PendingOAuthLogin> {
  if (!providerIdPattern.test(provider.id)) throw new Error('Invalid login provider.')
  const server = selectedRelay(address)
  const legacyGitHub = provider.id === 'github' && provider.authorizeOrigin === 'https://github.com'
  const teamIdentity = newIdentity(), machineIdentity = newIdentity()
  const links = [
    { ...linkFor(teamIdentity, 'team-client'), accessToken: teamIdentity.accessToken },
    { ...linkFor(machineIdentity, 'computer-client'), accessToken: machineIdentity.accessToken },
  ]
  const prefix = authPrefix(provider.id, legacyGitHub)
  const started = await request<RelayAuthFlow>(server, `${prefix}/start`, {
    method: 'POST', body: { name, links }, signal,
  })
  if (typeof started?.flowToken !== 'string' || !bearerToken.test(started.flowToken)) {
    throw new Error(legacyGitHub ? 'The relay returned an invalid GitHub sign-in response.' : 'The relay returned an invalid sign-in response.')
  }
  try {
    if (typeof started.authorizationURL !== 'string' ||
        !Number.isInteger(started.expiresInMs) || started.expiresInMs <= 0 || started.expiresInMs > 900_000 ||
        !Number.isInteger(started.pollAfterMs) || started.pollAfterMs <= 0 || started.pollAfterMs >= started.expiresInMs) {
      throw new Error(legacyGitHub ? 'The relay returned an invalid GitHub sign-in response.' : 'The relay returned an invalid sign-in response.')
    }
    const authorizationURL = legacyGitHub
      ? relayGitHubAuthorizationURL(started.authorizationURL)
      : relayAuthAuthorizationURL(started.authorizationURL, provider.authorizeOrigin, provider.authorizePath)
    return {
      server,
      providerId: provider.id,
      providerName: provider.name,
      legacyGitHub,
      flowToken: started.flowToken,
      authorizationURL,
      expiresAt: Date.now() + started.expiresInMs,
      pollAfterMs: Math.max(started.pollAfterMs, 1_000),
      teamIdentity,
      machineIdentity,
    }
  } catch (failure) {
    void cancelRelayOAuth({ server, providerId: provider.id, legacyGitHub, flowToken: started.flowToken }).catch(() => {})
    throw failure
  }
}

export async function startRelayGitHub(address: string, name: string, signal?: AbortSignal): Promise<PendingGitHubLogin> {
  return startRelayOAuth(address, {
    id: 'github', type: 'github', name: 'GitHub',
    authorizeOrigin: 'https://github.com', authorizePath: '/login/oauth/authorize',
  }, name, signal)
}

export async function completeRelayOAuth(flow: PendingOAuthLogin, signal?: AbortSignal): Promise<RelayAccountSession | null> {
  const prefix = authPrefix(flow.providerId, flow.legacyGitHub)
  const result = await request<RelayAuthPoll>(flow.server, `${prefix}/complete`, {
    method: 'POST', body: { flowToken: flow.flowToken }, signal,
  })
  if (result?.status === 'pending') return null
  const session = result?.status === 'complete' ? result.session : undefined
  const validName = typeof session?.username === 'string' && (
    flow.providerId === 'github' ? gitHubUsername.test(session.username) : session.username.length > 0 && session.username.length <= 128
  )
  if (session?.provider !== flow.providerId || !validName ||
      typeof session.accountId !== 'string' || !uuid.test(session.accountId) ||
      typeof session.deviceId !== 'string' || !uuid.test(session.deviceId) ||
      typeof session.token !== 'string' || !bearerToken.test(session.token) || !validAccountKey(session.accountKey)) {
    throw new Error('The relay returned an invalid account session.')
  }
  return {
    accountId: session.accountId,
    deviceId: session.deviceId,
    username: session.username,
    ...(typeof session.displayName === 'string' && session.displayName ? { displayName: session.displayName } : {}),
    ...(typeof session.email === 'string' && session.email ? { email: session.email } : {}),
    provider: session.provider,
    providerName: session.providerName || flow.providerName,
    token: session.token,
    accountKey: session.accountKey,
    server: flow.server,
    teamIdentity: flow.teamIdentity,
    machineIdentity: flow.machineIdentity,
  }
}

export async function completeRelayGitHub(flow: PendingGitHubLogin, signal?: AbortSignal): Promise<RelayAccountSession | null> {
  return completeRelayOAuth(flow, signal)
}

function validAccountKey(value: string): boolean {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(value)) return false
  const decoded = fromBase64Url(value)
  return decoded.length === 32 && toBase64Url(decoded) === value
}

export async function cancelRelayOAuth(flow: Pick<PendingOAuthLogin, 'server' | 'providerId' | 'legacyGitHub' | 'flowToken'>): Promise<void> {
  const prefix = authPrefix(flow.providerId, flow.legacyGitHub)
  await request(flow.server, `${prefix}/flow`, { method: 'DELETE', token: flow.flowToken })
}

export async function cancelRelayGitHub(flow: Pick<PendingGitHubLogin, 'server' | 'flowToken'>): Promise<void> {
  await cancelRelayOAuth({ server: flow.server, providerId: 'github', legacyGitHub: true, flowToken: flow.flowToken })
}

export function oauthLoginError(failure: unknown): string {
  switch ((failure as { code?: string } | null)?.code) {
    case 'GITHUB_DENIED': return 'GitHub authorization was denied. Try signing in again.'
    case 'GITHUB_FLOW_EXPIRED': return 'GitHub sign-in expired. Try again.'
    case 'GITHUB_UNAVAILABLE': return 'GitHub sign-in is unavailable on this relay.'
    case 'AUTH_DENIED': return 'Authorization was denied. Try signing in again.'
    case 'DOMAIN_NOT_ALLOWED': return 'Your email domain is not allowed on this relay.'
    case 'ORG_NOT_ALLOWED': return 'Your organization or group is not allowed on this relay.'
    case 'AUTH_FLOW_EXPIRED': return 'Sign-in expired. Try again.'
    case 'PROVIDER_UNAVAILABLE': return 'This sign-in provider is unavailable on this relay.'
    case 'PASSWORD_LOGIN_DISABLED': return 'Password sign-in is disabled on this relay.'
    case 'PASSWORD_REGISTER_DISABLED': return 'Account registration is disabled on this relay.'
    default: return accountError(failure, false)
  }
}

export function githubLoginError(failure: unknown): string {
  return oauthLoginError(failure)
}

export function verifiedDevices(session: RelayAccountSession, devices: unknown): RelayAccountDevice[] {
  if (!Array.isArray(devices)) throw new Error('The relay returned an invalid device list.')
  return devices.flatMap(device => {
    if (!device || typeof device.deviceId !== 'string' || !uuid.test(device.deviceId) ||
        typeof device.name !== 'string' || !Array.isArray(device.links)) return []
    const links = device.links.filter((link: RelayAccountLink | null) =>
      !!link && verifyRelayAccountLink(session.accountKey, session.accountId, device.deviceId, link))
    return [{ deviceId: device.deviceId, name: device.name, links, lastSeen: Number(device.lastSeen) || 0 }]
  })
}

export async function listRelayDevices(session: RelayAccountSession): Promise<RelayAccountDevice[]> {
  const response = await request<{ devices: unknown }>(session.server, '/v1/account/devices', { token: session.token })
  return verifiedDevices(session, response?.devices)
}

export async function revokeRelayDevice(session: RelayAccountSession, deviceId: string): Promise<void> {
  if (!uuid.test(deviceId)) throw new Error('The relay returned an invalid device list.')
  await request(session.server, '/v1/account/devices/' + deviceId, { method: 'DELETE', token: session.token })
}

export function accountDeviceRow(device: RelayAccountDevice): AccountDeviceRow {
  const workbench = device.links.find(link => link.kind === 'team-host' && link.role === 'host')
  const machine = device.links.find(link => link.kind === 'computer-host' && link.role === 'host')
  const host = workbench ?? machine
  return {
    id: device.deviceId,
    name: device.name || device.deviceId,
    kind: workbench ? 'workbench' : machine ? 'machine' : 'controller',
    online: host ? host.online === true : device.links.some(link => link.online === true),
    hostDeviceId: host?.deviceId,
  }
}

export function accountComputer(session: RelayAccountSession, device: RelayAccountDevice, kind: 'team-host' | 'computer-host'): SavedComputer | null {
  const link = device.links.find(item => item.kind === kind && item.role === 'host')
  if (!link || device.deviceId === session.deviceId) return null
  return {
    server: session.server, hostDeviceId: link.deviceId, hostKey: link.identityKey, name: device.name || link.deviceId,
    relayAccount: { sessionId: session.deviceId, kind },
  }
}

export function accountMachines(session: RelayAccountSession, devices: RelayAccountDevice[]): SavedMachine[] {
  return devices.flatMap(device => {
    const computer = accountComputer(session, device, 'computer-host')
    if (!computer) return []
    return [{ ...computer, kind: 'machine', os: '', account: '', desktop: false, terminal: false, lastConnected: 0 }]
  })
}

export function accountStatus(failure: unknown): number | undefined {
  return (failure as { status?: number } | null)?.status
}

export function accountError(failure: unknown, authenticated: boolean): string {
  const code = (failure as { code?: string } | null)?.code
  if (code === 'PASSWORD_LOGIN_DISABLED') return 'Password sign-in is disabled on this relay.'
  if (code === 'PASSWORD_REGISTER_DISABLED') return 'Account registration is disabled on this relay.'
  const status = accountStatus(failure)
  if (status === 401) return authenticated ? 'Your relay account session ended. Sign in again.' : 'The relay could not verify this account name or password.'
  if (status === 404) return authenticated ? 'The relay account device is unavailable.' : 'This relay does not support accounts yet.'
  if (status === 409 && !authenticated) return 'This account name is already in use.'
  if (failure instanceof TypeError || (failure as { name?: string } | null)?.name === 'AbortError' ||
      (failure instanceof Error && failure.message.startsWith('fetch failed:'))) return 'Could not reach the relay account service.'
  return failure instanceof Error ? failure.message : 'Could not reach the relay account service.'
}
