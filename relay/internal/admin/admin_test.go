package admin

import (
	"bytes"
	"context"
	"crypto/ecdh"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/events"
	"github.com/renjiegod/godbot/relay/internal/gateway"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/store"
)

const testToken = "admin-token-for-tests"

var t0 = time.Unix(1_700_000_000, 0)

type env struct {
	t    *testing.T
	clk  *clock.Fake
	st   *store.Store
	gw   *gateway.Gateway
	ring *events.Ring
	srv  *httptest.Server
	ws   string
}

func newEnv(t *testing.T, appDir string) *env {
	t.Helper()
	st, err := store.Open(store.Options{})
	if err != nil {
		t.Fatal(err)
	}
	ring := events.NewRing(100)
	logger := slog.New(events.Tee(slog.DiscardHandler, ring))
	gw := gateway.New(gateway.Options{Store: st, Logger: logger})
	clk := clock.NewFake(t0)
	sum := sha256.Sum256([]byte(testToken))
	h, err := New(Options{
		TokenSHA256: hex.EncodeToString(sum[:]), Gateway: gw, Store: st, Events: ring, AppDir: appDir,
		Clock: clk, Logger: logger, Started: t0.Add(-time.Hour), Info: Info{Version: "9.9.9"},
	})
	if err != nil {
		t.Fatal(err)
	}
	mux := http.NewServeMux()
	mux.Handle("/v1/link", gw)
	mux.Handle("/admin", h)
	mux.Handle("/admin/", h)
	srv := httptest.NewServer(mux)
	t.Cleanup(func() { gw.Close(); srv.Close() })
	return &env{t: t, clk: clk, st: st, gw: gw, ring: ring, srv: srv, ws: "ws" + strings.TrimPrefix(srv.URL, "http") + "/v1/link"}
}

type reply struct {
	status int
	header http.Header
	body   map[string]any
	raw    string
}

// call sends a request the way the page's own scripts do, unless headers
// override it; a nil header value removes that header.
func (e *env) call(method, path, cookie string, body any, headers map[string]*string) reply {
	e.t.Helper()
	var rd io.Reader
	if body != nil {
		b, _ := json.Marshal(body)
		rd = bytes.NewReader(b)
	}
	req, _ := http.NewRequest(method, e.srv.URL+path, rd)
	req.Header.Set(RequestHeader, "1")
	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	if cookie != "" {
		req.AddCookie(&http.Cookie{Name: CookieName, Value: cookie})
	}
	for k, v := range headers {
		if v == nil {
			req.Header.Del(k)
		} else {
			req.Header.Set(k, *v)
		}
	}
	client := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := client.Do(req)
	if err != nil {
		e.t.Fatal(err)
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(resp.Body)
	out := reply{status: resp.StatusCode, header: resp.Header, raw: string(raw)}
	_ = json.Unmarshal(raw, &out.body)
	return out
}

func (e *env) login() string {
	e.t.Helper()
	r := e.call("POST", "/admin/api/login", "", map[string]string{"token": " " + testToken + "\n"}, nil)
	if r.status != 200 {
		e.t.Fatalf("login: %d %s", r.status, r.raw)
	}
	for _, c := range (&http.Response{Header: r.header}).Cookies() {
		if c.Name == CookieName {
			return c.Value
		}
	}
	e.t.Fatal("no session cookie")
	return ""
}

func str(s string) *string { return &s }

// connect authenticates a fresh device over the WebSocket.
func (e *env) connect(role string) (string, *websocket.Conn) {
	e.t.Helper()
	priv, _ := ecdh.X25519().GenerateKey(rand.Reader)
	key := identity.ToBase64URL(priv.PublicKey().Bytes())
	id, _ := identity.DeviceIDFor(key)
	tok := make([]byte, 32)
	_, _ = rand.Read(tok)
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	ws, _, err := websocket.Dial(ctx, e.ws, nil)
	if err != nil {
		e.t.Fatal(err)
	}
	e.t.Cleanup(func() { _ = ws.CloseNow() })
	send(e.t, ws, "hello", map[string]any{
		"role": role, "deviceId": id, "identityKey": key, "accessToken": identity.ToBase64URL(tok),
		"protocols": []int{1}, "capabilities": []string{gateway.RelayCapability},
	})
	expect(e.t, ws, "hello.ack")
	return id, ws
}

func send(t *testing.T, ws *websocket.Conn, typ string, payload any) {
	t.Helper()
	b, _ := json.Marshal(map[string]any{"v": 1, "id": "00000000-0000-4000-8000-000000000000", "type": typ, "timestamp": time.Now().UnixMilli(), "payload": payload})
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	if err := ws.Write(ctx, websocket.MessageText, b); err != nil {
		t.Fatal(err)
	}
}

func expect(t *testing.T, ws *websocket.Conn, typ string) map[string]any {
	t.Helper()
	for {
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		_, data, err := ws.Read(ctx)
		cancel()
		if err != nil {
			t.Fatalf("want %s: %v", typ, err)
		}
		var f map[string]any
		_ = json.Unmarshal(data, &f)
		if f["type"] == "ping" && typ != "ping" {
			continue
		}
		if f["type"] != typ {
			t.Fatalf("want %s, got %s", typ, data)
		}
		p, _ := f["payload"].(map[string]any)
		return p
	}
}

func TestNewNeedsAHash(t *testing.T) {
	st, _ := store.Open(store.Options{})
	gw := gateway.New(gateway.Options{Store: st})
	defer gw.Close()
	for _, hash := range []string{"", "abc", strings.Repeat("z", 64)} {
		if _, err := New(Options{TokenSHA256: hash, Gateway: gw, Store: st}); err == nil {
			t.Errorf("%q accepted", hash)
		}
	}
}

func TestPageAndAssets(t *testing.T) {
	e := newEnv(t, "")
	r := e.call("GET", "/admin", "", nil, nil)
	if r.status != http.StatusMovedPermanently || r.header.Get("Location") != "/admin/" {
		t.Fatalf("redirect: %d %v", r.status, r.header)
	}
	r = e.call("GET", "/admin/", "", nil, nil)
	if r.status != 200 || !strings.HasPrefix(r.header.Get("Content-Type"), "text/html") || !strings.Contains(r.raw, `src="assets/app.js"`) {
		t.Fatalf("page: %d %s", r.status, r.raw)
	}
	for k, want := range map[string]string{
		"Content-Security-Policy": "script-src 'self'", "X-Content-Type-Options": "nosniff",
		"X-Frame-Options": "DENY", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer",
	} {
		if !strings.Contains(r.header.Get(k), want) {
			t.Errorf("%s: %q", k, r.header.Get(k))
		}
	}
	for path, kind := range map[string]string{"/admin/assets/app.js": "javascript", "/admin/assets/app.css": "text/css", "/admin/assets/icon.png": "image/png"} {
		if r := e.call("GET", path, "", nil, nil); r.status != 200 || !strings.Contains(r.header.Get("Content-Type"), kind) {
			t.Errorf("%s: %d %s", path, r.status, r.header.Get("Content-Type"))
		}
	}
	for _, path := range []string{"/admin/assets/", "/admin/assets/missing.js", "/admin/index.html", "/admin/api/nothing", "/administrator"} {
		if r := e.call("GET", path, "", nil, nil); r.status != 404 {
			t.Errorf("%s: %d", path, r.status)
		}
	}
}

func TestLoginSessionsAndCrossSiteRequests(t *testing.T) {
	e := newEnv(t, "")
	if r := e.call("GET", "/admin/api/overview", "", nil, nil); r.status != 401 {
		t.Fatalf("overview without a session: %d", r.status)
	}
	if r := e.call("POST", "/admin/api/login", "", map[string]string{"token": "wrong"}, nil); r.status != 401 || r.body["error"] == nil {
		t.Fatalf("wrong token: %d %s", r.status, r.raw)
	}
	for name, h := range map[string]map[string]*string{
		"no header":           {RequestHeader: nil},
		"other origin":        {"Origin": str("https://evil.example")},
		"cross-site fetch":    {"Sec-Fetch-Site": str("cross-site")},
		"same-site subdomain": {"Sec-Fetch-Site": str("same-site")},
	} {
		if r := e.call("POST", "/admin/api/login", "", map[string]string{"token": testToken}, h); r.status != 403 {
			t.Errorf("login with %s: %d", name, r.status)
		}
	}
	r := e.call("POST", "/admin/api/login", "", map[string]string{"token": testToken}, map[string]*string{"Origin": str(e.srv.URL), "Sec-Fetch-Site": str("same-origin")})
	if r.status != 200 {
		t.Fatalf("same-origin login: %d", r.status)
	}
	var cookie *http.Cookie
	for _, c := range (&http.Response{Header: r.header}).Cookies() {
		cookie = c
	}
	if cookie == nil || cookie.Name != CookieName || !cookie.HttpOnly || !cookie.Secure || cookie.SameSite != http.SameSiteStrictMode ||
		cookie.Path != "/admin" || cookie.MaxAge != int(SessionLifetime/time.Second) || len(cookie.Value) < 40 {
		t.Fatalf("cookie: %+v", cookie)
	}
	session := cookie.Value
	if r := e.call("GET", "/admin/api/session", session, nil, nil); r.status != 200 || r.body["version"] != "9.9.9" {
		t.Fatalf("session: %d %s", r.status, r.raw)
	}
	// A GET needs no header; a POST from elsewhere is refused even with the cookie.
	if r := e.call("GET", "/admin/api/overview", session, nil, map[string]*string{RequestHeader: nil}); r.status != 200 {
		t.Fatalf("plain GET: %d", r.status)
	}
	if r := e.call("POST", "/admin/api/logout", session, map[string]any{}, map[string]*string{"Origin": str("https://evil.example")}); r.status != 403 {
		t.Fatalf("cross-site logout: %d", r.status)
	}
	if r := e.call("POST", "/admin/api/logout", session, map[string]any{}, nil); r.status != 200 {
		t.Fatalf("logout: %d", r.status)
	}
	if r := e.call("GET", "/admin/api/session", session, nil, nil); r.status != 401 {
		t.Fatalf("session after logout: %d", r.status)
	}

	session = e.login()
	e.clk.Advance(SessionLifetime - time.Second)
	if r := e.call("GET", "/admin/api/session", session, nil, nil); r.status != 200 {
		t.Fatalf("session before expiry: %d", r.status)
	}
	e.clk.Advance(time.Second)
	if r := e.call("GET", "/admin/api/session", session, nil, nil); r.status != 401 {
		t.Fatalf("expired session: %d", r.status)
	}

	var msgs []string
	for _, ev := range e.ring.Since(0, 0) {
		msgs = append(msgs, ev.Msg)
	}
	joined := strings.Join(msgs, ",")
	for _, want := range []string{"admin login failed", "admin login", "admin logout"} {
		if !strings.Contains(joined, want) {
			t.Errorf("no %q event in %s", want, joined)
		}
	}
}

func TestLoginFailuresAreLimited(t *testing.T) {
	e := newEnv(t, "")
	for i := 0; i < MaxFailuresPerAddress; i++ {
		if r := e.call("POST", "/admin/api/login", "", map[string]string{"token": "wrong"}, nil); r.status != 401 {
			t.Fatalf("failure %d: %d", i, r.status)
		}
	}
	if r := e.call("POST", "/admin/api/login", "", map[string]string{"token": testToken}, nil); r.status != 429 {
		t.Fatalf("right token after too many failures: %d", r.status)
	}
	e.clk.Advance(FailureWindow)
	e.login()
	if r := e.call("POST", "/admin/api/login", "", map[string]string{"token": strings.Repeat("x", 8000)}, nil); r.status != 400 {
		t.Fatalf("oversized body: %d", r.status)
	}
}

func TestSessionsAreCapped(t *testing.T) {
	e := newEnv(t, "")
	first := e.login()
	for i := 1; i < MaxSessions; i++ {
		e.clk.Advance(time.Millisecond)
		e.login()
	}
	if r := e.call("GET", "/admin/api/session", first, nil, nil); r.status != 200 {
		t.Fatalf("first session before the cap: %d", r.status)
	}
	e.clk.Advance(time.Millisecond)
	e.login()
	if r := e.call("GET", "/admin/api/session", first, nil, nil); r.status != 401 {
		t.Fatalf("oldest session kept past the cap: %d", r.status)
	}
}

func TestOverviewDevicesLinksAndActions(t *testing.T) {
	e := newEnv(t, "")
	session := e.login()
	hostID, host := e.connect("host")
	phoneID, phone := e.connect("client")
	_ = e.st.Admit("d-AAAAAAAAAAAAAAAAAAAAAA", "client", "key", strings.Repeat("t", 40), t0)
	e.st.SetPush(phoneID, "fcm-token", []string{hostID}, t0)
	send(t, phone, "connect.request", map[string]any{"hostDeviceId": hostID})
	in := expect(t, host, "connect.incoming")
	linkID, _ := in["connectionId"].(string)
	send(t, host, "connect.accepted", map[string]any{"connectionId": linkID})
	expect(t, phone, "connect.accepted")

	o := e.call("GET", "/admin/api/overview", session, nil, nil)
	live, _ := o.body["live"].(map[string]any)
	devs, _ := o.body["devices"].(map[string]any)
	if o.status != 200 || live["computers"] != 1.0 || live["phones"] != 1.0 || live["links"] != 1.0 || live["readyLinks"] != 0.0 ||
		devs["total"] != 3.0 || devs["phones"] != 2.0 || devs["push"] != 1.0 || o.body["startedAt"] != float64(t0.Add(-time.Hour).UnixMilli()) {
		t.Fatalf("overview: %s", o.raw)
	}
	if app, _ := o.body["app"].(map[string]any); app["enabled"] != false {
		t.Fatalf("app without a directory: %v", app)
	}

	d := e.call("GET", "/admin/api/devices", session, nil, nil)
	list, _ := d.body["devices"].([]any)
	if d.status != 200 || d.body["total"] != 3.0 || len(list) != 3 {
		t.Fatalf("devices: %s", d.raw)
	}
	rows := map[string]map[string]any{}
	for i, item := range list {
		row := item.(map[string]any)
		rows[row["id"].(string)] = row
		if i < 2 && row["online"] != true {
			t.Fatalf("connected devices come first: %s", d.raw)
		}
	}
	if p := rows[phoneID]; p["role"] != "client" || p["push"] != true || p["links"] != 1.0 || p["address"] == "" || p["pushHosts"].([]any)[0] != hostID {
		t.Fatalf("phone row: %v", p)
	}
	if strings.Contains(d.raw, "fcm-token") || strings.Contains(d.raw, "tokenHash") || strings.Contains(d.raw, "identityKey") {
		t.Fatalf("secrets in the device list: %s", d.raw)
	}

	l := e.call("GET", "/admin/api/links", session, nil, nil)
	links, _ := l.body["links"].([]any)
	if l.status != 200 || len(links) != 1 {
		t.Fatalf("links: %s", l.raw)
	}
	if row := links[0].(map[string]any); row["id"] != linkID || row["phone"] != phoneID || row["computer"] != hostID || row["stage"] != "accepted" || row["frames"] != 1.0 {
		t.Fatalf("link row: %v", row)
	}
	if r := e.call("POST", "/admin/api/links/"+linkID+"/close", session, map[string]any{}, nil); r.status != 200 || r.body["changed"] != true {
		t.Fatalf("close link: %d %s", r.status, r.raw)
	}
	if p := expect(t, phone, "error"); p["connectionId"] != linkID {
		t.Fatalf("phone told about the closed link: %v", p)
	}
	if r := e.call("POST", "/admin/api/links/"+linkID+"/close", session, map[string]any{}, nil); r.body["changed"] != false {
		t.Fatalf("closing again: %s", r.raw)
	}
	if r := e.call("POST", "/admin/api/links/not%20a%20link/close", session, map[string]any{}, nil); r.status != 400 {
		t.Fatalf("bad link id: %d", r.status)
	}

	act := func(id, action string) reply {
		return e.call("POST", "/admin/api/devices/"+id+"/"+action, session, map[string]any{}, nil)
	}
	if r := act(phoneID, "kick"); r.status != 200 || r.body["changed"] != true {
		t.Fatalf("kick: %d %s", r.status, r.raw)
	}
	if r := act(phoneID, "kick"); r.body["changed"] != false {
		t.Fatalf("kick again: %s", r.raw)
	}
	if r := act(hostID, "block"); r.body["changed"] != true || !e.st.IsBlocked(hostID) {
		t.Fatalf("block: %s", r.raw)
	}
	if r := act(hostID, "block"); r.body["changed"] != false {
		t.Fatalf("block again: %s", r.raw)
	}
	if r := act(hostID, "unblock"); r.body["changed"] != true || e.st.IsBlocked(hostID) {
		t.Fatalf("unblock: %s", r.raw)
	}
	if r := act(phoneID, "forget"); r.body["changed"] != true {
		t.Fatalf("forget: %s", r.raw)
	}
	if _, ok := e.st.Get(phoneID); ok {
		t.Fatal("forgotten device still stored")
	}
	if r := act("not-a-device", "kick"); r.status != 400 {
		t.Fatalf("bad device id: %d", r.status)
	}
	if r := act(hostID, "explode"); r.status != 404 {
		t.Fatalf("unknown action: %d", r.status)
	}
	if r := e.call("POST", "/admin/api/devices/"+hostID+"/block", "", map[string]any{}, nil); r.status != 401 {
		t.Fatalf("action without a session: %d", r.status)
	}

	ev := e.call("GET", "/admin/api/events", session, nil, nil)
	list, _ = ev.body["events"].([]any)
	if ev.status != 200 || len(list) == 0 || ev.body["last"] != float64(e.ring.Last()) {
		t.Fatalf("events: %s", ev.raw)
	}
	seen := map[string]bool{}
	for _, item := range list {
		seen[item.(map[string]any)["msg"].(string)] = true
	}
	for _, want := range []string{"device online", "link opened", "admin closed link", "admin blocked device", "admin deleted device"} {
		if !seen[want] {
			t.Errorf("no %q event", want)
		}
	}
	last := uint64(ev.body["last"].(float64))
	if r := e.call("GET", "/admin/api/events?after="+jsonNumber(last), session, nil, nil); len(r.body["events"].([]any)) != 0 {
		t.Fatalf("events after the last: %s", r.raw)
	}
	if r := e.call("GET", "/admin/api/events?limit=2", session, nil, nil); len(r.body["events"].([]any)) != 2 {
		t.Fatalf("limited events: %s", r.raw)
	}
}

func jsonNumber(n uint64) string {
	b, _ := json.Marshal(n)
	return string(b)
}

func TestAppRelease(t *testing.T) {
	dir := t.TempDir()
	e := newEnv(t, dir)
	session := e.login()
	app := func() map[string]any {
		r := e.call("GET", "/admin/api/overview", session, nil, nil)
		a, _ := r.body["app"].(map[string]any)
		return a
	}
	if a := app(); a["enabled"] != true || a["problem"] != "no-manifest" {
		t.Fatalf("no manifest: %v", a)
	}
	write := func(name, content string) {
		if err := os.WriteFile(filepath.Join(dir, name), []byte(content), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	write("latest.json", "[]")
	if a := app(); a["problem"] != "bad-manifest" {
		t.Fatalf("bad manifest: %v", a)
	}
	write("latest.json", `{"versionName":"0.1.0","url":"/download/godbot-0.1.0.apk","size":5}`)
	if a := app(); a["problem"] != "missing-file" || a["file"] != "godbot-0.1.0.apk" {
		t.Fatalf("missing apk: %v", a)
	}
	write("godbot-0.1.0.apk", "12345")
	if a := app(); a["problem"] != nil || a["present"] != true || a["size"] != 5.0 {
		t.Fatalf("good release: %v", a)
	}
	write("godbot-0.1.0.apk", "1234")
	if a := app(); a["problem"] != "size-mismatch" {
		t.Fatalf("size mismatch: %v", a)
	}
	write("latest.json", `{"versionName":"0.1.0"}`)
	if a := app(); a["problem"] != "no-url" {
		t.Fatalf("no url: %v", a)
	}
	write("latest.json", `{"url":"https://cdn.example/godbot.apk"}`)
	if a := app(); a["problem"] != nil || a["file"] != "https://cdn.example/godbot.apk" {
		t.Fatalf("hosted elsewhere: %v", a)
	}
}
