// Modified for Godbot. See THIRD_PARTY_NOTICES.
import { hostText, t } from './i18n.js'
import { markNoted, noteClientError } from './diagnostics.js'

const ROUTE = 'api/godbot/team'
const STAGE_FILE_ROUTE = 'api/godbot/stage-file'
// Refusals carry a message meant for the user, who sees it where they acted.
const REFUSALS = new Set(['bot/refused', 'bot/invalid', 'bot/read-only', 'bot/not-found', 'bot/browser-off'])

export const call = async (endpoint, payload, signal, { quiet = false } = {}) => {
  let response
  try {
    // Document-relative so the Web UI keeps working under a mounted base path.
    response = await fetch(ROUTE, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ endpoint, payload: payload ?? null }),
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    if (!quiet) noteClientError(endpoint, Object.assign(new Error(`network error: ${error?.message ?? error}`), { code: 'NETWORK' }))
    // The browser's own text ("Failed to fetch", "Load failed") does not say what failed.
    throw markNoted(Object.assign(new Error(t('Could not reach Godbot. Check that it is still running.')), { code: 'NETWORK', cause: error }))
  }
  if (!response.ok) {
    const error = Object.assign(new Error(hostText(`HTTP ${response.status}`)), { code: `HTTP_${response.status}` })
    if (!quiet) noteClientError(endpoint, error)
    throw error
  }
  const result = await response.json()
  if (!result.ok) {
    const code = result.error?.code ?? 'bot/error'
    const message = hostText(result.error?.message ?? 'Request failed')
    const error = Object.assign(new Error(code === 'bot/internal' ? `${message} ${t('Settings → Feedback has the details.')}` : message), { code })
    if (!quiet && !REFUSALS.has(code)) {
      noteClientError(endpoint, Object.assign(new Error(result.error?.message ?? 'Request failed'), { code }))
      markNoted(error)
    }
    throw error
  }
  return result.value
}

export const stageFileStream = async (file, name = file?.name || 'file', signal) => {
  let response
  try {
    response = await fetch(`${STAGE_FILE_ROUTE}?name=${encodeURIComponent(name)}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/octet-stream' },
      body: file,
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    noteClientError('stage-file', Object.assign(new Error(`network error: ${error?.message ?? error}`), { code: 'NETWORK' }))
    throw markNoted(Object.assign(new Error(t('Could not reach Godbot. Check that it is still running.')), { code: 'NETWORK', cause: error }))
  }
  let result = null
  try { result = await response.json() } catch {}
  if (!response.ok || !result?.ok) {
    const code = result?.error?.code ?? `HTTP_${response.status}`
    const message = hostText(result?.error?.message ?? `HTTP ${response.status}`)
    const error = Object.assign(new Error(code === 'bot/internal' ? `${message} ${t('Settings → Feedback has the details.')}` : message), { code })
    if (!REFUSALS.has(code)) {
      noteClientError('stage-file', Object.assign(new Error(result?.error?.message ?? `HTTP ${response.status}`), { code }))
      markNoted(error)
    }
    throw error
  }
  return result.value
}
