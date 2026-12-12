// Standalone Web defers non-zh/en locale packs into on-demand ESM chunks so
// initial startup does not download or parse ~1 MB of unused translations.
export const JA = {}
export const DSH_JA = {}
export const HOST_ERRORS_JA = []

export const KO = {}
export const DSH_KO = {}
export const HOST_ERRORS_KO = []

export const ES = {}
export const DSH_ES = {}
export const HOST_ERRORS_ES = []

export const FR = {}
export const DSH_FR = {}
export const HOST_ERRORS_FR = []

export const DE = {}
export const DSH_DE = {}
export const HOST_ERRORS_DE = []

const loaders = {
  ja: () => import('../../src/client/team-ui/locales/ja.js').then(m => ({ dict: m.JA, dsh: m.DSH_JA, hostErrors: m.HOST_ERRORS_JA })),
  ko: () => import('../../src/client/team-ui/locales/ko.js').then(m => ({ dict: m.KO, dsh: m.DSH_KO, hostErrors: m.HOST_ERRORS_KO })),
  es: () => import('../../src/client/team-ui/locales/es.js').then(m => ({ dict: m.ES, dsh: m.DSH_ES, hostErrors: m.HOST_ERRORS_ES })),
  fr: () => import('../../src/client/team-ui/locales/fr.js').then(m => ({ dict: m.FR, dsh: m.DSH_FR, hostErrors: m.HOST_ERRORS_FR })),
  de: () => import('../../src/client/team-ui/locales/de.js').then(m => ({ dict: m.DE, dsh: m.DSH_DE, hostErrors: m.HOST_ERRORS_DE })),
}

const loaded = new Map()

export function loadExtraLocale(lang) {
  const loader = loaders[lang]
  if (!loader) return Promise.resolve(null)
  let pending = loaded.get(lang)
  if (!pending) {
    pending = loader().catch(() => {
      loaded.delete(lang)
      return null
    })
    loaded.set(lang, pending)
  }
  return pending
}
