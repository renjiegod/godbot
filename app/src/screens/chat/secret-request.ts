import { t } from '../../ui/i18n.ts'

// The team link may already have translated the refusal. Only display fixed
// messages here, since an arbitrary error could include the submitted value.
const knownRefusals = [
  'The local vault key is missing. For an older macOS vault, stop Godbot on that Mac, run godbot migrate vault-key, then start Godbot and retry.',
  'The vault is locked. Unlock it on the host and retry.',
  'The vault could not be read. Check the vault and its key on the host before retrying.',
  'Could not save the key in the vault',
  'A key must have 4 to 16384 characters without NUL.',
  'This request is gone',
  'This request was already answered',
]

export function secretRequestError(failure: unknown): string {
  const { code, message } = (failure ?? {}) as { code?: unknown; message?: unknown }
  if (code === 'unlock/canceled') return ''
  if (code === 'unlock/unavailable') return t('Set a screen lock on this phone to do this')
  if (code === 'bot/refused') {
    for (const key of knownRefusals) {
      const translated = t(key)
      if (message === key || message === translated) return translated
    }
  }
  return t('Could not confirm the result. Refresh and retry if the request is still open.')
}
