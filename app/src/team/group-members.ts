import type { Bot, Room } from '../connection.ts'
import { mentionBots, missingBotDirectory, type BotDirectory } from './mention-directory.ts'

// The room snapshot remains authoritative even if the device has gone offline.
// Discard the directory target so the composer uses the room's own @name.
export function groupMembers(room: Room, bots: Bot[]): Bot[] {
  const local = new Map(bots.map(bot => [bot.id, bot]))
  return (room.members ?? []).map(id => {
    const remote = room.remoteMembers?.[id]
    return remote ? { id, name: remote.name } : local.get(id)
  }).filter((bot): bot is Bot => bot !== undefined)
}

type GroupChoice = Bot & { phone: boolean }

export function remoteGroupChoices(directory: BotDirectory, localName: string, ungrouped: string): GroupChoice[] {
  const phones = new Set(directory.machines.filter(machine => machine.phone).map(machine => machine.id))
  const result = new Map<string, GroupChoice>()
  for (const bot of mentionBots([], [], localName, ungrouped, directory)) {
    if (bot.target && bot.machine) result.set(bot.target, { id: bot.target, name: bot.label ?? bot.name, phone: phones.has(bot.machine.id) })
  }
  return [...result.values()]
}

export function groupDirectoryUnsupported(error: unknown): boolean {
  return missingBotDirectory(error) || (!!error && typeof error === 'object' && 'code' in error && error.code === 'bot/unavailable'
    && 'message' in error && error.message === "Cross-machine bot messaging is available in a bot's own chat.")
}

export function groupSelection(picked: Set<string>, requestedAdmin: string | null, local: Bot[], remote: Bot[]) {
  const localIds = new Set(local.filter(bot => !bot.private).map(bot => bot.id))
  const available = new Set([...localIds, ...remote.map(bot => bot.id)])
  const ids = [...picked]
  const missing = ids.filter(id => !available.has(id))
  // An empty ID explicitly disables defaulting to the first local Bot.
  const admin = requestedAdmin === '' || (requestedAdmin && picked.has(requestedAdmin) && localIds.has(requestedAdmin))
    ? requestedAdmin : ids.find(id => localIds.has(id)) ?? ''
  const payload = missing.length || ids.length < 2 || ids.length > 12 ? null
    : admin ? { members: [admin, ...ids.filter(id => id !== admin)], admin, greet: true }
    : { members: ids, admin: '', mode: 'everyone' }
  return { admin, missing, payload }
}
