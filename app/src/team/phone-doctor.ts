import { AppState, PermissionsAndroid, Platform } from 'react-native'
import { GodbotNative } from '../../modules/godbot-native/index.ts'
import { relayFramesReceived } from '../connection.ts'
import { currentVersionName } from './app-update-run.ts'
import { phoneHistory, phoneReport, sharePhoneReport } from './doctor.ts'
import { keepAliveRunning, keepAliveWanted } from './keepalive.ts'
import { linkManager } from './link.ts'
import { pushState } from './push-link.ts'

const current = () => linkManager.snapshot().client

export async function readPhoneReport(limit: number) {
  const sdk = Platform.OS === 'android' ? Number(Platform.Version) : 0
  const [notifications, keepWanted] = await Promise.all([
    sdk >= 33 ? PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS).catch(() => undefined) : undefined,
    keepAliveWanted().catch(() => false),
  ])
  const snap = linkManager.snapshot()
  const mobile = snap.host?.startsWith('mobile-') === true
  let stats, control, batteryFree
  try { stats = snap.client?.getStats() } catch { /* Link already closing */ }
  try { control = GodbotNative?.phoneControlStatus()?.enabled } catch { /* Older native module */ }
  try { batteryFree = GodbotNative?.isIgnoringBatteryOptimizations() } catch { /* Unavailable */ }
  return phoneReport({
    version: currentVersionName(), sdk, online: snap.online && stats?.connected !== false, mobile,
    hostApi: snap.hello?.api, foreground: AppState.currentState === 'active',
    keepWanted, keepRunning: keepAliveRunning(), batteryFree, notifications, control,
    push: mobile ? 'off' : pushState().status, frames: snap.client ? relayFramesReceived(snap.client) : 0, stats,
  }, phoneHistory.snapshot(), limit)
}

export const phoneSharing = sharePhoneReport(current, readPhoneReport)
linkManager.subscribe(snap => {
  if (phoneSharing.snapshot()?.client !== snap.client) phoneSharing.stop()
})
