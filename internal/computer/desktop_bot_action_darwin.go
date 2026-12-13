//go:build darwin && cgo && godbot_mac_capture_native

package computer

/*
#include <stdlib.h>
#include "desktop_bot_action_darwin.h"
*/
import "C"

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"runtime/cgo"
	"unsafe"
)

func (action BotWindowAction) approvalLabel() string {
	switch action.Kind {
	case "typeText":
		return fmt.Sprintf("Type this text: %q", action.Text)
	case "pressKey":
		return "Press " + action.Key
	case "scroll":
		return fmt.Sprintf("Scroll (%+d, %+d) pixels at (%.2f%%, %.2f%%)", action.DeltaX, action.DeltaY, *action.X*100, *action.Y*100)
	case "drag":
		return fmt.Sprintf("Drag from (%.2f%%, %.2f%%) to (%.2f%%, %.2f%%)", *action.X*100, *action.Y*100,
			*action.ToX*100, *action.ToY*100)
	case "pressElement":
		return fmt.Sprintf("Press the button at (%.2f%%, %.2f%%)", *action.X*100, *action.Y*100)
	case "setElementText":
		return fmt.Sprintf("Replace the text at (%.2f%%, %.2f%%) with %q", *action.X*100, *action.Y*100, action.Text)
	default:
		verb := map[string]string{"click": "Click", "doubleClick": "Double-click", "rightClick": "Right-click"}[action.Kind]
		return fmt.Sprintf("%s at (%.2f%%, %.2f%%)", verb, *action.X*100, *action.Y*100)
	}
}

func macBotWindowFingerprint(identity macSCKWindowIdentity) string {
	processStart := uint64(C.gbMacBotWindowProcessStart(C.int32_t(identity.pid)))
	return macBotWindowFingerprintForProcess(identity, processStart)
}

func macBotWindowFingerprintForProcess(identity macSCKWindowIdentity, processStart uint64) string {
	if !identity.valid() || processStart == 0 {
		return ""
	}
	bounds := identity.bounds
	sum := sha256.Sum256(fmt.Appendf(nil, "%d/%d/%d/%g/%g/%g/%g",
		identity.id, identity.pid, processStart, bounds.x, bounds.y, bounds.width, bounds.height))
	return hex.EncodeToString(sum[:])
}

type macBotWindowActionCall struct {
	permitted func() bool
	finished  chan C.int
}

func prepareMacBotWindow(req macBotObservationRequest, identity macSCKWindowIdentity, permitted func() bool) (string, error) {
	processStart := C.gbMacBotWindowProcessStart(C.int32_t(identity.pid))
	fingerprint := macBotWindowFingerprintForProcess(identity, uint64(processStart))
	if fingerprint == "" || !permitted() {
		return "", errMacBotObserveAuthority
	}
	if req.Action == nil {
		return fingerprint, nil
	}
	if req.Window != fingerprint {
		return "", errMacOwnerChanged
	}
	action := req.Action
	kind, exists := macBotWindowActionKinds[action.Kind]
	key, knownKey := macWorkbenchKeys[action.Key]
	if !exists || action.Kind == "pressKey" && !knownKey {
		return "", ErrBotWindowActionRefused
	}
	native := C.GBBotWindowAction{kind: kind,
		deltaX: C.int(action.DeltaX), deltaY: C.int(action.DeltaY), key: C.int(key)}
	if action.X != nil && action.Y != nil {
		native.x, native.y = C.double(*action.X), C.double(*action.Y)
	}
	if action.ToX != nil && action.ToY != nil {
		native.toX, native.toY = C.double(*action.ToX), C.double(*action.ToY)
	}
	var content *C.char
	if action.Text != "" {
		content = C.CString(action.Text)
		defer C.free(unsafe.Pointer(content))
	}
	selected := C.GBSCKWindowIdentity{window: C.uint32_t(identity.id), owner: C.int32_t(identity.pid),
		x: C.double(identity.bounds.x), y: C.double(identity.bounds.y),
		width: C.double(identity.bounds.width), height: C.double(identity.bounds.height)}
	call := macBotWindowActionCall{permitted: permitted, finished: make(chan C.int, 1)}
	token := cgo.NewHandle(call)
	defer token.Delete()
	C.gbMacBotWindowPost(C.uintptr_t(token), selected, processStart, native, content)
	switch <-call.finished {
	case C.GBBotInputPosted:
		return fingerprint, nil
	case C.GBBotInputUnconfirmed:
		return "", ErrBotWindowActionUnconfirmed
	default:
		return "", ErrBotWindowActionRefused
	}
}

var macBotWindowActionKinds = map[string]C.int{
	"click": C.GBBotClick, "doubleClick": C.GBBotDoubleClick, "rightClick": C.GBBotRightClick,
	"scroll": C.GBBotScroll, "pressKey": C.GBBotPressKey, "typeText": C.GBBotTypeText,
	"pressElement": C.GBBotPressElement, "setElementText": C.GBBotSetElementText, "drag": C.GBBotDrag,
}

//export goGBMacBotWindowActionPermitted
func goGBMacBotWindowActionPermitted(token C.uintptr_t) C.int {
	if !cgo.Handle(token).Value().(macBotWindowActionCall).permitted() {
		return 0
	}
	permission, err := ProbeNativeDesktopPermissions()
	if err != nil || permission.Console != "unlocked" || !permission.Accessibility || !permission.ScreenRecording {
		return 0
	}
	return 1
}

//export goGBMacBotWindowActionFinished
func goGBMacBotWindowActionFinished(token C.uintptr_t, result C.int) {
	cgo.Handle(token).Value().(macBotWindowActionCall).finished <- result
}
