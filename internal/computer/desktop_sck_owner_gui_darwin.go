//go:build darwin && cgo && godbot_mac_capture_native

package computer

/*
#include <stdlib.h>
#include "desktop_sck_owner_gui_darwin.h"
*/
import "C"

import (
	"context"
	"runtime/cgo"
	"sync"
	"unsafe"
)

type macCocoaOwnerPick struct {
	ctx    context.Context
	result func(macOwnerPickResult)
	closed chan struct{}
	window string
}

func (picker *macOwnerPicker) pickFromCocoa(ctx context.Context, request macOwnerPickRequest, retainedOwnerWindow unsafe.Pointer) (macOwnerSelection, error) {
	return picker.pick(ctx, request, macCocoaOwnerWindowDriver(retainedOwnerWindow))
}

// macCocoaOwnerWindowDriver is constructed only by a local UI action. The
// native caller holds the Cocoa parent window until the driver has opened or
// returned. The open handle then retains the parent through sheet cleanup.
func macCocoaOwnerWindowDriver(retainedParent unsafe.Pointer) macOwnerPickDriver {
	return macCocoaWindowPicker(retainedParent, macBotObservationRequest{})
}

func macCocoaWindowPicker(retainedParent unsafe.Pointer, req macBotObservationRequest) macOwnerPickDriver {
	return func(ctx context.Context, result func(macOwnerPickResult)) (func(), error) {
		if retainedParent == nil || C.gbMacSCKSupported() == 0 {
			return nil, errMacOwnerNoGUI
		}
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		picker := &macCocoaOwnerPick{ctx: ctx, result: result, closed: make(chan struct{}), window: req.Window}
		token := cgo.NewHandle(picker)
		var label *C.char
		if req.Bot != "" {
			label = C.CString(req.Bot)
			defer C.free(unsafe.Pointer(label))
		}
		var action *C.char
		var background C.int
		if req.Action != nil {
			action = C.CString(req.Action.approvalLabel())
			defer C.free(unsafe.Pointer(action))
			if req.Action.Background() {
				background = 1
			}
		}
		handle := C.gbMacOwnerPickOpen(C.uintptr_t(token), retainedParent, label, action, background)
		if handle == nil {
			token.Delete()
			return nil, errMacOwnerNoGUI
		}
		return sync.OnceFunc(func() {
			C.gbMacOwnerPickClose(handle)
			<-picker.closed
			C.gbMacOwnerPickRelease(handle)
			token.Delete()
		}), nil
	}
}

// The local owner action must call observeBotFromCocoa on a worker. The picker
// and capture both process their callbacks on Cocoa's main queue.
func (owner *macGraphicalOwner) observeBotFromCocoa(ctx context.Context, req macBotObservationRequest,
	authorize func() macBotObservationGrant, retainedOwnerWindow unsafe.Pointer) (macWindowFrame, error) {
	return owner.botObserver.observe(ctx, req, authorize, macCocoaWindowPicker(retainedOwnerWindow, req),
		func(selection macOwnerSelection) macCaptureSource { return newMacScreenCaptureKitSource(selection) },
		func(selection macOwnerSelection, permitted func() bool) (string, error) {
			return prepareMacBotWindow(req, selection.identity, permitted)
		})
}

func macCocoaOwnerPickForToken(token C.uintptr_t) *macCocoaOwnerPick {
	return cgo.Handle(token).Value().(*macCocoaOwnerPick)
}

//export goGBSCKOwnerCanPick
func goGBSCKOwnerCanPick(token C.uintptr_t) C.int {
	picker := macCocoaOwnerPickForToken(token)
	if picker.ctx.Err() != nil {
		return 0
	}
	permissions, err := ProbeNativeDesktopPermissions()
	if err != nil || permissions.Console != "unlocked" || !permissions.ScreenRecording ||
		picker.window != "" && !permissions.Accessibility {
		return 0
	}
	return 1
}

//export goGBSCKOwnerCanUseWindow
func goGBSCKOwnerCanUseWindow(token C.uintptr_t, native *C.GBSCKWindowIdentity) C.int {
	picker := macCocoaOwnerPickForToken(token)
	if picker.window != "" && macBotWindowFingerprint(newMacSCKIdentity(native)) != picker.window {
		return 0
	}
	return 1
}

func newMacSCKIdentity(native *C.GBSCKWindowIdentity) macSCKWindowIdentity {
	if native == nil {
		return macSCKWindowIdentity{}
	}
	return macSCKWindowIdentity{id: uint32(native.window), pid: int32(native.owner), bounds: macSCKWindowBounds{
		x: float64(native.x), y: float64(native.y), width: float64(native.width), height: float64(native.height),
	}}
}

//export goGBSCKOwnerPicked
func goGBSCKOwnerPicked(token C.uintptr_t, listed, confirmed *C.GBSCKWindowIdentity) {
	macCocoaOwnerPickForToken(token).result(macOwnerPickResult{listed: newMacSCKIdentity(listed), confirmed: newMacSCKIdentity(confirmed)})
}

//export goGBSCKOwnerDenied
func goGBSCKOwnerDenied(token C.uintptr_t, code C.int) {
	err := errMacOwnerNoGUI
	switch code {
	case C.GBOwnerPickChanged:
		err = errMacOwnerChanged
	case C.GBOwnerPickCancelled:
		err = errMacOwnerStopped
	}
	macCocoaOwnerPickForToken(token).result(macOwnerPickResult{err: err})
}

//export goGBSCKOwnerClosed
func goGBSCKOwnerClosed(token C.uintptr_t) {
	close(macCocoaOwnerPickForToken(token).closed)
}
