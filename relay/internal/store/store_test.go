package store

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/clock"
)

const day = 24 * time.Hour

func TestAdmitClaimsAnIDWithTheFirstToken(t *testing.T) {
	now := time.Unix(1_700_000_000, 0)
	s, err := Open(Options{})
	if err != nil {
		t.Fatal(err)
	}
	if err := s.Admit("d-1", "client", "key", "token-1", now); err != nil {
		t.Fatal(err)
	}
	for _, c := range []struct{ role, key, token string }{
		{"client", "key", "token-2"},
		{"host", "key", "token-1"},
		{"client", "key2", "token-1"},
	} {
		if err := s.Admit("d-1", c.role, c.key, c.token, now); !errors.Is(err, ErrAuthInvalid) {
			t.Errorf("%v: got %v, want AUTH_INVALID", c, err)
		}
	}
	later := now.Add(time.Hour)
	if err := s.Admit("d-1", "client", "key", "token-1", later); err != nil {
		t.Fatal(err)
	}
	d, _ := s.Get("d-1")
	if d.FirstSeen != now.UnixMilli() || d.LastSeen != later.UnixMilli() {
		t.Fatalf("times: %+v", d)
	}
}

func TestServerFull(t *testing.T) {
	s, _ := Open(Options{MaxDevices: 2})
	now := time.Unix(1, 0)
	_ = s.Admit("a", "client", "k", "t", now)
	_ = s.Admit("b", "client", "k", "t", now)
	if err := s.Admit("c", "client", "k", "t", now); !errors.Is(err, ErrServerFull) {
		t.Fatalf("got %v", err)
	}
	if err := s.Admit("a", "client", "k", "t", now); err != nil {
		t.Fatalf("a known device is still admitted when full: %v", err)
	}
}

func TestPersistenceAndPrune(t *testing.T) {
	path := filepath.Join(t.TempDir(), "sub", "relay.db")
	clk := clock.NewFake(time.Unix(1_700_000_000, 0))
	s, err := Open(Options{Path: path, Clock: clk})
	if err != nil {
		t.Fatal(err)
	}
	now := clk.Now()
	_ = s.Admit("old", "client", "k1", "t1", now.Add(-200*day))
	_ = s.Admit("recent", "host", "k2", "t2", now.Add(-day))
	s.SetPush("old", "fcm-old", []string{"recent"}, now)
	s.SetPush("recent", "fcm", []string{"x"}, now)
	clk.Advance(time.Second) // the debounced flush
	if info, err := os.Stat(path); err != nil || info.Mode().Perm() != 0o600 {
		t.Fatalf("database file: %v %v", info, err)
	}
	if removed := s.Prune(180*day, now); removed != 1 {
		t.Fatalf("pruned %d", removed)
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}

	again, err := Open(Options{Path: path, Clock: clk})
	if err != nil {
		t.Fatal(err)
	}
	defer again.Close()
	if _, ok := again.Get("old"); ok {
		t.Fatal("pruned device came back")
	}
	if d, ok := again.Get("recent"); !ok || d.Role != "host" || d.IdentityKey != "k2" {
		t.Fatalf("recent: %+v %v", d, ok)
	}
	if err := again.Admit("recent", "host", "k2", "t2", now); err != nil {
		t.Fatalf("token hash did not survive: %v", err)
	}
	if _, ok := again.GetPush("old"); ok {
		t.Fatal("push registration of a pruned device came back")
	}
	if p, ok := again.GetPush("recent"); !ok || p.Token != "fcm" || len(p.Hosts) != 1 || p.Hosts[0] != "x" {
		t.Fatalf("push: %+v %v", p, ok)
	}
}

func TestDeletePushIfToken(t *testing.T) {
	s, _ := Open(Options{})
	now := time.Unix(1, 0)
	s.SetPush("p", "new", nil, now)
	if s.DeletePushIfToken("p", "old") {
		t.Fatal("deleted a newer token")
	}
	if !s.DeletePushIfToken("p", "new") || s.PushLen() != 0 {
		t.Fatal("did not delete")
	}
}

func TestUnreadableDatabaseAbortsOpen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "relay.db")
	if err := os.WriteFile(path, []byte("this is not a database, just text that is long enough to be read as a header"), 0o600); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(Options{Path: path}); err == nil {
		t.Fatal("opened a corrupt database")
	}
}

func TestBlockDeleteAndRecords(t *testing.T) {
	path := filepath.Join(t.TempDir(), "relay.db")
	now := time.Unix(1_700_000_000, 0)
	s, err := Open(Options{Path: path})
	if err != nil {
		t.Fatal(err)
	}
	_ = s.Admit("d-phone", "client", "k1", "token-1", now)
	_ = s.Admit("d-host", "host", "k2", "token-2", now)
	s.SetPush("d-phone", "fcm", []string{"d-host"}, now)

	s.Block("d-phone", now)
	s.Block("d-phone", now.Add(time.Hour)) // keeps the first time
	s.Block("d-stranger", now)
	if err := s.Admit("d-phone", "client", "k1", "token-1", now); !errors.Is(err, ErrBlocked) {
		t.Fatalf("blocked device admitted: %v", err)
	}
	if err := s.Admit("d-stranger", "client", "k3", "token-3", now); !errors.Is(err, ErrBlocked) {
		t.Fatalf("blocked new id admitted: %v", err)
	}
	if !s.IsBlocked("d-phone") || s.IsBlocked("d-host") {
		t.Fatal("IsBlocked")
	}

	byID := func(rs []Record) map[string]Record {
		m := map[string]Record{}
		for _, r := range rs {
			m[r.ID] = r
		}
		return m
	}
	recs := byID(s.Records())
	if len(recs) != 3 {
		t.Fatalf("records: %+v", recs)
	}
	if r := recs["d-phone"]; !r.Known || r.Device.Role != "client" || !r.HasPush || r.PushHosts[0] != "d-host" || r.BlockedAt != now.UnixMilli() {
		t.Fatalf("phone: %+v", r)
	}
	if r := recs["d-stranger"]; r.Known || r.BlockedAt != now.UnixMilli() {
		t.Fatalf("blocked id without a record: %+v", r)
	}
	if r := recs["d-host"]; r.HasPush || r.BlockedAt != 0 {
		t.Fatalf("host: %+v", r)
	}

	if !s.Delete("d-phone") || s.Delete("d-phone") || s.Delete("d-missing") {
		t.Fatal("Delete results")
	}
	if _, ok := s.GetPush("d-phone"); ok {
		t.Fatal("push registration survived Delete")
	}
	if !s.IsBlocked("d-phone") {
		t.Fatal("Delete unblocked the device")
	}
	if !s.Unblock("d-stranger") || s.Unblock("d-stranger") {
		t.Fatal("Unblock results")
	}
	if err := s.Close(); err != nil {
		t.Fatal(err)
	}

	again, err := Open(Options{Path: path})
	if err != nil {
		t.Fatal(err)
	}
	defer again.Close()
	recs = byID(again.Records())
	if len(recs) != 2 || recs["d-phone"].Known || recs["d-phone"].BlockedAt != now.UnixMilli() || !recs["d-host"].Known {
		t.Fatalf("after reopening: %+v", recs)
	}
	if again.IsBlocked("d-stranger") {
		t.Fatal("unblock was not written")
	}
}
