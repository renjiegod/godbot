import { createElement as h } from 'react'
import { t } from './team-ui/i18n.js'
import { CloseIcon, PlusIcon } from './team-ui/icons.js'
import { MiniIcon } from './work-board-ui.js'
import style from './work-board.css'

const button = (label, onClick, props) => h('button', { type: 'button', onClick, ...props }, label)

export function BoardShell({ embedded, children, ...props }) {
  return h('section', { className: 'wb-shell', 'aria-label': t('Work board'), 'data-embedded': embedded || undefined, ...props },
    h('style', null, style), children)
}

export function BoardHeading({ tabs, counts, selected, onSelect, onCreate, readOnly, onClose, children }) {
  return h('header', { className: 'wb-head' },
    h('div', { className: 'wb-head-left' },
      h('h1', null, t('Work board')),
      h('nav', { className: 'wb-tabs' },
        ...Object.entries(tabs).map(([key, label]) => button([
          h('span', { key: 't' }, t(label)),
          h('span', { key: 'c', className: 'wb-tab-badge' }, counts?.[key] ?? '…'),
        ], () => onSelect(key), { key, 'aria-pressed': selected === key })))),
    h('div', { className: 'wb-head-right' },
      children,
      button([h(PlusIcon, { key: 'i' }), h('span', { key: 'l' }, t('New work item'))],
        onCreate, { className: 'wb-primary', disabled: readOnly }),
      onClose ? button(h(CloseIcon), onClose, { className: 'wb-icon-close', 'aria-label': t('Close work board') }) : null))
}

export function BoardLoading() {
  return h('div', { role: 'status', className: 'wb-loading' },
    ...['todo', 'doing', 'attention', 'review', 'done'].map(phase => h('div', { key: phase, className: 'wb-skeleton-lane', 'aria-hidden': true },
      h('span', null), h('span', null), h('span', null))),
    h('span', { className: 'wb-visually-hidden' }, t('Loading…')))
}

export function BoardEmpty({ fresh, onCreate, readOnly, onClear }) {
  return h('div', { className: 'wb-empty-state' },
    h('span', null, fresh ? t('No work items yet') : t('No matching work items')),
    fresh
      ? button(t('Create the first work item'), onCreate, { className: 'wb-btn', disabled: readOnly })
      : button(t('Clear filters'), onClear, { className: 'wb-btn' }))
}

export function BoardDrawer({ panel, id, wide, toggleWidth, onClose, meta, children }) {
  const widthLabel = t(wide ? 'Collapse panel' : 'Expand panel')
  return h('section', {
    className: 'wb-detail', ref: panel, role: 'dialog', tabIndex: -1,
    'aria-label': id ? t('Work item {id}', { id }) : t('Work item'), 'data-wide': wide || undefined,
  },
  h('header', null,
    h('div', { className: 'wb-detail-head-meta' }, meta),
    h('div', { className: 'wb-detail-head-tools' },
      toggleWidth ? button(h(MiniIcon, { kind: wide ? 'collapse' : 'expand' }), toggleWidth, {
        className: 'wb-icon-btn wb-expand', title: widthLabel, 'aria-label': widthLabel, 'aria-pressed': wide,
      }) : null,
      button(h(CloseIcon), onClose, { className: 'wb-icon-close', 'aria-label': t('Close') }))),
  h('div', { className: 'wb-detail-scroll' }, children))
}
