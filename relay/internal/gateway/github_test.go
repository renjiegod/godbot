package gateway

import (
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
	"github.com/renjiegod/godbot/relay/internal/identity"
)

type githubTestTransport func(*http.Request) (*http.Response, error)

func (f githubTestTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

const testGitHubCallback = "https://relay.test/v1/account/github/callback"

func githubTestProvider(t *testing.T, transport githubTestTransport) *githublogin.Provider {
	t.Helper()
	p, err := githublogin.New(githublogin.Settings{
		ClientID: "test-app-id", ClientSecret: "test-app-secret", CallbackURL: testGitHubCallback,
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	return p
}

func newGitHubHarness(t *testing.T) (*harness, *string) {
	t.Helper()
	var challenge string
	provider := githubTestProvider(t, func(req *http.Request) (*http.Response, error) {
		var payload string
		switch req.URL.String() {
		case "https://github.com/login/oauth/access_token":
			if err := req.ParseForm(); err != nil {
				return nil, err
			}
			digest := sha256.Sum256([]byte(req.Form.Get("code_verifier")))
			if req.Method != http.MethodPost || req.Form.Get("client_id") != "test-app-id" ||
				req.Form.Get("client_secret") != "test-app-secret" || req.Form.Get("redirect_uri") != testGitHubCallback ||
				challenge != identity.ToBase64URL(digest[:]) {
				t.Error("invalid GitHub token exchange or PKCE verifier")
				return nil, fmt.Errorf("invalid exchange")
			}
			code := req.Form.Get("code")
			if code == "unavailable" {
				return nil, fmt.Errorf("fixture unavailable")
			}
			encoded, _ := json.Marshal(map[string]string{"access_token": "test-token-" + code, "token_type": "bearer"})
			payload = string(encoded)
		case "https://api.github.com/user":
			if req.Method != http.MethodGet {
				return nil, fmt.Errorf("invalid GitHub profile request")
			}
			switch req.Header.Get("Authorization") {
			case "Bearer test-token-owner":
				payload = `{"id":123456,"login":"same-name"}`
			case "Bearer test-token-renamed":
				payload = `{"id":123456,"login":"renamed_example"}`
			case "Bearer test-token-other":
				payload = `{"id":999999,"login":"same-name"}`
			default:
				return nil, fmt.Errorf("unknown test profile")
			}
		default:
			return nil, fmt.Errorf("unknown GitHub test URL")
		}
		return &http.Response{StatusCode: http.StatusOK, Header: http.Header{"Content-Type": {"application/json"}}, Body: io.NopCloser(strings.NewReader(payload))}, nil
	})
	return withAccounts(t, func(opts *Options) { opts.GitHub = provider }), &challenge
}

func unsignedLink(d device, kind, role string) account.LinkInput {
	return account.LinkInput{Link: account.Link{DeviceID: d.id, IdentityKey: d.key, Kind: kind, Role: role}, AccessToken: d.token}
}

type githubTestFlow struct {
	Token     string `json:"flowToken"`
	URL       string `json:"authorizationURL"`
	ExpiresIn int64  `json:"expiresInMs"`
	PollAfter int64  `json:"pollAfterMs"`
	query     url.Values
}

func startTestGitHub(t *testing.T, h *harness, name string, link account.LinkInput) githubTestFlow {
	t.Helper()
	var out githubTestFlow
	h.accountRequest(http.MethodPost, "github/start", "", githubStart{Name: name, Links: []account.LinkInput{link}}, http.StatusOK, &out)
	u, err := url.Parse(out.URL)
	if err != nil {
		t.Fatal(err)
	}
	q := u.Query()
	if u.Scheme != "https" || u.Host != "github.com" || u.Path != "/login/oauth/authorize" ||
		q.Get("state") == "" || out.Token == "" || strings.Contains(out.URL, out.Token) || q.Get("client_secret") != "" ||
		q.Get("code_challenge_method") != "S256" || q.Get("code_challenge") == "" || q.Get("redirect_uri") != testGitHubCallback ||
		q.Get("client_id") != "test-app-id" || q.Get("response_type") != "code" || q.Has("scope") ||
		out.ExpiresIn != githubFlowTTL.Milliseconds() || out.PollAfter != githubPollPeriod.Milliseconds() {
		t.Fatal("invalid browser authorization URL or flow lifetime")
	}
	out.query = q
	return out
}

func callbackTestGitHub(t *testing.T, h *harness, query url.Values, status int) {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, githublogin.CallbackPath+"?"+query.Encode(), nil)
	req.RemoteAddr = "127.0.0.1:10000"
	req.Header.Set("Origin", "https://github.com")
	w := httptest.NewRecorder()
	h.gw.ServeAccounts(w, req)
	if w.Code != status || w.Header().Get("Referrer-Policy") != "no-referrer" || w.Header().Get("Cache-Control") != "no-store" ||
		strings.Contains(w.Body.String(), query.Get("state")) {
		t.Fatalf("callback did not return safe result page, HTTP %d (want %d)", w.Code, status)
	}
}

func finishTestGitHub(t *testing.T, h *harness, flow githubTestFlow) githubCompletion {
	t.Helper()
	var result githubCompletion
	h.accountRequest(http.MethodPost, "github/complete", "", map[string]string{"flowToken": flow.Token}, http.StatusOK, &result)
	return result
}

func TestGitHubEnrollmentAndStableAccountIdentity(t *testing.T) {
	h, challenge := newGitHubHarness(t)
	var providers struct {
		GitHub bool `json:"github"`
	}
	h.accountRequest(http.MethodGet, "providers", "", nil, http.StatusOK, &providers)
	if !providers.GitHub {
		t.Fatal("configured GitHub login not advertised")
	}
	_, passwordKey, password := h.registerAccount("same-name")
	passwordDevice := newDevice(t)
	h.bind(password, http.StatusNoContent, signedLink(passwordDevice, password, "team-host", "host", passwordKey))

	signIn := func(name string, link account.LinkInput, code string) (githubTestFlow, account.Session) {
		t.Helper()
		flow := startTestGitHub(t, h, name, link)
		if out := finishTestGitHub(t, h, flow); out.Status != "pending" || out.Session != nil {
			t.Fatal("unauthorized flow bypassed GitHub")
		}
		*challenge = flow.query.Get("code_challenge")
		query := url.Values{"state": {flow.query.Get("state")}, "code": {code}}
		callbackTestGitHub(t, h, query, http.StatusOK)
		callbackTestGitHub(t, h, query, http.StatusBadRequest)
		out := finishTestGitHub(t, h, flow)
		if out.Status != "complete" || out.Session == nil || out.Session.Provider != account.GitHubProvider {
			t.Fatal("authorized flow did not enroll device")
		}
		if retry := finishTestGitHub(t, h, flow); retry.Session == nil || *retry.Session != *out.Session {
			t.Fatal("poll retry returned a different relay session")
		}
		return flow, *out.Session
	}

	host, phone, outsider := newDevice(t), newDevice(t), newDevice(t)
	hostFlow, first := signIn("desktop", unsignedLink(host, "team-host", "host"), "owner")
	_, second := signIn("phone", unsignedLink(phone, "team-client", "client"), "renamed")
	_, foreign := signIn("outsider", unsignedLink(outsider, "team-client", "client"), "other")
	if first.AccountID == password.AccountID || first.AccountID == foreign.AccountID || first.AccountID != second.AccountID ||
		first.AccountKey != second.AccountKey || first.DeviceID == second.DeviceID || first.Token == second.Token || second.Username != "renamed_example" {
		t.Fatal("GitHub login mapping did not use immutable, provider-scoped user ID")
	}
	for _, owner := range []account.Session{first, second} {
		devices := h.accountDevices(owner)
		if len(devices) != 2 {
			t.Fatal("directory did not contain the two enrolled GitHub devices")
		}
		for _, device := range devices {
			if len(device.Links) != 1 || (device.DeviceID != first.DeviceID && device.DeviceID != second.DeviceID) {
				t.Fatal("directory contained an unauthorized device")
			}
			link := device.Links[0]
			msg := strings.Join([]string{"godbot-account-link-v1", owner.AccountID, device.DeviceID, link.DeviceID, link.IdentityKey, link.Kind, link.Role}, "\x00")
			public, _ := base64.RawURLEncoding.DecodeString(owner.AccountKey)
			sig, _ := base64.RawURLEncoding.DecodeString(link.Signature)
			if !ed25519.Verify(public, []byte(msg), sig) {
				t.Fatal("GitHub membership signature failed existing device verification")
			}
		}
	}
	if len(h.accountDevices(password)) != 1 || len(h.accountDevices(foreign)) != 1 {
		t.Fatal("account isolation failed for a reused login name")
	}
	h.bind(first, http.StatusUnauthorized, unsignedLink(newDevice(t), "team-host", "host"))

	hostSocket := h.accountHello(host, "host", first.Token)
	hostSocket.expect("hello.ack")
	phoneSocket := h.accountHello(phone, "client", second.Token)
	phoneSocket.expect("hello.ack")
	phoneSocket.send("connect.request", map[string]any{"hostDeviceId": host.id, "account": true})
	if incoming := hostSocket.expect("connect.incoming"); incoming["account"] == nil {
		t.Fatal("GitHub-authenticated peers could not connect")
	}

	h.accountRequest(http.MethodDelete, "github/flow", hostFlow.Token, nil, http.StatusNoContent, nil)
	h.accountRequest(http.MethodGet, "devices", first.Token, nil, http.StatusUnauthorized, nil)
	phoneSocket.expectError(CodeAuthInvalid)
	if status := hostSocket.expectClose(); status != 4001 {
		t.Fatalf("cancelled GitHub flow did not close the account socket: %d", status)
	}
	h.accountRequest(http.MethodPost, "github/complete", "", map[string]string{"flowToken": hostFlow.Token}, http.StatusNotFound, nil)
}

func TestGitHubFlowDenialExpiryAndDisabled(t *testing.T) {
	disabled := withAccounts(t)
	var providers struct {
		GitHub bool `json:"github"`
	}
	disabled.accountRequest(http.MethodGet, "providers", "", nil, http.StatusOK, &providers)
	if providers.GitHub {
		t.Fatal("unconfigured GitHub login advertised")
	}
	disabled.accountRequest(http.MethodPost, "github/start", "", nil, http.StatusNotFound, nil)

	h, challenge := newGitHubHarness(t)
	link := unsignedLink(newDevice(t), "team-client", "client")
	for _, tt := range []struct {
		code   string
		status int
		want   string
	}{
		{"denied", http.StatusForbidden, "GITHUB_DENIED"},
		{"unavailable", http.StatusBadGateway, "GITHUB_UNAVAILABLE"},
	} {
		flow := startTestGitHub(t, h, "phone", link)
		query := url.Values{"state": {flow.query.Get("state")}}
		if tt.code == "denied" {
			query.Set("error", "access_denied")
		} else {
			query.Set("code", tt.code)
		}
		*challenge = flow.query.Get("code_challenge")
		callbackTestGitHub(t, h, query, tt.status)
		var errReply struct{ Code string }
		h.accountRequest(http.MethodPost, "github/complete", "", map[string]string{"flowToken": flow.Token}, tt.status, &errReply)
		if errReply.Code != tt.want {
			t.Fatalf("unexpected failed OAuth result %q", errReply.Code)
		}
	}

	flow := startTestGitHub(t, h, "phone", link)
	h.clk.Advance(githubFlowTTL)
	callbackTestGitHub(t, h, url.Values{"state": {flow.query.Get("state")}, "code": {"owner"}}, http.StatusBadRequest)
	h.accountRequest(http.MethodPost, "github/complete", "", map[string]string{"flowToken": flow.Token}, http.StatusNotFound, nil)
}
