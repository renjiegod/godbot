import { createElement as h, Fragment } from 'react'
import { receiptCaption, useGroupActivity } from '../../shared/work-board.js'
import { t } from './i18n.js'

export function GroupActivity({ room, actions, members }) {
  const log = useGroupActivity(actions.readWorkHistory, room)
  const admin = members.find(m => m.id === room.admin)
  const button = (label, onClick, disabled) => h('button', { type: 'button', className: 'bt-soft', onClick, disabled }, label)
  return h('div', { className: 'bt-work-history', 'data-group-activity': '' },
    h('button', { type: 'button', className: 'bt-soft', onClick: log.toggle, 'aria-expanded': log.open }, t('Topics and delivery')),
    room.waitingPosts ? h('small', null, t('{count} queued messages', { count: room.waitingPosts })) : null,
    log.open && h(Fragment, null,
      h('input', { type: 'search', value: log.query, placeholder: t('Search group messages'),
        'aria-label': t('Search group messages'), onChange: e => log.search(e.target.value) }),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6 } },
        log.topic ? button(t('All messages'), () => log.select(0)) : null,
        button(t('Refresh'), log.refresh, log.busy)),
      log.topic ? h(Fragment, null,
        h('strong', null, t('Topic') + ' #' + log.topic),
        h('textarea', { className: 'bt-input', rows: 3, maxLength: 4000, value: log.draft, disabled: log.posting,
          placeholder: t('Reply in this topic'), onChange: e => log.setDraft(e.target.value) }),
        button(t('Reply'), () => log.send(), !log.draft.trim() || log.posting),
        admin ? button(t('Ask admin to summarize'), () => log.send('@' + admin.name + ' ' + t('Summarize decisions, disagreements, owners and next steps for this topic.')), log.posting) : null) : null,
      log.error ? h('small', { role: 'alert' }, t(log.error)) : null,
      !log.busy && !log.error && !log.rows.length ? h('small', null, t('No results')) : null,
      log.rows.map(m => h('button', { key: m.seq, type: 'button', className: 'bt-work-history-row',
        onClick: () => log.select(m.seq) },
        h('strong', null, '#' + m.seq + ' · ' + (m.who || m.name || t('You'))),
        h('span', null, m.text), h('small', null, receiptCaption(m, members, t) || t('View topic')))),
      log.more ? button(t('Load more'), log.loadMore, log.busy) : null))
}
