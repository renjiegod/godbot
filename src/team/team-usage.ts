// The host returns hourly buckets with indexes into the owner, model and kind lists.
export interface TeamUsageView {
  owners: { name?: string; kind: string; deleted?: boolean }[]
  models: { name: string }[]
  rows: [hour: string, owner: number, model: number, kind: number, input: number, read: number, write: number, output: number, calls: number][]
}

export function teamUsageTotals(view: TeamUsageView) {
  let input = 0
  let output = 0
  const owners = view.owners.map(owner => ({ owner, tokens: 0 }))
  const models = view.models.map(model => ({ model, tokens: 0 }))
  for (const [, owner, model, , uncached, read, write, out] of view.rows) {
    const incoming = uncached + read + write
    input += incoming
    output += out
    if (owners[owner]) owners[owner].tokens += incoming + out
    if (models[model]) models[model].tokens += incoming + out
  }
  return { input, output, owners: owners.filter(row => row.tokens > 0), models: models.filter(row => row.tokens > 0) }
}

export function usageOwnerName(owner: TeamUsageView['owners'][number]) {
  if (owner.name) return owner.name
  if (owner.kind === 'bot') return 'Deleted Bot'
  if (owner.kind === 'room') return 'Deleted group chat'
  return owner.kind === 'agent' ? 'Agent' : 'Other'
}
