import { sha256 } from '@noble/hashes/sha256'
import { bytesToHex } from '@noble/hashes/utils'
import type { Bot, TeamState } from '../connection.ts'
import type { SavedComputer } from '../store.ts'
import { modelRoute } from './bot-details.ts'
import { checkHello } from './hello.ts'
import { agentNameOf } from './local-sign-in.ts'
import type { DiscoveredAgent } from './local-agents.ts'

export const MOBILE_BOT_DETAILS = 'mobile-bot-details-v1'
export const MOBILE_CAPABILITY = 'mobile-workbench-v1'
export const upgradeForMobile = 'Update Godbot on this computer to use the mobile workbench.'

// A mobile target is ephemeral. All existing UI, cursor and chat caches use a
// logical workspace ID. Only the Noise transport uses the physical host ID.
export interface MobileTarget extends SavedComputer { mobileHostDeviceId: string }
export function mobileTarget(host: SavedComputer, phoneId: string): MobileTarget {
  if (!phoneId || !host.hostDeviceId || !host.hostKey || host.mobileHostDeviceId ||
      (host.relayAccount && host.relayAccount.kind !== 'team-host')) throw new Error('Invalid mobile workbench target')
  const scope = [host.server, host.hostDeviceId, host.hostKey, host.relayAccount?.sessionId ?? '', phoneId]
  const hash = bytesToHex(sha256(new TextEncoder().encode(JSON.stringify(scope))))
  return { name: host.name, server: host.server, hostKey: host.hostKey, relayAccount: host.relayAccount,
    hostDeviceId: 'mobile-' + hash, mobileHostDeviceId: host.hostDeviceId }
}

export function supportsMobile(answer: unknown): boolean {
  return checkHello(answer).ok && (answer as {capabilities: string[]}).capabilities.includes(MOBILE_CAPABILITY)
}

export function workspaceEvent(mobile: boolean, event: string): string | null {
  if (mobile !== event.startsWith('mobile.')) return null
  return mobile ? event.slice('mobile.'.length) : event
}

export function mobileAgents(agents: DiscoveredAgent[]): DiscoveredAgent[] {
  return agents.filter(agent => typeof agent.route === 'string' && /^local-[^/\s]+$/.test(agent.route)
    && !agent.sandbox && !agent.accountProfileId && !agent.route.startsWith('local-sandbox-') && !!agent.name)
}

// The directory is only a cache. Never persist chat text, credentials, avatar
// images, CLI arguments or a second copy of the authoritative team.
export interface MobileBot {
  id: string
  name: string
  agent: string
  color?: string
  shape?: string
  pinned?: boolean
  hidden?: boolean
}

export function mobileRoster(team: TeamState): MobileBot[] {
  return team.bots.map(bot => {
    const ref = bot.appliedModel || bot.model
    const provider = team.models?.find(item => item.ref === ref)?.providerName
    return { id: bot.id, name: bot.name, agent: agentNameOf(modelRoute(ref), provider), color: bot.color, shape: bot.avatar?.shape,
      ...(bot.pinned ? { pinned: true } : {}), ...(bot.hidden ? { hidden: true } : {}) }
  })
}

export function readMobileRoster(text: string | null): MobileBot[] {
  try {
    const entries: unknown = text ? JSON.parse(text) : []
    if (!Array.isArray(entries)) return []
    return entries.filter(row => row && typeof row.id === 'string' && row.id && typeof row.name === 'string' &&
      typeof row.agent === 'string' && (row.shape === undefined || typeof row.shape === 'string') &&
      (row.color === undefined || typeof row.color === 'string') &&
      (row.pinned === undefined || typeof row.pinned === 'boolean') &&
      (row.hidden === undefined || typeof row.hidden === 'boolean'))
  } catch { return [] }
}

export function verifiedCreation(result: Bot, team: TeamState, name: string, model: string, permission: string): Bot | undefined {
  if (!result?.id) return undefined
  return team.bots.find(bot => bot.id === result.id && bot.name === name && bot.model === model && bot.permission === permission)
}

// A cached account entry can identify its Bots but has no authorized target.
// Keep the workspace on each search result, even for identical Bot names/IDs.
export interface MobileHostRow {
  id: string
  name: string
  online?: boolean
  computer?: SavedComputer
}

export function mobileListing(rows: MobileHostRow[], index: Record<string, MobileBot[]>, query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/)
  const matches = (label: string) => {
    const text = label.toLowerCase()
    return terms.every(term => text.includes(term))
  }
  const bots = rows.flatMap(row => (index[row.id] ?? [])
    .filter(bot => (!bot.hidden || query.trim() !== '') && matches([bot.name, bot.agent, row.name].join(' ')))
    .map(bot => ({ row, bot })))
    .sort((a, b) => Number(!!b.bot.pinned) - Number(!!a.bot.pinned))
  const computers = rows.filter((row): row is MobileHostRow & { computer: SavedComputer } => !!row.computer && matches(row.name))
  return { bots, computers }
}
