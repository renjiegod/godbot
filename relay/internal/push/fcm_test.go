package push

import (
	"context"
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
	"sync/atomic"
	"testing"
)

// FakeGoogle answers the OAuth token endpoint and FCM's messages:send.
type fakeGoogle struct {
	t        *testing.T
	srv      *httptest.Server
	mu       sync.Mutex
	messages []map[string]any
	tokens   atomic.Int32
	failWith map[string]fakeReply // by registration token
}

type fakeReply struct {
	status int
	body   string
}

func newFakeGoogle(t *testing.T) *fakeGoogle {
	g := &fakeGoogle{t: t, failWith: map[string]fakeReply{}}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /token", func(w http.ResponseWriter, r *http.Request) {
		g.tokens.Add(1)
		_ = r.ParseForm()
		if r.Form.Get("grant_type") != "urn:ietf:params:oauth:grant-type:jwt-bearer" || r.Form.Get("assertion") == "" {
			http.Error(w, "bad grant", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"access_token":"fake-access","token_type":"Bearer","expires_in":3600}`)
	})
	mux.HandleFunc("POST /v1/projects/{project}/messages:send", func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer fake-access" {
			http.Error(w, "no auth", http.StatusUnauthorized)
			return
		}
		var body map[string]map[string]any
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		msg := body["message"]
		msg["project"] = r.PathValue("project")
		g.mu.Lock()
		g.messages = append(g.messages, msg)
		reply, fail := g.failWith[msg["token"].(string)]
		g.mu.Unlock()
		if fail {
			w.WriteHeader(reply.status)
			_, _ = io.WriteString(w, reply.body)
			return
		}
		_, _ = io.WriteString(w, `{"name":"projects/p/messages/1"}`)
	})
	g.srv = httptest.NewServer(mux)
	t.Cleanup(g.srv.Close)
	return g
}

func serviceAccount(t *testing.T, tokenURI string) []byte {
	t.Helper()
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	der, _ := x509.MarshalPKCS8PrivateKey(key)
	pemKey := pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: der})
	b, _ := json.Marshal(map[string]string{
		"type":           "service_account",
		"project_id":     "godbot-test",
		"private_key_id": "k1",
		"private_key":    string(pemKey),
		"client_email":   "relay@godbot-test.iam.gserviceaccount.com",
		"token_uri":      tokenURI,
	})
	return b
}

func TestFCMSendsDataOnlyMessages(t *testing.T) {
	g := newFakeGoogle(t)
	f, err := NewFCM(FCMOptions{Credentials: serviceAccount(t, "https://oauth2.invalid/token"), Endpoint: g.srv.URL, TokenURL: g.srv.URL + "/token"})
	if err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 2; i++ {
		if err := f.Send(context.Background(), Message{Token: "tok", HostID: "d-host", Ciphertext: "abc", CollapseKey: "approval", TTLSeconds: 60}); err != nil {
			t.Fatal(err)
		}
	}
	if g.tokens.Load() != 1 {
		t.Fatalf("OAuth token fetched %d times, want 1", g.tokens.Load())
	}
	msg := g.messages[0]
	if msg["project"] != "godbot-test" || msg["token"] != "tok" {
		t.Fatalf("message: %v", msg)
	}
	android := msg["android"].(map[string]any)
	if android["priority"] != "HIGH" || android["ttl"] != "60s" || android["collapse_key"] != "approval" {
		t.Fatalf("android: %v", android)
	}
	data := msg["data"].(map[string]any)
	if data["v"] != "1" || data["h"] != "d-host" || data["c"] != "abc" || len(data) != 3 {
		t.Fatalf("data: %v", data)
	}
	if _, ok := msg["notification"]; ok {
		t.Fatal("message has a notification block; it must be data-only")
	}
}

func TestFCMErrorClassification(t *testing.T) {
	g := newFakeGoogle(t)
	g.failWith["gone"] = fakeReply{404, `{"error":{"code":404,"status":"NOT_FOUND","details":[{"@type":"type.googleapis.com/google.firebase.fcm.v1.FcmError","errorCode":"UNREGISTERED"}]}}`}
	g.failWith["mismatch"] = fakeReply{403, `{"error":{"code":403,"status":"PERMISSION_DENIED","details":[{"@type":"type.googleapis.com/google.firebase.fcm.v1.FcmError","errorCode":"SENDER_ID_MISMATCH"}]}}`}
	g.failWith["badtoken"] = fakeReply{400, `{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"The registration token is not a valid FCM registration token","details":[{"@type":"type.googleapis.com/google.rpc.BadRequest","fieldViolations":[{"field":"message.token"}]}]}}`}
	g.failWith["badttl"] = fakeReply{400, `{"error":{"code":400,"status":"INVALID_ARGUMENT","message":"Invalid value at 'message.android.ttl'"}}`}
	g.failWith["busy"] = fakeReply{503, `{"error":{"code":503,"status":"UNAVAILABLE"}}`}
	f, err := NewFCM(FCMOptions{Credentials: serviceAccount(t, g.srv.URL+"/token"), Endpoint: g.srv.URL})
	if err != nil {
		t.Fatal(err)
	}
	for token, invalid := range map[string]bool{"gone": true, "mismatch": true, "badtoken": true, "badttl": false, "busy": false} {
		err := f.Send(context.Background(), Message{Token: token, HostID: "h", Ciphertext: "c", TTLSeconds: 1})
		if err == nil {
			t.Errorf("%s: no error", token)
			continue
		}
		if errors.Is(err, ErrTokenInvalid) != invalid {
			t.Errorf("%s: %v, want token-invalid=%v", token, err, invalid)
		}
	}
}

func TestNewFCMRejectsBadCredentials(t *testing.T) {
	if _, err := NewFCM(FCMOptions{Credentials: []byte(`{"type":"service_account"}`)}); err == nil {
		t.Fatal("accepted credentials without a key")
	}
	creds := serviceAccount(t, "https://x/token")
	var m map[string]any
	_ = json.Unmarshal(creds, &m)
	delete(m, "project_id")
	noProject, _ := json.Marshal(m)
	if _, err := NewFCM(FCMOptions{Credentials: noProject}); err == nil || !strings.Contains(err.Error(), "project_id") {
		t.Fatalf("got %v", err)
	}
}
