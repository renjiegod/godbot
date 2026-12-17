import { createElement as h } from 'react'
import { WebBrowserButton } from './browser-viewer.js'
import { botNativeTarget, nativeTabs } from './native-agent-target.js'
import { PanelMenu } from './team-ui/browser-pane.js'
import { ComputerHeaderButton, computerEnabled } from './team-ui/computer.js'
import { t } from './team-ui/i18n.js'
import { ChatsIcon, TerminalIcon, PhoneControlIcon } from './team-ui/icons.js'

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

export function conversationToolBindings(client, {
  computerDisabled, browserDisabled, nativeDisabled, openBrowser, nativeTarget = botNativeTarget,
} = {}) {
  return {
    phoneButton(bot, id, state, actions) {
      if (!bot || state.readOnly || !actions.phoneControl || computerDisabled || (bot.sessionId ?? bot.id) !== id) return null
      const label = t('Phone control')
      return h('button', { type: 'button', className: 'bt-icon-btn bt-head-search', title: label, 'aria-label': label,
        onClick: () => actions.showDetails(id, 'phone') }, h(PhoneControlIcon))
    },
    computerButton(bot, id, state, actions, useComputer) {
      return bot && !state.readOnly && computerEnabled(state.computer, bot) && (bot.sessionId ?? bot.id) === id
        ? h(ComputerHeaderButton, { key: 'computer:' + bot.id, bot, sessionId: id, actions, useComputer, disabledReason: computerDisabled }) : null
    },
    browserButton(bot, id, state) {
      return bot && !state.readOnly && (bot.sessionId ?? bot.id) === id
        ? h(WebBrowserButton, { key: 'web-browser-' + bot.id, client, bot, sessionId: id, disabledReason: browserDisabled, onOpen: openBrowser }) : null
    },
    nativeButton(bot, id, state, actions, terminalActive) {
      const target = nativeTarget(bot, id, state)
      return target && h(NativeAgentButton, { key: 'native:' + id, target, active: terminalActive, actions, disabledReason: nativeDisabled })
    },
  }
}
