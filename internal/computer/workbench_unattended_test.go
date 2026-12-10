package computer

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

const workbenchTestRealm = "target-account"

func TestWorkbenchUnattendedPolicyPersistsAndIsAccountScoped(t *testing.T) {
	home := t.TempDir()
	if err := os.WriteFile(filepath.Join(home, workbenchSettingsFile), []byte(`{"enabled":true}`), 0o600); err != nil {
		t.Fatal(err)
	}
	w := unattendedTestHost(t, home)
	accountPeer := link.Request{
		DeviceID: "workbench-key", TunnelID: "desktop-tunnel", AccountKind: relayaccount.WorkbenchClient,
		AccountDeviceID: "desktop", AccountRealm: workbenchTestRealm,
	}
	invite := link.Request{DeviceID: "invited-key", TunnelID: "invitation-tunnel"}
	open := remoteRequest{Mode: "terminal", RequestID: "terminal-legacy"}
	for _, peer := range []link.Request{accountPeer, invite} {
		session := unattendedTestCall(t, w, peer, "session.open", open, "").(map[string]any)
		if session["state"] != "pending" {
			t.Fatalf("legacy policy approved a session without confirmation: %+v", session)
		}
		params := remoteRequest{SessionID: session["sessionId"].(string), Cols: 80, Rows: 24}
		unattendedTestCall(t, w, peer, "terminal.open", params, "SESSION_CLOSED")
		unattendedTestManage(t, w, "approve", params.SessionID, workbenchTestRealm)
	}
	if _, err := w.Manage(t.Context(), "enable-unattended", "", ""); err == nil {
		t.Fatal("unattended access was configured without a signed-in account")
	}
	legacy := unattendedTestCall(t, w, accountPeer, "session.open", open, "").(map[string]any)
	unattendedTestManage(t, w, "enable-unattended", "", workbenchTestRealm)
	closed := unattendedTestCall(t, w, accountPeer, "session.status", remoteRequest{SessionID: legacy["sessionId"].(string)}, "").(map[string]any)
	if closed["state"] != "closed" || closed["reason"] != "remote_access_policy_changed" {
		t.Fatalf("the policy change left a legacy session active: %+v", closed)
	}
	w.Close()
	w = unattendedTestHost(t, home)
	status := unattendedTestManage(t, w, "status", "", workbenchTestRealm).(map[string]any)
	if status["unattended"] != true || status["terminal"] != true {
		t.Fatalf("unattended access did not survive a host restart: %+v", status)
	}
	other := accountPeer
	other.AccountRealm = "another-account"
	noDevice := accountPeer
	noDevice.AccountDeviceID = ""
	for _, peer := range []link.Request{invite, other, noDevice} {
		hello := unattendedTestCall(t, w, peer, "computer.hello", nil, "").(map[string]any)
		if hello["enabled"] != false || hello["terminal"] != false {
			t.Fatalf("the account policy exposed remote access to an unapproved connection: %+v", hello)
		}
		unattendedTestCall(t, w, peer, "session.open", open, "SCOPE_DENIED")
	}
	phone := link.Request{
		DeviceID: "phone-key", TunnelID: "mobile-tunnel", AccountKind: relayaccount.TeamClient,
		AccountDeviceID: "phone", AccountRealm: workbenchTestRealm,
	}
	for _, peer := range []link.Request{accountPeer, phone} {
		session := unattendedTestCall(t, w, peer, "session.open", open, "").(map[string]any)
		if session["state"] != "approved" {
			t.Fatalf("a signed-in %s still required approval: %+v", peer.AccountKind, session)
		}
		w.Disconnected(peer.DeviceID, peer.TunnelID)
		closed := unattendedTestCall(t, w, peer, "session.status", remoteRequest{SessionID: session["sessionId"].(string)}, "").(map[string]any)
		if closed["state"] != "closed" || closed["reason"] != "tunnel_closed" {
			t.Fatalf("closing the authenticated tunnel left a session active: %+v", closed)
		}
	}
}

func TestWorkbenchUnattendedDesktopPermissionsAndRevocation(t *testing.T) {
	w := unattendedTestHost(t, t.TempDir())
	platform := &fixtureWorkbenchDesktop{}
	w.host.mu.Lock()
	w.host.desktop = platform
	w.host.mu.Unlock()
	unattendedTestManage(t, w, "enable-unattended", "", workbenchTestRealm)
	peer := link.Request{
		DeviceID: "workbench-key", TunnelID: "workbench-tunnel", SessionView: "desktop-view-id-1",
		AccountKind: relayaccount.WorkbenchClient, AccountDeviceID: "workbench", AccountRealm: workbenchTestRealm,
	}
	open := remoteRequest{Mode: "desktop", RequestID: "desktop-unattended"}
	unattendedTestCall(t, w, peer, "session.open", open, "DESKTOP_UNAVAILABLE")
	platform.view.Store(true)
	session := unattendedTestCall(t, w, peer, "session.open", open, "").(map[string]any)
	if session["state"] != "approved" || session["control"] != false || platform.starts.Load() != 1 {
		t.Fatalf("unattended access did not start in view-only mode: %+v", session)
	}
	other := peer
	other.TunnelID = "second-tunnel"
	unattendedTestCall(t, w, other, "session.open", open, "BUSY")
	params := remoteRequest{SessionID: session["sessionId"].(string)}
	otherView := peer
	otherView.SessionView = "desktop-view-id-2"
	unattendedTestCall(t, w, otherView, "desktop.frame", params, "SESSION_NOT_FOUND")
	down := true
	input := params
	input.Input = &desktopInput{Type: "key", Code: "KeyA", Down: &down}
	unattendedTestCall(t, w, peer, "desktop.input", input, "SCOPE_DENIED")
	platform.input.Store(true)
	unattendedTestCall(t, w, peer, "desktop.requestControl", params, "CONTROL_UNAVAILABLE")
	frame := unattendedTestCall(t, w, peer, "desktop.frame", params, "").(desktopFrame)
	if frame.Sequence != 1 {
		t.Fatalf("unattended desktop produced no live frame: %+v", frame)
	}
	platform.input.Store(false)
	unattendedTestCall(t, w, peer, "desktop.requestControl", params, "CONTROL_UNAVAILABLE")
	platform.input.Store(true)
	controlled := unattendedTestCall(t, w, peer, "desktop.requestControl", params, "").(map[string]any)
	if controlled["control"] != true || controlled["controlPending"] != false {
		t.Fatalf("an unattended control request still requires approval: %+v", controlled)
	}
	unattendedTestCall(t, w, peer, "desktop.input", input, "")
	unattendedTestManage(t, w, "revoke-control", params.SessionID, workbenchTestRealm)
	unattendedTestCall(t, w, peer, "desktop.requestControl", params, "SCOPE_DENIED")
	unattendedTestCall(t, w, peer, "desktop.input", input, "SCOPE_DENIED")
	status := unattendedTestCall(t, w, peer, "session.status", params, "").(map[string]any)
	if status["state"] != "approved" || status["control"] != false || platform.source.inputs.Load() != 1 || platform.source.resets.Load() != 1 {
		t.Fatalf("control revocation did not preserve view-only access: %+v", status)
	}
	unattendedTestManage(t, w, "disable", "", workbenchTestRealm)
	unattendedTestCall(t, w, peer, "desktop.frame", params, "REMOTE_ACCESS_DISABLED")
	if platform.source.closed.Load() != 1 {
		t.Fatal("disabling unattended access did not close desktop capture")
	}
}

func unattendedTestHost(t *testing.T, home string) *WorkbenchHost {
	t.Helper()
	w, err := NewWorkbenchHost(t.Context(), home, "Test Mac")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(w.Close)
	return w
}

func unattendedTestCall(t *testing.T, w *WorkbenchHost, peer link.Request, method string, payload any, wantError string) any {
	t.Helper()
	data, err := json.Marshal(payload)
	if err != nil {
		t.Fatal(err)
	}
	result, err := w.Call(t.Context(), method, data, peer)
	var fault *link.CallError
	if (wantError == "" && err != nil) || (wantError != "" && (!errors.As(err, &fault) || fault.Code != wantError)) {
		t.Fatalf("%s: wanted %q, got %v", method, wantError, err)
	}
	return result
}

func unattendedTestManage(t *testing.T, w *WorkbenchHost, action, id, realm string) any {
	t.Helper()
	result, err := w.Manage(t.Context(), action, id, realm)
	if err != nil {
		t.Fatalf("owner %s: %v", action, err)
	}
	return result
}
