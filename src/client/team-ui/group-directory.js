import { createElement as h, useEffect, useState } from 'react'
import { t } from './i18n.js'
import { remoteMember } from './sources.js'

// Only a host-issued address can be submitted as a remote member. A bare Bot
// id could refer to another Bot on this device.
function validTarget(machine, bot) {
  if (!bot?.id || typeof bot.name !== 'string' || !bot.name.trim() || typeof bot.target !== 'string') return false
  const parts = /^godbot:\/\/bot\/([^/\s?#]+)\/([^/\s?#]+)$/u.exec(bot.target)
  try { return parts && parts[1] === machine.id && decodeURIComponent(parts[2]) === bot.id }
  catch { return false }
}

export function groupDirectory(data) {
  const machines = Array.isArray(data?.machines) ? data.machines.filter(m => typeof m?.id === 'string' && m.id && typeof m.name === 'string') : []
  const bots = []
  const notes = []
  if (data?.error || !Array.isArray(data?.machines)) notes.push(t('Remote Bots unavailable'))
  else if (!machines.length) notes.push(t('No remote workbenches yet.'))
  const seen = new Set()
  for (const machine of machines) {
    const same = machines.filter(other => other.id !== machine.id && other.name === machine.name)
    const suffix = machine.id.slice(-6)
    const extra = same.some(other => other.id.endsWith(suffix)) ? machine.id : suffix
    const label = machine.name && (same.length || machine.name === data.machineName)
      ? machine.name + ' · ' + extra : machine.name || machine.id
    const entries = !machine.error && Array.isArray(machine.bots) ? machine.bots.filter(bot => validTarget(machine, bot)) : []
    if (!entries.length) {
      const unavailable = /\boffline\b/i.test(machine.error ?? '') ? t('Offline') : t('Bots unavailable')
      notes.push(label + ' · ' + (machine.error || machine.bots?.length ? unavailable : t('No Bots on this machine')))
    }
    for (const bot of entries) {
      if (seen.has(bot.target)) continue
      seen.add(bot.target)
      const duplicate = entries.some(other => other.id !== bot.id && other.name === bot.name)
      const name = [bot.name, ...(duplicate ? [bot.sectionName || t('Ungrouped')] : []), label].join(' · ')
      bots.push({ id: bot.target, name, machineId: machine.id, machineName: label, botName: bot.name })
    }
  }
  return { bots, notes }
}

// A directory is for adding members only. Already joined Bots remain visible
// from room.remoteMembers even when their device is offline.
export function useGroupDirectory(read, active) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!active || !read) { setResult(null); return }
    const controller = new AbortController()
    read(controller.signal).then(data => {
      if (!controller.signal.aborted) setResult(groupDirectory(data))
    }).catch(error => {
      if (controller.signal.aborted) return
      const unsupported = error?.code === 'bot/not-found' || (error?.code === 'bot/unavailable' &&
        (error.message?.includes('bot-directory') || error.message === "Cross-machine bot messaging is available in a bot's own chat."))
      setResult({ bots: [], notes: [unsupported ? t('Update the host to add Bots from other devices.') : t('Remote Bots unavailable')] })
    })
    return () => controller.abort()
  }, [read, active])
  if (!read || !active) return { bots: [], notes: [] }
  return result ?? { bots: [], notes: [t('Searching…')] }
}

export function GroupDirectoryNote({ directory, members }) {
  const notes = directory.notes.slice()
  if (directory.bots.length) {
    const joined = members && directory.bots.every(bot => members.includes(bot.id))
    notes.unshift(joined ? t('All available remote Bots are already members.')
      : t('Remote Bots receive group text on their own devices and use their own permissions.'))
  }
  return notes.length ? h('div', { role: 'status', className: 'bt-set-hint bt-gs-directory' }, notes.join(' · ')) : null
}

// null means the user is still choosing. An explicit empty id tells the host
// not to appoint the first Main Bot in a group without an admin.
export function newGroup(admin, members, greet = true) {
  const ids = admin ? [admin, ...members] : members
  if (admin === null || remoteMember(admin) || ids.length < 2 || ids.length > 12 || new Set(ids).size !== ids.length) return null
  return { ids, options: admin ? { admin, ...(greet ? { greet: true } : {}) } : { admin: '', mode: 'everyone' } }
}
