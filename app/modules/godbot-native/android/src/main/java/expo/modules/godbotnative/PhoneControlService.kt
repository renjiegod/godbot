package expo.modules.godbotnative

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.GestureDescription
import android.app.Activity
import android.app.KeyguardManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Path
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.os.SystemClock
import android.util.Base64
import android.view.Gravity
import android.view.WindowManager
import android.view.accessibility.AccessibilityEvent
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import androidx.core.content.ContextCompat
import expo.modules.kotlin.Promise
import org.json.JSONObject
import java.io.ByteArrayOutputStream

// This service never polls a host or restores consent. The visible app starts
// one grant. All state changes, including the overlay controls, run on main.
class PhoneControlService : AccessibilityService() {
  companion object {
    @Volatile internal var connected: PhoneControlService? = null
      private set

    private val excluded = Regex(
      "(?i)(^android$|(^|[.])(settings|systemui|permissioncontroller|packageinstaller|launcher[0-9]*|keyguard|wallet|authenticator|passwordmanager|devicepolicy|vending|inputmethod|securitycenter|keychain|bank|banking)([.]|$))"
    )

    internal fun systemOrSensitive(pkg: String) = excluded.containsMatchIn(pkg)

    // Only render the local launcher's icon for the visible match. Keep icons
    // out of the grant, chat history and phone control RPCs.
    fun applicationIcon(context: Context, pkg: String): String? = runCatching {
      if (systemOrSensitive(pkg) || pkg == context.packageName) return null
      val pm = context.packageManager
      val launcher = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).setPackage(pkg)
      val app = pm.queryIntentActivities(launcher, 0).firstOrNull {
        it.activityInfo.exported && it.activityInfo.enabled && it.activityInfo.packageName == pkg
      } ?: return null
      val icon = app.loadIcon(pm)
      val bitmap = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888)
      try {
        icon.setBounds(0, 0, bitmap.width, bitmap.height)
        icon.draw(Canvas(bitmap))
        val bytes = ByteArrayOutputStream()
        if (!bitmap.compress(Bitmap.CompressFormat.PNG, 100, bytes)) return null
        "data:image/png;base64," + Base64.encodeToString(bytes.toByteArray(), Base64.NO_WRAP)
      } finally { bitmap.recycle() }
    }.getOrNull()

    fun applications(context: Context): List<Map<String, String>> {
      val pm = context.packageManager
      val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
      val denied = pm.queryIntentActivities(home, 0).map { it.activityInfo.packageName }.toSet()
      return pm.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
        .filter { it.activityInfo.exported && it.activityInfo.enabled }
        .mapNotNull {
          val pkg = it.activityInfo.packageName
          if (pkg == context.packageName || pkg in denied || systemOrSensitive(pkg)) null
          else mapOf("package" to pkg, "name" to it.loadLabel(pm).toString().take(80))
        }.distinctBy { it["package"] }.sortedBy { it["name"] }
    }
  }

  private class Grant(val id: String, val bot: String, val apps: Set<String>, val control: Boolean, val visual: Boolean) {
    val expires = SystemClock.elapsedRealtime() + 600_000L
    var beat = SystemClock.elapsedRealtime()
    var paused = false
    var action = ""
    val seen = mutableSetOf<String>()
  }

  private var grant: Grant? = null
  private var overlay: LinearLayout? = null
  private lateinit var label: TextView
  private lateinit var toggle: Button
  private val handler = Handler(Looper.getMainLooper())
  private val capture = lazy { PhoneVisual(this) }
  private val visual by capture
  private val screenOff = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) = stop("locked")
  }
  private var registered = false
  private val watchdog = object : Runnable {
    override fun run() {
      val g = grant ?: return
      if (alive(g)) handler.postDelayed(this, 1000)
    }
  }

  override fun onServiceConnected() {
    super.onServiceConnected()
    connected = this
    if (!registered) {
      ContextCompat.registerReceiver(this, screenOff, IntentFilter(Intent.ACTION_SCREEN_OFF), ContextCompat.RECEIVER_NOT_EXPORTED)
      registered = true
    }
  }

  override fun onAccessibilityEvent(event: AccessibilityEvent?) {
    // Never retain window events or collect content in the background.
    if (grant != null && !unlocked()) stop("locked")
  }

  override fun onInterrupt() = stop("interrupted")
  override fun onUnbind(intent: Intent?): Boolean {
    detach()
    return super.onUnbind(intent)
  }
  override fun onDestroy() {
    detach()
    if (capture.isInitialized()) visual.close()
    super.onDestroy()
  }

  private fun detach() {
    stop("disabled")
    if (registered) unregisterReceiver(screenOff)
    registered = false
    if (connected === this) connected = null
  }

  private fun unlocked(): Boolean = getSystemService(PowerManager::class.java).isInteractive &&
    !getSystemService(KeyguardManager::class.java).isKeyguardLocked

  fun start(owner: Activity?, id: String, bot: String, apps: List<String>, mode: String, pictures: Boolean): String {
    if (owner == null || owner.isFinishing || owner.isDestroyed || !owner.hasWindowFocus() || !unlocked()) return "focus"
    if (grant != null || id.isBlank() || apps.size !in 1..32 || mode !in listOf("view", "control") ||
        (pictures && Build.VERSION.SDK_INT < 34)) return "invalid"
    val allowed = applications(this).map { it["package"] }.toSet()
    if (apps.any { it !in allowed }) return "apps"
    val g = Grant(id, bot.take(36), apps.toSet(), mode == "control", pictures)
    grant = g
    return try {
      showBar(g)
      handler.post(watchdog)
      "started"
    } catch (_: Exception) {
      stop("unavailable")
      "overlay"
    }
  }

  fun change(id: String, operation: String): Boolean {
    val g = grant?.takeIf { it.id == id } ?: return false
    if (operation != "stop" && !alive(g)) return false
    when (operation) {
      "stop" -> stop("stopped")
      "beat" -> g.beat = SystemClock.elapsedRealtime()
      "pause", "resume" -> {
        g.paused = operation == "pause"
        g.action = ""
        updateBar(g)
      }
      else -> return false
    }
    return true
  }

  fun stop(reason: String) {
    val g = grant ?: return
    grant = null
    handler.removeCallbacks(watchdog)
    overlay?.let { view -> runCatching { getSystemService(WindowManager::class.java).removeViewImmediate(view) } }
    overlay = null
    GodbotNativeModule.controlEvent(g.id, "stop", reason)
  }

  private fun showBar(g: Grant) {
    val wm = getSystemService(WindowManager::class.java)
    val params = WindowManager.LayoutParams(
      WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT,
      WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
      WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL,
      PixelFormat.TRANSLUCENT
    ).apply {
      gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
      y = (12 * resources.displayMetrics.density).toInt()
    }
    val bar = LinearLayout(this).apply {
      orientation = LinearLayout.HORIZONTAL
      gravity = Gravity.CENTER_VERTICAL
      setPadding(28, 6, 12, 6)
      background = GradientDrawable().apply { setColor(Color.rgb(17, 35, 50)); cornerRadius = 42f }
    }
    fun button(title: Int, color: Int, run: () -> Unit) = Button(this).apply {
      setText(title)
      setTextColor(color)
      setBackgroundColor(Color.TRANSPARENT)
      setPadding(18, 0, 18, 0)
      isAllCaps = false
      minWidth = 0
      minimumWidth = 0
      filterTouchesWhenObscured = true
      setOnClickListener { if (grant === g) run() }
      bar.addView(this)
    }
    label = TextView(this).apply {
      setTextColor(Color.WHITE)
      textSize = 13f
      maxLines = 2
      maxWidth = (130 * resources.displayMetrics.density).toInt()
      setOnClickListener {
        params.gravity = (if (params.gravity and Gravity.TOP == Gravity.TOP) Gravity.BOTTOM else Gravity.TOP) or Gravity.CENTER_HORIZONTAL
        runCatching { wm.updateViewLayout(bar, params) }
      }
      bar.addView(this)
    }
    toggle = button(R.string.godbot_control_pause, Color.rgb(116, 227, 211)) {
      val op = if (g.paused) "resume" else "pause"
      if (change(g.id, op)) GodbotNativeModule.controlEvent(g.id, op, "user")
    }
    button(R.string.godbot_control_stop, Color.rgb(255, 152, 152)) { stop("user") }
    updateBar(g)
    wm.addView(bar, params)
    overlay = bar
  }

  private fun updateBar(g: Grant) {
    val status = when {
      g.paused -> getString(R.string.godbot_control_paused)
      g.action.isEmpty() -> getString(R.string.godbot_control_waiting)
      else -> getString(when (g.action) {
        "switch" -> R.string.godbot_control_switch
        "open" -> R.string.godbot_control_open
        "screen" -> R.string.godbot_control_screen
        "screenshot" -> R.string.godbot_control_screenshot
        "tap" -> R.string.godbot_control_tap
        "type" -> R.string.godbot_control_type
        "swipe" -> R.string.godbot_control_swipe
        "back" -> R.string.godbot_control_back
        "handoff" -> R.string.godbot_control_handoff
        else -> R.string.godbot_control_waiting
      })
    }
    label.text = "Godbot · " + g.bot.take(14) + "\n" + status
    toggle.setText(if (g.paused) R.string.godbot_control_resume else R.string.godbot_control_pause)
  }

  private fun alive(g: Grant): Boolean {
    if (grant !== g) return false
    val now = SystemClock.elapsedRealtime()
    when {
      !unlocked() -> stop("locked")
      now >= g.expires || now - g.beat > 32_000L -> stop("expired")
      overlay?.isAttachedToWindow != true -> stop("disabled")
      else -> return true
    }
    return false
  }

  private fun valid(g: Grant) = alive(g) && !g.paused

  fun execute(grantId: String, raw: String, promise: Promise) {
    val g = grant
    if (g == null || g.id != grantId || !valid(g)) {
      promise.resolve(mapOf("ok" to false, "error" to "Session paused or ended."))
      return
    }
    var answered = false
    fun finish(value: Map<String, Any>?, error: String? = null, handoff: Boolean = false) {
      if (answered) return
      answered = true
      if (grant === g) {
        g.action = ""
        updateBar(g)
      }
      // Pause locally before resolving the action. A separate event here can
      // race the reply and cause the host to discard the reason for takeover.
      if (handoff && grant === g && change(g.id, "pause")) {
        promise.resolve(mapOf("ok" to false, "error" to error, "result" to mapOf("paused" to true)))
      } else if (value != null && grant === g) promise.resolve(mapOf("ok" to true, "result" to value))
      else promise.resolve(mapOf("ok" to false, "error" to (error ?: "Phone action unavailable.")))
    }
    try {
      val cmd = JSONObject(raw)
      val id = cmd.getString("id")
      val action = cmd.getString("action")
      val args = cmd.getJSONObject("args")
      val deadline = cmd.getLong("localDeadline")
      fun onTime() = deadline - System.currentTimeMillis() in 1L..15000L
      if (id.isBlank() || !g.seen.add(id) || g.seen.size > 120 || g.action.isNotEmpty() || !onTime()) {
        return finish(null, "Stale or duplicate action.")
      }
      g.beat = SystemClock.elapsedRealtime()
      g.action = action
      updateBar(g)
      if (action == "handoff") {
        change(g.id, "pause")
        return finish(mapOf("paused" to true))
      }
      if (!g.control && action !in listOf("screen", "screenshot")) return finish(null, "View only.")
      if (action == "open") {
        val pkg = args.getString("package")
        if (pkg !in g.apps) return finish(null, "App not allowed.")
        val opened = mapOf("opened" to pkg, "foreground" to true)
        if (PhonePage.inFront(this, pkg)) return finish(opened)
        try {
          val intent = packageManager.getLaunchIntentForPackage(pkg)
          if (intent?.component?.packageName != pkg) return finish(null, "App unavailable.")
          if (!onTime() || !valid(g)) return finish(null, "Phone action expired.")
          startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (_: Exception) {
          return finish(null, "Android refused to open the app.")
        }
        // Android can silently suppress a launch. Check just the active
        // window, never read its controls or start the activity again.
        val until = SystemClock.elapsedRealtime() + 4_000L
        fun confirm() {
          if (!valid(g) || g.action != "open") return finish(null, "Session paused or ended.")
          if (!onTime() || SystemClock.elapsedRealtime() >= until) {
            return finish(null, "Launch requested but foreground not confirmed. Do not retry automatically.")
          }
          if (PhonePage.inFront(this, pkg)) return finish(opened)
          handler.postDelayed({ confirm() }, 125)
        }
        handler.postDelayed({ confirm() }, 125)
        return
      }
      // When a text-only screen request comes from the chat itself, let
      // the owner return to the selected app. Never launch an app for a
      // view grant, inspect the task switcher or defer a gesture.
      if (action == "screen" && !args.optBoolean("ocr") && g.apps.size == 1 && PhonePage.inFront(this, packageName)) {
        g.action = "switch"
        updateBar(g)
        val until = SystemClock.elapsedRealtime() + 8_000L
        fun awaitWindow() {
          if (!valid(g) || g.action != "switch") return finish(null, "Session paused or ended.")
          if (!onTime() || SystemClock.elapsedRealtime() >= until) return finish(null, "Open an allowed app first.")
          if (!PhonePage.inFront(this, g.apps.single())) {
            handler.postDelayed({ awaitWindow() }, 180)
            return
          }
          try {
            val selected = PhonePage.read(this, g.apps)
            if (!onTime() || !valid(g)) return finish(null, "Phone action expired.")
            finish(selected.view())
          } catch (e: PhoneRefusal) {
            finish(null, e.message, e.handoff)
          } catch (_: Exception) {
            finish(null, "The window changed or the device refused this operation.")
          }
        }
        handler.postDelayed({ awaitWindow() }, 180)
        return
      }
      val page = PhonePage.read(this, g.apps)
      if (!onTime() || !valid(g)) return finish(null, "Phone action expired.")
      when (action) {
        "screen", "screenshot" -> {
          val ocr = action == "screen" && args.optBoolean("ocr")
          if (action == "screen" && !ocr) return finish(page.view())
          if (!g.visual || Build.VERSION.SDK_INT < 34) return finish(null, "Allow visual access on Android 14 or later.")
          visual.capture(page, ocr, {
            valid(g) && g.action == action && onTime() && PhonePage.read(this, g.apps).key == page.key
          }) { value, message, handoff -> finish(value, message, handoff) }
        }
        "tap" -> finish(page.press(args.getString("target"), null))
        "type" -> finish(page.press(args.getString("target"), args.getString("text")))
        "back" -> {
          if (!performGlobalAction(GLOBAL_ACTION_BACK)) return finish(null, "Back not available.")
          finish(mapOf("sent" to true))
        }
        "swipe" -> {
          val bounds = page.bounds
          val x = bounds.exactCenterX()
          val y = bounds.exactCenterY()
          val delta = when (args.getString("direction")) {
            "up" -> 0f to -bounds.height() * 0.22f
            "down" -> 0f to bounds.height() * 0.22f
            "left" -> -bounds.width() * 0.22f to 0f
            "right" -> bounds.width() * 0.22f to 0f
            else -> return finish(null, "Invalid direction.")
          }
          val path = Path().apply { moveTo(x - delta.first, y - delta.second); lineTo(x + delta.first, y + delta.second) }
          val gesture = GestureDescription.Builder().addStroke(GestureDescription.StrokeDescription(path, 0L, 300L)).build()
          val sent = dispatchGesture(gesture, object : GestureResultCallback() {
            override fun onCompleted(gestureDescription: GestureDescription?) = finish(if (valid(g)) mapOf("sent" to true) else null)
            override fun onCancelled(gestureDescription: GestureDescription?) = finish(null, "Swipe cancelled.")
          }, handler)
          if (!sent) finish(null, "Cannot dispatch swipe.")
        }
        else -> finish(null, "Unknown phone operation.")
      }
    } catch (e: PhoneRefusal) {
      finish(null, e.message, e.handoff)
    } catch (_: Exception) {
      finish(null, "The window changed or the device refused this operation.")
    }
  }
}
