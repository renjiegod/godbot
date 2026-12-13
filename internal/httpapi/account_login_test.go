package httpapi

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

func browserLoginRequest(t *testing.T, s *Server, origin string, args map[string]string) *httptest.ResponseRecorder {
	t.Helper()
	body, err := json.Marshal(args)
	if err != nil {
		t.Fatal(err)
	}
	r := httptest.NewRequest(http.MethodPost, s.origin+accountLoginPath, bytes.NewReader(body))
	r.Header.Set("Content-Type", "application/json")
	r.Header.Set("Origin", origin)
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	return w
}

func browserSessionStatus(s *Server, cookie *http.Cookie) int {
	r := httptest.NewRequest(http.MethodGet, s.origin+"/api/godbot/session", nil)
	r.AddCookie(cookie)
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	return w.Code
}

func checkAccountCookie(t *testing.T, s *Server, reply *httptest.ResponseRecorder) *http.Cookie {
	t.Helper()
	cookies := reply.Result().Cookies()
	if reply.Code != http.StatusOK || len(cookies) != 1 {
		t.Fatalf("account sign-in status = %d, cookies = %d", reply.Code, len(cookies))
	}
	cookie := cookies[0]
	if !cookie.HttpOnly || cookie.SameSite != http.SameSiteStrictMode || cookie.Domain != "" ||
		browserSessionStatus(s, cookie) != http.StatusNoContent {
		t.Fatal("account sign-in did not grant a private browser session")
	}
	return cookie
}

func TestPasswordBrowserLoginRequiresLinkedAccount(t *testing.T) {
	const password = "fixture browser password"
	owner := relayaccount.Session{
		AccountID: uuid.NewString(), DeviceID: uuid.NewString(), Username: "fixture-owner",
		Token: strings.Repeat("t", 43),
	}
	var revoked atomic.Bool
	relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Method + " " + r.URL.Path {
		case "POST /v1/account/register":
			var registration map[string]string
			if err := json.NewDecoder(r.Body).Decode(&registration); err != nil {
				w.WriteHeader(http.StatusBadRequest)
				return
			}
			enrollment := owner
			enrollment.AccountKey = registration["accountKey"]
			_ = json.NewEncoder(w).Encode(enrollment)
		case "POST /v1/account/devices/links":
			w.WriteHeader(http.StatusNoContent)
		case "GET /v1/account/devices":
			if revoked.Load() || r.Header.Get("Authorization") != "Bearer "+owner.Token {
				w.WriteHeader(http.StatusUnauthorized)
				return
			}
			_, _ = w.Write([]byte(`{"devices":[]}`))
		default:
			w.WriteHeader(http.StatusUnauthorized)
		}
	}))
	t.Cleanup(relay.Close)
	m, err := relayaccount.New(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	ownerKey := make([]byte, 32)
	s, login, err := NewWithOwnerSession("127.0.0.1:32751", testBackend{}, NewHub(), ownerKey)
	if err != nil {
		t.Fatal(err)
	}
	s.MountAccountLogin(m)
	args := map[string]string{"action": "password", "username": owner.Username, "password": password}
	request := func(origin string) *httptest.ResponseRecorder { return browserLoginRequest(t, s, origin, args) }
	if got := request(s.origin); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("unenrolled host accepted an account login")
	}

	relayURL := "ws" + strings.TrimPrefix(relay.URL, "http") + "/v1/link"
	if _, err := m.Login(t.Context(), "register", relayURL, owner.Username, password, "fixture workbench"); err != nil {
		t.Fatal(err)
	}
	if got := request("http://elsewhere.test"); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("a foreign origin could sign in")
	}
	s.accountLogin.nextPassword = time.Time{}
	args["password"] = "wrong fixture password"
	if got := request(s.origin); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("wrong password was accepted")
	}
	args["password"] = password
	s.accountLogin.nextPassword = time.Time{}
	cookie := checkAccountCookie(t, s, request(s.origin))

	restarted, _, err := NewWithOwnerSession(s.address, testBackend{}, NewHub(), ownerKey)
	if err != nil {
		t.Fatal(err)
	}
	restarted.MountAccountLogin(m)
	if browserSessionStatus(restarted, cookie) != http.StatusNoContent {
		t.Fatal("managed worker restart dropped the account session")
	}
	revoked.Store(true)
	s.accountLogin.nextPassword = time.Time{}
	if got := request(s.origin); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("a revoked relay enrollment could sign in")
	}
	if err := m.Logout(t.Context()); err != nil {
		t.Fatal(err)
	}
	if browserSessionStatus(s, cookie) != http.StatusUnauthorized {
		t.Fatal("unlinking the account did not invalidate the browser session")
	}
	w := httptest.NewRecorder()
	s.ServeHTTP(w, httptest.NewRequest(http.MethodGet, login, nil))
	if w.Code != http.StatusSeeOther {
		t.Fatal("account sign-in displaced the local recovery link")
	}
}

func TestGitHubBrowserLoginMatchesAccountIdentityAndClosesFlow(t *testing.T) {
	const authorization = "https://github.com/login/oauth/authorize?client_id=fixture&state=fixture&code_challenge=fixture&code_challenge_method=S256"
	owner := relayaccount.Session{
		AccountID: uuid.NewString(), DeviceID: uuid.NewString(), Username: "fixture-owner", Provider: "github",
		AccountKey: base64.RawURLEncoding.EncodeToString(make([]byte, 32)), Token: strings.Repeat("t", 43),
	}
	verified := owner
	verified.DeviceID = uuid.NewString()
	wrong := verified
	wrong.AccountID = uuid.NewString()
	verified.Username = "renamed-owner"
	flowToken := strings.Repeat("f", 43)
	var approval, closed atomic.Int32
	relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Method + " " + r.URL.Path {
		case "POST /v1/account/github/start":
			var request struct{ Links []relayaccount.Link }
			if err := json.NewDecoder(r.Body).Decode(&request); err != nil || len(request.Links) != 1 || request.Links[0].Role != "client" {
				t.Error("browser login should propose a temporary client identity")
				w.WriteHeader(http.StatusBadRequest)
				return
			}
			_ = json.NewEncoder(w).Encode(relayaccount.GitHubStart{
				FlowToken: flowToken, AuthorizationURL: authorization, ExpiresInMS: 60000, PollAfterMS: 1000,
			})
		case "POST /v1/account/github/complete":
			var request map[string]string
			if err := json.NewDecoder(r.Body).Decode(&request); err != nil || request["flowToken"] != flowToken {
				w.WriteHeader(http.StatusForbidden)
				return
			}
			switch approval.Load() {
			case 0:
				_ = json.NewEncoder(w).Encode(map[string]string{"status": "pending"})
			case 1:
				_ = json.NewEncoder(w).Encode(map[string]any{"status": "complete", "session": wrong})
			default:
				_ = json.NewEncoder(w).Encode(map[string]any{"status": "complete", "session": verified})
			}
		case "DELETE /v1/account/github/flow":
			if r.Header.Get("Authorization") != "Bearer "+flowToken {
				w.WriteHeader(http.StatusUnauthorized)
				return
			}
			closed.Add(1)
			w.WriteHeader(http.StatusNoContent)
		case "GET /v1/account/devices":
			if r.Header.Get("Authorization") != "Bearer "+owner.Token {
				w.WriteHeader(http.StatusUnauthorized)
				return
			}
			_, _ = w.Write([]byte(`{"devices":[]}`))
		default:
			http.NotFound(w, r)
		}
	}))
	t.Cleanup(relay.Close)

	dir := t.TempDir()
	owner.Server = "ws" + strings.TrimPrefix(relay.URL, "http") + "/v1/link"
	data, err := json.Marshal(owner)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "relay-account.json"), data, 0600); err != nil {
		t.Fatal(err)
	}
	m, err := relayaccount.New(dir)
	if err != nil {
		t.Fatal(err)
	}
	s, _ := authServer(t)
	s.MountAccountLogin(m)

	start := func() string {
		result := browserLoginRequest(t, s, s.origin, map[string]string{"action": "github-start"})
		var reply struct{ Value relayaccount.GitHubStart }
		if err := json.Unmarshal(result.Body.Bytes(), &reply); err != nil || result.Code != http.StatusOK {
			t.Fatalf("GitHub start status = %d, decode error = %v", result.Code, err)
		}
		if reply.Value.FlowToken == "" || reply.Value.FlowToken == flowToken || reply.Value.AuthorizationURL != authorization {
			t.Fatal("GitHub browser flow exposed the wrong credential or authorization URL")
		}
		return reply.Value.FlowToken
	}
	complete := func(token string) *httptest.ResponseRecorder {
		return browserLoginRequest(t, s, s.origin, map[string]string{"action": "github-complete", "flowToken": token})
	}
	token := start()
	if pending := complete(token); pending.Code != http.StatusOK || !strings.Contains(pending.Body.String(), `"pending":true`) ||
		len(pending.Result().Cookies()) != 0 {
		t.Fatal("pending GitHub authorization granted a browser session")
	}
	approval.Store(1)
	s.accountLogin.github[token].nextPoll = time.Time{}
	if got := complete(token); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("a different GitHub account with the same username gained access")
	}
	approval.Store(2)
	token = start()
	checkAccountCookie(t, s, complete(token))
	if got := complete(token); got.Code != http.StatusForbidden || len(got.Result().Cookies()) != 0 {
		t.Fatal("completed GitHub authorization was replayed")
	}
	if closed.Load() != 2 || m.Session().DeviceID != owner.DeviceID || m.Session().Username != owner.Username {
		t.Fatal("sign-in retained a temporary flow or changed the workbench enrollment")
	}
}
