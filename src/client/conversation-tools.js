import { createElement as h } from 'react'
import { WebBrowserButton } from './browser-viewer.js'
import { botNativeTarget, nativeTabs } from './native-agent-target.js'
import { PanelMenu } from './team-ui/browser-pane.js'
import { ComputerHeaderButton, computerEnabled } from './team-ui/computer.js'
import { ChatsIcon, TerminalIcon } from './team-ui/icons.js'

function NativeAgentButton({ target, active, actions, disabledReason }) {
  const { sessionId, agent } = target
  const title = agent === 'local-claude-code' ? '打开原生会话并信任此 Bot 的工作目录' : undefined
  return h(PanelMenu, { className: 'gb-native-button', 'aria-label': '原生 Agent', active, disabledReason,
    title: active ? '原生 Agent 控制中，聊天消息等待交还' : '原生 Agent',
    items: [
      { key: 'terminal', icon: TerminalIcon, label: '原生终端', title, onPick: () => actions.showDetails(sessionId, nativeTabs.terminal) },
      { key: 'conversation', icon: ChatsIcon, label: '原生对话', title, onPick: () => actions.showDetails(sessionId, nativeTabs.conversation) },
    ] }, h(TerminalIcon))
}

export function conversationToolBindings(client, disabledReason) {
  return {
    computerButton(bot, id, state, actions, useComputer) {
      return bot && !state.readOnly && computerEnabled(state.computer, bot) && (bot.sessionId ?? bot.id) === id
        ? h(ComputerHeaderButton, { key: 'computer:' + bot.id, bot, sessionId: id, actions, useComputer, disabledReason }) : null
    },
    browserButton(bot, id, state) {
      return bot && !state.readOnly && (bot.sessionId ?? bot.id) === id
        ? h(WebBrowserButton, { key: 'web-browser-' + bot.id, client, bot, sessionId: id, disabledReason }) : null
    },
    nativeButton(bot, id, state, actions, terminalActive) {
      const target = botNativeTarget(disabledReason && bot ? { ...bot, model: bot.nativeAgent } : bot, id, state)
      return target && h(NativeAgentButton, { key: 'native:' + id, target, active: terminalActive, actions, disabledReason })
    },
  }
}
