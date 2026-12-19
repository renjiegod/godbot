package expo.modules.godbotnative

import android.content.ActivityNotFoundException
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import androidx.core.content.ContextCompat
import androidx.core.os.bundleOf
import expo.modules.kotlin.Promise
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.lang.ref.WeakReference

/** Android services for the Godbot link, keyboard and app updates. */
class GodbotNativeModule : Module() {
  companion object {
    private const val CONTROL_EVENT = "onPhoneControl"

    fun controlEvent(id: String, operation: String, reason: String) {
      runCatching { current?.get()?.sendEvent(CONTROL_EVENT, bundleOf("grantId" to id, "operation" to operation, "reason" to reason)) }
    }

    private const val TICK_EVENT = "onKeepAliveTick"

    @Volatile
    private var current: WeakReference<GodbotNativeModule>? = null

    /** Hands the keep-alive beat to JavaScript; false when no JavaScript is running yet. */
    fun tick(reason: String): Boolean {
      val module = current?.get() ?: return false
      return try {
        module.sendEvent(TICK_EVENT, bundleOf("reason" to reason))
        true
      } catch (_: Throwable) {
        false
      }
    }

    // Where phone makers let apps start on their own, newest first per maker. Pages move
    // between system versions, so each is tried in turn (the manifest lists their packages).
    private val AUTO_START_PAGES = listOf(
      // Xiaomi, Redmi, POCO (MIUI, HyperOS)
      ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"),
      // Huawei (EMUI, HarmonyOS)
      ComponentName("com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"),
      ComponentName("com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity"),
      ComponentName("com.huawei.systemmanager", "com.huawei.systemmanager.appcontrol.activity.StartupAppControlActivity"),
      // Honor (MagicOS)
      ComponentName("com.hihonor.systemmanager", "com.hihonor.systemmanager.startupmgr.ui.StartupNormalAppListActivity"),
      // OPPO, realme, OnePlus (ColorOS)
      ComponentName("com.coloros.safecenter", "com.coloros.safecenter.startupapp.StartupAppListActivity"),
      ComponentName("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"),
      ComponentName("com.oppo.safe", "com.oppo.safe.permission.startup.StartupAppListActivity"),
      // vivo, iQOO (OriginOS, Funtouch OS)
      ComponentName("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity"),
      ComponentName("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.BgStartUpManager"),
      ComponentName("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.AddWhiteListActivity"),
      // OnePlus (OxygenOS)
      ComponentName("com.oneplus.security", "com.oneplus.security.chainlaunch.view.ChainLaunchAppListActivity"),
      // Samsung (One UI): battery limits per app
      ComponentName("com.samsung.android.lool", "com.samsung.android.sm.ui.battery.BatteryActivity"),
    )
  }

  private val context: Context
    get() = appContext.reactContext?.applicationContext
      ?: throw CodedException("ERR_NO_CONTEXT", "The app context is not available", null)
  private val appUpdate by lazy { AppUpdateDownload(context) }

  override fun definition() = ModuleDefinition {
    Name("GodbotNative")

    Events(TICK_EVENT, CONTROL_EVENT)
    View(RemoteKeyboardView::class) {
      Events("onHardwareKey", "onKeyboardBlur")
      Prop("label") { view: RemoteKeyboardView, label: String -> view.setLabel(label) }
    }

    OnCreate { current = WeakReference(this@GodbotNativeModule) }

    OnDestroy {
      if (current?.get() === this@GodbotNativeModule) {
        current = null
        android.os.Handler(android.os.Looper.getMainLooper()).post { PhoneControlService.connected?.stop("closed") }
      }
    }

    // JS timers stop while the user interacts with the approved app. Keep
    // the relay's existing byte/frame pacing even while Godbot is backgrounded.
    AsyncFunction("relaySendDelay") { milliseconds: Int, promise: Promise ->
      android.os.Handler(android.os.Looper.getMainLooper()).postDelayed({ promise.resolve() }, milliseconds.coerceIn(1, 10_000).toLong())
      Unit
    }

    Function("phoneControlStatus") {
      mapOf("enabled" to (PhoneControlService.connected != null), "visual" to (Build.VERSION.SDK_INT >= 34),
        "name" to Build.MODEL, "sdk" to Build.VERSION.SDK_INT)
    }

    AsyncFunction("phoneDisplayProbe") { apps: List<String>, promise: Promise ->
      PhoneDisplayProbe.run(appContext.currentActivity, apps, promise)
    }.runOnQueue(Queues.MAIN)

    Function("openPhoneAccessibility") { open(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)) }

    AsyncFunction("phoneApplications") { PhoneControlService.applications(context) }
    AsyncFunction("phoneApplicationIcon") { pkg: String -> PhoneControlService.applicationIcon(context, pkg) }

    AsyncFunction("startPhoneControl") { id: String, bot: String, apps: List<String>, mode: String, visual: Boolean, promise: Promise ->
      val owner = appContext.currentActivity
      // BiometricPrompt may deliver success just before Android returns focus.
      // Only wait for this activity, never start from a different foreground app.
      fun begin(attempts: Int) {
        if (owner != null && owner === appContext.currentActivity && !owner.hasWindowFocus() && attempts > 0) {
          owner.window.decorView.postDelayed({ begin(attempts - 1) }, 80)
        } else {
          promise.resolve(PhoneControlService.connected?.start(owner, id, bot, apps, mode, visual) ?: "disabled")
        }
      }
      begin(12)
    }.runOnQueue(Queues.MAIN)

    AsyncFunction("changePhoneControl") { id: String, op: String ->
      PhoneControlService.connected?.change(id, op) ?: false
    }.runOnQueue(Queues.MAIN)

    AsyncFunction("executePhoneControl") { id: String, command: String, promise: Promise ->
      val service = PhoneControlService.connected
      if (service == null) promise.resolve(mapOf("ok" to false, "error" to "Service unavailable."))
      else service.execute(id, command, promise)
    }.runOnQueue(Queues.MAIN)

    Function("startKeepAlive") { title: String, text: String ->
      KeepAliveService.remember(context, title, text)
      ContextCompat.startForegroundService(context, Intent(context, KeepAliveService::class.java))
      true
    }

    Function("stopKeepAlive") {
      KeepAliveService.forget(context)
      context.stopService(Intent(context, KeepAliveService::class.java))
    }

    Function("isKeepAliveRunning") {
      KeepAliveService.running
    }

    Function("isIgnoringBatteryOptimizations") {
      val power = context.getSystemService(Context.POWER_SERVICE) as? PowerManager
      power?.isIgnoringBatteryOptimizations(context.packageName) == true
    }

    Function("requestIgnoreBatteryOptimizations") {
      // The system dialog for this app; the list of all apps where the dialog is not offered.
      open(Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + context.packageName)))
        || open(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS))
    }

    Function("openAutoStartSettings") {
      if (AUTO_START_PAGES.any { page -> open(Intent().setComponent(page)) }) {
        "maker"
      } else {
        open(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + context.packageName)))
        "app"
      }
    }

    AsyncFunction("copyTransferImage") { fileUri: String, label: String ->
      copyTransferImage(context, fileUri, label)
    }

    Function("appUpdateDownload") { appUpdate.status() }

    Function("startAppUpdateDownload") { url: String, manifestJson: String ->
      appUpdate.start(url, manifestJson)
    }

    Function("removeAppUpdateDownload") { id: Long -> appUpdate.remove(id) }

    AsyncFunction("prepareAppUpdate") { id: Long, size: Long, sha256: String ->
      appUpdate.prepare(id, size, sha256)
    }

    Function("canInstallPackages") {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) context.packageManager.canRequestPackageInstalls() else true
    }

    Function("openInstallPermission") {
      val intent = Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + context.packageName))
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      context.startActivity(intent)
    }

    AsyncFunction("openAppUpdateInstaller") { id: Long ->
      appContext.currentActivity?.let { appUpdate.openInstaller(it, id) } ?: false
    }.runOnQueue(Queues.MAIN)
  }

  // Starts a system page; false when this phone has no such page or does not let us open it.
  private fun open(intent: Intent): Boolean {
    // From the screen when there is one, so Back returns to the app.
    val activity = appContext.currentActivity
    return try {
      if (activity != null) activity.startActivity(intent)
      else context.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
      true
    } catch (_: ActivityNotFoundException) {
      false
    } catch (_: SecurityException) {
      false
    }
  }
}
