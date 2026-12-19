import { requireOptionalNativeModule, type EventSubscription } from 'expo-modules-core'

export interface NativeAppUpdateDownload {
  id: number
  manifestJson: string
  bytesWritten: number
  status: 'downloading' | 'waiting' | 'ready' | 'failed' | 'no-space'
}

export interface ControlEvent {
  grantId: string
  operation: 'pause' | 'resume' | 'stop'
  reason: string
}
export interface PhoneDisplayResult {
  verified: boolean
  viaService?: boolean
  displayId?: number
  released?: boolean
  windows?: number
  checked?: number
  allowed?: number
  reason: string
}
export interface GodbotNativeModule {
  relaySendDelay(ms: number): Promise<void>
  phoneControlStatus(): { enabled: boolean; name: string; visual: boolean; sdk: number }
  openPhoneAccessibility(): boolean
  phoneApplications(): Promise<Array<{ package: string; name: string }>>
  phoneApplicationIcon(packageName: string): Promise<string | null>
  startPhoneControl(id: string, bot: string, apps: string[], mode: string, visual: boolean): Promise<string>
  changePhoneControl(id: string, op: 'stop' | 'pause' | 'resume' | 'beat'): Promise<boolean>
  executePhoneControl(id: string, command: string): Promise<{ ok: boolean; result?: Record<string, unknown>; error?: string }>
  phoneDisplayProbe(apps: string[]): Promise<PhoneDisplayResult>
  addListener(event: 'onPhoneControl', listener: (event: ControlEvent) => void): EventSubscription
  /**
   * Starts the foreground service that keeps the link alive in the background, and saves
   * the wish with the two lines, so a reboot or an app update starts it again as it was.
   */
  startKeepAlive(title: string, text: string): boolean
  /** Stops the service and forgets the wish. */
  stopKeepAlive(): boolean
  isKeepAliveRunning(): boolean
  /** The service's beat: about every 30 s, and when the network comes back or the screen turns on. */
  addListener(event: 'onKeepAliveTick', listener: (event: { reason: string }) => void): EventSubscription
  /** Whether Android exempts this app from battery optimization (Doze, app standby). */
  isIgnoringBatteryOptimizations(): boolean
  /** Asks the person to exempt this app from battery optimization; false when no page could open. */
  requestIgnoreBatteryOptimizations(): boolean
  /**
   * Opens the phone maker's page where apps may start on their own (Xiaomi, Huawei, Honor,
   * OPPO, vivo, OnePlus, Samsung …), or this app's system settings when there is none.
   * Resolves which one opened: 'maker' or 'app'.
   */
  openAutoStartSettings(): string
  copyTransferImage(fileUri: string, label: string): Promise<void>
  appUpdateDownload(): NativeAppUpdateDownload | null
  startAppUpdateDownload(url: string, manifestJson: string): number | null
  removeAppUpdateDownload(id: number): void
  /** Checks the APK's size and SHA-256 while staging it for the installer. */
  prepareAppUpdate(id: number, size: number, sha256: string): Promise<boolean>
  /** Whether Android lets this app hand an APK to the installer. */
  canInstallPackages(): boolean
  /** Opens the system page where the person allows installs from this app. */
  openInstallPermission(): void
  /** Opens the system installer from a resumed activity using the verified APK. */
  openAppUpdateInstaller(id: number): Promise<boolean>
}

// Null in demo builds run outside Android and in tests; callers treat it as "not available".
export const GodbotNative = requireOptionalNativeModule<GodbotNativeModule>('GodbotNative')
