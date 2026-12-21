import { createElement as h } from 'react'
import { t } from '../../../src/client/team-ui/i18n.js'
import { routeLabels } from '../../../src/team/group-routing.js'

export function GroupRecipients({ recipients: r, members, text, disabled }) {
  const button = (title, onClick, props = {}) => h('button', { type: 'button', className: 'gb-soft gb-soft-sm',
    disabled, onClick, ...props }, title)
  return h('div', { className: 'gb-recipients', 'data-group-recipients': '' },
    h('div', { className: 'gb-recipient-summary' },
      button(t('Recipients') + ' · ' + r.caption + (r.open ? '  ▴' : '  ▾'), () => r.setOpen(!r.open),
        { 'aria-expanded': r.open, className: 'gb-recipient-toggle', title: t('Choose recipients for this message') }),
      r.route.reason === 'pending' && text.trim() && button(r.busy ? t('Choosing…') : t('Preview recipients'), r.preview,
        { disabled: disabled || r.busy, title: t('May send this draft to the routing model.') }),
      r.selected && r.route.reason !== 'manual' && h('span', { role: 'status' }, t(routeLabels[r.route.reason] ?? 'Selected recipients')),
      r.selected && button(t('Reset'), r.reset)),
    r.open && h('div', { className: 'gb-recipient-options', role: 'group', 'aria-label': t('Choose recipients for this message') },
      ...members.map(member => button(member.name, () => r.toggle(member.id),
        { key: member.id, 'aria-label': member.name, 'aria-pressed': r.route.ids.includes(member.id) })),
      button(t('Select all'), () => r.select(members.map(m => m.id))),
      button(t('Record only'), () => r.select([])),
      button(t('Done'), () => r.setOpen(false))),
    r.open && h('small', null, t('Your selection overrides mentions for this message.')),
    r.failure && h('span', { className: 'gb-cmp-note', role: 'alert' }, r.failure))
}
