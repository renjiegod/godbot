import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import { pollIteration } from './golden.mjs'

export class EnvironmentError extends Error {}

const WIN_EXT = ['.cmd', '.exe', '.bat', '']
const candidates = name => (process.platform === 'win32' ? WIN_EXT.map(ext => `${name}${ext}`) : [name])

function isFile(path) {
  try { return statSync(path).isFile() } catch { return false }
}

function searchDirs() {
  const home = homedir()
  const dirs = (process.env.PATH ?? '').split(delimiter).filter(Boolean)
  for (const extra of [
    join(home, '.local', 'bin'),
    join(home, '.local', 'share', 'devin', 'cli', '_versions', 'current', 'bin'),
    join(home, '.opencode', 'bin'),
    join(home, '.bun', 'bin'),
    join(home, '.cargo', 'bin'),
    join(home, '.npm-global', 'bin'),
    process.platform === 'darwin' ? join(home, 'Library', 'pnpm') : join(home, '.local', 'share', 'pnpm'),
    process.platform === 'win32' ? join(process.env.APPDATA || join(home, 'AppData', 'Roaming'), 'npm') : '',
    process.platform === 'win32' ? join(process.env.LOCALAPPDATA || join(home, 'AppData', 'Local'), 'agy', 'bin') : '',
    process.platform === 'win32' ? join(home, 'scoop', 'shims') : '',
    join(home, 'bin'),
    '/opt/homebrew/bin',
    '/usr/local/bin',
  ]) {
    if (extra !== '' && !dirs.includes(extra) && existsSync(extra)) dirs.push(extra)
  }
  return dirs
}

export function findExecutable(name, dirs) {
  if (name.includes('/') || name.includes('\\')) {
    const path = name.startsWith('~') ? join(homedir(), name.slice(1)) : name
    return isFile(path) ? path : undefined
  }
  for (const dir of dirs ?? searchDirs()) {
    for (const file of candidates(name)) {
      const path = join(dir, file)
      if (isFile(path)) return path
    }
  }
  return undefined
}

export const redact = value => String(value).replace(/([?&]token=)[^\s&#]+/giu, '$1[redacted]')
  .replace(/(Bearer\s+)[A-Za-z0-9+/=_-]+/giu, '$1[redacted]')
  .replace(/(\b(?:set-cookie|cookie):\s*)[^\r\n]+/giu, '$1[redacted]')

export async function until(check, explanation, timeout = 30_000) {
  const end = Date.now() + timeout
  let error
  while (Date.now() < end) {
    try {
      const iteration = { matched: false }
      const value = await pollIteration.run(iteration, check)
      if (value) {
        iteration.matched = true
        return value
      }
    } catch (cause) { error = cause }
    await delay(120)
  }
  throw new Error('Timed out waiting for ' + explanation + (error ? ': ' + redact(error.message) : ''))
}

export async function openBrowser() {
  try {
    const override = process.env.GODBOT_E2E_CHROMIUM
    const bundled = chromium.executablePath()
    const executablePath = override || (existsSync(bundled) ? bundled : undefined)
    const source = override ? 'GODBOT_E2E_CHROMIUM' : executablePath ? 'Playwright Chromium' : 'installed Chrome channel'
    const browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
    return { browser, source }
  } catch (error) {
    throw new EnvironmentError('Could not launch Chromium. Run npx --no-install playwright-core install --no-shell chromium or set GODBOT_E2E_CHROMIUM. ' + redact(error.message))
  }
}

export async function stopGroup(child, signal, exited) {
  try { process.kill(-child.pid, signal) }
  catch (error) {
    if (error.code === 'ESRCH') return
    if (error.code !== 'EPERM') throw error
    // Darwin may see the group leader tearing down before libuv delivers its exit.
    await Promise.race([exited, delay(1000, undefined, { ref: false })])
    if (child.exitCode === null && child.signalCode === null) throw error
  }
}

export function installedVersions() {
  const version = (command, args = ['--version']) => {
    const bin = findExecutable(command)
    if (!bin) return null
    try { return execFileSync(bin, args, { encoding: 'utf8', timeout: 10_000 }).trim().split('\n')[0] }
    catch { return null }
  }
  return { go: version('go', ['version']), node: process.version }
}

/**
 * @typedef {object} HostContext
 * @property {string} scratch Directory for disposable hosts and install templates.
 * @property {object} browser Playwright browser.
 * @property {string} reportDir Directory for this scenario attempt's evidence.
 * @property {function(string, object): void} note Evidence callback.
 * @property {object} [trace] Per-host transport recorder.
 */

/**
 * @typedef {object} Host
 * @property {string} root
 * @property {string} home Isolated data directory.
 * @property {string} bin Controlled fixture executable directory.
 * @property {string} workspace Isolated working directory.
 * @property {string} url Authenticated browser origin.
 * @property {object} page Playwright page.
 * @property {object} model Fixture model with calls and a configurable reply callback.
 * @property {function(object, string=): Promise<void>} install
 * @property {function(object=): Promise<void>} start
 * @property {function(string=): Promise<void>} stop
 * @property {function(): Promise<void>} restart
 * @property {function(): Promise<void>} close
 * @property {function(string, object=, object=): Promise<object>} rpc
 * @property {function(string, object=): Promise<*>} bot
 * @property {function(): Promise<object>} snapshot
 * @property {function(string, object, object=): Promise<object>} post Authenticated JSON route.
 * @property {function(string, object=): Promise<Response>} fetch Other HTTP boundaries driven by a case.
 * @property {function(string): Promise<void>} capture
 * @property {function(): string} diagnostics
 */

/**
 * @typedef {{ createHost(context: HostContext, options?: object): Promise<Host> }} HostDriver
 */

/**
 * @param {HostContext} context
 * @param {object} [options]
 * @param {HostDriver} [driver]
 * @returns {Promise<Host>}
 */
export async function createHost(context, options, driver) {
  const resolved = driver ?? (await import('./go-host.mjs')).goHostDriver
  return resolved.createHost(context, options)
}
