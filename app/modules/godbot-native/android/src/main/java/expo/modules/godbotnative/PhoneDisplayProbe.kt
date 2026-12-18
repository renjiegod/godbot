package expo.modules.godbotnative

import android.app.Activity
import android.app.ActivityManager
import android.app.Presentation
import android.graphics.Color
import android.graphics.PixelFormat
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.ImageReader
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.view.Display
import android.view.WindowManager
import android.view.accessibility.AccessibilityNodeInfo
import android.widget.Button
import expo.modules.kotlin.Promise
import java.util.UUID

// An explicit local diagnostic, not an attempt to gain privileged display
// access. It draws a disposable app-owned target on a non-mirroring display,
// verifies both rendered states, and tests the *exact display* accessibility
// path. No third-party launch, global input, or fallback to the primary screen.
internal object PhoneDisplayProbe {
  private var busy = false

  fun run(activity: Activity?, apps: List<String>, promise: Promise) {
    if (busy || activity == null || !activity.hasWindowFocus() || Build.VERSION.SDK_INT < 34) {
      promise.resolve(mapOf("verified" to false, "reason" to "unavailable"))
      return
    }
    busy = true
    val main = Handler(Looper.getMainLooper())
    val manager = activity.getSystemService(DisplayManager::class.java)
    var reader: ImageReader? = null
    var screen: VirtualDisplay? = null
    var panel: Presentation? = null
    var open = true
    var id = -1
    var phase = 0
    var viaService = false
    var visibleWindows = 0
    var launchChecks = 0
    var allowed = 0
    val tag = "Godbot-" + UUID.randomUUID().toString()
    val primary = activity.display?.displayId
    fun finish(reason: String) {
      if (!open) return
      open = false
      main.removeCallbacksAndMessages(null)
      runCatching { panel?.dismiss() }
      runCatching { screen?.release() }
      runCatching { reader?.close() }
      main.postDelayed({
        busy = false
        val released = id < 0 || manager.getDisplay(id) == null
        promise.resolve(mapOf("verified" to (phase == 2 && released && reason == "ok"),
          "displayId" to id, "viaService" to viaService, "reason" to reason, "released" to released,
          "windows" to visibleWindows, "checked" to launchChecks, "allowed" to allowed))
      }, 180)
    }
    try {
      val sink = ImageReader.newInstance(640, 480, PixelFormat.RGBA_8888, 3)
      reader = sink
      val vd = manager.createVirtualDisplay("Godbot verification", 640, 480, 180, sink.surface,
        DisplayManager.VIRTUAL_DISPLAY_FLAG_OWN_CONTENT_ONLY or DisplayManager.VIRTUAL_DISPLAY_FLAG_PRESENTATION)
        ?: return finish("unavailable")
      screen = vd
      val display = vd.display
      id = display.displayId
      if (id == Display.DEFAULT_DISPLAY || id == primary || display.flags and Display.FLAG_PRIVATE == 0) return finish("notPrivate")
      // Ask Android about launch policy only, without starting the selected
      // apps. A positive answer alone cannot prove input or focus isolation.
      for (pkg in apps.distinct().take(32)) {
        val intent = activity.packageManager.getLaunchIntentForPackage(pkg) ?: continue
        launchChecks++
        if (runCatching { activity.getSystemService(ActivityManager::class.java).isActivityStartAllowedOnDisplay(activity, id, intent) }.getOrDefault(false)) allowed++
      }
      val window = Presentation(activity, display)
      panel = window
      window.window?.addFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE)
      val target = Button(window.context).apply {
        contentDescription = tag
        setText(R.string.godbot_control_test)
        setBackgroundColor(Color.BLUE)
        setOnClickListener {
          if (this.display?.displayId == id && phase == 1) {
            setText(R.string.godbot_control_verified)
            setBackgroundColor(Color.GREEN)
            phase = 2
          }
        }
      }
      fun focused() = !activity.isFinishing && activity.hasWindowFocus() && activity.display?.displayId == primary
      fun press() {
        if (!open) return
        if (!focused() || target.display?.displayId != id) return finish("focus")
        PhoneControlService.connected?.clearCache()
        val windows = PhoneControlService.connected?.windowsOnAllDisplays?.get(id).orEmpty()
        visibleWindows = windows.size
        val node = windows.asSequence().filter { it.displayId == id }
          .mapNotNull { it.root }.filter { it.packageName == activity.packageName }
          .flatMap { it.findAccessibilityNodeInfosByText(tag).asSequence() }
          .firstOrNull { it.contentDescription == tag && it.window?.displayId == id }
        val clicked = if (node != null) {
          viaService = true
          node.performAction(AccessibilityNodeInfo.ACTION_CLICK)
        } else {
          // Report the narrower result separately. This can only drive our own view.
          target.performAccessibilityAction(AccessibilityNodeInfo.ACTION_CLICK, null)
        }
        if (!clicked) finish("input")
      }
      sink.setOnImageAvailableListener({ source ->
        if (!open) return@setOnImageAvailableListener
        try {
          source.acquireLatestImage()?.use { frame ->
            val plane = frame.planes[0]
            val offset = plane.rowStride * 200 + plane.pixelStride * 160
            val green = plane.buffer.get(offset + 1).toInt() and 255
            val blue = plane.buffer.get(offset + 2).toInt() and 255
            if (phase == 0 && blue > 160 && green < 80) {
              phase = 1
              main.postDelayed({ runCatching { press() }.onFailure { finish("input") } }, 450)
            } else if (phase == 2 && green > 160 && blue < 80) {
              main.post { finish(if (focused()) "ok" else "focus") }
            }
          }
        } catch (_: Exception) { finish("capture") }
      }, main)
      window.setContentView(target)
      window.show()
      window.window?.setLayout(WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT)
      main.postDelayed({ finish("timeout") }, 4500)
    } catch (_: Exception) { finish("unavailable") }
  }
}
