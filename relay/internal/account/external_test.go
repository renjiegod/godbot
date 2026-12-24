package account

import (
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

func testUnsignedLink(t *testing.T, kind, role string) LinkInput {
	t.Helper()
	var key [32]byte
	_, _ = rand.Read(key[:])
	encodedKey := identity.ToBase64URL(key[:])
	deviceID, err := identity.DeviceIDFor(encodedKey)
	if err != nil {
		t.Fatal(err)
	}
	return LinkInput{
		Link:        Link{DeviceID: deviceID, IdentityKey: encodedKey, Role: role, Kind: kind},
		AccessToken: identity.ToBase64URL(randBytes(32)),
	}
}

func TestExternalSignInMultiProviderAndVerifiedEmailLinking(t *testing.T) {
	store, err := Open("")
	if err != nil {
		t.Fatal(err)
	}
	defer store.Close()

	now := time.Unix(1735000000, 0)
	ctx := context.Background()

	s1, _, err := store.SignInExternal(ctx, ExternalIdentity{
		Provider:      "corp-oidc",
		ProviderName:  "Corp SSO",
		Subject:       "sub-101",
		Username:      "alice@corp.example",
		DisplayName:   "Alice",
		Email:         "alice@corp.example",
		EmailVerified: true,
	}, "Alice Mac", []LinkInput{testUnsignedLink(t, "team-host", "host")}, nil, now)
	if err != nil {
		t.Fatal(err)
	}
	if s1.Provider != "corp-oidc" || s1.Email != "alice@corp.example" || s1.AccountID == "" {
		t.Fatalf("unexpected session: %+v", s1)
	}

	// Second provider with AutoLinkVerifiedEmail links to the same account!
	s2, _, err := store.SignInExternal(ctx, ExternalIdentity{
		Provider:              "feishu",
		ProviderName:          "飞书",
		Subject:               "on_feishu_1",
		Username:              "alice@corp.example",
		DisplayName:           "Alice",
		Email:                 "alice@corp.example",
		EmailVerified:         true,
		AutoLinkVerifiedEmail: true,
	}, "Alice Phone", []LinkInput{testUnsignedLink(t, "team-client", "client")}, nil, now.Add(time.Minute))
	if err != nil {
		t.Fatal(err)
	}
	if s2.AccountID != s1.AccountID || s2.AccountKey != s1.AccountKey {
		t.Fatalf("expected linked account, got s1=%s s2=%s", s1.AccountID, s2.AccountID)
	}

	// Third provider WITHOUT AutoLinkVerifiedEmail stays isolated in a separate account!
	s3, _, err := store.SignInExternal(ctx, ExternalIdentity{
		Provider:              "google",
		ProviderName:          "Google",
		Subject:               "g-999",
		Username:              "alice@corp.example",
		Email:                 "alice@corp.example",
		EmailVerified:         true,
		AutoLinkVerifiedEmail: false,
	}, "Other Device", []LinkInput{testUnsignedLink(t, "team-client", "client")}, nil, now.Add(2*time.Minute))
	if err != nil {
		t.Fatal(err)
	}
	if s3.AccountID == s1.AccountID {
		t.Fatalf("expected isolated account when AutoLinkVerifiedEmail is false")
	}

	identities, err := store.Identities(ctx, s1.Token)
	if err != nil {
		t.Fatal(err)
	}
	if len(identities) != 2 {
		t.Fatalf("expected 2 linked identities, got %+v", identities)
	}

	// External account tokens cannot add links via Bind.
	if _, err := store.Bind(ctx, s1.Token, []LinkInput{testUnsignedLink(t, "computer-host", "host")}, nil, now); err != ErrUnauthorized {
		t.Fatalf("expected ErrUnauthorized on Bind for external account, got %v", err)
	}

	// AccountIDForToken resolves quickly for hybrid rate limiting.
	if got, ok := store.AccountIDForToken(ctx, s1.Token); !ok || got != s1.AccountID {
		t.Fatalf("AccountIDForToken = (%q, %v), want %q", got, ok, s1.AccountID)
	}
}

func TestLegacyGitHubMigrationPreservesAccountIdentity(t *testing.T) {
	store, err := Open("")
	if err != nil {
		t.Fatal(err)
	}
	defer store.Close()

	// Simulate a pre-migration database with a row only in relay_account_github.
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	accountID := "11111111-1111-4111-8111-111111111111"
	pubEncoded := identity.ToBase64URL(pub)
	if _, err := store.db.Exec(`INSERT INTO relay_accounts(account_id,username,account_key,proof_salt,proof_hash) VALUES (?,?,?,?,?)`,
		accountID, "github:777", pubEncoded, randBytes(16), randBytes(32)); err != nil {
		t.Fatal(err)
	}
	if _, err := store.db.Exec(`INSERT INTO relay_account_github(github_id,account_id,signing_seed) VALUES (?,?,?)`,
		777, accountID, priv.Seed()); err != nil {
		t.Fatal(err)
	}
	if err := migrateSchema(store.db); err != nil {
		t.Fatal(err)
	}

	s, _, err := store.SignInGitHub(context.Background(), 777, "octocat", "My Mac", []LinkInput{testUnsignedLink(t, "team-host", "host")}, nil, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	if s.AccountID != accountID || s.AccountKey != pubEncoded {
		t.Fatalf("migrated github login changed identity: got (%s, %s), want (%s, %s)", s.AccountID, s.AccountKey, accountID, pubEncoded)
	}
}
