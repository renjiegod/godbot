import assert from 'node:assert/strict'
import { test } from 'node:test'
import { teamUsageTotals, usageOwnerName } from './team-usage.ts'

test('team usage counts cache reads and writes once and labels unattributed records', () => {
  const totals = teamUsageTotals({
    owners: [{ kind: 'bot', name: 'Coder' }, { kind: 'other' }],
    models: [{ name: 'a' }, { name: 'b' }],
    rows: [
      ['2026-01-01 00', 0, 0, 0, 100, 10, 5, 20, 1],
      ['2026-01-01 01', 0, 1, 0, 160, 10, 5, 20, 1],
      ['2026-01-01 02', 1, 1, 0, 10, 0, 0, 1, 1],
    ],
  })
  assert.deepEqual([totals.input, totals.output], [300, 41])
  assert.deepEqual(totals.owners.map(({ owner, tokens }) => [usageOwnerName(owner), tokens]), [['Coder', 330], ['Other', 11]])
  assert.deepEqual(totals.models.map(entry => entry.tokens), [135, 206])
  assert.equal(usageOwnerName({ kind: 'room', deleted: true }), 'Deleted group chat')
})
