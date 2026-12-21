package main

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"io"
	"net/http"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
	"time"

	"github.com/coder/websocket"
)

type lineWriter struct{ lines chan string }

func (w lineWriter) Write(p []byte) (int, error) {
	for _, l := range strings.Split(strings.TrimRight(string(p), "\n"), "\n") {
		w.lines <- l
	}
	return len(p), nil
}

func TestRunServesAndShutsDownGracefully(t *testing.T) {
	data := filepath.Join(t.TempDir(), "relay.db")
	env := map[string]string{"GODBOT_RELAY_HOST": "127.0.0.1", "GODBOT_RELAY_PORT": "0", "GODBOT_RELAY_DATA": data}
	lookup := func(k string) (string, bool) { v, ok := env[k]; return v, ok }
	ctx, cancel := context.WithCancel(context.Background())
	out := lineWriter{lines: make(chan string, 16)}
	done := make(chan error, 1)
	go func() { done <- run(ctx, lookup, out, io.Discard) }()

	var url string
	select {
	case line := <-out.lines:
		m := regexp.MustCompile(`^godbot-relay listening on (ws://127\.0\.0\.1:\d+/v1/link)$`).FindStringSubmatch(line)
		if m == nil {
			t.Fatalf("startup line %q", line)
		}
		url = m[1]
	case err := <-done:
		t.Fatalf("run ended: %v", err)
	case <-time.After(5 * time.Second):
		t.Fatal("no startup line")
	}
	httpURL := "http" + strings.TrimSuffix(strings.TrimPrefix(url, "ws"), "/v1/link")
	resp, err := http.Get(httpURL + "/healthz")
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("healthz: %v %v", resp, err)
	}
	_ = resp.Body.Close()

	dialCtx, dialCancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer dialCancel()
	ws, _, err := websocket.Dial(dialCtx, url, nil)
	if err != nil {
		t.Fatal(err)
	}
	// RFC 7748 section 6.1, Alice’s public key (base64url).
	const alice = "hSDwCYkwp1R0i33ctD73Wg2_Og0mOBr066SpjqqbTmo"
	hello := `{"v":1,"id":"h","type":"hello","timestamp":1,"payload":{"role":"client","deviceId":"d-MAyclgO5Kks57TlYv5JAEQ","identityKey":"` + alice + `","accessToken":"` + strings.Repeat("A", 43) + `","protocols":[1],"capabilities":["transport.relay"]}}`
	if err := ws.Write(dialCtx, websocket.MessageText, []byte(hello)); err != nil {
		t.Fatal(err)
	}
	_, ack, err := ws.Read(dialCtx)
	if err != nil || !strings.Contains(string(ack), `"type":"hello.ack"`) || !strings.Contains(string(ack), `"serverVersion":"godbot-relay/`) {
		t.Fatalf("ack %s %v", ack, err)
	}

	cancel()
	select {
	case err := <-done:
		if err != nil {
			t.Fatalf("shutdown: %v", err)
		}
	case <-time.After(10 * time.Second):
		t.Fatal("shutdown hung")
	}
	if _, _, err := ws.Read(dialCtx); err == nil {
		t.Fatal("socket survived shutdown")
	}
	db, err := sql.Open("sqlite", data)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	var n int
	if err := db.QueryRow(`SELECT count(*) FROM devices WHERE device_id = 'd-MAyclgO5Kks57TlYv5JAEQ'`).Scan(&n); err != nil || n != 1 {
		t.Fatalf("device not written on shutdown: %d %v", n, err)
	}
}

func TestRunRejectsBadConfig(t *testing.T) {
	lookup := func(k string) (string, bool) {
		if k == "GODBOT_RELAY_PORT" {
			return "nope", true
		}
		return "", false
	}
	if err := run(context.Background(), lookup, io.Discard, io.Discard); err == nil || !strings.Contains(err.Error(), "GODBOT_RELAY_PORT") {
		t.Fatalf("got %v", err)
	}
}

func TestHealthcheckCommand(t *testing.T) {
	if code := healthcheck(func(k string) (string, bool) { return "1", true }); code != 1 {
		t.Fatalf("healthcheck against a closed port: %d", code)
	}
}

func TestAdminTokenCommand(t *testing.T) {
	var out strings.Builder
	adminToken(&out)
	m := regexp.MustCompile(`^token: ([A-Za-z0-9_-]{43})\nGODBOT_RELAY_ADMIN_TOKEN_SHA256=([0-9a-f]{64})\n$`).FindStringSubmatch(out.String())
	if m == nil {
		t.Fatalf("output: %q", out.String())
	}
	sum := sha256.Sum256([]byte(m[1]))
	if hex.EncodeToString(sum[:]) != m[2] {
		t.Fatal("hash does not match the token")
	}
}

func TestRunServesTheAdminPageOnlyWithAToken(t *testing.T) {
	sum := sha256.Sum256([]byte("token"))
	for _, hash := range []string{"", hex.EncodeToString(sum[:])} {
		env := map[string]string{"GODBOT_RELAY_HOST": "127.0.0.1", "GODBOT_RELAY_PORT": "0", "GODBOT_RELAY_ADMIN_TOKEN_SHA256": hash}
		lookup := func(k string) (string, bool) { v, ok := env[k]; return v, ok }
		ctx, cancel := context.WithCancel(context.Background())
		out := lineWriter{lines: make(chan string, 16)}
		var journal strings.Builder
		done := make(chan error, 1)
		go func() { done <- run(ctx, lookup, out, &journal) }()
		var base string
		select {
		case line := <-out.lines:
			base = "http" + strings.TrimSuffix(strings.TrimPrefix(strings.TrimPrefix(line, "godbot-relay listening on "), "ws"), "/v1/link")
		case <-time.After(5 * time.Second):
			t.Fatal("no startup line")
		}
		resp, err := http.Get(base + "/admin/")
		if err != nil {
			t.Fatal(err)
		}
		_ = resp.Body.Close()
		want := http.StatusNotFound
		if hash != "" {
			want = http.StatusOK
		}
		if resp.StatusCode != want {
			t.Errorf("hash %q: /admin/ answered %d", hash, resp.StatusCode)
		}
		cancel()
		if err := <-done; err != nil {
			t.Fatal(err)
		}
		if wantLog := `"admin":` + map[bool]string{true: "true", false: "false"}[hash != ""]; !strings.Contains(journal.String(), wantLog) {
			t.Errorf("startup log lacks %s: %s", wantLog, journal.String())
		}
	}
}
