import { createElement as h } from 'react'
import { Icon } from '../../../src/client/chat-ui.js'
import { RemoteComputerSessions } from '../../../src/client/remote-computers.js'
import { WorkbenchPicker } from '../../../src/client/remote-workbenches.js'
import { m } from '../../../src/client/machine-copy.js'
import { ClusterPanel } from './ClusterPanel.js'
import { WorkbenchMachineHost } from '../../../src/client/workbench-machine-host.js'

export function ComputerControlsButton({ onOpen }) {
  const label = m('Remote Workbench')

  return h('button', {
    type: 'button',
    className: 'gb-workspace-action gb-computer-controls-trigger',
    title: label,
    'aria-label': label,
    'aria-haspopup': 'dialog',
    onClick: onOpen,
  }, h(Icon, { name: 'monitor', size: 17 }))
}

export function ComputerControls({ client, page, setPage, selection, goLocal }) {
  const close = () => {
    if (page === 'workbenches') selection.cancelOpening()
    setPage('')
  }
  const back = () => setPage('workbenches')
  if (page === 'workbenches') return h(WorkbenchPicker, {
    selection, close, goLocal, onSelected: () => setPage(''),
    launchDesktop: () => setPage('desktop'),
    launchCluster: () => setPage('cluster'),
    localSessions: h(WorkbenchMachineHost, { client }),
  })
  if (page === 'desktop') return h(RemoteComputerSessions, { client, close, back })
  if (page === 'cluster') return h(ClusterPanel, { close, back })
  if (page === 'remote-session' && selection.selectedPeer) return h(RemoteComputerSessions, {
    client, close, back: close, workbench: selection.selectedPeer, callWorkbench: selection.callMachine,
  })
  return null
}
