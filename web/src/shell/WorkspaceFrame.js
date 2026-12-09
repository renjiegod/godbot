import { createElement as h } from 'react'

export function WorkspaceFrame({ sidebar, header, children, ...props }) {
  return h('div', {
    className: 'gb-root gb_frame',
    'data-sidebar-collapsed': '',
    'data-rightbar-collapsed': '',
    'data-godbot-standalone': '',
    ...props,
  },
    h('aside', { className: 'gb_sidebarCol' }, sidebar),
    h('main', { className: 'gb_centerCol' },
      h('header', { className: 'gb_header', 'data-window-drag': '' }, header),
      children))
}
