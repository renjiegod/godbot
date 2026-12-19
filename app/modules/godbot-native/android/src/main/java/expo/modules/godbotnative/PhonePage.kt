package expo.modules.godbotnative

import android.accessibilityservice.AccessibilityService
import android.graphics.Rect
import android.os.Build
import android.os.Bundle
import android.text.InputType
import android.view.Display
import android.view.accessibility.AccessibilityNodeInfo
import android.view.accessibility.AccessibilityWindowInfo
import java.security.MessageDigest

internal class PhoneRefusal(message: String, val handoff: Boolean = false) : Exception(message)

// Inspect one active application window, never the notification shade, IME,
// Godbot, or a system permission dialog. Node references live for this call only.
internal class PhonePage private constructor(
  val pkg: String,
  val window: Int,
  val bounds: Rect,
  val key: String,
  private val nodes: List<Item>,
  private val group: Map<AccessibilityNodeInfo, List<AccessibilityNodeInfo>>
) {
  private data class Item(val node: AccessibilityNodeInfo, val label: String, val rect: Rect, val buttons: List<AccessibilityNodeInfo>) {
    val clickable get() = buttons.lastOrNull()
  }

  companion object {
    private val privateContent = Regex(
      "(?i)password|passcode|verification[ _-]?code|security[ _-]?code|one[ -]time (pin|code)|\\botp\\b|\\bpin\\b|\\bcvv\\b|credit card|card number|approve payment|sign[ _-]?in|log[ _-]?in|checkout|payment|bank transfer|密[码碼]|口令|驗證碼|验证码|動態碼|动态码|安全[码碼]|支付|付款|转账|轉帳|轉賬|銀行卡|银行卡|登入|登录|登錄|登陆|指[纹紋]|权限请求|要求權限"
    )
    private val privateNumber = Regex("([0-9]{4,8}|([0-9][ -]?){13,19})")

    private fun labels(node: AccessibilityNodeInfo): List<String> {
      val hint = if (Build.VERSION.SDK_INT >= 26) node.hintText else null
      return listOfNotNull(node.text, node.contentDescription, hint).map { it.toString().trim() }.filter { it.isNotEmpty() }.distinct()
    }

    private fun controlText(node: AccessibilityNodeInfo): PhoneControlText {
      val actions = node.actionList.filter { it.id == AccessibilityNodeInfo.ACTION_CLICK || it.id == AccessibilityNodeInfo.ACTION_SET_TEXT }
      return PhoneControlText(labels(node), node.viewIdResourceName, actions.mapNotNull { it.label?.toString() })
    }

    fun checkSensitive(text: String) {
      if (privateContent.containsMatchIn(text)) throw PhoneRefusal("Sensitive screen. Hand control to the user.", true)
    }

    private fun protected(node: AccessibilityNodeInfo): Boolean {
      if (node.isPassword || (Build.VERSION.SDK_INT >= 34 && node.isAccessibilityDataSensitive)) return true
      val kind = node.inputType and InputType.TYPE_MASK_CLASS
      val variation = node.inputType and InputType.TYPE_MASK_VARIATION
      return kind == InputType.TYPE_CLASS_NUMBER && variation == InputType.TYPE_NUMBER_VARIATION_PASSWORD ||
        kind == InputType.TYPE_CLASS_TEXT && variation in listOf(InputType.TYPE_TEXT_VARIATION_PASSWORD,
          InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD, InputType.TYPE_TEXT_VARIATION_WEB_PASSWORD)
    }

    private fun activeApplication(window: AccessibilityWindowInfo) =
      window.isActive && window.type == AccessibilityWindowInfo.TYPE_APPLICATION &&
        (Build.VERSION.SDK_INT < 30 || window.displayId == Display.DEFAULT_DISPLAY)

    // Foreground verification only needs the current window's owner. It must
    // not inspect labels or require visual access even on a private screen.
    fun inFront(service: AccessibilityService, pkg: String): Boolean = runCatching {
      if (Build.VERSION.SDK_INT >= 33) service.clearCache()
      val root = service.rootInActiveWindow ?: return false
      if (Build.VERSION.SDK_INT < 33 && !root.refresh()) return false
      val w = root.window ?: return false
      root.packageName?.toString() == pkg && root.windowId == w.id && activeApplication(w) &&
        w.isFocused && !Rect().also { w.getBoundsInScreen(it) }.isEmpty
    }.getOrDefault(false)

    fun read(service: AccessibilityService, allowed: Set<String>): PhonePage {
      // Reacquire the hierarchy after edits and taps. A window can keep
      // the same ID for a full navigation and Android caches its descendants.
      if (Build.VERSION.SDK_INT >= 33) service.clearCache()
      val root = service.rootInActiveWindow ?: throw PhoneRefusal("Open an allowed app first.")
      val pkg = root.packageName?.toString() ?: throw PhoneRefusal("Unknown app.")
      if (pkg !in allowed || pkg == service.packageName) throw PhoneRefusal("Only the selected apps are available.", PhoneControlService.systemOrSensitive(pkg))
      val w = root.window
      if (w == null || !activeApplication(w)) {
        throw PhoneRefusal("Only the active application window is available.")
      }
      val bounds = Rect().also { w.getBoundsInScreen(it) }
      if (bounds.isEmpty) throw PhoneRefusal("The window has no visible area.")
      val list = mutableListOf<Item>()
      val group = mutableMapOf<AccessibilityNodeInfo, MutableList<AccessibilityNodeInfo>>()
      val signature = MessageDigest.getInstance("SHA-256")
      signature.update((pkg + "/" + w.id + "/" + bounds.toShortString()).toByteArray())
      var inspected = 0
      fun visit(n: AccessibilityNodeInfo, parents: List<AccessibilityNodeInfo>, depth: Int) {
        if (++inspected > 450 || depth > 40) throw PhoneRefusal("This page is too complex to inspect safely. Hand off to the user.")
        if (Build.VERSION.SDK_INT < 33 && !n.refresh()) throw PhoneRefusal("The screen is updating. Read again.")
        if (n.windowId != w.id || n.packageName?.toString()?.let { it != pkg } == true) throw PhoneRefusal("Window changed.")
        if (protected(n)) throw PhoneRefusal("Private field. Hand control to the user.", true)
        val content = labels(n).joinToString(" · ")
        checkSensitive(content + " " + (n.viewIdResourceName ?: ""))
        val rect = Rect().also { n.getBoundsInScreen(it) }
        val buttons = if (n.isClickable && n.isEnabled && n.isVisibleToUser) parents + n else parents
        if (n.isVisibleToUser && rect.intersect(bounds)) {
          // Unlabelled child icons may still identify an action by resource ID.
          buttons.lastOrNull()?.let { group.getOrPut(it) { mutableListOf() }.add(n) }
          if (content.isNotEmpty() || n.isEditable || n.isClickable || n.isScrollable) {
            val label = content.take(160)
            signature.update((n.className.toString() + ":" + n.viewIdResourceName + ":" + label + ":" + rect.toShortString() + ":" + n.isEnabled).toByteArray())
            list.add(Item(n, label, rect, buttons))
          }
        }
        for (i in 0 until n.childCount) n.getChild(i)?.let { visit(it, buttons, depth + 1) }
      }
      visit(root, emptyList(), 0)
      val key = signature.digest().take(8).joinToString("") { "%02x".format(it) }
      return PhonePage(pkg, w.id, bounds, key, list, group)
    }
  }

  private fun id(index: Int) = "#" + key + "-" + index

  fun view(): Map<String, Any> {
    var budget = 7000
    val items = nodes.take(100).mapIndexed { index, item ->
      val node = item.node
      val label = item.label.take(budget.coerceAtLeast(0))
      budget -= label.length
      buildMap<String, Any> {
        put("id", id(index))
        put("role", node.className.toString().substringAfterLast('.').take(36))
        if (label.isNotEmpty()) put("label", label)
        if (node.isEditable) put("editable", true)
        if (item.clickable != null) put("clickable", true)
        if (node.isScrollable) put("scrollable", true)
        if (!node.isEnabled) put("disabled", true)
        if (node.isCheckable) put("checked", node.isChecked)
        with(item.rect) { put("bounds", listOf(left, top, right, bottom)) }
      }
    }
    return mapOf("package" to pkg, "nodes" to items, "truncated" to (nodes.size > items.size || budget <= 0))
  }

  fun press(target: String, text: String?): Map<String, Any> {
    if (target.isBlank() || target.length > 320) throw PhoneRefusal("Provide a visible target.")
    val matching = nodes.filterIndexed { i, item ->
      if (target.startsWith("#")) target == id(i) else item.label == target
    }
    val item = matching.singleOrNull() ?: throw PhoneRefusal("Target missing, ambiguous or stale. Read the window again.")
    val node = if (text == null) item.clickable ?: throw PhoneRefusal("The control is not clickable.") else item.node
    if (!node.refresh() || !node.isEnabled || !node.isVisibleToUser || node.windowId != window || node.packageName != pkg) {
      throw PhoneRefusal("Control unavailable. Read the window again.")
    }
    if (protected(node)) throw PhoneRefusal("Private field. Hand control to the user.", true)
    // Re-check the untruncated labels and resource IDs on the resolved
    // action, including its enclosing buttons and their non-clickable icons.
    // Selecting a child by page ID must not bypass a parent button's policy.
    val controls = (group[node].orEmpty() + node).distinct().map { controlText(it) }
    val parents = item.buttons.filter { it != node }.map { controlText(it) }
    for (control in controls + parents) {
      checkSensitive((control.labels + control.actions + control.resource.orEmpty()).joinToString(" "))
    }
    if (PhoneActionGuard.requiresUser(controls, typing = text != null, parents = parents)) {
      throw PhoneRefusal("This action requires the user.", true)
    }
    val ok = if (text != null) {
      if (!node.isEditable || text.isEmpty() || text.length > 1000 || text.contains('\u0000')) throw PhoneRefusal("Choose an editable text control.")
      checkSensitive(text)
      if (privateNumber.matches(text.trim())) throw PhoneRefusal("Sensitive input requires the user.", true)
      val args = Bundle().apply { putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, text) }
      node.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args)
    } else {
      node.performAction(AccessibilityNodeInfo.ACTION_CLICK)
    }
    if (!ok) throw PhoneRefusal("The app did not accept this operation.")
    return mapOf("sent" to true)
  }
}
