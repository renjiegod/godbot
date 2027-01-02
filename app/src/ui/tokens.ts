import { createContext, useContext } from 'react'
import { Platform } from 'react-native'
import { allThemes } from '../../godbot/client/team-ui/themes.js'
import { ACCENT_INKS, INKS, luminance } from '../../godbot/client/team-ui/inks.js'

// The phone palette derives from the same eight theme colors as the desktop team
// UI (Godbot's src/client/team-ui/themes.js), through allThemes() so custom themes follow too.

export interface ThemeMode {
  bg: string; sidebar: string; bubble: string; card: string
  text: string; user: string; userText: string; accent: string
}

const DARK_INK = '#141414'
const accentInk = (accent: string) =>
  (luminance(accent) + 0.05) ** 2 > 1.05 * (luminance(DARK_INK) + 0.05) ? DARK_INK : '#ffffff'
const channels = (hex: string) => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16))
export const rgba = (hex: string, alpha: number) =>
  `rgba(${channels(hex).join(',')},${alpha})`
const mix = (base: string, tint: string, weight: number) => {
  const color = channels(tint)
  return `rgb(${channels(base).map((channel, i) => Math.round(channel * (1 - weight) + color[i] * weight)).join(',')})`
}

const inks = INKS as Record<string, string[]>

// A preset accent is saved as its light value; in dark mode it takes the preset's dark
// value, like Bot names. A custom accent is the same in both modes.
const darkAccent = (accent: string): string => {
  const ink = ACCENT_INKS.find(id => inks[id][0] === accent)
  return ink === undefined ? accent : inks[ink][1]
}

export interface Palette {
  ink: string; ink2: string; ink3: string
  bubble: string; sidebar: string; main: string; card: string
  line: string; line2: string; lineWeak: string
  hover: string; active: string
  accent: string; accentInk: string
  user: string; userInk: string; conversationUser: string
  tagBg: string; tagInk: string
  knob: string
  btnTonal: string; btnTonalActive: string; btnBorder: string; dockBg: string; dangerSoft: string
  danger: string; green: string; star: string
}

export function palette(dark: boolean, themeId?: string, accent?: string): Palette {
  const themes = allThemes() as Record<string, { label: string; light: ThemeMode; dark: ThemeMode }>
  const resolvedId = themes[themeId ?? ''] ? (themeId ?? '') : 'deepseek'
  const theme = themes[resolvedId]
  const isWorkspace = resolvedId === 'deepseek'
  const mode = dark ? theme.dark : theme.light
  const use = accent === undefined ? mode.accent : dark ? darkAccent(accent) : accent
  const danger = dark ? '#ff8e97' : '#c6283d'
  const green = dark ? '#58c9ad' : '#12856d'
  const star = dark ? '#f0bd6d' : '#c77d0a'
  return {
    ink: mode.text,
    ink2: isWorkspace ? (dark ? '#b0c2d1' : '#506377') : rgba(mode.text, dark ? 0.72 : 0.66),
    ink3: isWorkspace ? (dark ? '#90a5b7' : '#64768a') : rgba(mode.text, dark ? 0.52 : 0.46),
    bubble: mode.bubble, sidebar: mode.sidebar, main: mode.bg, card: mode.card,
    line: isWorkspace ? (dark ? 'rgba(182,209,228,0.14)' : 'rgba(35,62,84,0.12)') : rgba(mode.text, dark ? 0.11 : 0.09),
    line2: isWorkspace ? (dark ? 'rgba(182,209,228,0.25)' : 'rgba(35,62,84,0.22)') : rgba(mode.text, dark ? 0.2 : 0.16),
    lineWeak: isWorkspace ? (dark ? 'rgba(182,209,228,0.09)' : 'rgba(35,62,84,0.08)') : rgba(mode.text, 0.08),
    hover: isWorkspace ? (dark ? 'rgba(160,208,222,0.09)' : 'rgba(26,78,101,0.065)') : (dark ? 'rgba(160,160,160,.12)' : 'rgba(119,119,119,.08)'),
    active: isWorkspace ? (dark ? '#253e4d' : '#dbe8ed') : (dark ? 'rgba(160,160,160,.2)' : 'rgba(119,119,119,.16)'),
    accent: use, accentInk: accentInk(use),
    user: mode.user, userInk: mode.userText, conversationUser: mix(mode.card, use, dark ? 0.15 : 0.115),
    tagBg: isWorkspace ? (dark ? '#253949' : '#e3ebef') : rgba(mode.text, dark ? 0.1 : 0.06),
    tagInk: isWorkspace ? (dark ? '#c2d5df' : '#4c6374') : rgba(mode.text, 0.62),
    knob: '#ffffff',
    btnTonal: rgba(mode.text, dark ? 0.08 : 0.05),
    btnTonalActive: rgba(mode.text, dark ? 0.14 : 0.1),
    btnBorder: isWorkspace ? (dark ? 'rgba(182,209,228,0.16)' : 'rgba(35,62,84,0.13)') : rgba(mode.text, dark ? 0.13 : 0.1),
    dockBg: rgba(mode.text, dark ? 0.055 : 0.038),
    dangerSoft: rgba(danger, dark ? 0.18 : 0.1),
    danger, green, star,
  }
}

export function themeLabel(themeId?: string): string {
  const themes = allThemes() as Record<string, { label: string }>
  return themes[themeId ?? '']?.label ?? themes.deepseek.label
}

// A Bot's color, resolved the way names and marks do on the desktop: a named ink has
// a light and a dark value, a #rrggbb color is used as is.
export function inkColor(color: string | undefined, dark: boolean): string {
  if (color !== undefined && inks[color] !== undefined) return inks[color][dark ? 1 : 0]
  if (color !== undefined && /^#[0-9a-f]{6}$/i.test(color)) return color
  return inks.gray[dark ? 1 : 0]
}

// The 9.1 springs as Reanimated configs: stiffness = w^2, damping = 2*zeta*w, mass 1.
export const springOf = (w: number, z: number) => ({ mass: 1, stiffness: w * w, damping: 2 * z * w })
export const SPRING_SHAPE = springOf(20, 0.78)
export const SPRING_TAP = springOf(30, 0.8)
export const SPRING_LIST = springOf(22, 0.8)
export const SPRING_STRETCH = springOf(18, 0.56)
export const SPRING_POP = springOf(22, 0.49)

// Phone type scale: settled sizes for touch, weights only 400/500/600.
export const type = {
  rowName: { fontSize: 16, lineHeight: 22, fontWeight: '400' as const },
  rowPreview: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
  bubble: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  headerTitle: { fontSize: 17, lineHeight: 24, fontWeight: '600' as const },
  largeTitle: { fontSize: 28, lineHeight: 34, fontWeight: '600' as const },
  settingsRow: { fontSize: 16, lineHeight: 22, fontWeight: '400' as const },
  small: { fontSize: 13, lineHeight: 18, fontWeight: '400' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
}

export const radius = { tag: 4, item: 6, input: 8, row: 10, buttonSm: 10, card: 12, button: 12, option: 12, dialog: 16, bubble: 18, composer: 22, composerLong: 18, pill: 999 }

// Shadow levels 0-4 from the standard, mapped to iOS shadow + subtle Android elevation.
export const shadow = (level: 0 | 1 | 2 | 3 | 4, color = '#000') => {
  const android = Platform.OS === 'android'
  return [
    {},
    { shadowColor: android ? 'rgba(0,0,0,0.28)' : color, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8, shadowOpacity: 0.06, elevation: 1 },
    { shadowColor: android ? 'rgba(0,0,0,0.35)' : color, shadowOffset: { width: 0, height: 10 }, shadowRadius: 20, shadowOpacity: 0.1, elevation: 4 },
    { shadowColor: android ? 'rgba(0,0,0,0.4)' : color, shadowOffset: { width: 0, height: 8 }, shadowRadius: 28, shadowOpacity: 0.14, elevation: 8 },
    { shadowColor: android ? 'rgba(0,0,0,0.5)' : color, shadowOffset: { width: 0, height: 24 }, shadowRadius: 80, shadowOpacity: 0.24, elevation: 14 },
  ][level]
}

export const MONO = 'monospace'

export interface Theme { dark: boolean; p: Palette }
export const ThemeContext = createContext<Theme>({ dark: false, p: palette(false) })
export const useTheme = () => useContext(ThemeContext)
