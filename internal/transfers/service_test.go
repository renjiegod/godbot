package transfers

import (
	"errors"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

func TestAccountDirectoryKeepsPinnedTransferKeys(t *testing.T) {
	local, localKeys := testTransferIdentity(t)
	_, peerKeys := testTransferIdentity(t)
	_, changedKeys := testTransferIdentity(t)
	var served atomic.Pointer[relayState]
	relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet || r.URL.Path != relayPath+"state" || r.Header.Get("Authorization") != "Bearer test-token" {
			http.Error(w, "unexpected request", http.StatusBadRequest)
			return
		}
		writeJSON(w, http.StatusOK, served.Load())
	}))
	defer relay.Close()
	session := relayaccount.Session{Server: "ws" + strings.TrimPrefix(relay.URL, "http"), Token: "test-token",
		AccountID: uuid.NewString(), DeviceID: uuid.NewString()}
	p := &profile{ctx: t.Context(), session: session, dir: t.TempDir(), identity: local, public: localKeys}
	self := device{ID: session.DeviceID, publicKeys: localKeys}
	peer := device{ID: uuid.NewString(), publicKeys: peerKeys}
	served.Store(&relayState{AccountID: uuid.NewString(), DeviceID: session.DeviceID, RetentionDays: 7, Devices: []device{self, peer}})
	if _, err := p.directory(t.Context()); err == nil || !p.unknownSender(peer.ID) {
		t.Fatalf("accepted keys from a different account: %v", err)
	}
	served.Store(&relayState{AccountID: session.AccountID, DeviceID: session.DeviceID, RetentionDays: 7, Devices: []device{self, peer}})
	state, err := p.directory(t.Context())
	if err != nil || p.unknownSender(peer.ID) || !p.view(state).Devices[1].Trusted {
		t.Fatalf("same-account peer was unavailable on first contact: %v", err)
	}
	var saved identity
	if err := readJSON(filepath.Join(p.dir, "identity.json"), &saved); err != nil || saved.Pins[peer.ID] != peerKeys {
		t.Fatalf("first account key was not saved: %v", err)
	}
	peer.publicKeys = changedKeys
	served.Store(&relayState{AccountID: session.AccountID, DeviceID: session.DeviceID, RetentionDays: 7, Devices: []device{self, peer}})
	state, err = p.directory(t.Context())
	if err != nil || p.view(state).Devices[1].Trusted || p.identity.Pins[peer.ID] != peerKeys {
		t.Fatalf("a previously pinned peer supplied changed keys: %v", err)
	}
	req := uploadRequest{Kind: "text", Size: 1, Targets: []string{peer.ID}}
	if _, err := p.newUpload(t.Context(), req); !errors.Is(err, errDeviceUnavailable) {
		t.Fatalf("upload accepted changed keys: %v", err)
	}
	served.Store(&relayState{AccountID: session.AccountID, DeviceID: session.DeviceID, RetentionDays: 7, Devices: []device{self}})
	if _, err := p.newUpload(t.Context(), req); !errors.Is(err, errDeviceUnavailable) || p.unknownSender(peer.ID) {
		t.Fatalf("removed peer must keep its history key but reject new transfers: %v", err)
	}
}

func testTransferIdentity(t *testing.T) (identity, publicKeys) {
	t.Helper()
	id, err := newIdentity()
	if err != nil {
		t.Fatal(err)
	}
	keys, err := id.public()
	if err != nil {
		t.Fatal(err)
	}
	return id, keys
}
