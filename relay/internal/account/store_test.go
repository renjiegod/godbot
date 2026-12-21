package account

import (
	"crypto/ed25519"
	"crypto/rand"
	"errors"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

func TestAccountEnrollmentPersistsAndRevocationSurvivesRestart(t *testing.T) {
	path := filepath.Join(t.TempDir(), "relay.sqlite")
	open := func() *Store {
		t.Helper()
		s, err := Open(path)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { _ = s.Close() })
		return s
	}
	ctx := t.Context()
	now := time.Now()
	public, key, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	login := Login{Username: "same-user", LoginProof: identity.ToBase64URL(randBytes(32)), AccountKey: identity.ToBase64URL(public), Name: "first"}
	s := open()
	first, err := s.SignIn(ctx, login, true, now)
	if err != nil {
		t.Fatal(err)
	}
	login.Name = "second"
	second, err := s.SignIn(ctx, login, false, now)
	if err != nil {
		t.Fatal(err)
	}
	link := LinkInput{Link: Link{IdentityKey: identity.ToBase64URL(randBytes(32)), Role: "host", Kind: "team-host"}, AccessToken: identity.ToBase64URL(randBytes(32))}
	link.DeviceID, err = identity.DeviceIDFor(link.IdentityKey)
	if err != nil {
		t.Fatal(err)
	}
	sign := func(owner Session) string {
		msg := strings.Join([]string{"godbot-account-link-v1", owner.AccountID, owner.DeviceID, link.DeviceID, link.IdentityKey, link.Kind, link.Role}, "\x00")
		return identity.ToBase64URL(ed25519.Sign(key, []byte(msg)))
	}
	link.Signature = sign(first)
	if _, err := s.Bind(ctx, first.Token, []LinkInput{link}, nil, now); err != nil {
		t.Fatal(err)
	}
	if err := s.Rename(ctx, first.Token, first.DeviceID, "Updated host"); err != nil {
		t.Fatal(err)
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}

	s = open()
	if member, err := s.AuthorizeLink(ctx, first.Token, link.DeviceID, link.Role, link.IdentityKey, link.AccessToken); err != nil || member.DeviceID != first.DeviceID {
		t.Fatalf("enrollment lost after restart: %v %v", member, err)
	}
	devices, err := s.Devices(ctx, first.Token)
	if err != nil {
		t.Fatal(err)
	}
	firstIndex := slices.IndexFunc(devices, func(device Device) bool { return device.DeviceID == first.DeviceID })
	if firstIndex == -1 {
		t.Fatalf("renamed device missing after restart: %v", devices)
	}
	device := devices[firstIndex]
	if device.Name != "Updated host" || device.LastSeen != now.UnixMilli() || len(device.Links) != 1 || device.Links[0] != link.Link {
		t.Fatalf("renamed device directory data changed after restart: %v", device)
	}
	link.Signature = sign(second)
	if moved, err := s.Bind(ctx, second.Token, []LinkInput{link}, nil, now); err != nil || len(moved) != 1 || moved[0] != link.DeviceID {
		t.Fatalf("the link was not transferred to the freshly authenticated session: %v %v", moved, err)
	}
	if _, err := s.AuthorizeLink(ctx, first.Token, link.DeviceID, link.Role, link.IdentityKey, link.AccessToken); !errors.Is(err, ErrUnauthorized) {
		t.Fatalf("old login still owns the transferred link: %v", err)
	}
	if err := s.Revoke(ctx, second.Token, second.DeviceID); err != nil {
		t.Fatal(err)
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}

	s = open()
	if _, err := s.Devices(ctx, second.Token); !errors.Is(err, ErrUnauthorized) {
		t.Fatalf("revoked token authorized after restart: %v", err)
	}
	if _, err := s.Devices(ctx, first.Token); !errors.Is(err, ErrEnrollmentRequired) {
		t.Fatalf("old device unexpectedly still owns a link: %v", err)
	}
	link.Signature = sign(first)
	if _, err := s.Bind(ctx, first.Token, []LinkInput{link}, nil, now); err != nil {
		t.Fatalf("revoked enrollment still blocks a fresh bind: %v", err)
	}
}

func TestInterruptedSignInsReleaseDeviceSlots(t *testing.T) {
	s, err := Open(filepath.Join(t.TempDir(), "relay.sqlite"))
	if err != nil {
		t.Fatal(err)
	}
	defer s.Close()
	ctx, now := t.Context(), time.Now()
	public, key, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	login := Login{Username: "fixture-account", LoginProof: identity.ToBase64URL(randBytes(32)), AccountKey: identity.ToBase64URL(public), Name: "fixture"}
	first, err := s.SignIn(ctx, login, true, now)
	if err != nil {
		t.Fatal(err)
	}
	for i := 1; i < maxDevices; i++ {
		if _, err := s.SignIn(ctx, login, false, now); err != nil {
			t.Fatal(err)
		}
	}
	link := LinkInput{Link: Link{IdentityKey: identity.ToBase64URL(randBytes(32)), Role: "host", Kind: "team-host"}, AccessToken: identity.ToBase64URL(randBytes(32))}
	link.DeviceID, _ = identity.DeviceIDFor(link.IdentityKey)
	msg := strings.Join([]string{"godbot-account-link-v1", first.AccountID, first.DeviceID, link.DeviceID, link.IdentityKey, link.Kind, link.Role}, "\x00")
	link.Signature = identity.ToBase64URL(ed25519.Sign(key, []byte(msg)))
	later := now.Add(pendingTTL)
	if _, err := s.Bind(ctx, first.Token, []LinkInput{link}, nil, later); !errors.Is(err, ErrUnauthorized) {
		t.Fatalf("an expired session could enroll: %v", err)
	}
	if _, err := s.SignIn(ctx, login, false, later); err != nil {
		t.Fatalf("expired sessions occupied device slots: %v", err)
	}
}
