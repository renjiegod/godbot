//go:build darwin && cgo && godbot_mac_capture_native

package computer

/*
#cgo CFLAGS: -fobjc-arc -fblocks
#cgo LDFLAGS: -framework Carbon -framework CoreGraphics -framework CoreFoundation -framework ImageIO -framework ScreenCaptureKit -framework VideoToolbox
#include "workbench_capture_darwin.h"
#include <errno.h>
#include <libproc.h>
#include <unistd.h>

static bool gbSupervisorPathMissing(void) {
	char path[PROC_PIDPATHINFO_MAXSIZE];
	pid_t parent = getppid();
	return parent > 1 && proc_pidpath(parent, path, sizeof(path)) <= 0 && errno == ENOENT;
}
*/
import "C"

import (
	"errors"
	"math"
	"os"
	"time"
	"unicode/utf16"
	"unsafe"
)

type macWorkbenchDesktop struct{}

func newWorkbenchDesktop() desktopPlatform { return macWorkbenchDesktop{} }

func (macWorkbenchDesktop) status() desktopCapability {
	if !C.gbWorkbenchSupported() {
		return desktopCapability{reason: "Desktop sharing requires macOS 14.2 or later"}
	}
	caps := desktopCapability{supported: true}
	permission, _ := ProbeNativeDesktopPermissions()
	// An older updater may have unlinked the launchd supervisor's app.
	// Only report this for a confirmed missing path, never for an ordinary
	// denial. Keep using the live worker's preflight results for access.
	if permission.Console == "unlocked" && (!permission.ScreenRecording || !permission.Accessibility) &&
		os.Getenv("GODBOT_MANAGED_UPDATE_WORKER") == "1" && bool(C.gbSupervisorPathMissing()) {
		permission.Reason = restartMacService
	}
	caps.permissions = &permission
	switch {
	case permission.Console != "unlocked":
		caps.reason = "No unlocked graphical session"
	case !permission.ScreenRecording:
		caps.reason = "Allow Screen Recording for Godbot on the target Mac"
	case bool(C.gbWorkbenchSecureInput()):
		caps.reason = "The target Mac is using Secure Keyboard Entry"
	default:
		caps.view, caps.control = true, permission.Accessibility
	}
	return caps
}

func (macWorkbenchDesktop) requestPermission(pane string) error {
	return requestNativeDesktopPermission(pane)
}

//export goGBWorkbenchFramePermitted
func goGBWorkbenchFramePermitted() C.bool {
	return C.bool(macWorkbenchDesktop{}.status().view)
}

func (macWorkbenchDesktop) start() (desktopSource, error) {
	handle := C.gbWorkbenchCaptureStart()
	if handle == nil {
		return nil, errors.New("the primary display is unavailable")
	}
	return &macWorkbenchSource{
		handle: handle, keys: make(map[C.CGKeyCode]bool), point: C.gbWorkbenchPoint(handle, .5, .5),
	}, nil
}

type macWorkbenchSource struct {
	handle     unsafe.Pointer
	keys       map[C.CGKeyCode]bool
	buttons    [3]bool
	point      C.CGPoint
	lastClick  time.Time
	lastPoint  C.CGPoint
	lastButton int
	clicks     int
}

func (s *macWorkbenchSource) frame(after uint64) (desktopFrame, error) {
	var frame C.GBWorkbenchFrame
	switch C.gbWorkbenchCaptureFrame(s.handle, C.uint64_t(after), desktopMaxJPEG, &frame) {
	case 1:
		data := C.CFDataRef(frame.data)
		jpeg := C.GoBytes(unsafe.Pointer(C.CFDataGetBytePtr(data)), C.int(C.CFDataGetLength(data)))
		C.CFRelease(C.CFTypeRef(data))
		if C.gbWorkbenchCaptureValid(s.handle) {
			return desktopFrame{Sequence: uint64(frame.sequence), Width: int(frame.width), Height: int(frame.height), JPEG: jpeg}, nil
		}
	case 0:
		return desktopFrame{}, nil
	}
	return desktopFrame{}, errors.New("the macOS display stream ended")
}

func (s *macWorkbenchSource) close() { C.gbWorkbenchCaptureClose(s.handle) }

func (s *macWorkbenchSource) input(e desktopInput) error {
	if !C.gbWorkbenchCaptureValid(s.handle) {
		return errors.New("the macOS display changed")
	}
	if e.Type == "move" || e.Type == "button" || e.Type == "wheel" {
		s.point = C.gbWorkbenchPoint(s.handle, C.double(*e.X), C.double(*e.Y))
	}
	switch e.Type {
	case "reset":
		s.reset()
	case "move":
		button, event := 0, C.CGEventType(C.kCGEventMouseMoved)
		for i, dragging := range s.buttons {
			if dragging {
				button = i
				event = macDragEvents[i]
				break
			}
		}
		C.gbWorkbenchMouse(s.point, C.int(button), event, s.flags(), 0)
	case "button":
		s.button(*e.Button, *e.Down)
	case "wheel":
		C.gbWorkbenchWheel(s.point, C.int32_t(e.DX), C.int32_t(e.DY), s.flags())
	case "key":
		if code, ok := macWorkbenchKeys[e.Code]; ok {
			s.key(code, *e.Down)
		}
	case "text":
		units := utf16.Encode([]rune(e.Text))
		C.gbWorkbenchText((*C.UniChar)(unsafe.Pointer(&units[0])), C.size_t(len(units)))
	}
	return nil
}

func (s *macWorkbenchSource) reset() {
	permission, _ := ProbeNativeDesktopPermissions()
	if permission.Console == "unlocked" && permission.Accessibility {
		for code := range s.keys {
			s.key(code, false)
		}
		for button := range s.buttons {
			s.button(button, false)
		}
	}
	clear(s.keys)
	s.buttons = [3]bool{}
	s.lastClick, s.clicks = time.Time{}, 0
}

func (s *macWorkbenchSource) key(code C.CGKeyCode, down bool) {
	if down {
		s.keys[code] = true
	} else {
		if !s.keys[code] {
			return
		}
		delete(s.keys, code)
	}
	C.gbWorkbenchKey(code, C.bool(down), s.flags())
}

func (s *macWorkbenchSource) flags() C.CGEventFlags {
	var flags C.CGEventFlags
	for _, pair := range macModifierKeys {
		if s.keys[pair.left] || s.keys[pair.right] {
			flags |= pair.flag
		}
	}
	return flags
}

func (s *macWorkbenchSource) button(button int, down bool) {
	if s.buttons[button] == down {
		return
	}
	s.buttons[button] = down
	event := macUpEvents[button]
	if down {
		event = macDownEvents[button]
		now := time.Now()
		distance := math.Hypot(float64(s.point.x-s.lastPoint.x), float64(s.point.y-s.lastPoint.y))
		if button == s.lastButton && distance <= 4 && now.Sub(s.lastClick) <= 450*time.Millisecond {
			s.clicks = min(3, s.clicks+1)
		} else {
			s.clicks = 1
		}
		s.lastClick, s.lastPoint, s.lastButton = now, s.point, button
	}
	C.gbWorkbenchMouse(s.point, C.int(button), event, s.flags(), C.int(s.clicks))
}

var (
	macDragEvents   = [...]C.CGEventType{C.kCGEventLeftMouseDragged, C.kCGEventOtherMouseDragged, C.kCGEventRightMouseDragged}
	macDownEvents   = [...]C.CGEventType{C.kCGEventLeftMouseDown, C.kCGEventOtherMouseDown, C.kCGEventRightMouseDown}
	macUpEvents     = [...]C.CGEventType{C.kCGEventLeftMouseUp, C.kCGEventOtherMouseUp, C.kCGEventRightMouseUp}
	macModifierKeys = [...]struct {
		left, right C.CGKeyCode
		flag        C.CGEventFlags
	}{
		{56, 60, C.kCGEventFlagMaskShift}, {58, 61, C.kCGEventFlagMaskAlternate},
		{59, 62, C.kCGEventFlagMaskControl}, {55, 54, C.kCGEventFlagMaskCommand},
	}
)

// Browser KeyboardEvent.code to macOS virtual key code, shared in meaning with
// the standalone macOS computer endpoint.
var macWorkbenchKeys = map[string]C.CGKeyCode{
	"KeyA": 0, "KeyS": 1, "KeyD": 2, "KeyF": 3, "KeyH": 4, "KeyG": 5, "KeyZ": 6, "KeyX": 7,
	"KeyC": 8, "KeyV": 9, "KeyB": 11, "KeyQ": 12, "KeyW": 13, "KeyE": 14, "KeyR": 15, "KeyY": 16,
	"KeyT": 17, "Digit1": 18, "Digit2": 19, "Digit3": 20, "Digit4": 21, "Digit6": 22, "Digit5": 23,
	"Equal": 24, "Digit9": 25, "Digit7": 26, "Minus": 27, "Digit8": 28, "Digit0": 29, "BracketRight": 30,
	"KeyO": 31, "KeyU": 32, "BracketLeft": 33, "KeyI": 34, "KeyP": 35, "Enter": 36, "KeyL": 37, "KeyJ": 38,
	"Quote": 39, "KeyK": 40, "Semicolon": 41, "Backslash": 42, "Comma": 43, "Slash": 44, "KeyN": 45,
	"KeyM": 46, "Period": 47, "Tab": 48, "Space": 49, "Backquote": 50, "Backspace": 51, "Escape": 53,
	"MetaRight": 54, "MetaLeft": 55, "ShiftLeft": 56, "AltLeft": 58, "ControlLeft": 59, "ShiftRight": 60,
	"AltRight": 61, "ControlRight": 62, "F5": 96, "F6": 97, "F7": 98, "F3": 99, "F8": 100, "F9": 101,
	"F11": 103, "F10": 109, "F12": 111, "Home": 115, "PageUp": 116, "Delete": 117, "F4": 118, "End": 119,
	"F2": 120, "PageDown": 121, "F1": 122, "ArrowLeft": 123, "ArrowRight": 124, "ArrowDown": 125, "ArrowUp": 126,
	"NumpadDecimal": 65, "NumpadMultiply": 67, "NumpadAdd": 69, "NumLock": 71, "NumpadDivide": 75,
	"NumpadEnter": 76, "NumpadSubtract": 78, "NumpadEqual": 81, "Numpad0": 82, "Numpad1": 83,
	"Numpad2": 84, "Numpad3": 85, "Numpad4": 86, "Numpad5": 87, "Numpad6": 88, "Numpad7": 89,
	"Numpad8": 91, "Numpad9": 92,
}
