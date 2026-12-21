package gateway

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"encoding/json"
	"encoding/pem"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/push"
)

func pushHarness(t *testing.T) (*harness, *fakeSender) {
	sender := &fakeSender{errFor: map[string]error{}}
	return newHarness(t, func(o *Options) { o.Push = sender }), sender
}

// pushPeers connects a host and a phone that both negotiated push.
func pushPeers(t *testing.T, h *harness) (host, phone *client, hostDev, phoneDev device) {
	hostDev, phoneDev = newDevice(t), newDevice(t)
	host = h.hello(hostDev, "host", RelayCapability, PushCapability)
	phone = h.hello(phoneDev, "client", RelayCapability, PushCapability)
	return
}

func result(t *testing.T, c *client, ref string) (bool, string) {
	t.Helper()
	p := c.expect("push.result")
	if p["ref"] != ref {
		t.Fatalf("push.result ref %v, want %s", p["ref"], ref)
	}
	code, _ := p["code"].(string)
	return p["ok"] == true, code
}

func TestPushCapabilityNegotiation(t *testing.T) {
	h, _ := pushHarness(t)
	d := newDevice(t)
	c := h.connect()
	c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token,
		"protocols": []int{1}, "capabilities": []string{PushCapability, RelayCapability}})
	if caps, _ := json.Marshal(c.expect("hello.ack")["capabilities"]); string(caps) != `["transport.relay","push.fcm.v1"]` {
		t.Fatalf("capabilities %s", caps)
	}
	plain := h.hello(newDevice(t), "client")
	plain.send("push.register", map[string]any{"token": "t", "hosts": []string{}})
	plain.expectError(CodeInvalidMessage)
	if plain.expectClose() != 4001 {
		t.Fatal("push frame from a peer that did not negotiate push must be fatal")
	}
}

func TestPushRegister(t *testing.T) {
	h, _ := pushHarness(t)
	host, phone, hostDev, phoneDev := pushPeers(t, h)

	ref := host.send("push.register", map[string]any{"token": "t", "hosts": []string{}})
	if ok, code := result(t, host, ref); ok || code != CodePushNotAllowed {
		t.Fatalf("host register: %v %s", ok, code)
	}
	bad := []map[string]any{
		{"hosts": []string{hostDev.id}},
		{"token": "", "hosts": []string{hostDev.id}},
		{"token": strings.Repeat("a", MaxPushTokenLength+1), "hosts": []string{}},
		{"token": 7, "hosts": []string{}},
		{"token": "t"},
		{"token": "t", "hosts": "x"},
		{"token": "t", "hosts": []any{1}},
		{"token": "t", "hosts": []string{"not-a-device"}},
		{"token": "t", "hosts": make([]string, MaxPushHosts+1)},
	}
	for _, p := range bad {
		ref := phone.send("push.register", p)
		if ok, code := result(t, phone, ref); ok || code != CodeInvalidMessage {
			t.Fatalf("%v: %v %s", p, ok, code)
		}
	}
	ref = phone.send("push.register", map[string]any{"token": "fcm-1", "hosts": []string{hostDev.id, hostDev.id}})
	if ok, _ := result(t, phone, ref); !ok {
		t.Fatal("register refused")
	}
	reg, ok := h.store.GetPush(phoneDev.id)
	if !ok || reg.Token != "fcm-1" || len(reg.Hosts) != 1 {
		t.Fatalf("registration %+v", reg)
	}
	ref = phone.send("push.register", map[string]any{"token": nil})
	if ok, _ := result(t, phone, ref); !ok {
		t.Fatal("unregister refused")
	}
	if _, ok := h.store.GetPush(phoneDev.id); ok {
		t.Fatal("registration kept after unregister")
	}
	// push.result from a peer is answered, never fatal.
	ref = phone.send("push.result", map[string]any{"ref": "x", "ok": true})
	if ok, code := result(t, phone, ref); ok || code != CodeInvalidMessage {
		t.Fatalf("push.result from a peer: %v %s", ok, code)
	}
	phone.send("ping", map[string]any{"nonce": "still-open"})
	phone.expect("pong")
}

func TestPushSend(t *testing.T) {
	h, sender := pushHarness(t)
	host, phone, hostDev, phoneDev := pushPeers(t, h)
	stranger := h.hello(newDevice(t), "host", RelayCapability, PushCapability)

	send := func(c *client, p map[string]any) (bool, string) {
		t.Helper()
		return result(t, c, c.send("push.send", p))
	}
	msg := func(extra map[string]any) map[string]any {
		p := map[string]any{"targetDeviceId": phoneDev.id, "ciphertext": "Y2lwaGVy"}
		for k, v := range extra {
			p[k] = v
		}
		return p
	}
	if ok, code := send(host, msg(nil)); ok || code != CodePushTokenUnknown {
		t.Fatalf("before register: %v %s", ok, code)
	}
	ref := phone.send("push.register", map[string]any{"token": "fcm-1", "hosts": []string{hostDev.id}})
	result(t, phone, ref)

	if ok, code := send(phone, msg(nil)); ok || code != CodePushNotAllowed {
		t.Fatalf("phone sending: %v %s", ok, code)
	}
	if ok, code := send(stranger, msg(nil)); ok || code != CodePushNotAllowed {
		t.Fatalf("unlisted host: %v %s", ok, code)
	}
	for _, p := range []map[string]any{
		{"targetDeviceId": "nope", "ciphertext": "x"},
		msg(map[string]any{"ciphertext": "has=padding"}),
		msg(map[string]any{"ciphertext": strings.Repeat("a", MaxCiphertextChars+1)}),
		msg(map[string]any{"ciphertext": ""}),
		msg(map[string]any{"collapseKey": ""}),
		msg(map[string]any{"collapseKey": strings.Repeat("k", MaxCollapseKeyLen+1)}),
		msg(map[string]any{"ttlSeconds": -1}),
		msg(map[string]any{"ttlSeconds": 1.5}),
		msg(map[string]any{"ttlSeconds": MaxPushTTLSeconds + 1}),
		msg(map[string]any{"ttlSeconds": "60"}),
	} {
		if ok, code := send(host, p); ok || code != CodeInvalidMessage {
			t.Fatalf("%v: %v %s", p, ok, code)
		}
	}
	if ok, code := send(host, msg(map[string]any{"collapseKey": "approval", "ttlSeconds": 120})); !ok {
		t.Fatalf("send: %s", code)
	}
	if ok, code := send(host, msg(map[string]any{"collapseKey": nil})); !ok {
		t.Fatalf("send with defaults: %s", code)
	}
	got := sender.sent()
	if len(got) != 2 {
		t.Fatalf("FCM got %d messages", len(got))
	}
	if got[0] != (push.Message{Token: "fcm-1", HostID: hostDev.id, Ciphertext: "Y2lwaGVy", CollapseKey: "approval", TTLSeconds: 120}) {
		t.Fatalf("message %+v", got[0])
	}
	if got[1].TTLSeconds != DefaultPushTTL || got[1].CollapseKey != "" {
		t.Fatalf("defaults %+v", got[1])
	}

	// A token FCM no longer accepts is removed.
	sender.mu.Lock()
	sender.errFor["fcm-1"] = push.ErrTokenInvalid
	sender.mu.Unlock()
	if ok, code := send(host, msg(nil)); ok || code != CodePushTokenUnknown {
		t.Fatalf("unregistered token: %v %s", ok, code)
	}
	if _, ok := h.store.GetPush(phoneDev.id); ok {
		t.Fatal("token kept after FCM rejected it")
	}
	result(t, phone, phone.send("push.register", map[string]any{"token": "fcm-2", "hosts": []string{hostDev.id}}))
	sender.mu.Lock()
	sender.errFor["fcm-2"] = errors.New("FCM answered HTTP 503")
	sender.mu.Unlock()
	if ok, code := send(host, msg(nil)); ok || code != CodePushUnavailable {
		t.Fatalf("FCM down: %v %s", ok, code)
	}
	if _, ok := h.store.GetPush(phoneDev.id); !ok {
		t.Fatal("token removed after a temporary failure")
	}
}

func TestPushRateLimits(t *testing.T) {
	h, _ := pushHarness(t)
	hostDev := newDevice(t)
	host := h.hello(hostDev, "host", RelayCapability, PushCapability)
	phones := make([]device, 7)
	for i := range phones {
		phones[i] = newDevice(t)
		c := h.hello(phones[i], "client", RelayCapability, PushCapability)
		result(t, c, c.send("push.register", map[string]any{"token": "t", "hosts": []string{hostDev.id}}))
	}
	send := func(target device) (bool, string) {
		return result(t, host, host.send("push.send", map[string]any{"targetDeviceId": target.id, "ciphertext": "x"}))
	}
	for i := 0; i < PushPairPerMinute; i++ {
		if ok, code := send(phones[0]); !ok {
			t.Fatalf("push %d: %s", i, code)
		}
	}
	if ok, code := send(phones[0]); ok || code != CodeRateLimited {
		t.Fatalf("21st push to one phone: %v %s", ok, code)
	}
	for _, p := range phones[1:6] {
		for i := 0; i < PushPairPerMinute; i++ {
			if ok, code := send(p); !ok {
				t.Fatalf("push: %s", code)
			}
		}
	}
	if ok, code := send(phones[6]); ok || code != CodeRateLimited {
		t.Fatalf("121st push from one host: %v %s", ok, code)
	}
	h.clk.Advance(time.Minute)
	if ok, code := send(phones[0]); !ok {
		t.Fatalf("after a minute: %s", code)
	}
}

func TestPushThroughFCMClient(t *testing.T) {
	var mu sync.Mutex
	var bodies []string
	mux := http.NewServeMux()
	mux.HandleFunc("POST /token", func(w http.ResponseWriter, r *http.Request) {
		_, _ = io.WriteString(w, `{"access_token":"a","token_type":"Bearer","expires_in":3600}`)
	})
	mux.HandleFunc("POST /v1/projects/godbot-test/messages:send", func(w http.ResponseWriter, r *http.Request) {
		b, _ := io.ReadAll(r.Body)
		mu.Lock()
		bodies = append(bodies, string(b))
		mu.Unlock()
		if strings.Contains(string(b), `"token":"gone"`) {
			w.WriteHeader(http.StatusNotFound)
			_, _ = io.WriteString(w, `{"error":{"code":404,"status":"NOT_FOUND","details":[{"errorCode":"UNREGISTERED"}]}}`)
			return
		}
		_, _ = io.WriteString(w, `{"name":"projects/godbot-test/messages/1"}`)
	})
	google := httptest.NewServer(mux)
	defer google.Close()
	key, _ := rsa.GenerateKey(rand.Reader, 2048)
	der, _ := x509.MarshalPKCS8PrivateKey(key)
	creds, _ := json.Marshal(map[string]string{"type": "service_account", "project_id": "godbot-test", "private_key_id": "k",
		"private_key":  string(pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: der})),
		"client_email": "r@godbot-test.iam.gserviceaccount.com", "token_uri": google.URL + "/token"})
	fcm, err := push.NewFCM(push.FCMOptions{Credentials: creds, Endpoint: google.URL})
	if err != nil {
		t.Fatal(err)
	}
	h := newHarness(t, func(o *Options) { o.Push = fcm })
	host, phone, hostDev, phoneDev := pushPeers(t, h)
	result(t, phone, phone.send("push.register", map[string]any{"token": "fcm-token", "hosts": []string{hostDev.id}}))
	if ok, code := result(t, host, host.send("push.send", map[string]any{"targetDeviceId": phoneDev.id, "ciphertext": "AAEC", "collapseKey": "q"})); !ok {
		t.Fatalf("send: %s", code)
	}
	mu.Lock()
	body := bodies[0]
	mu.Unlock()
	want := `{"message":{"token":"fcm-token","android":{"priority":"HIGH","ttl":"3600s","collapse_key":"q"},"data":{"c":"AAEC","h":"` + hostDev.id + `","v":"1"}}}`
	if body != want {
		t.Fatalf("FCM body\n got %s\nwant %s", body, want)
	}
	result(t, phone, phone.send("push.register", map[string]any{"token": "gone", "hosts": []string{hostDev.id}}))
	if ok, code := result(t, host, host.send("push.send", map[string]any{"targetDeviceId": phoneDev.id, "ciphertext": "AAEC"})); ok || code != CodePushTokenUnknown {
		t.Fatalf("unregistered: %v %s", ok, code)
	}
}
