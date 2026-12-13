import { createElement as h, lazy, Suspense } from 'react'
import { Icon } from '../../../src/client/chat-ui.js'
import { m } from '../../../src/client/machine-copy.js'
import { t } from '../../../src/client/team-ui/i18n.js'
import { PageLoadingTransition } from '../../../src/client/team-ui/loading-transition.js'

const LazyComputerPanels = lazy(() => import('./computer-panels.js').then(mod => ({ default: mod.ComputerPanels })))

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

export function ComputerControls(props) {
  if (!props.route?.panel) return null
  return h(Suspense, {
    fallback: h(PageLoadingTransition, { variant: 'panel', overlay: true, label: t('Loading…') }),
  }, h(LazyComputerPanels, props))
}
