package account

import (
	"errors"
	"path/filepath"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

func TestGitHubAccountAndMembershipPersist(t *testing.T) {
	path := filepath.Join(t.TempDir(), "relay.db")
	open := func() *Store {
		t.Helper()
		s, err := Open(path)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { _ = s.Close() })
		return s
	}
	link := func() LinkInput {
		t.Helper()
		public := identity.ToBase64URL(randBytes(32))
		id, err := identity.DeviceIDFor(public)
		if err != nil {
			t.Fatal(err)
		}
		return LinkInput{Link: Link{DeviceID: id, IdentityKey: public, Role: "client", Kind: "team-client"}, AccessToken: identity.ToBase64URL(randBytes(32))}
	}
	ctx, now := t.Context(), time.Now()
	s := open()
	first, second := link(), link()
	_, _, err := s.SignInGitHub(ctx, 123, "same-name", "failed", []LinkInput{first, second}, func(in LinkInput) bool {
		return in.DeviceID != second.DeviceID
	}, now)
	if !errors.Is(err, ErrLinkConflict) {
		t.Fatalf("conflicting login error: %v", err)
	}
	var count int
	if err := s.db.QueryRowContext(ctx, `SELECT count(*) FROM relay_account_github`).Scan(&count); err != nil || count != 0 {
		t.Fatalf("partial enrollment persisted: %d, %v", count, err)
	}
	one, _, err := s.SignInGitHub(ctx, 123, "same-name", "phone", []LinkInput{first}, nil, now)
	if err != nil {
		t.Fatal(err)
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}
	s = open()
	two, _, err := s.SignInGitHub(ctx, 123, "renamed_example", "workbench", []LinkInput{second}, nil, now)
	if err != nil {
		t.Fatal(err)
	}
	if one.AccountID != two.AccountID || one.AccountKey != two.AccountKey || two.Provider != GitHubProvider || two.Username != "renamed_example" {
		t.Fatal("GitHub account or signing key changed after service restart")
	}
	member, err := s.AuthorizeLink(ctx, one.Token, first.DeviceID, first.Role, first.IdentityKey, first.AccessToken)
	if err != nil || member.AccountID != two.AccountID {
		t.Fatalf("device authentication after restart: %v", err)
	}
	if devices, err := s.Devices(ctx, two.Token); err != nil || len(devices) != 2 {
		t.Fatalf("account directory after restart: %d devices, %v", len(devices), err)
	}
}
