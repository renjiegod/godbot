import { useEffect, useMemo, useState } from 'react'
import { agentAvatar } from '../../../src/client/team-ui/agent-routes.js'
import { indexRoster } from '../../../src/client/team-ui/sources.js'

const inlinePhoto = /^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/]+=*$/u

async function matchingBuiltin(engine, ref) {
  const image = engine && agentAvatar(engine)?.image
  if (!image || !globalThis.crypto?.subtle) return null
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(image))
  const hash = Array.from(new Uint8Array(digest, 0, 8), byte => byte.toString(16).padStart(2, '0')).join('')
  return hash === ref ? image : null
}

// Peers send content references with state. Fetch each changed photo once; a state
// poll should never retransmit the team's images or show another peer's avatar.
export function useWorkbenchRoster(state, prefs, call, refresh) {
  const [photos, setPhotos] = useState(new Map())
  const refs = JSON.stringify((state?.bots ?? []).filter(bot => /^[a-f0-9]{16}$/u.test(bot.avatar?.imageRef))
    .map(bot => [bot.id, bot.avatar.imageRef, bot.engine]))
  useEffect(() => {
    const controller = new AbortController()
    const rows = JSON.parse(refs)
    const keys = new Set(rows.map(([, ref]) => ref))
    setPhotos(images => {
      if ([...images.keys()].every(ref => keys.has(ref))) return images
      return new Map([...images].filter(([ref]) => keys.has(ref)))
    })
    const pending = new Map(rows.filter(([, ref]) => !photos.has(ref)).map(row => [row[1], row]))
    const remaining = pending.values()
    async function load() {
      for (const [botId, ref, engine] of remaining) {
        if (controller.signal.aborted) break
        try {
          let image = await matchingBuiltin(engine, ref)
          if (!image) {
            const photo = await call('workbench-avatar', { botId, ref }, controller.signal)
            if (photo?.botId !== botId || photo.ref !== ref) continue
            image = photo.image?.length <= 160000 && inlinePhoto.test(photo.image) ? photo.image : null
          }
          if (!controller.signal.aborted) setPhotos(old => new Map(old).set(ref, image))
        } catch { /* A missing photo keeps its character. Refresh retries requests that failed. */ }
      }
    }
    void Promise.all([load(), load()])
    return () => controller.abort()
  }, [refs, refresh, call])

  return useMemo(() => {
    const bots = (state?.bots ?? []).map(bot => {
      const conversations = bot.conversations ?? []
      const image = photos.get(bot.avatar?.imageRef)
      return {
        ...bot, ...(image ? { avatar: { ...bot.avatar, image } } : {}),
        parts: conversations.flatMap(row => row.parts ?? []),
        openParts: conversations.filter(row => row.background).map(row => ({ sessionId: row.head, parts: row.parts ?? [] })),
        partOrder: conversations.toReversed().map(row => row.id || row.head),
      }
    })
    const rooms = (state?.rooms ?? []).map(room => ({ ...room, members: room.members ?? [] }))
    const roster = indexRoster({ ...state, prefs, bots, rooms, mainBotIds: state?.mainBotIds ?? (state?.mainBotId ? [state.mainBotId] : []) })
    return { ...roster, ready: Boolean(state) }
  }, [state, prefs, photos])
}
