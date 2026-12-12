package workbench

import (
	"crypto/ed25519"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/pkg/linkproto"
)

func TestSelectedAccountWorkbenchRetriesAfterFailedDial(t *testing.T) {
	const accountID = "10000000-0000-4000-8000-000000000000"
	const targetDeviceID = "20000000-0000-4000-8000-000000000000"
	publicKey, privateKey, err := ed25519.GenerateKey(nil)
	if err != nil {
		t.Fatal(err)
	}
	keys, err := linkproto.GenerateKeyPair()
	if err != nil {
		t.Fatal(err)
	}
	id, err := linkproto.DeviceIDFor(keys.PublicKey)
	if err != nil {
		t.Fatal(err)
	}
	deviceLink := relayaccount.Link{DeviceID: id, IdentityKey: keys.PublicKey, Kind: relayaccount.TeamHost, Role: "host"}
	proof := strings.Join([]string{"godbot-account-link-v1", accountID, targetDeviceID, id, keys.PublicKey, deviceLink.Kind, deviceLink.Role}, "\x00")
	deviceLink.Signature = base64.RawURLEncoding.EncodeToString(ed25519.Sign(privateKey, []byte(proof)))
	devices := []relayaccount.Device{{ID: targetDeviceID, Name: "test workbench", Links: []relayaccount.Link{deviceLink}}}
	var dials atomic.Int32
	relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/v1/account/devices":
			if err := json.NewEncoder(w).Encode(map[string]any{"devices": devices}); err != nil {
				t.Error(err)
			}
		case "/v1/link":
			dials.Add(1)
			http.Error(w, "fixture relay unavailable", http.StatusServiceUnavailable)
		default:
			http.NotFound(w, r)
		}
	}))
	defer relay.Close()
	c := New(t.TempDir())
	defer c.Close()
	session := relayaccount.Session{AccountID: accountID, AccountKey: base64.RawURLEncoding.EncodeToString(publicKey),
		Token: "isolated-fixture-token", Server: "ws" + strings.TrimPrefix(relay.URL, "http") + "/v1/link"}
	c.Account = func() relayaccount.Session { return session }
	c.accountPeer.conn.target = accountTarget(session, relayaccount.Target{Link: deviceLink, Name: devices[0].Name})

	for _, action := range []string{"call", "machine"} {
		_, _, err := c.manageAccount(t.Context(), Request{Action: action, ID: id})
		var fault *link.CallError
		if !errors.As(err, &fault) || fault.Code != "SERVER_UNREACHABLE" {
			t.Fatalf("selected workbench %s should reach the relay: %v", action, err)
		}
		if _, _, err := c.manageAccount(t.Context(), Request{Action: action, ID: "d-0000000000000000000000"}); err == nil {
			t.Fatalf("%s on another workbench took over the selection", action)
		}
	}
	c.AccountChanged()
	if _, _, err := c.manageAccount(t.Context(), Request{Action: "call", ID: id}); err == nil {
		t.Fatal("the previous workbench remained selected after an account change")
	}
	if got := dials.Load(); got != 2 {
		t.Fatalf("dialed the relay %d times, want one attempt per request for the selected workbench", got)
	}
}
