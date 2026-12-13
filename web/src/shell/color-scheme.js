export const THEME_PREF_KEY = 'godbot.web.color-scheme.v1'

export function readColorSchemePref() {
  try {
    const val = localStorage.getItem(THEME_PREF_KEY)
    if (val === 'light' || val === 'dark' || val === 'system') return val
  } catch { /* ignore */ }
  return 'system'
}

export function applyColorScheme(pref) {
  if (typeof document === 'undefined' || !document.body) return
  document.documentElement.removeAttribute('data-gb-boot-theme')
  const resolved = pref === 'system'
    ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : pref
  if (resolved === 'dark') {
    document.body.setAttribute('data-ds-dark-theme', '')
    document.documentElement.style.colorScheme = 'dark'
  } else {
    document.body.removeAttribute('data-ds-dark-theme')
    document.documentElement.style.colorScheme = 'light'
  }
}
