package authlogin

import (
	"bytes"
	"context"
	"crypto"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"math/big"
	"net/http"
	"net/url"
	"strings"
	"testing"
	"time"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func jsonResponse(status int, body any) *http.Response {
	data, _ := json.Marshal(body)
	return &http.Response{
		StatusCode: status,
		Header:     http.Header{"Content-Type": []string{"application/json"}},
		Body:       io.NopCloser(bytes.NewReader(data)),
	}
}

func signTestRS256JWT(t *testing.T, key *rsa.PrivateKey, kid string, claims map[string]any) string {
	t.Helper()
	header, _ := json.Marshal(map[string]string{"alg": "RS256", "kid": kid})
	payload, _ := json.Marshal(claims)
	input := base64.RawURLEncoding.EncodeToString(header) + "." + base64.RawURLEncoding.EncodeToString(payload)
	sum := sha256.Sum256([]byte(input))
	sig, err := rsa.SignPKCS1v15(rand.Reader, key, crypto.SHA256, sum[:])
	if err != nil {
		t.Fatal(err)
	}
	return input + "." + base64.RawURLEncoding.EncodeToString(sig)
}

func TestOIDCProviderDiscoveryJWKSAndPolicies(t *testing.T) {
	rsaKey, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	idToken := signTestRS256JWT(t, rsaKey, "k1", map[string]any{
		"iss":                "https://idp.corp.example",
		"sub":                "emp-1001",
		"aud":                "godbot-client",
		"exp":                time.Now().Add(time.Hour).Unix(),
		"nonce":              "nonce-1",
		"email":              "alice@corp.example",
		"email_verified":     true,
		"preferred_username": "alice",
		"name":               "Alice Chen",
		"groups":             []string{"engineering", "platform"},
	})

	transport := roundTripFunc(func(r *http.Request) (*http.Response, error) {
		switch r.URL.String() {
		case "https://idp.corp.example/.well-known/openid-configuration":
			return jsonResponse(200, map[string]string{
				"issuer":                 "https://idp.corp.example",
				"authorization_endpoint": "https://idp.corp.example/oauth2/authorize",
				"token_endpoint":         "https://idp.corp.example/oauth2/token",
				"userinfo_endpoint":      "https://idp.corp.example/oauth2/userinfo",
				"jwks_uri":               "https://idp.corp.example/oauth2/jwks",
			}), nil
		case "https://idp.corp.example/oauth2/token":
			return jsonResponse(200, map[string]any{
				"access_token": "tok-123",
				"token_type":   "Bearer",
				"id_token":     idToken,
			}), nil
		case "https://idp.corp.example/oauth2/jwks":
			return jsonResponse(200, map[string]any{
				"keys": []map[string]string{{
					"kty": "RSA",
					"use": "sig",
					"kid": "k1",
					"n":   base64.RawURLEncoding.EncodeToString(rsaKey.N.Bytes()),
					"e":   base64.RawURLEncoding.EncodeToString(big.NewInt(int64(rsaKey.E)).Bytes()),
				}},
			}), nil
		default:
			return jsonResponse(404, map[string]string{"error": "not found"}), nil
		}
	})

	p, err := NewProvider(ProviderConfig{
		ID:             "corp-sso",
		Type:           TypeOIDC,
		Name:           "Corp SSO",
		ClientID:       "godbot-client",
		ClientSecret:   "secret-value",
		CallbackURL:    "https://relay.corp.example/v1/account/auth/corp-sso/callback",
		Issuer:         "https://idp.corp.example",
		AllowedDomains: []string{"corp.example"},
		AllowedOrgs:    []string{"engineering"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}

	authURL, err := p.AuthorizationURL(context.Background(), FlowOptions{State: "st-1", Verifier: "ver-1", Nonce: "nonce-1"})
	if err != nil {
		t.Fatal(err)
	}
	parsed, err := url.Parse(authURL)
	if err != nil || parsed.Host != "idp.corp.example" || parsed.Query().Get("nonce") != "nonce-1" || parsed.Query().Get("code_challenge_method") != "S256" {
		t.Fatalf("unexpected auth URL: %s", authURL)
	}

	id, err := p.Identity(context.Background(), "code-1", FlowOptions{State: "st-1", Verifier: "ver-1", Nonce: "nonce-1"})
	if err != nil {
		t.Fatal(err)
	}
	if id.Subject != "emp-1001" || id.Username != "alice" || id.Email != "alice@corp.example" || !id.EmailVerified {
		t.Fatalf("unexpected identity: %+v", id)
	}

	// Nonce mismatch must fail.
	if _, err := p.Identity(context.Background(), "code-1", FlowOptions{State: "st-1", Verifier: "ver-1", Nonce: "wrong"}); err == nil {
		t.Fatal("expected nonce mismatch error")
	}

	// Domain mismatch must return ErrDomainNotAllowed.
	pOtherDomain, err := NewProvider(ProviderConfig{
		ID:             "corp-sso",
		Type:           TypeOIDC,
		ClientID:       "godbot-client",
		ClientSecret:   "secret-value",
		CallbackURL:    "https://relay.corp.example/v1/account/auth/corp-sso/callback",
		Issuer:         "https://idp.corp.example",
		AllowedDomains: []string{"other.example"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := pOtherDomain.Identity(context.Background(), "code-1", FlowOptions{Nonce: "nonce-1"}); !errors.Is(err, ErrDomainNotAllowed) {
		t.Fatalf("expected ErrDomainNotAllowed, got %v", err)
	}
}

func TestFeishuWeComDingTalkAndGHESProviders(t *testing.T) {
	transport := roundTripFunc(func(r *http.Request) (*http.Response, error) {
		switch {
		case r.URL.String() == "https://open.feishu.cn/open-apis/authen/v2/oauth/token":
			return jsonResponse(200, map[string]any{"code": 0, "access_token": "fs-tok"}), nil
		case r.URL.String() == "https://open.feishu.cn/open-apis/authen/v1/user_info":
			return jsonResponse(200, map[string]any{
				"code": 0,
				"data": map[string]string{
					"union_id":         "on_union_1",
					"name":             "Zhang San",
					"enterprise_email": "zhangsan@acme.cn",
					"tenant_key":       "tenant_acme",
				},
			}), nil
		case strings.HasPrefix(r.URL.String(), "https://qyapi.weixin.qq.com/cgi-bin/gettoken"):
			return jsonResponse(200, map[string]any{"errcode": 0, "access_token": "wc-tok"}), nil
		case strings.HasPrefix(r.URL.String(), "https://qyapi.weixin.qq.com/cgi-bin/auth/getuserinfo"):
			return jsonResponse(200, map[string]any{"errcode": 0, "userid": "lisi"}), nil
		case r.URL.String() == "https://api.dingtalk.com/v1.0/oauth2/userAccessToken":
			return jsonResponse(200, map[string]any{"accessToken": "dt-tok", "corpId": "ding-corp-1"}), nil
		case r.URL.String() == "https://api.dingtalk.com/v1.0/contact/users/me":
			return jsonResponse(200, map[string]any{"unionId": "dt-u-1", "nick": "Wang Wu", "email": "wangwu@acme.cn"}), nil
		case r.URL.String() == "https://git.corp.example/login/oauth/access_token":
			return jsonResponse(200, map[string]any{"access_token": "gh-tok", "token_type": "bearer"}), nil
		case r.URL.String() == "https://git.corp.example/api/v3/user":
			return jsonResponse(200, map[string]any{"id": 42, "login": "octo-corp", "name": "Octo Corp"}), nil
		case r.URL.String() == "https://git.corp.example/api/v3/user/orgs":
			return jsonResponse(200, []map[string]string{{"login": "core-team"}}), nil
		default:
			return jsonResponse(404, map[string]string{"url": r.URL.String()}), nil
		}
	})

	feishu, err := NewProvider(ProviderConfig{
		ID:             "feishu",
		Type:           TypeFeishu,
		ClientID:       "cli_123",
		ClientSecret:   "sec_123",
		CallbackURL:    "https://relay.acme.cn/v1/account/auth/feishu/callback",
		AllowedDomains: []string{"acme.cn"},
		AllowedOrgs:    []string{"tenant_acme"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	id, err := feishu.Identity(context.Background(), "c1", FlowOptions{Verifier: "v1"})
	if err != nil || id.Subject != "on_union_1" || id.Email != "zhangsan@acme.cn" {
		t.Fatalf("feishu identity failed: id=%+v err=%v", id, err)
	}

	wecom, err := NewProvider(ProviderConfig{
		ID:           "wecom",
		Type:         TypeWeCom,
		ClientID:     "ww_corp_1",
		ClientSecret: "wc_sec",
		AgentID:      "1000002",
		CallbackURL:  "https://relay.acme.cn/v1/account/auth/wecom/callback",
		AllowedOrgs:  []string{"ww_corp_1"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	if authURL, err := wecom.AuthorizationURL(context.Background(), FlowOptions{State: "s1"}); err != nil || !strings.Contains(authURL, "agentid=1000002") {
		t.Fatalf("wecom auth URL failed: %s %v", authURL, err)
	}
	id, err = wecom.Identity(context.Background(), "c2", FlowOptions{})
	if err != nil || id.Subject != "ww_corp_1:lisi" || id.Username != "lisi" {
		t.Fatalf("wecom identity failed: id=%+v err=%v", id, err)
	}

	dingtalk, err := NewProvider(ProviderConfig{
		ID:             "dingtalk",
		Type:           TypeDingTalk,
		ClientID:       "ding_app",
		ClientSecret:   "ding_sec",
		CallbackURL:    "https://relay.acme.cn/v1/account/auth/dingtalk/callback",
		AllowedDomains: []string{"acme.cn"},
		AllowedOrgs:    []string{"ding-corp-1"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	id, err = dingtalk.Identity(context.Background(), "c3", FlowOptions{})
	if err != nil || id.Subject != "dt-u-1" || id.Email != "wangwu@acme.cn" {
		t.Fatalf("dingtalk identity failed: id=%+v err=%v", id, err)
	}

	ghes, err := NewProvider(ProviderConfig{
		ID:           "ghes",
		Type:         TypeGitHub,
		Name:         "Corp GitHub",
		ClientID:     "ghes_id",
		ClientSecret: "ghes_sec",
		BaseURL:      "https://git.corp.example",
		CallbackURL:  "https://relay.acme.cn/v1/account/auth/ghes/callback",
		AllowedOrgs:  []string{"core-team"},
	}, transport)
	if err != nil {
		t.Fatal(err)
	}
	id, err = ghes.Identity(context.Background(), "c4", FlowOptions{Verifier: "v4"})
	if err != nil || id.Subject != "42" || id.Username != "octo-corp" {
		t.Fatalf("ghes identity failed: id=%+v err=%v", id, err)
	}
}

func TestParseECJWK(t *testing.T) {
	for _, curve := range []elliptic.Curve{elliptic.P256(), elliptic.P384()} {
		t.Run(curve.Params().Name, func(t *testing.T) {
			key, err := ecdsa.GenerateKey(curve, rand.Reader)
			if err != nil {
				t.Fatal(err)
			}
			point, err := key.PublicKey.Bytes()
			if err != nil {
				t.Fatal(err)
			}
			mid := 1 + len(point)/2
			enc := base64.RawURLEncoding.EncodeToString
			jwk := jwkKey{Kty: "EC", Crv: curve.Params().Name, X: enc(point[1:mid]), Y: enc(point[mid:])}
			got, err := parseJWK(jwk)
			if err != nil || !key.PublicKey.Equal(got) {
				t.Fatalf("EC round trip failed: %v", err)
			}
			jwk.X = enc(point[2:mid])
			if _, err := parseJWK(jwk); err == nil {
				t.Fatal("accepted short X")
			}
			jwk.X = enc(make([]byte, mid-1))
			jwk.Y = jwk.X
			if _, err := parseJWK(jwk); err == nil {
				t.Fatal("accepted invalid point")
			}
		})
	}
}
