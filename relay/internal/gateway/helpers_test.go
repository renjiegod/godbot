package gateway

import (
	"context"
	"crypto/ecdh"
	"crypto/rand"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/push"
	"github.com/renjiegod/godbot/relay/internal/store"
)

var t0 = time.Unix(1_700_000_000, 0)

type harness struct {
	t     *testing.T
	clk   *clock.Fake
	store *store.Store
	gw    *Gateway
	srv   *httptest.Server
	url   string
}

type harnessOption func(*Options)

func newHarness(t *testing.T, options ...harnessOption) *harness {
	t.Helper()
	clk := clock.NewFake(t0)
	st, err := store.Open(store.Options{Clock: clk})
	if err != nil {
		t.Fatal(err)
	}
	opts := Options{Store: st, Clock: clk, ServerVersion: "godbot-relay/test"}
	for _, o := range options {
		o(&opts)
	}
	gw := New(opts)
	srv := httptest.NewServer(gw)
	t.Cleanup(func() {
		gw.Close()
		srv.Close()
	})
	return &harness{t: t, clk: clk, store: st, gw: gw, srv: srv, url: "ws" + strings.TrimPrefix(srv.URL, "http")}
}

// device is a test identity.
type device struct {
	id    string
	key   string
	token string
}

func newDevice(t *testing.T) device {
	t.Helper()
	priv, err := ecdh.X25519().GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	key := identity.ToBase64URL(priv.PublicKey().Bytes())
	id, err := identity.DeviceIDFor(key)
	if err != nil {
		t.Fatal(err)
	}
	tok := make([]byte, 32)
	_, _ = rand.Read(tok)
	return device{id: id, key: key, token: identity.ToBase64URL(tok)}
}

type client struct {
	t  *testing.T
	ws *websocket.Conn
	in chan msg
}

type msg struct {
	frame  map[string]any
	raw    string
	err    error
	status websocket.StatusCode
}

func (h *harness) dial(headers http.Header) (*client, *http.Response, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	ws, resp, err := websocket.Dial(ctx, h.url, &websocket.DialOptions{HTTPHeader: headers})
	if err != nil {
		return nil, resp, err
	}
	ws.SetReadLimit(-1)
	c := &client{t: h.t, ws: ws, in: make(chan msg, 4096)}
	go func() {
		for {
			_, data, err := ws.Read(context.Background())
			if err != nil {
				c.in <- msg{err: err, status: websocket.CloseStatus(err)}
				close(c.in)
				return
			}
			var f map[string]any
			_ = json.Unmarshal(data, &f)
			c.in <- msg{frame: f, raw: string(data)}
		}
	}()
	h.t.Cleanup(func() { _ = ws.CloseNow() })
	return c, resp, nil
}

func (h *harness) connect() *client {
	h.t.Helper()
	c, _, err := h.dial(nil)
	if err != nil {
		h.t.Fatalf("dial: %v", err)
	}
	return c
}

// hello connects and authenticates a device.
func (h *harness) hello(d device, role string, caps ...string) *client {
	h.t.Helper()
	if caps == nil {
		caps = []string{RelayCapability}
	}
	c := h.connect()
	c.send("hello", map[string]any{
		"role": role, "deviceId": d.id, "identityKey": d.key, "accessToken": d.token,
		"protocols": []int{1}, "capabilities": caps,
	})
	ack := c.expect("hello.ack")
	if ack["protocol"] != float64(1) {
		h.t.Fatalf("hello.ack: %v", ack)
	}
	return c
}

func (c *client) send(typ string, payload any) string {
	c.t.Helper()
	id := newUUID()
	b, _ := json.Marshal(map[string]any{"v": 1, "id": id, "type": typ, "timestamp": time.Now().UnixMilli(), "payload": payload})
	c.sendRaw(string(b))
	return id
}

func (c *client) sendRaw(text string) {
	c.t.Helper()
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	if err := c.ws.Write(ctx, websocket.MessageText, []byte(text)); err != nil {
		c.t.Fatalf("write: %v", err)
	}
}

func (c *client) next() msg {
	c.t.Helper()
	select {
	case m, ok := <-c.in:
		if !ok {
			return msg{err: errors.New("closed"), status: -1}
		}
		return m
	case <-time.After(3 * time.Second):
		c.t.Fatal("timed out waiting for a frame")
		return msg{}
	}
}

// expect reads the next frame, skipping server pings, and checks its type.
func (c *client) expect(typ string) map[string]any {
	c.t.Helper()
	for {
		m := c.next()
		if m.err != nil {
			c.t.Fatalf("want %s, connection ended: %v", typ, m.err)
		}
		if m.frame["type"] == "ping" && typ != "ping" {
			continue
		}
		if m.frame["type"] != typ {
			c.t.Fatalf("want %s, got %s", typ, m.raw)
		}
		p, _ := m.frame["payload"].(map[string]any)
		return p
	}
}

func (c *client) expectRaw() msg {
	c.t.Helper()
	m := c.next()
	if m.err != nil {
		c.t.Fatalf("connection ended: %v", m.err)
	}
	return m
}

// expectError reads an error frame and returns its payload.
func (c *client) expectError(code string) map[string]any {
	c.t.Helper()
	p := c.expect("error")
	if p["code"] != code {
		c.t.Fatalf("want error %s, got %v", code, p)
	}
	return p
}

// expectClose waits for the end of the connection and returns the close status
// (-1 when the socket was destroyed without a close frame).
func (c *client) expectClose() websocket.StatusCode {
	c.t.Helper()
	for {
		m := c.next()
		if m.err != nil {
			return m.status
		}
	}
}

// quiet checks that nothing arrives for a short while.
func (c *client) quiet() {
	c.t.Helper()
	select {
	case m := <-c.in:
		c.t.Fatalf("unexpected message: %s %v", m.raw, m.err)
	case <-time.After(150 * time.Millisecond):
	}
}

// pair opens a ready link between a fresh host and client and returns them
// with the connection id.
func (h *harness) pair() (host, phone *client, hostDev, phoneDev device, connectionID string) {
	h.t.Helper()
	hostDev, phoneDev = newDevice(h.t), newDevice(h.t)
	host = h.hello(hostDev, "host")
	phone = h.hello(phoneDev, "client")
	phone.send("connect.request", map[string]any{"hostDeviceId": hostDev.id})
	in := host.expect("connect.incoming")
	connectionID, _ = in["connectionId"].(string)
	if in["clientDeviceId"] != phoneDev.id || in["clientIdentityKey"] != phoneDev.key || connectionID == "" {
		h.t.Fatalf("connect.incoming: %v", in)
	}
	host.send("connect.accepted", map[string]any{"connectionId": connectionID})
	phone.expect("connect.accepted")
	phone.send("secure.handshake", map[string]any{"connectionId": connectionID, "targetDeviceId": hostDev.id, "step": 1, "data": "aGk"})
	host.expect("secure.handshake")
	host.send("secure.handshake", map[string]any{"connectionId": connectionID, "targetDeviceId": phoneDev.id, "step": 2, "data": "aGk"})
	phone.expect("secure.handshake")
	return
}

func contextWithTimeout() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), 3*time.Second)
}

// answerPing reads the next ping, answers it and waits until the gateway has
// taken the pong.
func (h *harness) answerPing(c *client, deviceID string) {
	h.t.Helper()
	p := c.expect("ping")
	c.send("pong", map[string]any{"nonce": p["nonce"]})
	h.waitFor("pong handled", func() bool {
		h.gw.mu.Lock()
		defer h.gw.mu.Unlock()
		peer := h.gw.peers[deviceID]
		return peer != nil && peer.nonce == ""
	})
}

// waitFor polls a condition on the gateway state.
func (h *harness) waitFor(what string, cond func() bool) {
	h.t.Helper()
	deadline := time.Now().Add(3 * time.Second)
	for time.Now().Before(deadline) {
		if cond() {
			return
		}
		time.Sleep(5 * time.Millisecond)
	}
	h.t.Fatalf("timed out waiting for %s", what)
}

// fakeSender records pushes and answers with the configured error.
type fakeSender struct {
	mu       sync.Mutex
	messages []push.Message
	errFor   map[string]error
}

func (f *fakeSender) Send(_ context.Context, m push.Message) error {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.messages = append(f.messages, m)
	return f.errFor[m.Token]
}

func (f *fakeSender) sent() []push.Message {
	f.mu.Lock()
	defer f.mu.Unlock()
	return append([]push.Message(nil), f.messages...)
}
