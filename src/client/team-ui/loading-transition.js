import { createElement as h } from 'react'
import { webIconUrl } from '#godbot-client-platform'
import { t } from './i18n.js'
import { memo } from './react-compat.js'

const CHAT_SKELETON_ROWS = Object.freeze([
  Object.freeze({ side: 'user', compact: true, lines: Object.freeze(['82%']) }),
  Object.freeze({ side: 'assistant', compact: false, lines: Object.freeze(['94%', '80%', '58%']) }),
  Object.freeze({ side: 'user', compact: false, lines: Object.freeze(['90%', '64%']) }),
  Object.freeze({ side: 'assistant', compact: true, lines: Object.freeze(['86%', '52%']) }),
])

const PANEL_SKELETON_LINES = Object.freeze(['88%', '72%', '94%', '60%'])

function delayStyle(delayMs) {
  return delayMs > 0 ? { '--gb-lt-delay': `${delayMs}ms` } : undefined
}

/**
 * Unified page & view loading transition component.
 * Variants:
 * - 'boot': full-page or contained workspace startup transition with brand mark & progress bar
 * - 'chat': conversation transcript skeleton transition (keeps .gb-sv-status hook)
 * - 'panel': panel / modal / Suspense lazy-chunk transition card
 * - 'inline': compact inline pill spinner for pagination and form checks
 */
export const PageLoadingTransition = memo(function PageLoadingTransition({
  variant = 'panel',
  title = 'Godbot',
  label,
  iconSrc = webIconUrl,
  contained = false,
  overlay = false,
  delayMs = 0,
  className = '',
  actions = null,
}) {
  const statusText = label ?? t('Loading…')
  const style = delayStyle(delayMs)

  if (variant === 'boot') {
    return h('div', {
      className: `gb-lt-boot ${className}`.trim(),
      'data-loading-transition': 'boot',
      'data-contained': contained ? '' : undefined,
      role: 'status',
      'aria-live': 'polite',
      'aria-busy': 'true',
    },
    h('div', { className: 'gb-lt-boot-card', style },
      h('div', { className: 'gb-lt-emblem', 'aria-hidden': true },
        h('span', { className: 'gb-lt-emblem-ring' }),
        iconSrc ? h('img', { className: 'gb-lt-emblem-icon', src: iconSrc, width: 40, height: 40, alt: '' }) : null),
      title ? h('p', { className: 'gb-lt-boot-title' }, title) : null,
      h('p', { className: 'gb-lt-boot-label' }, statusText),
      h('div', { className: 'gb-lt-progress', 'aria-hidden': true },
        h('span', { className: 'gb-lt-progress-bar' })),
      actions ? h('div', { className: 'gb-lt-actions' }, actions) : null))
  }

  if (variant === 'chat') {
    return h('div', {
      className: `gb-sv-status gb-lt-chat ${className}`.trim(),
      'data-loading-transition': 'chat',
      role: 'status',
      'aria-live': 'polite',
      'aria-busy': 'true',
      style,
    },
    h('div', { className: 'gb-lt-pill' },
      h('span', { className: 'gb-lt-spinner', 'aria-hidden': true }),
      h('span', null, statusText)),
    h('div', { className: 'gb-lt-chat-rows', 'aria-hidden': true },
      CHAT_SKELETON_ROWS.map((row, rowIndex) => h('div', {
        key: rowIndex,
        className: 'gb-lt-chat-row',
        'data-side': row.side,
        'data-compact': row.compact ? '' : undefined,
      },
      row.side === 'assistant' ? h('span', { className: 'gb-lt-avatar gb-lt-skel' }) : null,
      h('div', { className: 'gb-lt-bubble' },
        row.lines.map((width, lineIndex) => h('span', {
          key: lineIndex,
          className: 'gb-lt-skel',
          style: { width },
        })))))))
  }

  if (variant === 'inline') {
    return h('span', {
      className: `gb-lt-inline ${className}`.trim(),
      'data-loading-transition': 'inline',
      role: 'status',
      'aria-live': 'polite',
      'aria-busy': 'true',
      style,
    },
    h('span', { className: 'gb-lt-spinner', 'aria-hidden': true }),
    h('span', null, statusText))
  }

  return h('div', {
    className: `gb-lt-panel ${className}`.trim(),
    'data-loading-transition': 'panel',
    'data-overlay': overlay ? '' : undefined,
    role: 'status',
    'aria-live': 'polite',
    'aria-busy': 'true',
    style,
  },
  h('div', { className: 'gb-lt-panel-card' },
    h('div', { className: 'gb-lt-panel-head' },
      h('span', { className: 'gb-lt-spinner', 'aria-hidden': true }),
      h('span', null, statusText)),
    h('div', { className: 'gb-lt-panel-lines', 'aria-hidden': true },
      PANEL_SKELETON_LINES.map((width, index) => h('span', {
        key: index,
        className: index === 0 ? 'gb-lt-skel gb-lt-skel-lg' : 'gb-lt-skel',
        style: { width },
      }))),
    actions ? h('div', { className: 'gb-lt-actions' }, actions) : null))
})
