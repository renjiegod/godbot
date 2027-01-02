import type { ReactNode } from 'react'
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { IconButton } from './buttons.tsx'
import { CloseIcon, SearchIcon } from './icons.tsx'
import { t } from './i18n.ts'
import { radius, rgba, type as font, useTheme, type Palette } from './tokens.ts'

// The phone directory and the computer team drawer have different actions
// and sources of truth, but share the same navigation and roster layout.
export function WorkbenchHeader({ subtitle, children }: { subtitle?: string; children: ReactNode }) {
  const { p } = useTheme()
  const insets = useSafeAreaInsets()
  return <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
    <View style={styles.brand}>
      <Image source={require('../../assets/favicon.png')} style={{ width: 22, height: 22 }} />
      <View style={roster.body}>
        <Text style={{ color: p.ink, fontSize: 16, fontWeight: '600' }} numberOfLines={1}>Godbot</Text>
        {subtitle && <Text accessibilityRole="header" style={[font.caption, { color: p.ink2 }]}>{subtitle}</Text>}
      </View>
    </View>
    {children}
  </View>
}

export function WorkbenchSearch({ value, onChangeText, placeholder }: {
  value: string; onChangeText: (next: string) => void; placeholder: string
}) {
  const { p } = useTheme()
  return <View style={[styles.search, { backgroundColor: p.btnTonal, borderColor: p.btnBorder }]}>
    <SearchIcon size={15} color={p.ink2} />
    <TextInput value={value} onChangeText={onChangeText} accessibilityLabel={placeholder} placeholder={placeholder}
      placeholderTextColor={p.ink2} autoFocus autoCapitalize="none" autoCorrect={false} returnKeyType="search"
      style={{ flex: 1, minWidth: 0, fontSize: 15, paddingVertical: 4, color: p.ink }} />
    {!!value && <IconButton label={t('Clear search')} size="sm" variant="ghost" onPress={() => onChangeText('')}>
      <CloseIcon size={16} color={p.ink2} />
    </IconButton>}
  </View>
}

export function WorkbenchDock({ children }: { children: ReactNode }) {
  const { p } = useTheme()
  return <View style={[styles.dock, { backgroundColor: p.dockBg, borderColor: p.btnBorder }]}>{children}</View>
}

export function DockButton({ label, onPress, children, showLabel }: {
  label: string; onPress: () => void; children: ReactNode; showLabel?: boolean
}) {
  const { p } = useTheme()
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    style={({ pressed }) => [styles.tool, { backgroundColor: pressed ? p.btnTonalActive : p.btnTonal, borderColor: p.btnBorder },
      pressed && styles.pressed]}>
    {children}
    {showLabel && <Text style={[font.small, { color: p.ink, flexShrink: 1, textAlign: 'center' }]} numberOfLines={2}>{label}</Text>}
  </Pressable>
}

export function WorkbenchFooter({ children, end }: { children: ReactNode; end: ReactNode }) {
  const { p } = useTheme()
  const insets = useSafeAreaInsets()
  return <View style={[styles.foot, { paddingBottom: insets.bottom + 8 }]}>
    <View style={[styles.hostCard, { backgroundColor: p.btnTonal, borderColor: p.btnBorder }]}>{children}</View>
    {end}
  </View>
}

export function selectedTile(p: Palette, dark: boolean) {
  return { backgroundColor: rgba(p.accent, dark ? 0.16 : 0.1), borderColor: rgba(p.accent, dark ? 0.36 : 0.28) }
}

export function selectedRow(p: Palette, dark: boolean, pressed = false) {
  return {
    backgroundColor: rgba(p.accent, dark ? (pressed ? 0.22 : 0.15) : pressed ? 0.14 : 0.09),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: rgba(p.accent, dark ? 0.32 : 0.22),
  }
}

export const roster = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingVertical: 5, paddingHorizontal: 8, marginHorizontal: 10, borderRadius: radius.row },
  body: { flex: 1, minWidth: 0 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  engine: { flexShrink: 0, maxWidth: '40%', borderRadius: radius.tag, paddingHorizontal: 4, fontSize: 10, lineHeight: 15 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', minHeight: 44, marginTop: 3, paddingHorizontal: 10 },
  sectionToggle: { flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 44, paddingLeft: 6, paddingRight: 4, gap: 5, borderRadius: radius.row },
  sectionMark: { width: 3, height: 13, borderRadius: 2 },
  hostRow: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, paddingVertical: 6 },
  hostDot: { width: 7, height: 7, borderRadius: 4 },
})

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingBottom: 6 },
  brand: { flex: 1, flexDirection: 'row', alignItems: 'center', minWidth: 0, gap: 6 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 10, marginBottom: 8, borderRadius: radius.buttonSm, borderWidth: StyleSheet.hairlineWidth, paddingLeft: 10, paddingRight: 2, minHeight: 40 },
  dock: { flexDirection: 'row', alignItems: 'stretch', marginHorizontal: 10, marginTop: 6, gap: 6, padding: 5, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth },
  tool: { flex: 1, minHeight: 38, flexDirection: 'row', paddingHorizontal: 4, gap: 6, borderRadius: radius.buttonSm, borderWidth: StyleSheet.hairlineWidth, alignItems: 'center', justifyContent: 'center' },
  pressed: { transform: [{ scale: 0.97 }] },
  foot: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, paddingTop: 8 },
  hostCard: { flex: 1, minWidth: 0, overflow: 'hidden', borderRadius: radius.button, borderWidth: StyleSheet.hairlineWidth },
})
