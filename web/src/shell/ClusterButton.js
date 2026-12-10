import { createElement as h, Fragment, lazy, Suspense, useSyncExternalStore } from 'react'
import { m } from '../../../src/client/machine-copy.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'
import { t } from '../../../src/client/team-ui/i18n.js'
import { navigateWorkbench, parseWorkbenchLocation, readWorkbenchLocation, subscribeWorkbenchLocation, workbenchHref } from './workbench-location.js'

const LazyClusterPanel = lazy(() => import('./computer-panels.js').then(mod => ({ default: mod.ClusterPanel })))

export function ClusterButton(props) {
  const location = useSyncExternalStore(subscribeWorkbenchLocation, readWorkbenchLocation)
  const route = parseWorkbenchLocation(location)
  const cardId = props.cardId || ''
  const text = m(props.cardId ? 'Dispatch to worker' : 'Worker cluster')
  const open = () => navigateWorkbench({ panel: 'cluster', cluster: cardId ? 'dispatch' : '', clusterCard: cardId })
  return h(Fragment, null,
    h('div', null, h('button', { type: 'button', className: 'wb-btn', onClick: open }, text)),
    cardId && route.panel === 'cluster' && route.clusterCard === cardId
      ? h(Suspense, { fallback: h(PageLoadingTransition, { variant: 'panel', overlay: true, label: t('Loading…') }) },
        h(LazyClusterPanel, {
          ...props,
          activeView: route.cluster,
          close: () => navigateWorkbench({ panel: '' }, { replace: true, backToPanelParent: true }),
          onView: cluster => navigateWorkbench({ panel: 'cluster', cluster }),
          boardHref: hash => workbenchHref(location, { hash, panel: '' }),
        }))
      : null)
}
