import { createElement as h } from 'react'
import { Icon } from '../../../src/client/chat-ui.js'
import { RemoteComputerSessions } from '../../../src/client/remote-computers.js'
import { WorkbenchPicker } from '../../../src/client/remote-workbenches.js'
import { m } from '../../../src/client/machine-copy.js'
import { ClusterPanel } from './ClusterPanel.js'
import { WorkbenchMachineHost } from '../../../src/client/workbench-machine-host.js'
import { Inbox } from '../../../src/client/workspace-inbox.js'
import { TransferDialog } from '../../../src/client/file-transfer.js'
import { navigateWorkbench, readWorkbenchLocation, workbenchHref } from './workbench-location.js'

export function ComputerControlsButton({ onOpen }) {
  const label = m('Remote Access')

  return h('button', {
    type: 'button',
    className: 'gb-workspace-action gb-computer-controls-trigger',
    title: label,
    'aria-label': label,
    'aria-haspopup': 'dialog',
    onClick: onOpen,
  }, h(Icon, { name: 'monitor', size: 17 }))
}

export function ComputerControls({ client, route, setPage, selection, goLocal }) {
  const { panel: page, cluster, device } = route
  const close = () => {
    if (page === 'workbenches') selection.cancelOpening()
    setPage('')
  }
  const back = () => setPage('workbenches')
  if (page === 'workbenches') return h(WorkbenchPicker, {
    selection, close, goLocal,
    launchDesktop: () => setPage('desktop'),
    launchCluster: () => setPage('cluster'),
    localSessions: h(WorkbenchMachineHost, { client }),
  })
  if (page === 'desktop') return h(RemoteComputerSessions, {
    key: device, client, close, back, device,
    onDevice: (device, options) => navigateWorkbench({ panel: 'desktop', device }, options),
  })
  if (page === 'cluster' && !route.clusterCard) return h(ClusterPanel, {
    close, back, activeView: cluster,
    onView: cluster => navigateWorkbench({ panel: 'cluster', cluster }),
    boardHref: hash => workbenchHref(readWorkbenchLocation(), { hash, panel: '' }),
  })
  if (page === 'remote-session' && selection.selectedPeer) return h(RemoteComputerSessions, {
    key: selection.selectedPeer.id, client, close, back: close, workbench: selection.selectedPeer, callWorkbench: selection.callMachine,
  })
  if (page === 'inbox') return h(Inbox, {
    client, close, onWork: () => navigateWorkbench({ hash: '#/godbot/work?tab=mine', panel: '' }),
  })
  if (page === 'transfer') return h(TransferDialog, { close })
  return null
}
