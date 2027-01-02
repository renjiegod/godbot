import * as Haptics from 'expo-haptics'
import * as ImagePicker from 'expo-image-picker'
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Image, Keyboard, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { Bot, Room, TeamState } from '../../connection.ts'
import { ActionPanel } from '../../nav/sidebar-menu.tsx'
import { editMentionDraft, mentionBots, mentionWireText, missingBotDirectory, readBotDirectory, type BotDirectory, type SelectedMention } from '../../team/mention-directory.ts'
import { BotMentionOptions, HighlightedBotInput, useBotMentions } from '../../ui/bot-mentions.tsx'
import { t } from '../../ui/i18n.ts'
import { useGroupRecipients, routeLabels } from '../../../godbot/shared/group-routing.js'
import { ArrowUpIcon, ClockIcon, CloseIcon, GoalIcon, ImageIcon, PlusIcon, SkillIcon, StopIcon } from '../../ui/icons.tsx'
import { radius, shadow, type as typeScale, type Palette } from '../../ui/tokens.ts'
import { composerPlusActions, usesComposerToolbarRow } from './composer-toolbar.ts'
import { addReference, chatDraft, keepChatDraft, type ConversationChoice, type MentionRange } from './conversation-references.ts'
import { ReferenceChips, ReferenceEntry, ReferencePicker, type LoadReferences } from './reference-picker.tsx'
import {
  buildSlashSections,
  consumeSlashRange,
  keepSlashDraft,
  MAX_SLASH_SKILLS,
  missingSlashCatalog,
  parseSlashCatalog,
  slashDraft,
  slashQueryAt,
  slashSkillKey,
  type SlashCatalog,
  type SlashCatalogItem,
  type SlashOptionRow,
  type SlashOptionSection,
  type SlashWireCommand,
  type SlashWireSkill,
} from './slash-skills.ts'
import { CONVERSATION_INSET, CONVERSATION_WIDTH } from './layout.ts'
import type { ChatRoute, PhoneChat } from '../../team/phone-plan.ts'
import { usePhoneChat } from './phone-chat.tsx'
import { composerSendMode, type ChatSendMode, type ChatSendTarget } from './send-mode.ts'

// A photo ready to send: shown from `uri`, sent as base64 JPEG.
export interface Photo { uri: string; mediaType: string; data: string }

// Photos are made smaller on the phone before they go: the long side at most
// 2048 px as JPEG, which keeps one photo well under what the link carries in a
// message and is as much as the models look at.
const LONG_SIDE = 2048
async function prepare(asset: ImagePicker.ImagePickerAsset): Promise<Photo> {
  const long = Math.max(asset.width ?? 0, asset.height ?? 0)
  const resize = long > LONG_SIDE ? [{ resize: asset.width >= asset.height ? { width: LONG_SIDE } : { height: LONG_SIDE } }] : []
  const out = await manipulateAsync(asset.uri, resize, { compress: 0.82, format: SaveFormat.JPEG, base64: true })
  return { uri: out.uri, mediaType: 'image/jpeg', data: out.base64 ?? '' }
}

const SLASH_CACHE_TTL_MS = 30_000
const mobileSlashCache = new Map<string, { value: SlashCatalog; expires: number }>()

export type LoadSlashCatalog = (probe: boolean) => Promise<unknown>

function SlashChips({ skills, command, removeSkill, removeCommand, p }: {
  skills: SlashCatalogItem[]
  command: SlashCatalogItem | null
  removeSkill: (item: SlashCatalogItem) => void
  removeCommand: () => void
  p: Palette
}) {
  if (skills.length === 0 && !command) return null
  return (
    <ScrollView horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }} contentContainerStyle={styles.slashChips} accessibilityLabel={t('Skills')}>
      {command ? (
        <Pressable accessibilityRole="button" accessibilityLabel={t('Remove')} onPress={removeCommand}
          style={[styles.slashChip, { backgroundColor: p.conversationUser }]}>
          <Text numberOfLines={1} style={[typeScale.small, { color: p.accent, fontWeight: '600' }]}>/{command.name}</Text>
          <CloseIcon size={14} color={p.ink2} />
        </Pressable>
      ) : null}
      {skills.map(item => (
        <Pressable key={slashSkillKey(item)} accessibilityRole="button"
          accessibilityLabel={t('Remove {name}', { name: item.name })}
          onPress={() => removeSkill(item)} style={[styles.slashChip, { backgroundColor: p.conversationUser }]}>
          <SkillIcon size={14} color={p.accent} />
          <Text numberOfLines={1} style={[typeScale.small, { color: p.accent, fontWeight: '500' }]}>/{item.name}</Text>
          <CloseIcon size={14} color={p.ink2} />
        </Pressable>
      ))}
    </ScrollView>
  )
}

function SlashOptions({ sections, probing, emptyManual, choose, p }: {
  sections: SlashOptionSection[]
  probing: boolean
  emptyManual: boolean
  choose: (row: SlashOptionRow) => void
  p: Palette
}) {
  if (sections.length === 0 && !probing && !emptyManual) return null
  return (
    <ScrollView accessibilityLabel={t('Skills')} nestedScrollEnabled keyboardShouldPersistTaps="handled"
      style={[styles.slashList, { backgroundColor: p.card, borderColor: p.line2 }]}
      contentContainerStyle={styles.slashListContent}>
      {sections.map(section => (
        <View key={section.key}>
          <Text accessibilityRole="header" style={[typeScale.caption, styles.slashHeading, { color: p.ink2 }]}>
            {section.title}
          </Text>
          {section.rows.map(row => (
            <Pressable key={row.key} accessibilityRole="button"
              accessibilityLabel={[row.label, row.description].filter(Boolean).join(', ')}
              onPress={() => choose(row)}
              style={({ pressed }) => [styles.slashOption, pressed && { backgroundColor: p.conversationUser }]}>
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  {row.skill ? <SkillIcon size={15} color={p.accent} /> : null}
                  <Text numberOfLines={1} style={[typeScale.settingsRow, { color: p.ink, fontWeight: '500', flexShrink: 1 }]}>
                    {row.label}
                  </Text>
                  {row.badge ? (
                    <View style={[styles.slashBadge, { backgroundColor: p.hover }]}>
                      <Text numberOfLines={1} style={[typeScale.caption, { color: p.ink2 }]}>{row.badge}</Text>
                    </View>
                  ) : null}
                </View>
                {row.description ? (
                  <Text numberOfLines={1} style={[typeScale.small, { color: p.ink2 }]}>{row.description}</Text>
                ) : null}
              </View>
            </Pressable>
          ))}
        </View>
      ))}
      {probing ? (
        <Text accessibilityLiveRegion="polite" style={[typeScale.caption, styles.slashStatus, { color: p.ink2 }]}>
          {t('Loading Agent skills…')}
        </Text>
      ) : emptyManual && sections.length === 0 ? (
        <Text accessibilityLiveRegion="polite" style={[typeScale.caption, styles.slashStatus, { color: p.ink2 }]}>
          {t('No matching skills or commands')}
        </Text>
      ) : null}
    </ScrollView>
  )
}

export function Composer({ draftKey, groupQuote, onQuoted, routeCall, phoneChat, loadReferences, loadSlashCatalog, slashCacheKey, name, conversation, running, canStop, canAttach, bots, room, localName, sections, loadDirectory, sendTarget, toolbar, hasToolbarChips = false, onSetGoal, onOpenSchedules, onSend, onStop, p }: {
  draftKey: string; loadReferences?: LoadReferences
  loadSlashCatalog?: LoadSlashCatalog; slashCacheKey?: string
  name: string; conversation: boolean; running: boolean; canStop: boolean; canAttach: boolean
  bots: Bot[]; room?: Room; localName: string; sections: TeamState['sections']; loadDirectory?: () => Promise<unknown>
  groupQuote?: { text: string }; onQuoted?: (value: undefined) => void
  routeCall?: (endpoint: string, payload: Record<string, unknown>) => Promise<unknown>
  sendTarget?: ChatSendTarget
  phoneChat?: PhoneChat
  toolbar?: React.ReactNode
  hasToolbarChips?: boolean
  onSetGoal?: () => void
  onOpenSchedules?: () => void
  onSend: (
    text: string,
    photos: Photo[],
    references: ConversationChoice[],
    delivery?: ChatSendMode,
    route?: ChatRoute,
    groupRecipients?: string[],
    skills?: SlashWireSkill[],
    slashCommand?: SlashWireCommand,
  ) => Promise<void>
  onStop: () => void; p: Palette
}) {
  const phone = usePhoneChat(phoneChat, p)
  const [draft, setDraft] = useState(() => chatDraft(draftKey))
  useEffect(() => { keepChatDraft(draftKey, draft) }, [draftKey, draft])
  const [slashState, setSlashState] = useState(() => slashDraft(draftKey))
  useEffect(() => { keepSlashDraft(draftKey, slashState) }, [draftKey, slashState])
  const [slashCatalog, setSlashCatalog] = useState<SlashCatalog | null>(() => {
    const cached = slashCacheKey ? mobileSlashCache.get(slashCacheKey) : undefined
    return cached && cached.expires > Date.now() ? cached.value : null
  })
  const [slashProbing, setSlashProbing] = useState(false)
  const [manualSkillsOpen, setManualSkillsOpen] = useState(false)
  const [picker, setPicker] = useState<MentionRange | null>(null)
  useEffect(() => { if (!loadReferences) setPicker(null) }, [loadReferences])
  useEffect(() => {
    if (!loadSlashCatalog || !slashCacheKey || room) {
      setSlashCatalog(null)
      setSlashProbing(false)
      return
    }
    const cached = mobileSlashCache.get(slashCacheKey)
    if (cached && cached.expires > Date.now()) {
      setSlashCatalog(cached.value)
      if (!cached.value.probePending) {
        setSlashProbing(false)
        return
      }
    }
    let active = true
    const run = async () => {
      try {
        const fast = parseSlashCatalog(await loadSlashCatalog(false))
        if (!active) return
        mobileSlashCache.set(slashCacheKey, { value: fast, expires: Date.now() + SLASH_CACHE_TTL_MS })
        setSlashCatalog(fast)
        if (!fast.probePending) {
          setSlashProbing(false)
          return
        }
        setSlashProbing(true)
        const probed = parseSlashCatalog(await loadSlashCatalog(true))
        if (!active) return
        mobileSlashCache.set(slashCacheKey, { value: probed, expires: Date.now() + SLASH_CACHE_TTL_MS })
        setSlashCatalog(probed)
      } catch (failure) {
        if (!active) return
        if (missingSlashCatalog(failure)) setSlashCatalog(null)
      } finally {
        if (active) setSlashProbing(false)
      }
    }
    void run()
    return () => { active = false }
  }, [loadSlashCatalog, slashCacheKey, room])
  const text = draft.text
  const setText = (next: string, inserted?: SelectedMention) => setDraft(current => ({ ...editMentionDraft(current, next, inserted), references: current.references }))
  const inserted = useRef<typeof groupQuote>(undefined)
  useEffect(() => {
    if (!groupQuote || groupQuote === inserted.current) return
    inserted.current = groupQuote
    setDraft(current => ({ ...editMentionDraft(current, groupQuote.text + current.text), references: current.references }))
    onQuoted?.(undefined)
  }, [groupQuote, onQuoted])
  const [photos, setPhotos] = useState<Photo[]>([])
  const [preparing, setPreparing] = useState(false)
  const [pickError, setPickError] = useState<string | null>(null)
  const [focused, setFocused] = useState(false)
  const [plusOpen, setPlusOpen] = useState(false)
  const [directory, setDirectory] = useState<BotDirectory>()
  const [directoryStatus, setDirectoryStatus] = useState<'idle' | 'loading' | 'failed'>('idle')
  const read = useRef<{ request: () => Promise<unknown>; expires: number; value: Promise<BotDirectory> } | null>(null)
  const everyone = !!room && bots.length > 1
  const addresses = useMemo(() => {
    const options = mentionBots(bots, sections, localName, t('Ungrouped'), loadDirectory ? directory : undefined, room?.remoteMembers)
    return everyone ? [{ id: 'everyone', name: t('Call everyone'), label: 'all' }, ...options] : options
  }, [bots, sections, localName, directory, loadDirectory, everyone, room?.remoteMembers])
  const mentions = useBotMentions(text, setText, addresses, !focused)
  useEffect(() => {
    if (!mentions.searching || !loadDirectory) return
    let active = true
    if (!read.current || read.current.request !== loadDirectory || read.current.expires < Date.now()) {
      read.current = { request: loadDirectory, expires: Date.now() + 15_000, value: loadDirectory().then(readBotDirectory) }
      setDirectoryStatus('loading')
    }
    void read.current.value.then(value => {
      if (active) { setDirectory(value); setDirectoryStatus('idle') }
    }).catch((failure: unknown) => {
      if (!active) return
      setDirectory(undefined)
      setDirectoryStatus(missingBotDirectory(failure) ? 'idle' : 'failed')
    })
    return () => { active = false }
  }, [loadDirectory, mentions.searching])
  // Float above the home indicator (iOS) or the gesture bar (Android, drawn edge to
  // edge). The matching negative keyboardVerticalOffset in ChatView keeps the card
  // hugging the keyboard.
  const insets = useSafeAreaInsets()
  const bottom = Math.max(insets.bottom, 10)
  const selectedSkills = slashState.skills
  const selectedCommand = slashState.slashCommand
  const hasSlashPayload = selectedSkills.length > 0 || selectedCommand !== null
  const allowSlash = !room && !phone.busy
  const typedSlash = allowSlash && focused && !selectedCommand && mentions.selection.start === mentions.selection.end
    ? slashQueryAt(text, mentions.selection.start, Boolean(loadSlashCatalog))
    : null
  const slashSections = useMemo(() => {
    if (!allowSlash || selectedCommand || (!typedSlash && !manualSkillsOpen)) return []
    return buildSlashSections({
      query: typedSlash ? typedSlash.query : '',
      catalog: slashCatalog,
      selectedSkills,
      skillsOnly: manualSkillsOpen || Boolean(typedSlash?.skillsOnly),
      hasPhotos: photos.length > 0,
      hasReferences: draft.references.length > 0,
      canSetGoal: Boolean(onSetGoal),
      canSchedule: Boolean(onOpenSchedules),
      translate: t,
    })
  }, [allowSlash, selectedCommand, typedSlash, manualSkillsOpen, slashCatalog, selectedSkills, photos.length, draft.references.length, onSetGoal, onOpenSchedules])
  const chooseSlashRow = (row: SlashOptionRow) => {
    setPickError(null)
    setManualSkillsOpen(false)
    if (typedSlash) {
      setDraft(current => consumeSlashRange(current, typedSlash))
      mentions.placeCaret(typedSlash.start)
    }
    if (row.localAction === 'goal') {
      onSetGoal?.()
      return
    }
    if (row.localAction === 'schedules') {
      onOpenSchedules?.()
      return
    }
    if (row.slashCommand) {
      setSlashState({ skills: [], slashCommand: row.slashCommand })
      return
    }
    if (row.skill) {
      const pickedSkill = row.skill
      if (selectedSkills.length >= MAX_SLASH_SKILLS) {
        setPickError(t('A message can activate up to {count} skills.', { count: MAX_SLASH_SKILLS }))
        return
      }
      if (!selectedSkills.some(existing => slashSkillKey(existing) === slashSkillKey(pickedSkill))) {
        setSlashState(current => ({ ...current, skills: [...current.skills, pickedSkill] }))
      }
    }
  }
  const commandWithRefs = draft.references.length > 0 && (
    selectedCommand !== null || (selectedSkills.length === 0 && /^\/[\p{L}\p{N}_:-]+(?:\s|$)/u.test(text.trimStart()))
  )
  const commandWithPhotos = selectedCommand !== null && photos.length > 0
  const r = useGroupRecipients(room, bots, mentionWireText(draft).trim(), routeCall, t)
  const ready = !r.busy && !r.invalid && (text.trim() !== '' || photos.length > 0 || draft.references.length > 0 || hasSlashPayload) && !preparing && !commandWithRefs && !commandWithPhotos && !phone.busy
  const delivery = composerSendMode(sendTarget, text, photos.length > 0, hasSlashPayload)
  const showSendMode = ready && delivery !== undefined
  // The message shows in the chat at once; the composer is free for the next one.
  const send = (mode: ChatSendMode | undefined) => {
    if (!ready) return
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    const message = mentionWireText(draft).trim()
    const wireSkills: SlashWireSkill[] | undefined = selectedSkills.length > 0
      ? selectedSkills.map(item => ({ source: item.source as SlashWireSkill['source'], name: item.name }))
      : undefined
    const wireCommand: SlashWireCommand | undefined = selectedCommand
      ? { source: 'cli-command', name: selectedCommand.name }
      : undefined
    mentions.close()
    setManualSkillsOpen(false)
    const submit = async (route?: ChatRoute) => {
      const result = onSend(message, photos, draft.references, mode, route, r.selected, wireSkills, wireCommand)
      r.clear()
      // Keep the draft visible through confirmation. A cancelled plan must
      // leave both the message and any references in this chat.
      setDraft(current => current === draft ? { text: '', selections: [], references: [] } : current)
      setSlashState(current => current === slashState ? { skills: [], slashCommand: null } : current)
      setPhotos(current => current === photos ? [] : current)
      await result
    }
    if (phoneChat) {
      void phone.send(message, !!(photos.length || draft.references.length || hasSlashPayload), submit)
    } else void submit()
  }
  const pick = async () => {
    setPickError(null)
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, selectionLimit: 0, quality: 1, orderedSelection: true })
    if (result.canceled || result.assets.length === 0) return
    setPreparing(true)
    try {
      const ready = await Promise.all(result.assets.map(prepare))
      setPhotos(prev => [...prev, ...ready.filter(photo => photo.data !== '')])
    } catch (failure) {
      setPickError(failure instanceof Error ? failure.message : String(failure))
    } finally { setPreparing(false) }
  }
  const multi = text.includes('\n') || text.length > 80 || photos.length > 0 || hasSlashPayload
  const twoRow = usesComposerToolbarRow(conversation, hasToolbarChips)
  const canUseSkills = Boolean(!room && loadSlashCatalog && !selectedCommand)
  const plusItems = composerPlusActions({
    canAttach,
    canUseSkills,
    canSetGoal: Boolean(onSetGoal),
    canSchedule: Boolean(onOpenSchedules),
  })
  const directAttach = plusItems.length === 1 && plusItems[0] === 'photos'
  const label = selectedCommand
    ? (selectedCommand.inputHint || selectedCommand.description || t('Message {name}', { name }))
    : selectedSkills.length > 0
      ? t('Add instructions, or press Enter to run selected skills')
      : t('Message {name}', { name })
  const input = (
    <HighlightedBotInput {...mentions.inputProps} value={text} editable={!phone.busy} bots={bots} everyone={everyone} selected={draft.selections} p={p}
      placeholder={label} placeholderTextColor={conversation ? p.ink2 : p.ink3}
      accessibilityLabel={label} multiline onFocus={() => setFocused(true)} onBlur={() => { setFocused(false); setManualSkillsOpen(false); mentions.close() }}
      style={[styles.input, twoRow ? styles.conversationInput : { paddingLeft: plusItems.length > 0 ? 2 : 6 }, { color: p.ink }]} />
  )
  const attach = plusItems.length > 0 ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(directAttach ? 'Add photos' : 'Add')}
      accessibilityState={directAttach ? undefined : { expanded: plusOpen }}
      disabled={phone.busy}
      onPress={() => {
        if (directAttach) {
          void pick()
          return
        }
        Keyboard.dismiss()
        setPlusOpen(true)
      }}
      hitSlop={6}
      style={({ pressed }) => [
        styles.attach,
        twoRow && [styles.toolbarAttach, {
          backgroundColor: pressed || plusOpen ? p.btnTonalActive : p.btnTonal,
          borderColor: p.btnBorder,
        }],
        pressed && styles.pressed,
      ]}
    >
      <PlusIcon size={18} color={p.ink2} />
    </Pressable>
  ) : null
  const queue = showSendMode && delivery.mode === 'steer' ? (
    <Pressable accessibilityRole="button" accessibilityLabel={t('Queue message')} testID="chat-compose-queue"
      onPress={() => send({ mode: 'queue' })}
      style={({ pressed }) => [styles.sendChoice, { backgroundColor: pressed ? p.active : p.hover }, pressed && styles.pressed]}>
      <ClockIcon size={16} color={p.ink2} /><Text style={[typeScale.caption, { color: p.ink2, fontWeight: '500' }]}>{t('Queue')}</Text>
    </Pressable>
  ) : null
  const primary = running && canStop && !ready && !commandWithRefs && !phone.busy
    ? <Pressable accessibilityRole="button" accessibilityLabel={t('Stop')} onPress={onStop} hitSlop={6}
        style={({ pressed }) => [styles.send, { backgroundColor: p.accent, opacity: pressed ? 0.86 : 1 }, pressed && styles.pressed]}>
        <StopIcon size={14} />
      </Pressable>
    : <Pressable accessibilityRole="button" testID="chat-compose-send"
        accessibilityLabel={t(showSendMode ? delivery.mode === 'steer' ? 'Send to current turn' : 'Queue message' : 'Send')}
        disabled={!ready} onPress={() => send(delivery)} hitSlop={showSendMode ? 0 : 6}
        style={({ pressed }) => [showSendMode ? styles.sendChoice : styles.send, { backgroundColor: p.accent, opacity: ready ? (pressed ? 0.86 : 1) : 0.35 }, pressed && ready && styles.pressed]}>
        {showSendMode && delivery.mode === 'queue' ? <ClockIcon size={16} color={p.accentInk} /> : <ArrowUpIcon size={18} />}
        {showSendMode && <Text style={[typeScale.caption, { color: p.accentInk, fontWeight: '600' }]}>{t(delivery.mode === 'steer' ? 'Steer' : 'Queue')}</Text>}
      </Pressable>
  return (
    <View style={[conversation && styles.conversationSeat, { marginBottom: bottom }]}>
      {phone.controls}
      {r.enabled && <View style={{ paddingHorizontal: 6, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: r.open }} testID="group-recipients"
            onPress={() => r.setOpen(!r.open)} style={{ flexShrink: 1, minHeight: 36, justifyContent: 'center' }}>
            <Text style={[typeScale.small, { color: p.ink2 }]} numberOfLines={1}>{t('Recipients')} · {r.caption}{r.open ? ' ▴' : ' ▾'}</Text>
          </Pressable>
          {r.route.reason === 'pending' && !!text.trim() && <Pressable accessibilityRole="button" testID="group-preview"
            disabled={r.busy} accessibilityHint={t('May send this draft to the routing model.')} onPress={() => void r.preview()} hitSlop={5}>
            <Text style={[typeScale.small, { color: p.accent }]}>{r.busy ? t('Choosing…') : t('Preview recipients')}</Text>
          </Pressable>}
          {r.selected && r.route.reason !== 'manual' && <Text style={[typeScale.caption, { color: p.ink2 }]}>
            {t((routeLabels as Record<string, string>)[r.route.reason] ?? 'Selected recipients')}</Text>}
          {r.selected && <Pressable accessibilityRole="button" onPress={r.reset} hitSlop={5}>
            <Text style={[typeScale.small, { color: p.accent }]}>{t('Reset')}</Text></Pressable>}
        </View>
        {r.open && <>
          <ScrollView horizontal keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 6, paddingVertical: 4 }}
            style={{ flexGrow: 0 }} showsHorizontalScrollIndicator={false}>
            {bots.map(bot => {
              const on = r.route.ids.includes(bot.id)
              return <Pressable key={bot.id} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
                accessibilityLabel={bot.name} onPress={() => r.toggle(bot.id)}
                style={[styles.choice, { backgroundColor: on ? p.accent : p.hover }]}>
                <Text style={[typeScale.small, { color: on ? p.accentInk : p.ink }]}>{on ? '✓ ' : ''}{bot.name}</Text>
              </Pressable>
            })}
          </ScrollView>
          <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
            <Pressable accessibilityRole="button" style={styles.choice} onPress={() => r.select(bots.map(b => b.id))}><Text style={{ color: p.accent }}>{t('Select all')}</Text></Pressable>
            <Pressable accessibilityRole="button" style={styles.choice} onPress={() => r.select([])}><Text style={{ color: p.accent }}>{t('Record only')}</Text></Pressable>
            <Pressable accessibilityRole="button" style={styles.choice} onPress={() => r.setOpen(false)}><Text style={{ color: p.accent }}>{t('Done')}</Text></Pressable>
          </View>
          <Text style={[typeScale.caption, { color: p.ink2 }]}>{t('Your selection overrides mentions for this message.')}</Text>
        </>}
        {!!r.failure && <Text accessibilityLiveRegion="polite" style={[typeScale.small, { color: p.danger }]}>{r.failure}</Text>}
      </View>}
      {pickError !== null ? <Text style={[typeScale.small, { color: p.danger, textAlign: 'center', marginBottom: 4 }]}>{pickError}</Text> : null}
      <View style={[conversation ? styles.conversationCard : [styles.card, twoRow && styles.cardToolbar, { borderRadius: multi || twoRow ? radius.composerLong : radius.composer }],
        { backgroundColor: p.card, borderColor: conversation && focused ? p.accent : p.line2 }]}>
        {commandWithRefs && <Text accessibilityRole="alert" style={[typeScale.small, { color: p.ink2 }]}>
          {t('Remove references before sending a command.')}
        </Text>}
        {commandWithPhotos && <Text accessibilityRole="alert" style={[typeScale.small, { color: p.ink2 }]}>
          {t('Send native slash commands separately from skills, attachments and references.')}
        </Text>}
        {draft.references.length > 0 && <ReferenceChips references={draft.references} p={p}
          remove={choice => setDraft(current => ({ ...current, references: current.references.filter(item => item !== choice) }))} />}
        <SlashChips skills={selectedSkills} command={selectedCommand} p={p}
          removeCommand={() => setSlashState(current => ({ ...current, slashCommand: null }))}
          removeSkill={skill => setSlashState(current => ({
            ...current,
            skills: current.skills.filter(item => slashSkillKey(item) !== slashSkillKey(skill)),
          }))} />
        {(typedSlash || manualSkillsOpen) && (
          <SlashOptions
            sections={slashSections}
            probing={Boolean(typedSlash || manualSkillsOpen) && slashProbing}
            emptyManual={manualSkillsOpen}
            choose={chooseSlashRow}
            p={p}
          />
        )}
        {mentions.query && loadReferences && <ReferenceEntry count={draft.references.length} p={p}
          open={() => setPicker(mentions.query)} />}
        {picker && loadReferences && <ReferencePicker initialQuery={text.slice(picker.start + 1, picker.end)}
          load={loadReferences} selected={draft.references} p={p}
          choose={choice => {
            setDraft(current => addReference(current, picker, choice))
            setPicker(null)
            mentions.placeCaret(picker.start)
          }}
          close={() => { setPicker(null); mentions.placeCaret(picker.end) }} />}
        <BotMentionOptions bots={mentions.options} choose={mentions.choose} />
        {mentions.searching && loadDirectory && directoryStatus === 'loading' && <Text accessibilityLiveRegion="polite" style={[typeScale.caption, { color: p.ink2 }]}>{t('Finding Bots on other computers…')}</Text>}
        {mentions.searching && loadDirectory && directoryStatus === 'failed' && <Text accessibilityLiveRegion="polite" style={[typeScale.caption, { color: p.ink2 }]}>{t('Could not load Bots on other computers.')}</Text>}
        {mentions.searching && loadDirectory && directory?.machines.some(machine => machine.error) && <Text style={[typeScale.caption, { color: p.ink2 }]}>{t('Unavailable computers: {names}', { names: directory.machines.filter(machine => machine.error).map(machine => machine.name || machine.id).join(', ') })}</Text>}
        {photos.length > 0 || preparing ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={styles.photos} keyboardShouldPersistTaps="handled">
            {photos.map(photo => (
              <View key={photo.uri}>
                <Image source={{ uri: photo.uri }} style={[styles.photo, { backgroundColor: p.hover }]} />
                <Pressable accessibilityRole="button" accessibilityLabel={t('Remove')} hitSlop={8} onPress={() => setPhotos(prev => prev.filter(entry => entry !== photo))}
                  style={[styles.unpick, { backgroundColor: p.ink }]}>
                  <CloseIcon size={10} color={p.main} />
                </Pressable>
              </View>
            ))}
            {preparing ? <View style={[styles.photo, { backgroundColor: p.hover, alignItems: 'center', justifyContent: 'center' }]}><ActivityIndicator color={p.ink3} /></View> : null}
          </ScrollView>
        ) : null}
        {twoRow ? (
          <>
            {input}
            <View style={styles.toolbarRow}>
              <View style={styles.toolbarLeft}>
                {attach}
                {toolbar}
              </View>
              <View style={styles.actions}>{queue}{primary}</View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.line}>
              {attach}
              {input}
              <View style={styles.actions}>{queue}{primary}</View>
            </View>
            {toolbar ? <View style={styles.hiddenToolbar}>{toolbar}</View> : null}
          </>
        )}
      </View>
      {plusOpen ? (
        <ActionPanel title={t('Add')} close={() => setPlusOpen(false)}>
          {canAttach ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Add photos')}
              onPress={() => { setPlusOpen(false); void pick() }}
              style={({ pressed }) => [styles.menuRow, pressed && { backgroundColor: p.hover }]}>
              <ImageIcon size={20} color={p.ink2} />
              <Text style={[typeScale.settingsRow, { color: p.ink }]}>{t('Add photos')}</Text>
            </Pressable>
          ) : null}
          {canUseSkills ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Use skill')}
              onPress={() => { setPlusOpen(false); setManualSkillsOpen(true) }}
              style={({ pressed }) => [styles.menuRow, pressed && { backgroundColor: p.hover }]}>
              <SkillIcon size={20} color={p.ink2} />
              <Text style={[typeScale.settingsRow, { color: p.ink }]}>{t('Use skill')}</Text>
            </Pressable>
          ) : null}
          {onSetGoal ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Set a goal')}
              onPress={() => { setPlusOpen(false); onSetGoal() }}
              style={({ pressed }) => [styles.menuRow, pressed && { backgroundColor: p.hover }]}>
              <GoalIcon size={20} color={p.ink2} />
              <Text style={[typeScale.settingsRow, { color: p.ink }]}>{t('Set a goal')}</Text>
            </Pressable>
          ) : null}
          {onOpenSchedules ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('Scheduled task')}
              onPress={() => { setPlusOpen(false); onOpenSchedules() }}
              style={({ pressed }) => [styles.menuRow, pressed && { backgroundColor: p.hover }]}>
              <ClockIcon size={20} color={p.ink2} />
              <Text style={[typeScale.settingsRow, { color: p.ink }]}>{t('Scheduled task')}</Text>
            </Pressable>
          ) : null}
        </ActionPanel>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 12, paddingHorizontal: 7.5, paddingVertical: 7.5, borderWidth: 0.5, ...shadow(1) },
  cardToolbar: { padding: 10, gap: 8 },
  conversationSeat: { alignSelf: 'center', width: '100%', maxWidth: CONVERSATION_WIDTH + 2 * CONVERSATION_INSET, paddingHorizontal: CONVERSATION_INSET },
  conversationCard: { minHeight: 96, justifyContent: 'space-between', padding: 11, gap: 8, borderWidth: 1, borderRadius: 20, ...shadow(1) },
  line: { flexDirection: 'row', alignItems: 'flex-end' },
  toolbarRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  toolbarLeft: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 6 },
  hiddenToolbar: { position: 'absolute', width: 0, height: 0, overflow: 'hidden' },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6, flexShrink: 0 },
  photos: { gap: 8, paddingHorizontal: 6, paddingTop: 6, paddingBottom: 8 },
  photo: { width: 64, height: 64, borderRadius: 12 },
  unpick: { position: 'absolute', top: -5, right: -5, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  attach: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  toolbarAttach: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth },
  pressed: { transform: [{ scale: 0.96 }] },
  menuRow: { minHeight: 48, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  input: { flex: 1, fontSize: 16, lineHeight: 22, paddingTop: 7, paddingBottom: 7, paddingRight: 6, maxHeight: 130 },
  conversationInput: { flex: 0, minHeight: 30, paddingHorizontal: 6, paddingTop: 4, paddingBottom: 4 },
  choice: { paddingHorizontal: 10, minHeight: 40, borderRadius: 14, justifyContent: "center" },
  slashChips: { gap: 6, paddingHorizontal: 4, paddingVertical: 2 },
  slashChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, minHeight: 28, borderRadius: 14 },
  slashList: { flexGrow: 0, maxHeight: 204, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, ...shadow(1) },
  slashListContent: { padding: 5 },
  slashHeading: { paddingHorizontal: 8, paddingTop: 6, paddingBottom: 3, fontWeight: '600' },
  slashOption: { minHeight: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8 },
  slashBadge: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: 8 },
  slashStatus: { paddingHorizontal: 8, paddingVertical: 6 },
  send: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  sendChoice: { minHeight: 44, borderRadius: 22, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 4 },
})
