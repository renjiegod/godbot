import { parseWorkspaceHash, workspaceChatHash, workspaceHash } from '../../../src/team/workspace-routes.js'
import { resolveSessionTarget } from './session-helpers.js'

const historyOptions = { fromHistory: true }

function sessionHash(roster, active) {
  const target = resolveSessionTarget(roster, active)
  if (!target) return null
  const owner = target.botId ?? target.roomId
  return owner ? workspaceChatHash(owner, target.sessionId) : workspaceChatHash(target.sessionId)
}

function restoreSession(ctx, roster, route) {
  const chat = route.chat ?? (route.legacySession ? { sessionId: route.legacySession } : null)
  if (!chat) return
  const owned = (index, id) => Object.hasOwn(index, id) ? index[id] : undefined
  const bot = owned(roster.byId, chat.sessionId)
  const room = owned(roster.roomsById, chat.sessionId)
  const owner = bot ?? room
  if (!owner && !owned(roster.agentOf, chat.sessionId)) return
  const activePart = owner?.sessionId ?? owner?.id ?? chat.sessionId
  const partOwner = owned(bot ? roster.byId : roster.roomsById, chat.partId)
  if (owner && chat.partId && chat.partId !== activePart && partOwner === owner) {
    ctx.sessions.setMainSession(owner.id)
    ctx.sessions.setViewedPart(owner.id, chat.partId)
  } else ctx.uiWorkspace.openSession(activePart)
}

// The browser owns saved locations. The team slots may arrive after authentication,
// so hold the latest location until the matching roster is ready.
export function createLocalNavigation(ctx, navigateHash) {
  let hash
  let pending
  let kick = () => {}
  let source
  let bound = false
  const roster = () => source?.hooks?.roster.getSnapshot()
  const target = () => ctx.sessions.activeTarget.getSnapshot()
  const navigate = (next, options) => {
    if (!bound || !next || next === hash) return
    hash = next
    pending = undefined
    navigateHash(next, options)
  }
  return {
    navigate,
    close: () => navigate(sessionHash(roster(), target()) ?? workspaceHash),
    receive(next) {
      if (next === hash) return
      hash = next
      pending = next
      kick()
    },
    bind() {
      bound = true
      let stopRoster
      let rosterStore
      let previousTarget = target()
      let queued = false
      let active = true
      const flush = () => {
        queued = false
        const snapshot = roster()
        if (!active || !snapshot?.ready) return
        const { actions } = source
        if (pending !== undefined) {
          const route = parseWorkspaceHash(pending)
          pending = undefined
          if (route.workBoard) actions.openWorkBoard(route.workBoard, historyOptions)
          else if (route.settings) actions.openSettings(route.settings.page, route.settings.id, historyOptions)
          else {
            actions.closeWorkBoard(historyOptions)
            actions.closeSettings(historyOptions)
            restoreSession(ctx, snapshot, route)
          }
          previousTarget = target()
          if (route.workBoard || route.settings) return
          const resolved = sessionHash(snapshot, previousTarget)
          if (resolved) navigate(resolved, { replace: true })
          return
        }
        const displayed = target()
        const state = source.hooks.ui.getSnapshot()
        if (state.workBoard || state.settings) {
          previousTarget = displayed
          return
        }
        const initial = hash === workspaceHash || hash === ''
        if (displayed !== previousTarget || initial) {
          previousTarget = displayed
          navigate(sessionHash(snapshot, displayed), { replace: initial })
        }
      }
      kick = () => {
        if (queued) return
        queued = true
        queueMicrotask(flush)
      }
      const connect = () => {
        source = ctx.slots.entries('sidebar.workspaces')[0]?.inject?.()
        const next = source?.hooks?.roster
        if (next !== rosterStore) {
          stopRoster?.()
          rosterStore = next
          stopRoster = next?.subscribe(kick)
        }
        kick()
      }
      const stopSlots = ctx.slots.subscribe('sidebar.workspaces', connect)
      const stopTarget = ctx.sessions.activeTarget.subscribe(kick)
      connect()
      return () => {
        active = false
        bound = false
        kick = () => {}
        stopTarget()
        stopSlots()
        stopRoster?.()
        source = undefined
      }
    },
  }
}
