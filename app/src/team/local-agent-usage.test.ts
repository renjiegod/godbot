import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agentAccounts, matchesUsageScope, quotaMeter, quotaWindowLabel, readQuota, sortAgents, type LocalAgentUsageView, type LocalAgent } from './local-agent-usage.ts'

test('account drill-down keeps historical and unknown totals outside the current accounts', () => {
  const totals = { tokens: 20, input: 20, output: 0, cacheRead: 0, cacheWrite: 0, reports: 1, unreported: 0 }
  const periods = { today: totals, week: totals, month: totals }
  const codex: LocalAgent = {
    route: 'local-codex-cli', name: 'Codex CLI', available: true, periods,
    configuredAccounts: [{ id: null, name: null, available: true }, { id: 'work', name: 'Work', available: true }],
    accounts: [
      { accountId: null, attribution: 'unknown', periods, models: [] },
      { accountId: 'work', attribution: 'sandbox', periods, models: [] },
      { accountId: 'retired', attribution: 'sandbox', periods, models: [] },
    ],
  }
  const [host, work, unknown, retired] = agentAccounts(codex, 'week')
  assert.equal(host.usage, undefined)
  assert.equal(work.usage?.periods.week.tokens, 20)
  assert.equal(work.historical, false)
  assert.equal(unknown.historical, true)
  assert.equal(retired.historical, true)
  const missing = { route: 'local-goose', name: 'Goose', available: false }
  assert.deepEqual(sortAgents([missing, codex], 'week'), [codex, missing])
})

test('a per-Bot query cannot show a whole-team response from an older host or another Bot', () => {
  const empty = { tokens: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reports: 0, unreported: 0 }
  const team: LocalAgentUsageView = {
    asOf: '2026-01-01T00:00:00Z', ledgerStatus: 'ready', providers: [],
    totals: { today: empty, week: empty, month: empty },
  }
  const scoped = { ...team, bot: { id: 'one', name: 'Coder' } }
  assert.equal(matchesUsageScope(team), true)
  assert.equal(matchesUsageScope(team, 'one'), false)
  assert.equal(matchesUsageScope(scoped), false)
  assert.equal(matchesUsageScope(scoped, 'one'), true)
  assert.equal(matchesUsageScope(scoped, 'two'), false)
  assert.equal(matchesUsageScope(team, ''), false)
})

test('quota reads are passive unless explicitly refreshed and scoped to provider and account', async () => {
  const calls: unknown[] = []
  const snapshot = { kind: 'codex', accountId: null, status: 'unchecked', windows: [] }
  const call = async (endpoint: string, payload: unknown) => {
    calls.push([endpoint, payload])
    return snapshot
  }
  const route = 'local-codex-cli'
  assert.equal(await readQuota(call, route, null), snapshot)
  await readQuota(call, route, null, true)
  assert.deepEqual(calls, [
    ['local-agent-quota', { route, accountId: null }],
    ['local-agent-quota', { route, accountId: null, refresh: true }],
  ])
  await assert.rejects(readQuota(call, route, 'second'), /Invalid account/)
  await assert.rejects(readQuota(call, 'local-claude-code', null), /Invalid account/)
  await assert.rejects(readQuota(call, 'local-goose', null), /Unsupported/)
  assert.equal(calls.length, 4)
})

test('official windows identify the period and distinguish exhausted, disabled and amount-only quota', () => {
  const window = { id: 'codex/primary', label: 'Codex · 主要窗口', windowMinutes: 300, remainingPercent: 0,
    usedPercent: 100, remainingAmount: null, disabled: false, resetsAt: null }
  const translate = (key: string, params?: Record<string, number>) => key.replace('{count}', String(params?.count))
  assert.equal(quotaWindowLabel('codex-app-server', window, translate), 'Codex · 5 hours')
  assert.equal(quotaWindowLabel('codex-app-server', { ...window, windowMinutes: 10080 }, translate), 'Codex · 7 days')
  assert.equal(quotaWindowLabel('antigravity-statusline', { ...window, id: '3p-weekly' }, translate), 'Third-party models · 7 days')
  assert.deepEqual(quotaMeter(window), { remaining: false, value: 100 })
  assert.deepEqual(quotaMeter({ ...window, usedPercent: 83, remainingPercent: 17 }), { remaining: false, value: 83 })
  assert.deepEqual(quotaMeter({ ...window, usedPercent: null, remainingPercent: 75 }), { remaining: true, value: 75 })
  assert.deepEqual(quotaMeter({ ...window, usedPercent: Number.NaN, remainingPercent: 75 }), { remaining: true, value: 75 })
  assert.equal(quotaMeter({ ...window, disabled: true }), null)
  assert.equal(quotaMeter({ ...window, usedPercent: null, remainingPercent: null, remainingAmount: 3 }), null)
})
