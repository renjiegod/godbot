package gateway

import (
	"bytes"
	"crypto/ed25519"
	"crypto/rand"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/identity"
)

func withAccounts(t *testing.T, options ...harnessOption) *harness {
	t.Helper()
	st, err := account.Open("")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	return newHarness(t, append(options, func(opts *Options) { opts.Accounts = st })...)
}

func (h *harness) accountRequest(method, path, token string, body any, status int, out any) {
	h.t.Helper()
	payload, err := json.Marshal(body)
	if err != nil {
		h.t.Fatal(err)
	}
	w := httptest.NewRecorder()
	r := httptest.NewRequest(method, accountPath+path, bytes.NewReader(payload))
	r.RemoteAddr = "127.0.0.1:10000"
	r.Header.Set("Content-Type", "application/json")
	if token != "" {
		r.Header.Set("Authorization", "Bearer "+token)
	}
	h.gw.ServeAccounts(w, r)
	if w.Code != status {
		h.t.Fatalf("%s %s = %d, want %d: %s", method, path, w.Code, status, w.Body.String())
	}
	if out != nil {
		if err := json.Unmarshal(w.Body.Bytes(), out); err != nil {
			h.t.Fatal(err)
		}
	}
}

func (h *harness) registerAccount(username string) (account.Login, ed25519.PrivateKey, account.Session) {
	h.t.Helper()
	public, key, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		h.t.Fatal(err)
	}
	in := account.Login{Username: username, LoginProof: newDevice(h.t).token, AccountKey: identity.ToBase64URL(public), Name: "desktop"}
	var session account.Session
	h.accountRequest(http.MethodPost, "register", "", in, http.StatusOK, &session)
	return in, key, session
}

func signedLink(d device, owner account.Session, kind, role string, key ed25519.PrivateKey) account.LinkInput {
	msg := strings.Join([]string{"godbot-account-link-v1", owner.AccountID, owner.DeviceID, d.id, d.key, kind, role}, "\x00")
	return account.LinkInput{Link: account.Link{DeviceID: d.id, IdentityKey: d.key, Kind: kind, Role: role, Signature: identity.ToBase64URL(ed25519.Sign(key, []byte(msg)))}, AccessToken: d.token}
}

func (h *harness) bind(session account.Session, status int, identities ...account.LinkInput) {
	h.t.Helper()
	h.accountRequest(http.MethodPost, "devices/links", session.Token, map[string]any{"links": identities}, status, nil)
}

func (h *harness) accountHello(d device, role, token string) *client {
	h.t.Helper()
	c := h.connect()
	c.send("hello", map[string]any{
		"role": role, "deviceId": d.id, "identityKey": d.key, "accessToken": d.token,
		"protocols": []int{1}, "capabilities": []string{RelayCapability, account.Capability}, "accountToken": token,
	})
	return c
}

func (h *harness) accountDevices(owner account.Session) []account.Device {
	h.t.Helper()
	var out struct{ Devices []account.Device }
	h.accountRequest(http.MethodGet, "devices", owner.Token, nil, http.StatusOK, &out)
	return out.Devices
}

func TestAccountDirectoryAndConnectionAuthorization(t *testing.T) {
	h := withAccounts(t)
	login, signingKey, desktop := h.registerAccount("alice")
	_, otherKey, other := h.registerAccount("bob")
	var mobile account.Session
	login.Name, login.AccountKey = "phone", ""
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusOK, &mobile)
	if mobile.AccountID != desktop.AccountID || mobile.DeviceID == desktop.DeviceID || mobile.Token == desktop.Token || mobile.AccountKey != desktop.AccountKey {
		t.Fatal("login did not create a new device in the same account")
	}

	workbench, phone, computer, outsider := newDevice(t), newDevice(t), newDevice(t), newDevice(t)
	phoneBinding := signedLink(phone, mobile, "team-client", "client", signingKey)
	h.bind(mobile, http.StatusNoContent, phoneBinding)
	h.bind(other, http.StatusNoContent, signedLink(outsider, other, "team-client", "client", otherKey))
	h.bind(desktop, http.StatusNoContent, signedLink(workbench, desktop, "team-host", "host", signingKey), signedLink(computer, desktop, "computer-host", "host", signingKey))

	if devices := h.accountDevices(other); len(devices) != 1 || len(devices[0].Links) != 1 || devices[0].Links[0].DeviceID != outsider.id {
		t.Fatalf("another account can see private devices: %v", devices)
	}
	for _, d := range h.accountDevices(desktop) {
		for _, endpoint := range d.Links {
			if endpoint.Online || endpoint.Signature == "" {
				t.Fatalf("unconnected binding should be signed and offline: %v", endpoint)
			}
		}
	}

	host := h.accountHello(workbench, "host", desktop.Token)
	if caps, _ := json.Marshal(host.expect("hello.ack")["capabilities"]); string(caps) != `["transport.relay","account.devices.v1"]` {
		t.Fatalf("missing account capability: %s", caps)
	}
	controller := h.accountHello(phone, "client", mobile.Token)
	controller.expect("hello.ack")
	cs := h.accountHello(computer, "host", desktop.Token)
	cs.expect("hello.ack")
	foreign := h.accountHello(outsider, "client", other.Token)
	foreign.expect("hello.ack")
	foreign.send("connect.request", map[string]any{"hostDeviceId": workbench.id, "account": true})
	foreign.expectError(CodeHostOffline)
	controller.send("connect.request", map[string]any{"hostDeviceId": computer.id, "account": true})
	controller.expectError(CodeHostOffline)

	// An account host is private even when a client uses the legacy request.
	// A genuinely legacy host continues to accept manual pairing requests.
	legacy := h.hello(newDevice(t), "client")
	legacy.send("connect.request", map[string]any{"hostDeviceId": workbench.id, "account": true})
	legacy.expectError(CodeHostOffline)
	legacy.send("connect.request", map[string]any{"hostDeviceId": workbench.id})
	legacy.expectError(CodeHostOffline)
	legacy.send("connect.request", map[string]any{"hostDeviceId": workbench.id, "account": false})
	legacy.expectError(CodeHostOffline)
	d := newDevice(t)
	legacyHost := h.hello(d, "host")
	legacy.send("connect.request", map[string]any{"hostDeviceId": d.id})
	if in := legacyHost.expect("connect.incoming"); in["account"] != nil {
		t.Fatalf("legacy request received account grant: %v", in)
	}
	controller.send("connect.request", map[string]any{"hostDeviceId": workbench.id, "account": true})
	incoming := host.expect("connect.incoming")
	member, ok := incoming["account"].(map[string]any)
	if !ok || member["deviceId"] != mobile.DeviceID || member["kind"] != phoneBinding.Kind || member["signature"] != phoneBinding.Signature || incoming["clientIdentityKey"] != phone.key {
		t.Fatalf("unexpected account context: %v", incoming)
	}
	connectionID := incoming["connectionId"]
	host.send("connect.accepted", map[string]any{"connectionId": connectionID})
	controller.expect("connect.accepted")
	controller.send("secure.handshake", map[string]any{"connectionId": connectionID, "targetDeviceId": workbench.id, "step": 1, "data": "encrypted1"})
	host.expect("secure.handshake")
	host.send("secure.handshake", map[string]any{"connectionId": connectionID, "targetDeviceId": phone.id, "step": 2, "data": "encrypted2"})
	controller.expect("secure.handshake")
	controller.send("relay", map[string]any{"connectionId": connectionID, "targetDeviceId": workbench.id, "counter": 0, "ciphertext": "opaque"})
	if p := host.expect("relay"); p["ciphertext"] != "opaque" {
		t.Fatal("relay changed ciphertext")
	}

	h.accountRequest(http.MethodPatch, "devices/"+mobile.DeviceID, desktop.Token, map[string]string{"name": "Phone"}, http.StatusNoContent, nil)
	controller.send("relay", map[string]any{"connectionId": connectionID, "targetDeviceId": workbench.id, "counter": 1, "ciphertext": "after-rename"})
	if p := host.expect("relay"); p["ciphertext"] != "after-rename" {
		t.Fatal("rename interrupted the active link")
	}

	// Existing account links survive an unauthorized delete and are closed on
	// an authorized delete. The revoked bearer cannot authenticate again.
	h.accountRequest(http.MethodDelete, "devices/"+mobile.DeviceID, other.Token, nil, http.StatusNotFound, nil)
	h.accountRequest(http.MethodDelete, "devices/"+mobile.DeviceID, desktop.Token, nil, http.StatusNoContent, nil)
	if p := host.expectError(CodeAuthInvalid); p["connectionId"] != connectionID {
		t.Fatalf("wrong account link closed: %v", p)
	}
	if status := controller.expectClose(); status != 4001 {
		t.Fatalf("revoked account device close status: %d", status)
	}
	h.accountRequest(http.MethodGet, "devices", mobile.Token, nil, http.StatusUnauthorized, nil)
	h.accountHello(phone, "client", mobile.Token).expectError(CodeAuthInvalid)
	if devices := h.accountDevices(desktop); len(devices) != 1 || len(devices[0].Links) != 2 || !devices[0].Links[0].Online || !devices[0].Links[1].Online {
		t.Fatalf("revocation or online readback incorrect: %v", devices)
	}
}

func TestAccountRenameRequiresAuthorizedEnrollment(t *testing.T) {
	h := withAccounts(t)
	login, key, owner := h.registerAccount("rename-owner")
	_, foreignKey, foreign := h.registerAccount("rename-foreign")
	d := newDevice(t)
	binding := signedLink(d, owner, "team-host", "host", key)
	h.bind(owner, http.StatusNoContent, binding)
	h.bind(foreign, http.StatusNoContent, signedLink(newDevice(t), foreign, "team-client", "client", foreignKey))
	login.AccountKey, login.Name = "", "Phone"
	var phone account.Session
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusOK, &phone)
	path := "devices/" + owner.DeviceID
	name := map[string]string{"name": " \u2003工作站 \t"}
	var failure struct{ Code string }
	renameFails := func(path, token string, body any, status int, code string) {
		t.Helper()
		h.accountRequest(http.MethodPatch, path, token, body, status, &failure)
		if failure.Code != code {
			t.Fatalf("rename error = %q, want %q", failure.Code, code)
		}
	}
	renameFails(path, "", name, http.StatusUnauthorized, CodeAuthInvalid)
	renameFails(path, phone.Token, name, http.StatusForbidden, "ENROLLMENT_REQUIRED")
	renameFails(path, foreign.Token, name, http.StatusNotFound, "DEVICE_NOT_FOUND")
	renameFails("devices/links", owner.Token, name, http.StatusBadRequest, "INVALID_REQUEST")
	for _, invalid := range []string{" \u2003\t", "in\nternal", strings.Repeat("界", 43)} {
		renameFails(path, owner.Token, map[string]string{"name": invalid}, http.StatusBadRequest, "INVALID_REQUEST")
	}
	renameFails(path, owner.Token, map[string]string{}, http.StatusBadRequest, "INVALID_REQUEST")
	if devices := h.accountDevices(owner); len(devices) != 2 || devices[0].Name != "desktop" && devices[1].Name != "desktop" {
		t.Fatalf("a rejected rename changed the device directory: %v", devices)
	}
	if devices := h.accountDevices(foreign); len(devices) != 1 || devices[0].Name != "desktop" {
		t.Fatalf("a rejected rename changed the foreign device: %v", devices)
	}
	h.bind(phone, http.StatusNoContent, signedLink(newDevice(t), phone, "team-client", "client", key))

	// An enrolled device can rename itself or a peer; a retried request is idempotent.
	h.accountRequest(http.MethodPatch, "devices/"+phone.DeviceID, phone.Token, map[string]string{"name": "Mobile"}, http.StatusNoContent, nil)
	h.accountRequest(http.MethodPatch, path, phone.Token, name, http.StatusNoContent, nil)
	h.accountRequest(http.MethodPatch, path, phone.Token, name, http.StatusNoContent, nil)
	devices := make(map[string]account.Device)
	for _, device := range h.accountDevices(owner) {
		devices[device.DeviceID] = device
	}
	if target := devices[owner.DeviceID]; target.Name != "工作站" || len(target.Links) != 1 || target.Links[0] != binding.Link {
		t.Fatalf("account device name or signed link differs: %v", target)
	}
	if devices[phone.DeviceID].Name != "Mobile" {
		t.Fatalf("account device was not renamed: %v", devices[phone.DeviceID])
	}
	h.accountRequest(http.MethodDelete, path, owner.Token, nil, http.StatusNoContent, nil)
	renameFails(path, phone.Token, name, http.StatusNotFound, "DEVICE_NOT_FOUND")
}

func TestAccountBindIsAtomicAndVerifiesCredentials(t *testing.T) {
	h := withAccounts(t)
	login, key, owner := h.registerAccount("owner")
	h.accountRequest(http.MethodPost, "register", "", login, http.StatusConflict, nil)
	login.LoginProof = newDevice(t).token
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusUnauthorized, nil)
	first, second := newDevice(t), newDevice(t)
	good := signedLink(first, owner, "team-host", "host", key)
	changed := signedLink(second, owner, "team-host", "host", key)
	changed.Kind = "computer-host"
	h.bind(owner, http.StatusBadRequest, good, changed)
	h.accountRequest(http.MethodGet, "devices", owner.Token, nil, http.StatusForbidden, nil)
	h.bind(owner, http.StatusNoContent, good)
	h.bind(owner, http.StatusNoContent, good)
	bad := first
	bad.token = newDevice(t).token
	h.accountHello(bad, "host", owner.Token).expectError(CodeAuthInvalid)
	socket := h.accountHello(first, "host", owner.Token)
	socket.expect("hello.ack")
	changed = good
	changed.AccessToken = bad.token
	h.bind(owner, http.StatusConflict, changed)
	socket.send("ping", map[string]any{"nonce": "alive"})
	socket.expect("pong")
}

func TestAccountDirectoryRequiresSignedEnrollment(t *testing.T) {
	h := withAccounts(t)
	login, key, owner := h.registerAccount("enrollment")
	device := newDevice(t)
	h.bind(owner, http.StatusNoContent, signedLink(device, owner, "team-host", "host", key))
	login.AccountKey = ""
	var pending account.Session
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusOK, &pending)
	var failure struct{ Code string }
	h.accountRequest(http.MethodGet, "devices", pending.Token, nil, http.StatusForbidden, &failure)
	if failure.Code != "ENROLLMENT_REQUIRED" {
		t.Fatalf("device list enrollment response: %v", failure)
	}
	h.accountRequest(http.MethodDelete, "devices/"+owner.DeviceID, pending.Token, nil, http.StatusForbidden, &failure)
	if failure.Code != "ENROLLMENT_REQUIRED" {
		t.Fatalf("other-device revocation enrollment response: %v", failure)
	}
	h.accountRequest(http.MethodDelete, "devices/"+pending.DeviceID, pending.Token, nil, http.StatusNoContent, nil)
	if devices := h.accountDevices(owner); len(devices) != 1 || devices[0].DeviceID != owner.DeviceID {
		t.Fatalf("revocation removed wrong device: %v", devices)
	}
}

func TestAccountTransportAndLoginLimit(t *testing.T) {
	h := withAccounts(t)
	w := httptest.NewRecorder()
	r := httptest.NewRequest(http.MethodGet, accountPath+"devices", nil)
	r.RemoteAddr = "127.0.0.1:10000"
	r.Header.Set("X-Forwarded-For", "192.0.2.1")
	r.Header.Set("X-Forwarded-Proto", "https")
	h.gw.ServeAccounts(w, r)
	if w.Code != http.StatusForbidden {
		t.Fatalf("account accepted an untrusted transport: %d", w.Code)
	}
	trusted := withAccounts(t, func(opts *Options) { opts.TrustProxy = true })
	w = httptest.NewRecorder()
	trusted.gw.ServeAccounts(w, r)
	if w.Code != http.StatusUnauthorized {
		t.Fatalf("account refused trusted HTTPS forwarding: %d", w.Code)
	}
	w = httptest.NewRecorder()
	r.Header.Set("X-Forwarded-Proto", "http")
	trusted.gw.ServeAccounts(w, r)
	if w.Code != http.StatusForbidden {
		t.Fatalf("account accepted plaintext through trusted proxy: %d", w.Code)
	}
	login, _, _ := h.registerAccount("limited")
	login.LoginProof = newDevice(t).token
	for i := 0; i < 59; i++ {
		h.accountRequest(http.MethodPost, "login", "", login, http.StatusUnauthorized, nil)
	}
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusTooManyRequests, nil)
}
