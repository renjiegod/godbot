// Starts the Go relay binary for the interop tests. It replaces DS Bot's
// in-process startRelayServer (link/server/server.ts) with the same options,
// mapped to GODBOT_RELAY_* variables.
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

export interface RelayServerOptions {
  maxSockets?: number
  maxLinks?: number
  maxSocketsPerAddress?: number
  maxNewDevicesPerHour?: number
  /** Bytes, as in the Node Server's options. */
  maxBytesPerHour?: number
  trustProxy?: boolean
  deviceTtlMs?: number
  dataFile?: string
  /** Extra environment variables, for example the FCM settings. */
  env?: Record<string, string>
}

export interface RelayServer {
  /** The WebSocket address phones and computers connect to. */
  url: string
  close(): Promise<void>
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
export const BINARY = process.env.GODBOT_RELAY_BIN ?? join(ROOT, 'bin', 'godbot-relay')

export async function startRelayServer(options: RelayServerOptions = {}): Promise<RelayServer> {
  const env: Record<string, string | undefined> = { ...process.env, GODBOT_RELAY_HOST: '127.0.0.1', GODBOT_RELAY_PORT: '0' }
  const set = (name: string, value: number | undefined) => { if (value !== undefined) env[name] = String(value) }
  set('GODBOT_RELAY_MAX_SOCKETS', options.maxSockets)
  set('GODBOT_RELAY_MAX_LINKS', options.maxLinks)
  set('GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS', options.maxSocketsPerAddress)
  set('GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR', options.maxNewDevicesPerHour)
  set('GODBOT_RELAY_MAX_BYTES_PER_HOUR', options.maxBytesPerHour)
  if (options.deviceTtlMs !== undefined) env.GODBOT_RELAY_DEVICE_TTL_DAYS = String(options.deviceTtlMs / 86_400_000)
  if (options.trustProxy) env.GODBOT_RELAY_TRUST_PROXY = '1'
  if (options.dataFile !== undefined) env.GODBOT_RELAY_DATA = options.dataFile
  Object.assign(env, options.env)

  const child = spawn(BINARY, [], { env, stdio: ['ignore', 'pipe', 'pipe'] })
  let stderr = ''
  child.stderr.on('data', chunk => { stderr += chunk })
  const url = await new Promise<string>((resolve, reject) => {
    const lines = createInterface({ input: child.stdout })
    lines.on('line', line => {
      const match = /^godbot-relay listening on (ws:\/\/\S+)$/.exec(line)
      if (match) resolve(match[1])
    })
    child.once('error', reject)
    child.once('exit', code => reject(new Error(`godbot-relay exited with ${code}: ${stderr}`)))
  })
  return {
    url,
    async close() {
      if (child.exitCode !== null || child.signalCode !== null) return
      const exited = new Promise(resolve => child.once('exit', resolve))
      child.kill('SIGTERM')
      await exited
    },
  }
}
