import { createElement as h } from 'react'
import { SandboxBinding } from './sandbox-settings.js'
import { useProviderChoices } from './provider-agents-hook.js'
import { ConnectorToolsPanel } from './connector-tools.js'

// Both the team RPC and the runtime client must belong to the selected host.
export function botDetailControls(client, call) {
  return {
    useProviderChoices: wanted => useProviderChoices(wanted, call, client),
    async changeProvider(bot, agent, target, actions, avatarAfter, traits) {
      if (agent?.disabled || (!agent && target.startsWith('local-')))
        throw new Error('运行账号已变化，请重新选择提供商。')
      const hostKind = { 'local-opencode': 'opencode', 'local-antigravity':'antigravity', 'local-claude-code':'claude', 'local-codex-cli':'codex' }[agent?.route]
      if (agent?.accountId || (bot.accountProfileId && hostKind)) {
        return actions.afterSandboxBinding(client.dispatch({
          action:'sandbox-bot-bind', botId:bot.id, kind:agent.kind ?? hostKind,
          accountProfileId:agent.accountId ?? null, ...(agent.cwd ? { cwd:agent.cwd } : {}),
        }))
      }
      return actions.updateBot(bot.id, { model:target,changeEngine:true,...traits,...avatarAfter(bot,target) })
    },
    sandboxBinding(bot, roster, actions) {
      if (roster.readOnly) return null
      const route = (bot.appliedModel ?? bot.model ?? '').split('/')[0]
      const kind = bot.sandboxKind ?? ({ 'local-opencode': 'opencode', 'local-antigravity': 'antigravity', 'local-claude-code': 'claude', 'local-codex-cli': 'codex' })[route]
      return h(SandboxBinding, { key: 'sandbox-'+bot.id, client, subject: bot, kind, fullTeam: true,
        onSave: patch => actions.afterSandboxBinding(client.dispatch({ action: 'sandbox-bot-bind', botId: bot.id, ...patch })) })
    },
    connectorTools: bot => h(ConnectorToolsPanel, { key: 'connector-tools-' + bot.id, client, bot, sessionId: bot.sessionId ?? bot.id }),
  }
}
