package gateway

import (
	"bytes"
	"context"
	"crypto"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"io"
	"math/big"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"github.com/renjiegod/godbot/relay/internal/store"
)

type stubTransport func(*http.Request) (*http.Response, error)

func (f stubTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func stubJSONResp(status int, body any) *http.Response {
	data, _ := json.Marshal(body)
	return &http.Response{
		StatusCode: status,
		Header:     http.Header{"Content-Type": []string{"application/json"}},
		Body:       io.NopCloser(bytes.NewReader(data)),
	}
}

func makeSignedIDToken(t *testing.T, key *rsa.PrivateKey, kid string, claims map[string]any) string {
	t.Helper()
	h, _ := json.Marshal(map[string]string{"alg": "RS256", "kid": kid})
	p, _ := json.Marshal(claims)
	input := base64.RawURLEncoding.EncodeToString(h) + "." + base64.RawURLEncoding.EncodeToString(p)
	sum := sha256.Sum256([]byte(input))
	sig, err := rsa.SignPKCS1v15(rand.Reader, key, crypto.SHA256, sum[:])
	if err != nil {
		t.Fatal(err)
	}
	return input + "." + base64.RawURLEncoding.EncodeToString(sig)
}

func TestEnterpriseProvidersPoliciesAndOIDCFlow(t *testing.T) {
	rsaKey, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	var lastNonce string
	transport := stubTransport(func(r *http.Request) (*http.Response, error) {
		switch r.URL.String() {
		case "https://idp.corp.example/oauth2/token":
			tok := makeSignedIDToken(t, rsaKey, "k1", map[string]any{
				"iss":                "https://idp.corp.example",
				"sub":                "u-100",
				"aud":                "corp-client",
				"exp":                time.Now().Add(time.Hour).Unix(),
				"nonce":              lastNonce,
				"email":              "dev@corp.example",
				"email_verified":     true,
				"preferred_username": "dev",
				"name":               "Dev User",
				"groups":             []string{"eng"},
			})
			return stubJSONResp(200, map[string]any{"access_token": "at", "token_type": "Bearer", "id_token": tok}), nil
		case "https://idp.corp.example/oauth2/jwks":
			return stubJSONResp(200, map[string]any{
				"keys": []map[string]string{{
					"kty": "RSA", "use": "sig", "kid": "k1",
					"n": base64.RawURLEncoding.EncodeToString(rsaKey.N.Bytes()),
					"e": base64.RawURLEncoding.EncodeToString(big.NewInt(int64(rsaKey.E)).Bytes()),
				}},
			}), nil
		default:
			return stubJSONResp(404, map[string]string{"url": r.URL.String()}), nil
		}
	})

	reg, err := authlogin.NewRegistry([]authlogin.ProviderConfig{{
		ID:             "corp-sso",
		Type:           authlogin.TypeOIDC,
		Name:           "Corp SSO",
		ClientID:       "corp-client",
		ClientSecret:   "corp-secret",
		CallbackURL:    "https://relay.corp.example/v1/account/auth/corp-sso/callback",
		Issuer:         "https://idp.corp.example",
		AuthURL:        "https://idp.corp.example/oauth2/authorize",
		TokenURL:       "https://idp.corp.example/oauth2/token",
		JWKSURL:        "https://idp.corp.example/oauth2/jwks",
		AllowedDomains: []string{"corp.example"},
		AllowedOrgs:    []string{"eng"},
	}}, nil, transport)
	if err != nil {
		t.Fatal(err)
	}

	st, err := store.Open(store.Options{})
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	accounts, err := account.Open("")
	if err != nil {
		t.Fatal(err)
	}
	defer accounts.Close()

	gw := New(Options{
		Store:                    st,
		Accounts:                 accounts,
		AuthProviders:            reg,
		DisablePasswordLogin:     true,
		DisablePasswordRegister:  true,
		RequireAccount:           true,
		AccountRequestsPerMinute: 3,
	})
	defer gw.Close()

	doReq := func(method, path, token string, body any) *httptest.ResponseRecorder {
		var rbody io.Reader
		if body != nil {
			b, _ := json.Marshal(body)
			rbody = bytes.NewReader(b)
		}
		req := httptest.NewRequest(method, "https://relay.corp.example"+path, rbody)
		req.RemoteAddr = "203.0.113.10:12345"
		if body != nil {
			req.Header.Set("Content-Type", "application/json")
		}
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		rr := httptest.NewRecorder()
		gw.ServeAccounts(rr, req)
		return rr
	}

	// 1. Providers endpoint reflects policies and dynamic providers.
	rr := doReq(http.MethodGet, "/v1/account/providers", "", nil)
	if rr.Code != http.StatusOK {
		t.Fatalf("providers status = %d: %s", rr.Code, rr.Body.String())
	}
	var provResp struct {
		GitHub           bool                   `json:"github"`
		PasswordLogin    bool                   `json:"passwordLogin"`
		PasswordRegister bool                   `json:"passwordRegister"`
		RequireAccount   bool                   `json:"requireAccount"`
		Providers        []authlogin.Descriptor `json:"providers"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &provResp); err != nil {
		t.Fatal(err)
	}
	if provResp.GitHub || provResp.PasswordLogin || provResp.PasswordRegister || !provResp.RequireAccount || len(provResp.Providers) != 1 || provResp.Providers[0].ID != "corp-sso" {
		t.Fatalf("unexpected providers response: %+v", provResp)
	}

	// 2. Password login and register are blocked by policy.
	if rr := doReq(http.MethodPost, "/v1/account/register", "", map[string]string{"username": "abc", "loginProof": "x", "name": "n", "accountKey": "k"}); rr.Code != http.StatusForbidden || !strings.Contains(rr.Body.String(), "PASSWORD_REGISTER_DISABLED") {
		t.Fatalf("expected PASSWORD_REGISTER_DISABLED, got %d %s", rr.Code, rr.Body.String())
	}
	if rr := doReq(http.MethodPost, "/v1/account/login", "", map[string]string{"username": "abc", "loginProof": "x", "name": "n"}); rr.Code != http.StatusForbidden || !strings.Contains(rr.Body.String(), "PASSWORD_LOGIN_DISABLED") {
		t.Fatalf("expected PASSWORD_LOGIN_DISABLED, got %d %s", rr.Code, rr.Body.String())
	}

	// 3. Complete OIDC auth flow via /v1/account/auth/corp-sso/*.
	var key [32]byte
	_, _ = rand.Read(key[:])
	pubKey := base64.RawURLEncoding.EncodeToString(key[:])
	devID := "d-" + base64.RawURLEncoding.EncodeToString(sha256.New().Sum(nil)[:16])
	sum := sha256.Sum256(key[:])
	devID = "d-" + base64.RawURLEncoding.EncodeToString(sum[:16])
	var tokBytes [32]byte
	_, _ = rand.Read(tokBytes[:])
	linkTok := base64.RawURLEncoding.EncodeToString(tokBytes[:])

	startRR := doReq(http.MethodPost, "/v1/account/auth/corp-sso/start", "", map[string]any{
		"name": "Corp Laptop",
		"links": []map[string]string{{
			"deviceId":    devID,
			"identityKey": pubKey,
			"role":        "host",
			"kind":        "team-host",
			"accessToken": linkTok,
		}},
	})
	if startRR.Code != http.StatusOK {
		t.Fatalf("start failed: %d %s", startRR.Code, startRR.Body.String())
	}
	var started struct {
		FlowToken        string `json:"flowToken"`
		AuthorizationURL string `json:"authorizationURL"`
	}
	if err := json.Unmarshal(startRR.Body.Bytes(), &started); err != nil {
		t.Fatal(err)
	}
	parsedAuth, err := url.Parse(started.AuthorizationURL)
	if err != nil {
		t.Fatal(err)
	}
	state := parsedAuth.Query().Get("state")
	lastNonce = parsedAuth.Query().Get("nonce")

	// Callback without Origin (browser redirect) must succeed.
	cbRR := doReq(http.MethodGet, "/v1/account/auth/corp-sso/callback?code=ok-code&state="+url.QueryEscape(state), "", nil)
	if cbRR.Code != http.StatusOK {
		t.Fatalf("callback failed: %d %s", cbRR.Code, cbRR.Body.String())
	}

	compRR := doReq(http.MethodPost, "/v1/account/auth/corp-sso/complete", "", map[string]string{"flowToken": started.FlowToken})
	if compRR.Code != http.StatusOK {
		t.Fatalf("complete failed: %d %s", compRR.Code, compRR.Body.String())
	}
	var comp authCompletion
	if err := json.Unmarshal(compRR.Body.Bytes(), &comp); err != nil {
		t.Fatal(err)
	}
	if comp.Status != "complete" || comp.Session == nil || comp.Session.Provider != "corp-sso" || comp.Session.Email != "dev@corp.example" {
		t.Fatalf("unexpected completion: %+v", comp)
	}

	// 4. Identities endpoint lists linked external identity.
	idRR := doReq(http.MethodGet, "/v1/account/identities", comp.Session.Token, nil)
	if idRR.Code != http.StatusOK || !strings.Contains(idRR.Body.String(), `"provider":"corp-sso"`) {
		t.Fatalf("identities failed: %d %s", idRR.Code, idRR.Body.String())
	}

	// 5. Hybrid rate limit: account requests are bucketed by accountId, independent of IP bucket.
	// We configured AccountRequestsPerMinute = 3. The identities call above was #1.
	if rr := doReq(http.MethodGet, "/v1/account/devices", comp.Session.Token, nil); rr.Code != http.StatusOK {
		t.Fatalf("req #2 should succeed, got %d", rr.Code)
	}
	if rr := doReq(http.MethodGet, "/v1/account/devices", comp.Session.Token, nil); rr.Code != http.StatusOK {
		t.Fatalf("req #3 should succeed, got %d", rr.Code)
	}
	if rr := doReq(http.MethodGet, "/v1/account/devices", comp.Session.Token, nil); rr.Code != http.StatusTooManyRequests {
		t.Fatalf("req #4 should be rate-limited per account, got %d", rr.Code)
	}
	// Unauthenticated request from the SAME corporate NAT IP is NOT blocked by that account's bucket!
	if rr := doReq(http.MethodGet, "/v1/account/providers", "", nil); rr.Code != http.StatusOK {
		t.Fatalf("unauthenticated request on same IP should still succeed, got %d", rr.Code)
	}
	_ = context.Background()
}

func TestRequireAccountRejectsAnonymousHello(t *testing.T) {
	h := withAccounts(t, func(opts *Options) { opts.RequireAccount = true })
	anon := newDevice(t)
	c := h.connect()
	c.send("hello", map[string]any{
		"role":         "host",
		"deviceId":     anon.id,
		"identityKey":  anon.key,
		"accessToken":  anon.token,
		"protocols":    []int{1},
		"capabilities": []string{RelayCapability},
	})
	reply := c.expect("error")
	if reply["code"] != CodeAuthRequired {
		t.Fatalf("expected %s, got %v", CodeAuthRequired, reply["code"])
	}
}
