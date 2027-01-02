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
  const root = document.documentElement
  root.removeAttribute('data-gb-boot-theme')
  const resolved = pref === 'system'
    ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : pref
  const wantDark = resolved === 'dark'
  const wasDark = document.body.hasAttribute('data-ds-dark-theme')
  const switching = wasDark !== wantDark
  if (switching) root.setAttribute('data-gb-theme-switching', '')
  if (wantDark) {
    document.body.setAttribute('data-ds-dark-theme', '')
    root.style.colorScheme = 'dark'
  } else {
    document.body.removeAttribute('data-ds-dark-theme')
    root.style.colorScheme = 'light'
  }
  if (switching) {
    const clear = () => root.removeAttribute('data-gb-theme-switching')
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(clear))
    } else {
      setTimeout(clear, 0)
    }
  }
}
