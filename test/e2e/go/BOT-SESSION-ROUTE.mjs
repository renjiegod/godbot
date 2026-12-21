import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { until } from '../host.mjs'
import { openBotChat, openFullTeam } from '../native-ui.mjs'
import { greeted, idle, replied, send } from './g2.mjs'

export default async function sessionRoute({ makeHost, candidate, note }) {
  const host = await makeHost()
  const fixture = new URL('../../external/fixtures/fake-codex.mjs', import.meta.url)
  await writeFile(join(host.bin, 'codex'), `#!/usr/bin/env node
process.env.GODBOT_E2E_ROUTE = '1'
if (process.argv.includes('--version')) console.log('codex-cli 0.173.0 fixture')
else if (process.argv.includes('status')) console.log('Logged in using ChatGPT')
else await import(${JSON.stringify(fixture.href)})
`, { mode: 0o700 })
  await host.install(candidate)
  await host.start()
  await openFullTeam(host)
  const bot = await host.bot('create-bot', { name: 'Release', model: 'local-codex-cli/gpt-5.1-codex', workDir: host.workspace })
  await greeted(host, bot)
  await openBotChat(host, bot)
  const origin = bot.sessionId ?? bot.id
  const read = () => host.bot('chat', { botId: bot.id, partId: origin })
  await send(host, origin, 'GODBOT-ROUTE-PACKAGE')
  const transfer = await until(async () => (await read()).items.find(it => it.role === 'routed'), 'the host committed the transfer')
  assert.equal(transfer.name, 'Release queue')
  assert.ok(transfer.targetSessionId && transfer.targetSessionId !== origin)
  await idle(host, origin)
  await replied(host, bot, 'Native release fixture complete', { partId: transfer.targetSessionId })
  assert.equal((await read()).items.filter(it => it.role === 'routed').length, 1)
  await host.page.getByRole('button', { name: /Release queue/u }).filter({ hasText: /Transferred to|已转交至/u }).click()
  await host.page.getByText('Native release fixture complete', { exact: true }).waitFor()
  await until(async () => (await host.bot('state')).bots.find(it => it.id === bot.id).sessionId === transfer.targetSessionId,
    'the Web link opens the execution session')
  await send(host, origin, 'Check the original chat still accepts input')
  await idle(host, origin)
  assert.equal((await read()).items.filter(it => it.role === 'routed').length, 1)
  note('Codex MCP transferred a private task, stopped its source, ran in the named session and opened that session in Web.')
}
