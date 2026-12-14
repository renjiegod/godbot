package computer

import (
	"context"
	"encoding/json"
	"errors"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/link"
)

type fixtureBotControl struct {
	calls, closes atomic.Int32
	reading       chan struct{}
}

func (b *fixtureBotControl) Call(ctx context.Context, method string, raw json.RawMessage) (any, error) {
	b.calls.Add(1)
	if method == "native.read" {
		close(b.reading)
		<-ctx.Done()
		return nil, ctx.Err()
	}
	return method + ":" + string(raw), nil
}

func (b *fixtureBotControl) Close() { b.closes.Add(1) }

func TestWorkbenchBotControlsRequireSeparateApprovalAndEndOnDisconnect(t *testing.T) {
	w := unattendedTestHost(t, t.TempDir())
	peer := link.Request{DeviceID: "device", TunnelID: "tunnel", SessionView: "workbench-view-001"}
	native, browser := &fixtureBotControl{reading: make(chan struct{})}, &fixtureBotControl{}
	w.SetBotControls(func() WorkbenchControl { return native }, func() WorkbenchControl { return browser })
	call := func(method string, params remoteRequest, want string) any {
		t.Helper()
		return unattendedTestCall(t, w, peer, method, params, want)
	}
	const request = `{"botId":"bot","sessionId":"part"}`
	open := remoteRequest{Mode: "native", RequestID: "ask-for-native"}
	hello := call("computer.hello", remoteRequest{}, "").(map[string]any)
	if hello["nativeTerminal"] != true || hello["browser"] != true || hello["enabled"] != false {
		t.Fatalf("wrong capability handshake: %+v", hello)
	}
	call("session.open", open, "REMOTE_ACCESS_DISABLED")
	unattendedTestManage(t, w, "enable", "", "")
	anon := peer
	anon.SessionView = ""
	unattendedTestCall(t, w, anon, "session.open", open, "METHOD_NOT_FOUND")
	session := func(mode string) remoteRequest {
		t.Helper()
		result := call("session.open", remoteRequest{Mode: mode, RequestID: "ask-for-" + mode}, "").(map[string]any)
		if result["mode"] != mode || result["state"] != "pending" {
			t.Fatalf("wrong approval: %+v", result)
		}
		return remoteRequest{SessionID: result["sessionId"].(string), Request: json.RawMessage(request)}
	}
	params := session("native")
	call("native.open", params, "SESSION_CLOSED")
	unattendedTestManage(t, w, "approve", params.SessionID, "")
	other := peer
	other.SessionView = "workbench-view-002"
	unattendedTestCall(t, w, other, "native.open", params, "SESSION_NOT_FOUND")
	call("terminal.open", params, "SCOPE_DENIED")
	call("browser.call", params, "SCOPE_DENIED")
	call("native.dispatch", params, "METHOD_NOT_FOUND")
	if result := call("native.open", params, ""); result != "native.open:"+request || native.calls.Load() != 1 {
		t.Fatalf("unexpected native dispatch: %v", result)
	}
	read := make(chan error, 1)
	raw, _ := json.Marshal(params)
	go func() {
		_, err := w.Call(t.Context(), "native.read", raw, peer)
		read <- err
	}()
	select {
	case <-native.reading:
	case <-time.After(2 * time.Second):
		t.Fatal("terminal read never started")
	}
	call("session.renew", params, "")
	w.Disconnected(peer.DeviceID, peer.TunnelID)
	select {
	case err := <-read:
		var fault *link.CallError
		if !errors.As(err, &fault) || fault.Code != "SESSION_CLOSED" {
			t.Fatalf("revoked read: %v", err)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("terminal read survived disconnect")
	}
	call("session.close", params, "")
	call("native.open", params, "SESSION_CLOSED")
	if native.closes.Load() != 1 {
		t.Fatal("native terminal not released exactly once")
	}

	params = session("browser")
	call("browser.call", params, "SESSION_CLOSED")
	unattendedTestManage(t, w, "approve", params.SessionID, "")
	call("native.open", params, "SCOPE_DENIED")
	call("terminal.open", params, "SCOPE_DENIED")
	if result := call("browser.call", params, ""); result != "browser.call:"+request || browser.calls.Load() != 1 {
		t.Fatalf("unexpected browser dispatch: %v", result)
	}
	unattendedTestManage(t, w, "disable", "", "")
	if browser.closes.Load() != 1 {
		t.Fatal("browser not released on revocation")
	}
	call("browser.call", params, "REMOTE_ACCESS_DISABLED")
}

func TestWorkbenchNoBotControlWithoutHostIntegration(t *testing.T) {
	w := unattendedTestHost(t, t.TempDir())
	unattendedTestManage(t, w, "enable", "", "")
	peer := link.Request{DeviceID: "device", TunnelID: "tunnel", SessionView: "workbench-view-001"}
	for _, mode := range []string{"native", "browser"} {
		unattendedTestCall(t, w, peer, "session.open", remoteRequest{Mode: mode, RequestID: "try-" + mode}, "METHOD_NOT_FOUND")
	}
}
