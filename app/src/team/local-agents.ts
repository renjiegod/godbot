import type { TeamState } from '../connection.ts'
import { isRetiredAgent } from '../../godbot/shared/retired-agents.js'
import { agentForModel, GODBOT_BUILTIN } from './bot-details.ts'
import { agentNameOf } from './local-sign-in.ts'

export interface DiscoveredAgent {
  route: string
  name: string
  version?: string
  accountProfileId?: string
  sandbox?: boolean
  requiresNativeMemory?: boolean
  signedIn?: boolean | null
}

export interface LocalAgentsView {
  available?: boolean
  detected?: DiscoveredAgent[]
  custom?: DiscoveredAgent[]
}

// An older computer can still advertise a removed Agent as the default or
// as an automatic routing candidate. Never rewrite existing Bot bindings.
export function selectableCatalog(state: TeamState): TeamState {
  if (!isRetiredAgent(state.defaultModel) && !state.models?.some(model => isRetiredAgent(model.ref))) return state
  return {
    ...state,
    ...(state.models && { models: state.models.filter(model => !isRetiredAgent(model.ref)) }),
    ...(isRetiredAgent(state.defaultModel) && { defaultModel: null }),
  }
}

export function availableAgents(view: LocalAgentsView | null): DiscoveredAgent[] {
  return [...(view?.detected ?? []), ...(view?.custom ?? [])].filter(agent => !isRetiredAgent(agent.route))
}

// Older hosts may list a CLI in the model catalog before agent discovery is available.
export function agentChoices(agents: DiscoveredAgent[], models: { ref: string; providerName?: string }[]): DiscoveredAgent[] {
  const byRoute = new Map(agents.filter(agent => !isRetiredAgent(agent.route)).map(agent => [agent.route, agent]))
  for (const model of models) {
    const route = agentForModel(model.ref)
    if (route === GODBOT_BUILTIN || isRetiredAgent(route) || byRoute.has(route)) continue
    byRoute.set(route, { route, name: agentNameOf(route, model.providerName) })
  }
  return [{ route: GODBOT_BUILTIN, name: 'Godbot' }, ...byRoute.values()]
}
