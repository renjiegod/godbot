package turn

import (
	"crypto/hmac"
	"crypto/sha1"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"
)

func TestEnrolledIssuer(t *testing.T) {
	token := strings.Repeat("test", 10)
	sum := sha256.Sum256([]byte(token))
	cfg := Config{URLs: []string{"turn:staging.test:3478?transport=udp"}, Secret: strings.Repeat("S", 40), Hosts: map[string]string{"host": hex.EncodeToString(sum[:])}}
	data, _ := json.Marshal(cfg)
	file := filepath.Join(t.TempDir(), "turn.json")
	if err := os.WriteFile(file, data, 0600); err != nil {
		t.Fatal(err)
	}
	issuer, err := Load(file)
	if err != nil {
		t.Fatal(err)
	}
	clock := time.Unix(10000, 0)
	issuer.now = func() time.Time { return clock }
	call := func(bearer, body string) *httptest.ResponseRecorder {
		w := httptest.NewRecorder()
		req := httptest.NewRequest("POST", "/v1/turn/credentials", strings.NewReader(body))
		req.Header.Set("Authorization", "Bearer "+bearer)
		issuer.ServeHTTP(w, req)
		return w
	}
	if w := call(strings.Repeat("other", 10), `{"sessionId":"s"}`); w.Code != 401 {
		t.Fatal(w.Code)
	}
	if w := call(token, `{} trailing`); w.Code != 400 {
		t.Fatal(w.Code)
	}
	w := call(token, `{"sessionId":"s"}`)
	var response struct {
		Host, Viewer []iceServer
		ExpiresAt    int64
	}
	if err := json.Unmarshal(w.Body.Bytes(), &response); err != nil {
		t.Fatal(err)
	}
	if w.Code != 200 || response.ExpiresAt != clock.Add(time.Hour).UnixMilli() || len(response.Host) != 1 || len(response.Viewer) != 1 || response.Host[0].Username == response.Viewer[0].Username || w.Header().Get("Cache-Control") != "no-store" {
		t.Fatal("invalid credential response")
	}
	for _, server := range []iceServer{response.Host[0], response.Viewer[0]} {
		mac := hmac.New(sha1.New, []byte(cfg.Secret))
		mac.Write([]byte(server.Username))
		if server.Credential != base64.StdEncoding.EncodeToString(mac.Sum(nil)) || strings.Split(server.Username, ":")[0] != strconv.FormatInt(clock.Add(time.Hour).Unix(), 10) {
			t.Fatal("invalid TURN REST MAC or timestamp")
		}
	}
	for n := 1; n < 12; n++ {
		if call(token, `{"sessionId":"s"}`).Code != 200 {
			t.Fatal("unexpected limit")
		}
	}
	if call(token, `{"sessionId":"s"}`).Code != 429 {
		t.Fatal("missing host quota")
	}
	clock = clock.Add(time.Minute)
	if call(token, `{"sessionId":"s"}`).Code != 200 {
		t.Fatal("quota did not reset")
	}
}
