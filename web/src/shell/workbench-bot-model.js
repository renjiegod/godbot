import { indexRoster } from '../../../src/client/team-ui/sources.js'

// The session roster uses capabilities for transport features. The local
// drawer expects the Bot skill/MCP catalog under that name. Never mix them.
export function detailRoster(roster, selected, detail) {
  if (!detail) return { ...roster, readOnly: true, exchangeTurns: {}, sideChats: {} }
  const { bot, routingModels, section, ...settings } = detail
  if (bot?.id !== selected.id) throw new Error('Could not read Bot details.')
  const eligible = new Set(routingModels)
  return indexRoster({
    ...roster, ...settings, exchangeTurns: {},
    models: roster.models.map(model => ({ ...model, agentRoutingEligible: eligible.has(model.ref) })),
    sections: roster.sections.map(item => item.id === section?.id ? section : item),
    bots: roster.bots.map(item => {
      if (item.id !== selected.id) return item
      // A cleared setting may be absent from the saved Bot. Do not bring
      // it back from the previous roster while the live feed catches up.
      const { role, model, appliedModel, effort, appliedEffort, modelOptions, engine, accountProfileId, pinned, hidden, ...display } = item
      return { ...display, ...bot }
    }),
  })
}

export function detailRequest(call, botId) {
  return (op, params, signal) => call('workbench-bot-details', { botId, op, params }, signal)
}
