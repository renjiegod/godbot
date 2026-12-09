import { workspaceHash } from '../../../src/team/workspace-routes.js'

const locationEvent = 'godbot:location'
const remotePrefix = workspaceHash + '/remote'
const peerPattern = /^d-[A-Za-z0-9_-]{22}$/
const panels = new Set(['workbenches', 'desktop', 'cluster', 'remote-session', 'inbox', 'transfer'])
const localPanels = new Set(['inbox', 'transfer'])
const clusterTabs = new Set(['workers', 'dispatch', 'jobs'])

export function parseWorkbenchLocation(href) {
  const url = new URL(href)
  const hash = url.hash || workspaceHash
  const isRemote = hash === remotePrefix || hash.startsWith(remotePrefix + '/')
  const [peerId, ...segments] = isRemote ? hash.slice(remotePrefix.length + 1).split('/') : []
  const panel = url.searchParams.get('panel')
  const cluster = url.searchParams.get('cluster')
  const clusterCard = url.searchParams.get('clusterCard')
  const device = url.searchParams.get('device')

  return {
    isRemote,
    peerId: peerPattern.test(peerId ?? '') ? peerId : '',
    hash: isRemote ? workspaceHash + (segments.length ? '/' + segments.join('/') : '') : hash,
    panel: panels.has(panel) && (isRemote ? !localPanels.has(panel) : panel !== 'remote-session') ? panel : '',
    cluster: panel === 'cluster' && clusterTabs.has(cluster) ? cluster : 'workers',
    clusterCard: panel === 'cluster' && !isRemote && /^GB-[1-9]\d*$/.test(clusterCard ?? '') ? clusterCard : '',
    device: panel === 'desktop' && (device === 'local' || peerPattern.test(device ?? '')) ? device : '',
  }
}

export function remoteWorkbenchHash(peerId, hash = workspaceHash) {
  return remotePrefix + '/' + peerId + hash.slice(workspaceHash.length)
}

function relative(url) {
  return url.pathname + url.search + url.hash
}

export function workbenchHref(href, { hash, panel, cluster, clusterCard, device }) {
  const url = new URL(href)
  if (hash !== undefined) url.hash = hash
  if (panel !== undefined) {
    if (panels.has(panel)) url.searchParams.set('panel', panel)
    else url.searchParams.delete('panel')
    if (panel !== 'cluster') {
      url.searchParams.delete('cluster')
      url.searchParams.delete('clusterCard')
    }
    if (panel !== 'desktop') url.searchParams.delete('device')
  }
  if (cluster !== undefined) {
    if (clusterTabs.has(cluster)) url.searchParams.set('cluster', cluster)
    else url.searchParams.delete('cluster')
  }
  if (clusterCard !== undefined) {
    if (/^GB-[1-9]\d*$/.test(clusterCard)) url.searchParams.set('clusterCard', clusterCard)
    else url.searchParams.delete('clusterCard')
  }
  if (device !== undefined) {
    if (device === 'local' || peerPattern.test(device)) url.searchParams.set('device', device)
    else url.searchParams.delete('device')
  }
  return relative(url)
}

export function readWorkbenchLocation() {
  return window.location.href
}

export function subscribeWorkbenchLocation(listener) {
  const events = ['hashchange', 'popstate', locationEvent]
  for (const event of events) window.addEventListener(event, listener)
  return () => {
    for (const event of events) window.removeEventListener(event, listener)
  }
}

export function navigateWorkbench(next, { replace = false, backToPanelParent = false } = {}, browser = window) {
  const current = relative(new URL(browser.location.href))
  const href = workbenchHref(browser.location.href, next)
  if (current === href) return

  const state = { ...browser.history.state }
  if (backToPanelParent && state.godbotPanelEntry?.from === href && state.godbotPanelEntry?.to === current) {
    browser.history.back()
    return
  }
  if (next.localHash !== undefined) state.godbotLocalHash = next.localHash
  if (next.panel && !replace) state.godbotPanelEntry = { from: current, to: href }
  else if (!replace || next.panel !== undefined) delete state.godbotPanelEntry
  else if (state.godbotPanelEntry?.to === current) state.godbotPanelEntry = { ...state.godbotPanelEntry, to: href }

  browser.history[replace ? 'replaceState' : 'pushState'](state, '', href)
  browser.dispatchEvent(new Event(locationEvent))
}
