import { useCallback, useEffect, useLayoutEffect, useMemo } from 'react'
import { createSource } from '../../../src/client/team-ui/sources.js'
import { sharedMap, toggleReaction } from '../../../src/client/team-ui/shared-map.js'
import { STORAGE } from '../../../src/client/team-ui/storage.js'
import { teamActions } from '../../../src/client/team-ui/team-actions.js'
import { createStoreHook } from './cordis-shim.js'

const noWork = Object.freeze({})

// The paired host has its own stores. An action from that workspace must never
// fall through to a local team endpoint or change the local conversation's draft.
export function useWorkbenchSession(peerId, roster, call, refresh, phoneWorkspace = false) {
  const stores = useMemo(() => {
    const reactionStore = sharedMap(`${STORAGE.reactions}:workbench:${peerId}`)
    const ui = createSource({ reactions: reactionStore.read(), quote: null })
    const rosterStore = createSource(roster)
    const workStore = createSource(roster.work ?? noWork)
    const cards = createSource({})
    const heldCards = createSource({})
    return {
      ui, rosterStore, workStore, cards, heldCards, reactionStore,
      useUi: createStoreHook(ui),
      hooks: {
        workStore,
        useRoster: createStoreHook(rosterStore),
        useWork: createStoreHook(workStore),
        useCards: createStoreHook(cards),
        useHeldCards: createStoreHook(heldCards),
      },
    }
  }, [peerId])

  useLayoutEffect(() => {
    stores.rosterStore.set(roster)
    stores.workStore.set(roster.work ?? noWork)
  }, [stores, roster])
  useEffect(() => {
    const { ui, reactionStore } = stores
    const sync = event => {
      if (event.key === null || event.key === reactionStore.key) {
        ui.set(state => ({ ...state, reactions: reactionStore.read(state.reactions) }))
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [stores])

  const after = useCallback(async request => {
    const result = await request
    refresh()
    return result
  }, [refresh])

  const actions = useMemo(() => {
    const { ui, rosterStore, cards, heldCards, reactionStore } = stores
    const team = teamActions({
      call, after, roster: rosterStore, ui, cards, heldCards,
      partFor: id => id,
    })
    return {
      ...(phoneWorkspace ? {
        controlBotGoal: team.controlBotGoal,
        composeBotGoal: team.composeBotGoal,
        closeBotGoalCompose: team.closeBotGoalCompose,
        askSide: team.askSide,
        cancelSide: team.cancelSide,
      } : {}),
      agentModels: team.agentModels,
      efforts: team.efforts,
      refreshModels: refresh,
      updateBot: team.updateBot,
      newPart: team.newPart,
      stopChat: team.stopChat,
      stopRoomWork: team.stopRoomWork,
      quote: team.quote,
      clearQuote: team.clearQuote,
      toggleReaction(key, index, emoji) {
        const reactions = reactionStore.update(saved => toggleReaction(saved, key, index, emoji), ui.getSnapshot().reactions)
        ui.set(state => ({ ...state, reactions }))
      },
      answerQuestion: team.answerQuestion,
      dismissQuestion: team.dismissQuestion,
      answerView: team.answerView,
      dismissView: team.dismissView,
      secretSet: team.secretSet,
      secretAllow: team.secretAllow,
      secretCancel: team.secretCancel,
      fileText: file => call('file-text', {
        sessionId: file.sessionId,
        attachmentId: file.attachmentId,
      }).catch(() => undefined),
      answerApproval(id, choice) {
        const approval = stores.workStore.getSnapshot().approvals?.find(row => row.id === id)
        if (!approval?.sessionId) return Promise.reject(new Error('This approval is no longer available.'))
        return after(call('approval-answer', { id, choice, sessionId: approval.sessionId }))
      },
      noteCards: team.noteCards,
      noteHeldCard: team.noteHeldCard,
      reportError: team.reportError,
      dismissToast: team.dismissToast,
    }
  }, [stores, call, after, refresh, phoneWorkspace])

  return { actions, hooks: stores.hooks, rosterStore: stores.rosterStore, useUi: stores.useUi }
}
