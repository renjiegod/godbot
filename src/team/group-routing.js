import { useEffect, useRef, useState } from 'react'
import { mentionSpans } from './mentions.js'
import { routeLabels } from '../shared/group-route-labels.js'

export { routeLabels }

export const ROOM_MODES = [
  ['smart', 'Smart routing', 'Replies and follow-ups stay with the original Bot. A model can choose one or more members for other messages. If unsure, it asks the admin.'],
  ['admin', 'Admin leads', 'The admin answers plain messages and can assign tasks to members.'],
  ['everyone', 'Everyone', 'Every member answers in turn, admin first.'],
  ['mentions', 'Mentions only', 'Messages without recipients stay in the group without starting a Bot.'],
]

export function roomMode(room, hasAdmin) {
  if (room?.mode === 'mentions' || (!hasAdmin && room?.mode === 'smart')) return 'mentions'
  return hasAdmin ? room?.mode ?? 'admin' : 'everyone'
}

export const roomModes = room => ROOM_MODES.filter(([id]) => room?.routingVersion === 1 || id === 'admin' || id === 'everyone')

// Local estimates never send keystrokes to a model. The user can ask the host
// to resolve a particular draft, then accept that exact set or edit it.
export function estimateGroupRoute(room, members, text) {
  const all = members.map(m => m.id)
  const spans = mentionSpans(text.replace(/^\s*>[^\n]*/gm, ''), members)
  if (spans.some(s => s.all)) return { ids: all, reason: 'all' }
  const ids = [...new Set(spans.map(s => s.bot?.id).filter(Boolean))]
  if (ids.length) return { ids, reason: 'mention' }
  switch (roomMode(room, all.includes(room.admin))) {
    case 'smart': return { ids: [], reason: 'pending' }
    case 'admin': return { ids: [room.admin], reason: 'admin' }
    case 'mentions': return { ids: [], reason: 'mentions' }
    default: return { ids: all, reason: 'everyone' }
  }
}

export function routeCaption(route, members, t) {
  if (!route) return ''
  if (route.reason === 'pending') return t('Smart routing')
  if (route.reason === 'everyone' || route.reason === 'all') return t(routeLabels[route.reason])
  if (!route.ids?.length) return t('Record only')
  return route.ids.map(id => members.find(m => m.id === id)?.name ?? t('Former member')).join(' · ')
}

export function useGroupRecipients(room, members, text, call, t) {
  const enabled = room?.routingVersion === 1 && Boolean(call)
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState()
  const [pending, setPending] = useState('')
  const [failure, setFailure] = useState('')
  // A confirmed selection is bound to the group and member IDs. Changes
  // to the roster or policy must never turn it into an automatic broadcast.
  const scope = enabled ? room.id : ''
  const key = enabled ? JSON.stringify([scope, text]) : ''
  const generation = useRef(0)
  useEffect(() => {
    generation.current++
    setPending('')
    setFailure('')
    setChoice(old => old?.scope === scope && !old.preview ? old : undefined)
    return () => { generation.current++ }
  }, [key])
  useEffect(() => { setOpen(false) }, [scope])
  const reset = () => {
    generation.current++
    setChoice(undefined)
    setPending('')
    setFailure('')
  }
  const select = ids => {
    reset()
    setChoice({ scope, route: { ids, reason: 'manual' } })
  }
  const preview = async () => {
    const token = ++generation.current
    setPending(key)
    setFailure('')
    try {
      const route = await call('group-route-preview', { roomId: room.id, text, decide: true })
      if (!Array.isArray(route?.ids) || route.ids.some(id => !members.some(m => m.id === id))) throw Error(t('Group membership changed. Choose recipients again.'))
      if (token === generation.current) setChoice({ scope, preview: key, route })
    } catch (error) {
      if (token === generation.current) setFailure(error?.message || t('Could not preview recipients.'))
    } finally {
      if (token === generation.current) setPending('')
    }
  }
  const selected = choice?.scope === scope && (!choice.preview || choice.preview === key) ? choice.route : undefined
  const route = selected ?? (enabled ? estimateGroupRoute(room, members, text) : { ids: [], reason: '' })
  const valid = id => members.some(m => m.id === id)
  const invalid = selected?.ids.some(id => !valid(id)) ?? false
  const toggle = id => select((route.ids.includes(id) ? route.ids.filter(item => item !== id) : [...route.ids, id]).filter(valid))
  const clear = () => { reset(); setOpen(false) }
  return { enabled, open, setOpen, caption: routeCaption(route, members, t), route, selected: selected?.ids,
    busy: !!pending && pending === key, invalid, failure: invalid ? t('Group membership changed. Choose recipients again.') : failure,
    toggle, select, preview, reset, clear }
}
