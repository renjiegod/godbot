import { createElement as h } from 'react'
import { Icon } from './chat-ui.js'
import { FileTransferButton } from './file-transfer.js'
import { hasRelayAccountUI } from './relay-account.js'
import { RemoteComputersButton } from './remote-computers.js'
import { WorkspaceInbox } from './workspace-inbox.js'
import { t } from './team-ui/i18n.js'
import actionsStyle from './workspace-actions.css'

export function WorkspaceActionDock({ wide = true, computerControls, children }) {
  return h('nav', {
    className: 'gb-workspace-actions',
    'aria-label': 'Godbot 工作区',
    'data-rail': !wide || undefined,
    'data-computer-controls': computerControls ? '' : undefined,
  },
    h('style', null, actionsStyle),
    children)
}

export function WorkBoardShortcut({ onClick, active }) {
  const label = t('Work board')
  return h('button', {
    type: 'button', className: 'gb-workspace-action', title: label, 'aria-label': label,
    'aria-pressed': active, onClick,
  }, h(Icon, { name: 'board', size: 17 }))
}

export function WorkspaceActions({ wide, client, computerButton, onAutomation, onBack, onInbox, onTransfer, onWorkBoard, onWork, boardActive, disabledReason }) {
  const automation = t('Automation')
  return h(WorkspaceActionDock, { wide: !!wide, computerControls: !!computerButton },
    computerButton?.({ client, wide }),
    h('button', {
      type: 'button',
      className: 'gb-workspace-action gb-automation-shortcut',
      title: disabledReason ?? automation, disabled: Boolean(disabledReason), 'aria-description': disabledReason,
      'aria-label': automation,
      'aria-haspopup': 'dialog',
      onClick: onAutomation,
    }, h(Icon, { name: 'clock', size: 17 })),
    !computerButton && h(RemoteComputersButton, { client }),
    h(WorkspaceInbox, { client, onWork, onOpen: onInbox, disabledReason }),
    hasRelayAccountUI() && h(FileTransferButton, { onOpen: onTransfer, disabledReason }),
    onWorkBoard ? h(WorkBoardShortcut, { onClick: onWorkBoard, active: boardActive }) : null,
    onBack ? h('button', {
      type: 'button', className: 'gb-workspace-action', title: '返回 dsh', 'aria-label': '返回 dsh', onClick: onBack,
    }, h(Icon, { name: 'back', size: 17 })) : null)
}
