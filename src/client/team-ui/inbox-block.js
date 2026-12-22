import { createElement as h, useState } from 'react'
import { t } from './i18n.js'

// This queue holds Bot exchanges, separate from the owner's editable prompts.
export function InboxBlockDock({ sessionId, useRoster, actions }) {
  const block = useRoster(value => value.inboxBlocks?.[sessionId])
  if (!block) return null
  return h(UnconfirmedMessage, { key: block.id + '/' + block.attemptToken, block, sessionId, actions })
}

function UnconfirmedMessage({ block, sessionId, actions }) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const { id, botId, attemptToken, sequence, waiting, failureCode, failureStatus } = block
  const stop = async () => {
    if (!window.confirm(t('This message may already have run. Stop waiting for this message only and allow later messages to proceed?') + '\n\n' + id)) return
    setBusy(true)
    setFailed(false)
    try {
      await actions.stopInboxHead({ botId, sessionId, id, attemptToken })
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }
  return h('div', { className: 'bt-inbox-block', role: 'status', style: {
    padding: '10px 14px', fontSize: '13px', lineHeight: 1.5, color: 'var(--bt-ink-2)', overflowWrap: 'anywhere',
  } },
  h('strong', null, t('Bot message #{sequence} has no confirmed receipt', { sequence })),
  failureCode && ' · ' + [failureCode, failureStatus].filter(Boolean).join(' '),
  h('div', null, t('No automatic resend. {count} more messages are waiting.', { count: waiting })),
  h('div', { style: { fontSize: '12px', userSelect: 'text' } }, id),
  attemptToken && h('button', { type: 'button', className: 'bt-soft', disabled: busy, onClick: stop, style: { marginTop: 6 } },
    t('Stop waiting for this message')),
  failed && h('div', { role: 'alert' }, t('Could not stop waiting. Check the latest delivery status.')))
}
