// From a clean checkout with npm ci, build both programs in a temporary folder.
// The smoke test uses two fresh workspaces, a loopback relay and scripted models.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
const args = process.argv.slice(2)
if (args.some(flag => flag !== '--browser')) throw new Error('Usage: npm run demo:cross-machine [-- --browser]')
const scratch = mkdtempSync(join(tmpdir(), 'godbot-demo-'))
try {
  const build = (name, cwd) => {
    const bin = join(scratch, name)
    execFileSync('go', ['build', '-o', bin, './cmd/' + name], { cwd, stdio: 'inherit' })
    return bin
  }
  console.log('Building two local workbenches and a relay. Model responses are scripted.')
  const host = build('godbot', root)
  const relay = build('godbot-relay', join(root, 'relay'))
  execFileSync(process.execPath, ['scripts/go-rewrite/smoke-cross-machine-bots.mjs', host, relay, '--attachments', ...args],
    { cwd: root, stdio: 'inherit' })
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
