package relayaccount

import (
	"crypto/ed25519"
	"crypto/rand"
	"testing"
)

func TestGenericProviderSessionAndURLValidation(t *testing.T) {
	pub, _, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	s := Session{
		AccountID:    "11111111-1111-4111-8111-111111111111",
		DeviceID:     "22222222-2222-4222-8222-222222222222",
		Username:     "alice@corp.example",
		DisplayName:  "Alice Chen",
		Email:        "alice@corp.example",
		Token:        "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
		AccountKey:   wireEncoding.EncodeToString(pub),
		Provider:     "corp-sso",
		ProviderName: "Corp SSO",
		Server:       "wss://relay.corp.example/v1/link",
	}
	if !s.valid() {
		t.Fatalf("expected generic OIDC session to be valid: %+v", s)
	}
	bad := s
	bad.Provider = "INVALID PROVIDER!"
	if bad.valid() {
		t.Fatal("expected invalid provider id to be rejected")
	}

	desc := &ProviderInfo{
		ID:              "corp-sso",
		Type:            "oidc",
		Name:            "Corp SSO",
		AuthorizeOrigin: "https://idp.corp.example",
		AuthorizePath:   "/oauth2/authorize",
	}
	goodURL := "https://idp.corp.example/oauth2/authorize?client_id=abc&scope=openid+email&state=xyz&code_challenge=ch&code_challenge_method=S256"
	if !validProviderAuthorizationURL(goodURL, desc, false) {
		t.Fatal("expected valid OIDC authorize URL to pass")
	}
	for _, invalid := range []string{
		"http://idp.corp.example/oauth2/authorize?state=xyz",
		"https://evil.example/oauth2/authorize?state=xyz",
		"https://idp.corp.example/other?state=xyz",
		"https://idp.corp.example/oauth2/authorize",
		"https://idp.corp.example/oauth2/authorize?state=xyz#frag",
	} {
		if validProviderAuthorizationURL(invalid, desc, false) {
			t.Fatalf("expected invalid URL %q to be rejected", invalid)
		}
	}
}
