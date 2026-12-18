import * as SecureStore from 'expo-secure-store'
import { readMobileRoster, type MobileBot } from './mobile-workbench.ts'

const local = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY }
const key = (target: string) => 'godbot.mobile.roster.' + target

// Only display names and workspace keys are needed offline. These entries
// carry no connection parameters and can never open an Agent or a team.
export type OfflineSource = { id: string; name: string }
const accountKey = 'godbot.mobile.lastAccount'
export async function offlineSources(session: string): Promise<OfflineSource[]> {
  await pending
  const raw = await SecureStore.getItemAsync(accountKey, local)
  if (!raw) return []
  const data = JSON.parse(raw)
  if (data?.session !== session || !Array.isArray(data.rows)) return []
  return data.rows.filter((row: OfflineSource) => row && /^mobile-[a-f0-9]{64}$/.test(row.id) && typeof row.name === 'string')
}

let lastAccount = ''
export function saveSources(session: string, rows: OfflineSource[]): Promise<void> {
  const text = JSON.stringify({ session, rows })
  return enqueue(async () => {
    if (text === lastAccount) return
    await SecureStore.setItemAsync(accountKey, text, local)
    lastAccount = text
  })
}

// Serialize updates so a slower write cannot resurrect a deleted Bot. The
// screen may already have returned home by the time Android finishes writing.
let pending = Promise.resolve()
function enqueue(task: () => Promise<void>): Promise<void> {
  const write = pending.then(task)
  pending = write.catch(() => {})
  return write
}

export function saveDirectory(target: string, bots: MobileBot[]): Promise<void> {
  return enqueue(() => SecureStore.setItemAsync(key(target), JSON.stringify(bots), local))
}

export async function loadDirectory(target: string): Promise<MobileBot[]> {
  await pending
  return readMobileRoster(await SecureStore.getItemAsync(key(target), local))
}
