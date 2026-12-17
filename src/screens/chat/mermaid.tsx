import { useEffect, useRef, useState } from 'react'
import { Image, Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { WebView } from 'react-native-webview'
import * as Clipboard from 'expo-clipboard'
import { mermaidConfig, queueMermaid } from '../../../godbot/shared/mermaid.js'
import { t } from '../../ui/i18n.ts'
import { type as typeScale, type Palette } from '../../ui/tokens.ts'

const renderer = 'file:///android_asset/mermaid/mermaid.html'
type Diagram = { uri: string; width: number; height: number }

function FullDiagram({ image, p, close }: { image: Diagram; p: Palette; close: () => void }) {
  const insets = useSafeAreaInsets()
  const [zoom, setZoom] = useState(1)
  const button = (label: string, action: () => void) => (
    <Pressable accessibilityRole="button" onPress={action} style={{ padding: 12 }}>
      <Text style={[typeScale.settingsRow, { color: p.ink }]}>{label}</Text>
    </Pressable>
  )
  return (
    <Modal onRequestClose={close} animationType="fade">
      <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor: p.card }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[typeScale.small, { color: p.ink, flex: 1, marginLeft: 12 }]}>Mermaid</Text>
          {button('−', () => setZoom(Math.max(0.25, zoom - 0.25)))}
          {button(zoom * 100 + '%', () => setZoom(1))}
          {button('+', () => setZoom(Math.min(3, zoom + 0.25)))}
          {button(t('Done'), close)}
        </View>
        <ScrollView style={{ backgroundColor: 'white' }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
          <ScrollView horizontal contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Image source={{ uri: image.uri }} accessibilityLabel="Mermaid" resizeMode="contain" resizeMethod="none"
              style={{ width: image.width * zoom, height: image.height * zoom }} />
          </ScrollView>
        </ScrollView>
      </View>
    </Modal>
  )
}

export function MermaidBlock({ text, p, color, children }: {
  text: string; p: Palette; color: string; children: React.ReactNode
}) {
  const browser = useRef<WebView<object>>(null)
  const [active, setActive] = useState(false)
  const [image, setImage] = useState<Diagram | null>()
  const [source, setSource] = useState(false)
  const [open, setOpen] = useState(false)
  const [copy, setCopy] = useState('')
  useEffect(() => {
    if (image !== undefined) return
    return queueMermaid(() => setActive(true))
  }, [image])
  useEffect(() => {
    if (!active || image !== undefined) return
    const timer = setTimeout(() => setImage(null), 15000)
    return () => clearTimeout(timer)
  }, [active, image])
  useEffect(() => {
    if (!copy) return
    const timer = setTimeout(() => setCopy(''), 1800)
    return () => clearTimeout(timer)
  }, [copy])
  const onCopy = async () => {
    const ok = await Clipboard.setStringAsync(text).catch(() => false)
    setCopy(ok ? t('Copied') : t('Retry'))
  }
  const onResult = (data: string) => {
    try {
      const result = JSON.parse(data)
      setImage(result?.uri?.startsWith('data:image/png;base64,') && result.width > 0 && result.height > 0 ? result : null)
    } catch { setImage(null) }
  }
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, gap: 12 }}>
        <Text numberOfLines={1} style={[typeScale.caption, { color, flex: 1 }]}>Mermaid</Text>
        {image ? (
          <Pressable accessibilityRole="button" onPress={() => setSource(!source)} style={{ paddingVertical: 10 }}>
            <Text style={[typeScale.small, { color }]}>{t(source ? 'Preview' : 'Source code')}</Text>
          </Pressable>
        ) : <Text style={[typeScale.caption, { color }]}>{image === null ? t('{name} · Unavailable', { name: t('Preview') }) : t('Loading…')}</Text>}
        <Pressable accessibilityRole="button" onPress={onCopy} style={{ paddingVertical: 10 }}>
          <Text style={[typeScale.small, { color }]}>{copy || t('Copy')}</Text>
        </Pressable>
      </View>
      {active && image === undefined && (
        <View pointerEvents="none" accessible={false} style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}>
          {/* Send every navigation to the exact URL check, avoiding native external URL handling. */}
          <WebView<object> ref={browser} source={{ uri: renderer }}
            originWhitelist={['*']} onShouldStartLoadWithRequest={nav => nav.url === renderer}
            allowFileAccess={false} allowFileAccessFromFileURLs={false} allowUniversalAccessFromFileURLs={false}
            mixedContentMode="never" javaScriptCanOpenWindowsAutomatically={false} setSupportMultipleWindows={false}
            onLoad={e => {
              if (e.nativeEvent.url === renderer) browser.current?.postMessage(JSON.stringify({ text, config: mermaidConfig }))
              else setImage(null)
            }}
            onMessage={e => onResult(e.nativeEvent.data)}
            onRenderProcessGone={() => setImage(null)} onError={() => setImage(null)} />
        </View>
      )}
      {!image || source ? children : (
        <Pressable accessibilityRole="imagebutton" accessibilityLabel={t('Enlarge {name}', { name: 'Mermaid' })}
          style={{ backgroundColor: 'white', padding: 8 }} onPress={() => setOpen(true)}>
          <Image source={{ uri: image.uri }} resizeMode="contain" onError={() => setImage(null)}
            style={{ alignSelf: 'center', width: '100%', aspectRatio: image.width / image.height, maxHeight: 720, minHeight: 56 }} />
        </Pressable>
      )}
      {open && image && <FullDiagram image={image} p={p} close={() => setOpen(false)} />}
    </>
  )
}
