import { createElement as h } from 'react'
import { RemoteComputerSessions } from '../../../src/client/remote-computers.js'
import { WorkbenchPicker } from '../../../src/client/remote-workbenches.js'
import { WorkbenchMachineHost } from '../../../src/client/workbench-machine-host.js'
import { Inbox } from '../../../src/client/workspace-inbox.js'
import { TransferDialog } from '../../../src/client/file-transfer.js'
import { ClusterPanel } from './ClusterPanel.js'
import { navigateWorkbench, readWorkbenchLocation, workbenchHref } from './workbench-location.js'

export { ClusterPanel } from './ClusterPanel.js'

export function ComputerPanels({ client, route, setPage, selection, goLocal }) {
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
