package expo.modules.godbotnative

import android.accessibilityservice.AccessibilityService
import android.graphics.Bitmap
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Base64
import androidx.annotation.RequiresApi
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.chinese.ChineseTextRecognizerOptions
import java.io.ByteArrayOutputStream
import java.util.concurrent.Executors
import kotlin.math.roundToInt

// Android 14+ window capture avoids including the notification shade, IME,
// other apps and the user's floating stop bar. Never fall back to a device shot.
internal class PhoneVisual(private val service: PhoneControlService) {
  private val main = Handler(Looper.getMainLooper())
  private val worker = Executors.newSingleThreadExecutor()
  private val reader by lazy { TextRecognition.getClient(ChineseTextRecognizerOptions.Builder().build()) }
  private var last = 0L

  @RequiresApi(34)
  fun capture(page: PhonePage, ocr: Boolean, allowed: () -> Boolean, done: (Map<String, Any>?, String?, Boolean) -> Unit) {
    val elapsed = SystemClock.elapsedRealtime() - last
    if (elapsed < 600) return done(null, "Wait briefly before reading another frame.", false)
    last = SystemClock.elapsedRealtime()
    service.takeScreenshotOfWindow(page.window, worker, object : AccessibilityService.TakeScreenshotCallback {
      override fun onFailure(errorCode: Int) {
        main.post { done(null, "Window capture unavailable or protected.", false) }
      }

      override fun onSuccess(screenshot: AccessibilityService.ScreenshotResult) {
        val frame = runCatching {
          screenshot.hardwareBuffer.use { buffer ->
            val bitmap = Bitmap.wrapHardwareBuffer(buffer, screenshot.colorSpace) ?: error("Missing frame")
            try {
              val copy = bitmap.copy(Bitmap.Config.ARGB_8888, false) ?: error("Invalid frame")
              scale(copy, 1200)
            } finally { bitmap.recycle() }
          }
        }.getOrNull()
        if (frame == null) {
          main.post { done(null, "No usable frame.", false) }
          return
        }
        try {
          reader.process(InputImage.fromBitmap(frame, 0)).addOnCompleteListener(worker) { task ->
            val result = runCatching {
              // Inspect text locally even when only the image was requested.
              val text = task.result.text
              PhonePage.checkSensitive(text)
              if (ocr) mapOf("ocr" to text.take(6000), "ocrTruncated" to (text.length > 6000))
              else encode(frame)
            }
            frame.recycle()
            main.post {
              val current = runCatching(allowed)
              when {
                (current.exceptionOrNull() as? PhoneRefusal)?.handoff == true ||
                  current.getOrDefault(false) && result.exceptionOrNull() is PhoneRefusal ->
                    done(null, "Private content. Hand control to the user.", true)
                !current.getOrDefault(false) -> done(null, "Screen changed or consent ended. Read it again.", false)
                result.isFailure -> done(null, "The phone could not safely read this frame.", false)
                else -> done(if (ocr) page.view() + result.getOrThrow() else result.getOrThrow(), null, false)
              }
            }
          }
        } catch (_: Exception) {
          frame.recycle()
          main.post { done(null, "On-device recognition unavailable.", false) }
        }
      }
    })
  }

  private fun scale(source: Bitmap, edge: Int): Bitmap {
    val ratio = edge.toDouble() / maxOf(source.width, source.height)
    if (ratio >= 1) return source
    val small = Bitmap.createScaledBitmap(source, (source.width * ratio).roundToInt().coerceAtLeast(1),
      (source.height * ratio).roundToInt().coerceAtLeast(1), true)
    if (small !== source) source.recycle()
    return small
  }

  private fun encode(source: Bitmap): Map<String, Any> {
    var frame = source
    try {
      for (edge in listOf(1200, 880, 640, 420)) {
        frame = scale(frame, edge)
        val bytes = ByteArrayOutputStream()
        if (frame.compress(Bitmap.CompressFormat.PNG, 100, bytes) && bytes.size() <= 1_000_000) {
          return mapOf("png" to Base64.encodeToString(bytes.toByteArray(), Base64.NO_WRAP))
        }
      }
      error("Frame too large")
    } finally {
      if (frame !== source) frame.recycle()
    }
  }

  fun close() {
    worker.shutdown()
    reader.close()
  }
}
