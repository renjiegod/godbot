package computer

import (
	"encoding/json"
	"errors"
	"sync/atomic"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
)

type fixtureWorkbenchDesktop struct {
	source fixtureDesktopSource
	view   atomic.Bool
	input  atomic.Bool
	starts atomic.Int32
}

func (p *fixtureWorkbenchDesktop) status() desktopCapability {
	return desktopCapability{supported: true, view: p.view.Load(), control: p.input.Load(), reason: "fixture"}
}

func (p *fixtureWorkbenchDesktop) start() (desktopSource, error) {
	p.starts.Add(1)
	return &p.source, nil
}

type fixtureDesktopSource struct {
	inputs atomic.Int32
	resets atomic.Int32
	closed atomic.Int32
}

type fixturePermissionDesktop struct {
	fixtureWorkbenchDesktop
	permission NativeDesktopPermissions
	requested  bool
}

func (p *fixturePermissionDesktop) status() desktopCapability {
	return desktopCapability{supported: true, permissions: &p.permission}
}

func (p *fixturePermissionDesktop) requestPermission(string) error {
	p.requested = true
	return nil
}

func TestWorkbenchStaleSupervisorDoesNotPromptAgain(t *testing.T) {
	platform := &fixturePermissionDesktop{permission: NativeDesktopPermissions{Console: "unlocked", Reason: restartMacService}}
	for _, pane := range []string{"screen", "accessibility"} {
		err := requestWorkbenchDesktopPermission(platform, pane)
		if err == nil || err.Error() != restartMacService || platform.requested {
			t.Fatalf("unexpected %s permission request: %v", pane, err)
		}
	}
	platform.permission.Reason = ""
	if err := requestWorkbenchDesktopPermission(platform, "screen"); err != nil || !platform.requested {
		t.Fatalf("ordinary permission request blocked: %v", err)
	}
}

func (s *fixtureDesktopSource) frame(after uint64) (desktopFrame, error) {
	if after != 0 {
		return desktopFrame{}, nil
	}
	return desktopFrame{Sequence: 1, Width: 480, Height: 270, JPEG: []byte("frame")}, nil
}

func (s *fixtureDesktopSource) input(desktopInput) error {
	s.inputs.Add(1)
	return nil
}
func (s *fixtureDesktopSource) reset() { s.resets.Add(1) }
func (s *fixtureDesktopSource) close() { s.closed.Add(1) }

func TestWorkbenchDesktopConsentAndRevoke(t *testing.T) {
	w, err := NewWorkbenchHost(t.Context(), t.TempDir(), "Test Mac")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(w.Close)
	platform := &fixtureWorkbenchDesktop{}
	w.host.mu.Lock()
	w.host.desktop = platform
	w.host.mu.Unlock()
	platform.view.Store(true)
	platform.input.Store(true)
	peer := link.Request{DeviceID: "paired-device", TunnelID: "tunnel", SessionView: "desktop-view-id-1"}
	call := func(from link.Request, method string, params any, wantError string) any {
		t.Helper()
		body, err := json.Marshal(params)
		if err != nil {
			t.Fatal(err)
		}
		result, err := w.Call(t.Context(), method, body, from)
		var fault *link.CallError
		if (wantError == "" && err != nil) || (wantError != "" && (!errors.As(err, &fault) || fault.Code != wantError)) {
			t.Fatalf("%s: wanted %q, got %v", method, wantError, err)
		}
		return result
	}
	manage := func(action, id string) any {
		t.Helper()
		result, err := w.Manage(t.Context(), action, id, "")
		if err != nil {
			t.Fatalf("owner %s: %v", action, err)
		}
		return result
	}
	open := map[string]string{"mode": "desktop", "requestId": "desktop-fixture"}
	call(peer, "session.open", open, "REMOTE_ACCESS_DISABLED")
	manage("enable", "")
	platform.view.Store(false)
	call(peer, "session.open", open, "DESKTOP_UNAVAILABLE")
	platform.view.Store(true)
	pending := call(peer, "session.open", open, "").(map[string]any)
	sid := pending["sessionId"].(string)
	params := map[string]any{"sessionId": sid}
	call(peer, "desktop.frame", params, "SESSION_CLOSED")
	call(peer, "approve-control", params, "METHOD_NOT_FOUND")
	if platform.starts.Load() != 0 || pending["state"] != "pending" {
		t.Fatal("the desktop started before owner approval")
	}

	manage("approve", sid)
	wrongView := peer
	wrongView.SessionView = "different-tab"
	call(wrongView, "desktop.frame", params, "SESSION_NOT_FOUND")
	call(peer, "terminal.open", params, "SCOPE_DENIED")
	frame := call(peer, "desktop.frame", params, "").(desktopFrame)
	if frame.Sequence != 1 || string(frame.JPEG) != "frame" || platform.starts.Load() != 1 {
		t.Fatalf("view approval did not yield a frame: %+v", frame)
	}
	input := map[string]any{"sessionId": sid, "input": map[string]any{"type": "key", "code": "KeyA", "down": true}}
	call(peer, "desktop.input", input, "SCOPE_DENIED")
	controlID := func() string {
		call(peer, "desktop.requestControl", params, "")
		row := manage("sessions", "").([]any)[0].(map[string]any)
		return row["controlRequestId"].(string)
	}
	denied := controlID()
	manage("deny-control", denied)
	request := controlID()
	if _, err := w.Manage(t.Context(), "approve-control", denied, ""); err == nil || denied == request {
		t.Fatal("a stale approval was accepted for a later control request")
	}
	manage("approve-control", request)
	call(peer, "desktop.input", input, "")
	manage("revoke-control", sid)
	call(peer, "desktop.input", input, "SCOPE_DENIED")
	status := call(peer, "session.renew", params, "").(map[string]any)
	if platform.source.inputs.Load() != 1 || platform.source.resets.Load() != 1 ||
		status["state"] != "approved" || status["control"] != false {
		t.Fatalf("control revocation did not preserve view-only access: %+v", status)
	}
	manage("disable", "")
	if platform.source.closed.Load() != 1 {
		t.Fatal("disabling sharing did not close the capture source")
	}
	call(peer, "desktop.frame", params, "REMOTE_ACCESS_DISABLED")
}
