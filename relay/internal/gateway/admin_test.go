package gateway

import (
	"log/slog"
	"testing"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/events"
)

func withEvents(ring *events.Ring) harnessOption {
	return func(o *Options) { o.Logger = slog.New(events.Tee(slog.DiscardHandler, ring)) }
}

func sendHello(c *client, d device, role string) {
	c.send("hello", map[string]any{
		"role": role, "deviceId": d.id, "identityKey": d.key, "accessToken": d.token,
		"protocols": []int{1}, "capabilities": []string{RelayCapability},
	})
}

func TestPeersAndLinksDescribeTheLiveState(t *testing.T) {
	h := newHarness(t)
	host, phone, hostDev, phoneDev, id := h.pair()

	peers := map[string]PeerInfo{}
	for _, p := range h.gw.Peers() {
		peers[p.ID] = p
	}
	if len(peers) != 2 || peers[hostDev.id].Role != "host" || peers[phoneDev.id].Role != "client" ||
		!peers[phoneDev.id].Since.Equal(t0) || peers[phoneDev.id].Address == "" || peers[hostDev.id].Capabilities[0] != RelayCapability {
		t.Fatalf("peers: %+v", peers)
	}
	links := h.gw.Links()
	if len(links) != 1 || links[0].ID != id || links[0].Host != hostDev.id || links[0].Client != phoneDev.id ||
		links[0].Stage != "ready" || links[0].Frames != 3 || links[0].Bytes == 0 || !links[0].Created.Equal(t0) {
		t.Fatalf("links: %+v", links)
	}
	before := links[0].Bytes
	phone.send("relay", map[string]any{"connectionId": id, "targetDeviceId": hostDev.id, "counter": 0, "ciphertext": "aGk"})
	host.expect("relay")
	if l := h.gw.Links()[0]; l.Frames != 4 || l.Bytes <= before {
		t.Fatalf("after a relay frame: %+v", l)
	}
}

func TestCloseLinkKeepsBothDevicesConnected(t *testing.T) {
	h := newHarness(t)
	host, phone, _, _, id := h.pair()
	if !h.gw.CloseLink(id) || h.gw.CloseLink(id) {
		t.Fatal("CloseLink results")
	}
	for _, c := range []*client{host, phone} {
		if p := c.expectError(CodeConnectionFailed); p["connectionId"] != id {
			t.Fatalf("link error: %v", p)
		}
	}
	if len(h.gw.Links()) != 0 || len(h.gw.Peers()) != 2 {
		t.Fatalf("after CloseLink: %d links, %d peers", len(h.gw.Links()), len(h.gw.Peers()))
	}
}

func TestKickBlockUnblockAndForget(t *testing.T) {
	ring := events.NewRing(100)
	h := newHarness(t, withEvents(ring))
	host, phone, hostDev, phoneDev, _ := h.pair()

	if !h.gw.Kick(phoneDev.id) {
		t.Fatal("Kick of a connected device")
	}
	host.expectError(CodeConnectionFailed) // its link to the phone ended
	if status := phone.expectClose(); status != 4001 {
		t.Fatalf("kicked phone closed with %d", status)
	}
	if h.gw.Kick(phoneDev.id) {
		t.Fatal("Kick of a device that is gone")
	}
	phone = h.hello(phoneDev, "client") // a kicked device may come back

	h.gw.Block(phoneDev.id)
	if status := phone.expectClose(); status != 4001 {
		t.Fatalf("blocked phone closed with %d", status)
	}
	again := h.connect()
	sendHello(again, phoneDev, "client")
	again.expectError(CodeAuthInvalid)
	if status := again.expectClose(); status != websocket.StatusCode(4001) {
		t.Fatalf("refused hello closed with %d", status)
	}
	if !h.gw.Unblock(phoneDev.id) || h.gw.Unblock(phoneDev.id) {
		t.Fatal("Unblock results")
	}
	h.hello(phoneDev, "client")

	if !h.gw.Forget(hostDev.id) {
		t.Fatal("Forget of a known device")
	}
	if status := host.expectClose(); status != 4001 {
		t.Fatalf("forgotten host closed with %d", status)
	}
	if _, ok := h.store.Get(hostDev.id); ok {
		t.Fatal("record survived Forget")
	}
	if h.gw.Forget(hostDev.id) {
		t.Fatal("Forget of a device that is gone")
	}
	h.hello(hostDev, "host") // registers anew

	seen := map[string]map[string]any{}
	for _, e := range ring.Since(0, 0) {
		if e.Level != "debug" {
			t.Errorf("gateway event at %s: %+v", e.Level, e)
		}
		if _, ok := seen[e.Msg]; !ok {
			seen[e.Msg] = e.Attrs
		}
	}
	for _, msg := range []string{"device registered", "device online", "device offline", "link opened", "link ready", "link closed", "hello refused"} {
		if seen[msg] == nil {
			t.Errorf("no %q event in %v", msg, seen)
		}
	}
	if a := seen["hello refused"]; a["reason"] != "blocked" || a["device"] != phoneDev.id || a["code"] != CodeAuthInvalid {
		t.Fatalf("hello refused: %v", a)
	}
	if a := seen["link opened"]; a["phone"] != phoneDev.id || a["computer"] != hostDev.id {
		t.Fatalf("link opened: %v", a)
	}
}
