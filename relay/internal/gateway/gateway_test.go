package gateway

import (
	"encoding/json"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/store"
)

func TestHelloAck(t *testing.T) {
	h := newHarness(t)
	d := newDevice(t)
	c := h.connect()
	c.send("hello", map[string]any{"role": "host", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token,
		"protocols": []any{2, 1.0}, "capabilities": []string{"x", RelayCapability, PushCapability}, "clientVersion": "t"})
	ack := c.expect("hello.ack")
	want := map[string]any{"protocol": 1.0, "serverVersion": "godbot-relay/test", "heartbeatIntervalMs": 25000.0,
		"maxControlFrameBytes": 65536.0, "maxRelayFrameBytes": 1048576.0}
	for k, v := range want {
		if ack[k] != v {
			t.Errorf("%s = %v, want %v", k, ack[k], v)
		}
	}
	if s, _ := ack["connectionSessionId"].(string); len(s) != 36 {
		t.Errorf("connectionSessionId %v", ack["connectionSessionId"])
	}
	// No push without FCM configured, even when offered.
	if caps, _ := json.Marshal(ack["capabilities"]); string(caps) != `["transport.relay"]` {
		t.Errorf("capabilities %s", caps)
	}

	other := h.hello(newDevice(t), "client", "something-else")
	_ = other
}

func TestHelloWithoutRelayCapabilityGetsEmptyList(t *testing.T) {
	h := newHarness(t)
	d := newDevice(t)
	c := h.connect()
	c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{}})
	if caps, _ := json.Marshal(c.expect("hello.ack")["capabilities"]); string(caps) != `[]` {
		t.Fatalf("capabilities %s", caps)
	}
}

func TestHelloFailures(t *testing.T) {
	h := newHarness(t)
	d := newDevice(t)
	other := newDevice(t)
	base := func() map[string]any {
		return map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}}
	}
	with := func(k string, v any) map[string]any { p := base(); p[k] = v; return p }
	without := func(k string) map[string]any { p := base(); delete(p, k); return p }
	cases := []struct {
		name    string
		typ     string
		payload map[string]any
		code    string
	}{
		{"first frame is not hello", "ping", map[string]any{}, CodeAuthRequired},
		{"bad role", "hello", with("role", "admin"), CodeAuthInvalid},
		{"token of 31", "hello", with("accessToken", strings.Repeat("a", 31)), CodeAuthInvalid},
		{"token of 257", "hello", with("accessToken", strings.Repeat("a", 257)), CodeAuthInvalid},
		{"id of another key", "hello", with("deviceId", other.id), CodeAuthInvalid},
		{"bad key", "hello", with("identityKey", "not-a-key"), CodeAuthInvalid},
		{"capability not a string", "hello", with("capabilities", []any{RelayCapability, 1}), CodeAuthInvalid},
		{"protocols missing", "hello", without("protocols"), CodeAuthInvalid},
		{"protocols not an array", "hello", with("protocols", 1), CodeAuthInvalid},
		{"no protocol 1", "hello", with("protocols", []any{2, "1"}), CodeUnsupportedVersion},
	}
	for _, tc := range cases {
		c := h.connect()
		c.send(tc.typ, tc.payload)
		p := c.expectError(tc.code)
		if p["retryable"] != false || p["message"] != tc.code || p["connectionId"] != nil {
			t.Errorf("%s: payload %v", tc.name, p)
		}
		if status := c.expectClose(); status != 4001 {
			t.Errorf("%s: close %d, want 4001", tc.name, status)
		}
	}
	// None of the failures registered the device.
	if _, ok := h.store.Get(d.id); ok {
		t.Fatal("failed hello registered the device")
	}
}

func TestFirstTokenClaimsTheID(t *testing.T) {
	h := newHarness(t)
	d := newDevice(t)
	h.hello(d, "client")
	again := d
	again.token = newDevice(t).token
	c := h.connect()
	c.send("hello", map[string]any{"role": "client", "deviceId": again.id, "identityKey": again.key, "accessToken": again.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	c.expectError(CodeAuthInvalid)
	h.hello(d, "client")
	asHost := h.connect()
	asHost.send("hello", map[string]any{"role": "host", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	asHost.expectError(CodeAuthInvalid)
}

func TestFailedHelloLeavesTheLivePeerAlone(t *testing.T) {
	h := newHarness(t)
	host, phone, hostDev, phoneDev, id := h.pair()
	_ = hostDev
	bad := h.connect()
	bad.send("hello", map[string]any{"role": "client", "deviceId": phoneDev.id, "identityKey": phoneDev.key, "accessToken": newDevice(t).token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	bad.expectError(CodeAuthInvalid)
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": hostDev.id, "counter": 0, "ciphertext": "x"})
	host.expect("relay")
}

func TestReplacedConnection(t *testing.T) {
	h := newHarness(t)
	host, phone, _, phoneDev, id := h.pair()
	h.hello(phoneDev, "client")
	if status := phone.expectClose(); status != 4003 {
		t.Fatalf("old socket closed with %d, want 4003", status)
	}
	p := host.expectError(CodeConnectionReplaced)
	if p["connectionId"] != id || p["retryable"] != true {
		t.Fatalf("E3: %v", p)
	}
}

func TestLinkFlowForwardsFramesUnchanged(t *testing.T) {
	h := newHarness(t)
	host, phone, hostDev, phoneDev, id := h.pair()
	raw := `{"v":1,"id":"keep-me","type":"relay","timestamp":123.5,"payload":{"connectionId":"` + id + `","targetDeviceId":"` + hostDev.id + `","counter":0,"ciphertext":"abc","extra":{"x":[1]}},"top":"level"}`
	phone.sendRaw(raw)
	if got := host.expectRaw().raw; got != raw {
		t.Fatalf("forwarded frame changed:\n got %s\nwant %s", got, raw)
	}
	host.send("relay", map[string]any{"connectionId": id, "targetDeviceId": phoneDev.id, "counter": 0, "ciphertext": "def"})
	if p := phone.expect("relay"); p["ciphertext"] != "def" {
		t.Fatalf("relay to phone: %v", p)
	}
	// Each direction has its own counter; it must grow.
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": hostDev.id, "counter": 5, "ciphertext": "x"})
	host.expect("relay")
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": hostDev.id, "counter": 5, "ciphertext": "x"})
	for _, c := range []*client{phone, host} {
		p := c.expectError(CodeInvalidMessage)
		if p["connectionId"] != id || p["retryable"] != true {
			t.Fatalf("E3 for a repeated counter: %v", p)
		}
	}
	// The sockets stay open: the phone can ask again.
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	host.expect("connect.incoming")
}

func TestRelayValidation(t *testing.T) {
	cases := map[string]map[string]any{
		"fractional counter":    {"counter": 1.5, "ciphertext": "x"},
		"string counter":        {"counter": "1", "ciphertext": "x"},
		"unsafe counter":        {"counter": 9007199254740992.0, "ciphertext": "x"},
		"negative counter":      {"counter": -1, "ciphertext": "x"},
		"ciphertext not string": {"counter": 0, "ciphertext": 7},
	}
	for name, extra := range cases {
		t.Run(name, func(t *testing.T) {
			h := newHarness(t)
			host, phone, hostDev, _, id := h.pair()
			payload := map[string]any{"connectionId": id, "targetDeviceId": hostDev.id}
			for k, v := range extra {
				payload[k] = v
			}
			phone.send("relay", payload)
			phone.expectError(CodeInvalidMessage)
			host.expectError(CodeInvalidMessage)
		})
	}
}

func TestRelayBeforeReady(t *testing.T) {
	h := newHarness(t)
	hostDev, phoneDev := newDevice(t), newDevice(t)
	host := h.hello(hostDev, "host")
	phone := h.hello(phoneDev, "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	id := host.expect("connect.incoming")["connectionId"]
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": hostDev.id, "counter": 0, "ciphertext": "x"})
	phone.expectError(CodeInvalidMessage)
	host.expectError(CodeInvalidMessage)
}

func TestHandshakeOrder(t *testing.T) {
	h := newHarness(t)
	hostDev, phoneDev := newDevice(t), newDevice(t)
	host := h.hello(hostDev, "host")
	phone := h.hello(phoneDev, "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	id := host.expect("connect.incoming")["connectionId"].(string)
	// The phone may not accept, and step 1 needs an accepted link.
	phone.send("connect.accepted", map[string]any{"connectionId": id})
	phone.expectError(CodeInvalidMessage)
	host.expectError(CodeInvalidMessage)

	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	id = host.expect("connect.incoming")["connectionId"].(string)
	host.send("connect.accepted", map[string]any{"connectionId": id})
	phone.expect("connect.accepted")
	host.send("secure.handshake", map[string]any{"connectionId": id, "targetDeviceId": phoneDev.id, "step": 2, "data": "x"})
	host.expectError(CodeInvalidMessage)
	phone.expectError(CodeInvalidMessage)
}

func TestTargetMustBeTheOtherMember(t *testing.T) {
	h := newHarness(t)
	host, phone, _, _, id := h.pair()
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": newDevice(t).id, "counter": 0, "ciphertext": "x"})
	phone.expectError(CodeConnectionNotFound)
	host.expectError(CodeConnectionNotFound)
}

func TestUnknownConnectionGetsE2AndStaysOpen(t *testing.T) {
	h := newHarness(t)
	phone := h.hello(newDevice(t), "client")
	phone.send("relay", map[string]any{"connectionId": "nope", "targetDeviceId": "x", "counter": 0, "ciphertext": "x"})
	p := phone.expectError(CodeConnectionNotFound)
	if p["connectionId"] != "nope" || p["retryable"] != false {
		t.Fatalf("E2: %v", p)
	}
	phone.send("ping", map[string]any{"nonce": 7})
	if p := phone.expect("pong"); p["nonce"] != 7.0 {
		t.Fatalf("pong: %v", p)
	}
}

func TestFrameWithoutConnectionIDIsFatal(t *testing.T) {
	h := newHarness(t)
	phone := h.hello(newDevice(t), "client")
	phone.send("hello", map[string]any{})
	phone.expectError(CodeConnectionNotFound)
	if status := phone.expectClose(); status != 4001 {
		t.Fatalf("close %d", status)
	}
}

func TestConnectRejectedIsForwardedWithoutE3(t *testing.T) {
	h := newHarness(t)
	hostDev, phoneDev := newDevice(t), newDevice(t)
	host := h.hello(hostDev, "host")
	phone := h.hello(phoneDev, "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	id := host.expect("connect.incoming")["connectionId"]
	host.send("connect.rejected", map[string]any{"connectionId": id, "code": "NOT_PAIRED", "message": "NOT_PAIRED"})
	if p := phone.expect("connect.rejected"); p["code"] != "NOT_PAIRED" {
		t.Fatalf("rejected: %v", p)
	}
	host.quiet()
	h.waitFor("link removed", func() bool { return h.gw.Stats().Links == 0 })
}

func TestHostOfflineKeepsTheSocket(t *testing.T) {
	h := newHarness(t)
	phone := h.hello(newDevice(t), "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": newDevice(t).id})
	p := phone.expectError(CodeHostOffline)
	if p["message"] != "The computer is offline." || p["retryable"] != true {
		t.Fatalf("E4: %v", p)
	}
	other := h.hello(newDevice(t), "client")
	_ = other
	phone.send("connect.request", map[string]any{"hostDeviceId": 42})
	phone.expectError(CodeHostOffline)
}

func TestConnectRequestRules(t *testing.T) {
	h := newHarness(t)
	hostDev := newDevice(t)
	host := h.hello(hostDev, "host")
	host.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	host.expectError(CodeInvalidMessage)
	if host.expectClose() != 4001 {
		t.Fatal("host not closed")
	}

	noRelayHost := newDevice(t)
	h.hello(noRelayHost, "host", "other")
	phone := h.hello(newDevice(t), "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": noRelayHost.id})
	phone.expectError(CodeCapability)
	if phone.expectClose() != 4001 {
		t.Fatal("phone not closed")
	}
}

func TestNewRequestReplacesThePhonesOldLink(t *testing.T) {
	h := newHarness(t)
	host, phone, hostDev, _, id := h.pair()
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	for _, c := range []*client{host, phone} {
		p := c.expectError(CodeConnectionReplaced)
		if p["connectionId"] != id {
			t.Fatalf("E3: %v", p)
		}
	}
	host.expect("connect.incoming")
}

func TestMaxLinks(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.MaxLinks = 1 })
	hostDev := newDevice(t)
	host := h.hello(hostDev, "host")
	first := h.hello(newDevice(t), "client")
	first.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	host.expect("connect.incoming")
	second := h.hello(newDevice(t), "client")
	second.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	second.expectError(CodeRateLimited)
	if second.expectClose() != 4001 {
		t.Fatal("not closed")
	}
}

func TestPingPong(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	c.send("ping", map[string]any{"nonce": "n-1"})
	if p := c.expect("pong"); p["nonce"] != "n-1" {
		t.Fatalf("pong %v", p)
	}
	c.send("ping", map[string]any{})
	if p := c.expect("pong"); len(p) != 0 {
		t.Fatalf("pong without nonce %v", p)
	}
	c.sendRaw(`{"v":1,"id":"a","type":"ping","timestamp":1,"payload":[1,2]}`)
	if p := c.expect("pong"); len(p) != 0 {
		t.Fatalf("pong for array payload %v", p)
	}
}

func TestHeartbeat(t *testing.T) {
	h := newHarness(t)
	host, phone, hostDev, _, id := h.pair()
	// The phone stays silent (or answers with the wrong nonce) and is dropped
	// once more than 75 s have passed since its last matching pong, its hello.
	for i := 0; i < 3; i++ {
		h.clk.Advance(HeartbeatInterval)
		h.answerPing(host, hostDev.id)
		if p := phone.expect("ping"); p["nonce"] == nil {
			t.Fatal("ping without nonce")
		}
		phone.send("pong", map[string]any{"nonce": "wrong"})
	}
	h.clk.Advance(HeartbeatInterval)
	if status := phone.expectClose(); status != 4001 {
		t.Fatalf("silent phone closed with %d", status)
	}
	p := host.expectError(CodeConnectionFailed)
	if p["connectionId"] != id {
		t.Fatalf("E3: %v", p)
	}
	if s := h.gw.Stats(); s.Hosts != 1 || s.Clients != 0 {
		t.Fatalf("the answering host must stay: %+v", s)
	}
}

func TestHeartbeatTimingIsStrict(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	// Three beats: 25, 50, 75 s. At 75 s exactly the peer is not yet dead.
	for i := 0; i < 3; i++ {
		h.clk.Advance(HeartbeatInterval)
		c.expect("ping")
	}
	h.clk.Advance(HeartbeatInterval) // 100 s > 75 s
	if status := c.expectClose(); status != 4001 {
		t.Fatalf("closed with %d", status)
	}
}

func TestLinkThatNeverGetsReadyIsDropped(t *testing.T) {
	h := newHarness(t)
	hostDev, phoneDev := newDevice(t), newDevice(t)
	host := h.hello(hostDev, "host")
	phone := h.hello(phoneDev, "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	id := host.expect("connect.incoming")["connectionId"]
	h.clk.Advance(HeartbeatInterval) // 25 s: still inside the 30 s
	h.answerPing(host, hostDev.id)
	h.answerPing(phone, phoneDev.id)
	host.quiet()
	h.clk.Advance(HeartbeatInterval) // 50 s
	for _, c := range []*client{host, phone} {
		p := c.expectError(CodeConnectionFailed)
		if p["connectionId"] != id {
			t.Fatalf("E3: %v", p)
		}
	}
}

func TestHelloDeadline(t *testing.T) {
	h := newHarness(t)
	c := h.connect()
	h.waitFor("socket counted", func() bool { return h.gw.Stats().Sockets == 1 })
	h.clk.Advance(HelloTimeout)
	if status := c.expectClose(); status != -1 {
		t.Fatalf("a socket without hello must be destroyed without a close frame, got %d", status)
	}
	h.waitFor("socket released", func() bool { return h.gw.Stats().Sockets == 0 })
}

func TestBinaryAndOversizedMessages(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	ctx, cancel := contextWithTimeout()
	defer cancel()
	_ = c.ws.Write(ctx, websocket.MessageBinary, []byte(`{}`))
	c.expectError(CodeInvalidMessage)
	if c.expectClose() != 4001 {
		t.Fatal("binary not fatal")
	}

	big := h.hello(newDevice(t), "client")
	big.sendRaw(`{"v":1,"id":"a","type":"ping","timestamp":1,"payload":{"x":"` + strings.Repeat("a", 70_000) + `"}}`)
	big.expectError(CodeInvalidMessage)

	huge := h.hello(newDevice(t), "client")
	ctx2, cancel2 := contextWithTimeout()
	defer cancel2()
	_ = huge.ws.Write(ctx2, websocket.MessageText, []byte(strings.Repeat(" ", (1<<20)+1)))
	if status := huge.expectClose(); status != websocket.StatusMessageTooBig {
		t.Fatalf("over 1 MiB closed with %d", status)
	}
}

func TestInvalidUTF8ClosesWith1007(t *testing.T) {
	h := newHarness(t)
	host, phone, _, _, id := h.pair()
	ctx, cancel := contextWithTimeout()
	defer cancel()
	_ = phone.ws.Write(ctx, websocket.MessageText, []byte{0xff, 0xfe})
	if status := phone.expectClose(); status != websocket.StatusInvalidFramePayloadData {
		t.Fatalf("closed with %d", status)
	}
	p := host.expectError(CodeConnectionFailed)
	if p["connectionId"] != id {
		t.Fatalf("E3: %v", p)
	}
}

func TestPerSocketFrameRate(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	// hello was frame 1 of this second; 511 more pass, the next is too many.
	for i := 0; i < MaxFramesPerSecond; i++ {
		c.send("ping", map[string]any{})
	}
	for i := 0; i < MaxFramesPerSecond-1; i++ {
		c.expect("pong")
	}
	c.expectError(CodeRateLimited)
	if c.expectClose() != 4001 {
		t.Fatal("not closed")
	}
}

func TestPerSocketWindowResetsAfterASecond(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	for i := 0; i < MaxFramesPerSecond-1; i++ {
		c.send("ping", map[string]any{})
	}
	for i := 0; i < MaxFramesPerSecond-1; i++ {
		c.expect("pong")
	}
	h.clk.Advance(time.Second)
	c.send("ping", map[string]any{"nonce": "after"})
	if p := c.expect("pong"); p["nonce"] != "after" {
		t.Fatalf("pong %v", p)
	}
}

func TestHourlyByteBudget(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.MaxBytesPerHour = 450 })
	d := newDevice(t)
	h.hello(d, "client")
	c := h.connect()
	c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	c.expectError(CodeRateLimited)
	h.clk.Advance(time.Hour)
	h.hello(d, "client")
}

func TestNewDevicesPerHour(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.MaxNewDevicesPerHour = 2 })
	known := newDevice(t)
	h.hello(known, "client")
	h.hello(newDevice(t), "client")
	c := h.connect()
	d := newDevice(t)
	c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	c.expectError(CodeRateLimited)
	h.hello(known, "client")
	h.clk.Advance(time.Hour)
	h.hello(newDevice(t), "client")
}

func TestServerFull(t *testing.T) {
	h := newHarness(t, func(o *Options) {
		st, err := store.Open(store.Options{Clock: o.Clock, MaxDevices: 1})
		if err != nil {
			t.Fatal(err)
		}
		o.Store = st
	})
	h.hello(newDevice(t), "client")
	c := h.connect()
	d := newDevice(t)
	c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
	c.expectError(CodeServerFull)
}

func TestUpgradeLimits(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.MaxSocketsPerAddress = 2 })
	a := h.connect()
	h.connect()
	if _, resp, err := h.dial(nil); err == nil || resp == nil || resp.StatusCode != http.StatusTooManyRequests {
		t.Fatalf("third socket: %v %v", resp, err)
	}
	_ = a.ws.CloseNow()
	h.waitFor("slot returned", func() bool {
		c, _, err := h.dial(nil)
		if err != nil {
			return false
		}
		_ = c.ws.CloseNow()
		return true
	})

	all := newHarness(t, func(o *Options) { o.MaxSockets = 1 })
	all.connect()
	all.waitFor("socket counted", func() bool { return all.gw.Stats().Sockets == 1 })
	if _, resp, err := all.dial(nil); err == nil || resp == nil || resp.StatusCode != http.StatusForbidden {
		t.Fatalf("over maxSockets: %v %v", resp, err)
	}
}

func TestOriginCheck(t *testing.T) {
	h := newHarness(t)
	host := strings.TrimPrefix(h.srv.URL, "http://")
	for origin, ok := range map[string]bool{
		"http://" + host:               true,
		"https://evil.example":         false,
		"null":                         false,
		"http://" + host + "/path?x=1": true,
	} {
		_, resp, err := h.dial(http.Header{"Origin": {origin}})
		if ok && err != nil {
			t.Errorf("%s refused: %v", origin, err)
		}
		if !ok && (err == nil || resp == nil || resp.StatusCode != http.StatusForbidden) {
			t.Errorf("%s: %v %v", origin, resp, err)
		}
	}
}

func TestOriginHost(t *testing.T) {
	for origin, want := range map[string]string{
		"http://Example.COM:80":   "example.com",
		"https://example.com:443": "example.com",
		"https://example.com:080": "example.com:80",
		"http://[::1]:8787":       "[::1]:8787",
		"app://Foo":               "Foo",
		"null":                    "",
	} {
		got, _ := originHost(origin)
		if got != want {
			t.Errorf("originHost(%q) = %q, want %q", origin, got, want)
		}
	}
}

func TestTrustedProxyAddress(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.MaxNewDevicesPerHour = 1; o.TrustProxy = true })
	helloFrom := func(xff ...string) string {
		hdr := http.Header{}
		for _, v := range xff {
			hdr.Add("X-Forwarded-For", v)
		}
		c, _, err := h.dial(hdr)
		if err != nil {
			t.Fatal(err)
		}
		d := newDevice(t)
		c.send("hello", map[string]any{"role": "client", "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{RelayCapability}})
		m := c.expectRaw()
		if m.frame["type"] == "error" {
			return m.frame["payload"].(map[string]any)["code"].(string)
		}
		return m.frame["type"].(string)
	}
	if got := helloFrom("203.0.113.9, 198.51.100.1"); got != "hello.ack" {
		t.Fatal(got)
	}
	if got := helloFrom("198.51.100.1"); got != CodeRateLimited {
		t.Fatal(got)
	}
	if got := helloFrom("10.0.0.1", "198.51.100.2"); got != "hello.ack" {
		t.Fatal(got)
	}
	if got := helloFrom("198.51.100.2"); got != CodeRateLimited {
		t.Fatalf("headers are joined before taking the last entry: %s", got)
	}
}

func TestSlowConsumer(t *testing.T) {
	h := newHarness(t)
	host, phone, _, _, id := h.pair()
	h.gw.mu.Lock()
	var hostPeer *peer
	for _, p := range h.gw.peers {
		if p.role == "host" {
			hostPeer = p
		}
	}
	hostPeer.conn.queued.Add(SlowConsumerBytes + 1)
	h.gw.send(hostPeer, []byte(`{}`))
	h.gw.mu.Unlock()
	if status := host.expectClose(); status != 4001 {
		t.Fatalf("slow host closed with %d", status)
	}
	p := phone.expectError(CodeSlowConsumer)
	if p["connectionId"] != id {
		t.Fatalf("E3: %v", p)
	}
}

func TestPrunedPhoneFailsOnConnect(t *testing.T) {
	h := newHarness(t, func(o *Options) { o.DeviceTTL = 30 * time.Minute })
	hostDev, phoneDev := newDevice(t), newDevice(t)
	host := h.hello(hostDev, "host")
	phone := h.hello(phoneDev, "client")
	// Keep both alive for an hour; pruning runs on the heartbeat, at most
	// hourly, and lastSeen only moves on hello.
	for i := 0; i < 6*24; i++ {
		h.clk.Advance(HeartbeatInterval)
		h.answerPing(host, hostDev.id)
		h.answerPing(phone, phoneDev.id)
	}
	if h.store.Len() != 0 {
		t.Fatalf("%d devices left", h.store.Len())
	}
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	phone.expectError(CodeInvalidMessage)
	host.expectError(CodeInvalidMessage)
}

func TestCloseTerminatesEverything(t *testing.T) {
	h := newHarness(t)
	c := h.hello(newDevice(t), "client")
	h.gw.Close()
	if status := c.expectClose(); status != -1 {
		t.Fatalf("shutdown sent a close frame: %d", status)
	}
	if _, resp, err := h.dial(nil); err == nil || resp == nil || resp.StatusCode != http.StatusServiceUnavailable {
		t.Fatalf("upgrade after Close: %v %v", resp, err)
	}
}

func TestStats(t *testing.T) {
	h := newHarness(t)
	h.pair()
	s := h.gw.Stats()
	if s.Hosts != 1 || s.Clients != 1 || s.Links != 1 || s.ReadyLinks != 1 || s.Devices != 2 || s.Sockets != 2 {
		t.Fatalf("stats %+v", s)
	}
	if s.Forwarded["secure.handshake"] != 2 || s.Forwarded["connect.accepted"] != 1 {
		t.Fatalf("forwarded %v", s.Forwarded)
	}
}
