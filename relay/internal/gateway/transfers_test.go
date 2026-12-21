package gateway

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/identity"
)

func transferRequest(t *testing.T, h *harness, method, path, token string, body any, status int, out any) []byte {
	t.Helper()
	data, binary := body.([]byte)
	contentType := "application/octet-stream"
	if !binary {
		var err error
		data, err = json.Marshal(body)
		if err != nil {
			t.Fatal(err)
		}
		contentType = "application/json"
	}
	w := httptest.NewRecorder()
	r := httptest.NewRequest(method, transferPath+path, bytes.NewReader(data))
	r.RemoteAddr = "127.0.0.1:10000"
	r.Header.Set("Content-Type", contentType)
	r.Header.Set("Authorization", "Bearer "+token)
	h.gw.ServeTransfers(w, r)
	if w.Code != status {
		t.Fatalf("%s %s = %d, want %d: %s", method, path, w.Code, status, w.Body.String())
	}
	if out != nil {
		if err := json.Unmarshal(w.Body.Bytes(), out); err != nil {
			t.Fatal(err)
		}
	}
	return w.Body.Bytes()
}

func transferKeys(t *testing.T) account.TransferDeviceKeys {
	t.Helper()
	return account.TransferDeviceKeys{EncryptionKey: newDevice(t).key, SigningKey: newDevice(t).key}
}

func testTransfer(sender, recipient string, size int64) account.TransferInit {
	return account.TransferInit{
		ID: uuid.NewString(), Targets: []string{recipient}, Size: size,
		Meta:      identity.ToBase64URL(bytes.Repeat([]byte{9}, 40)),
		Signature: identity.ToBase64URL(bytes.Repeat([]byte{1}, 64)),
		Envelopes: map[string]string{
			sender:    identity.ToBase64URL(bytes.Repeat([]byte{2}, 92)),
			recipient: identity.ToBase64URL(bytes.Repeat([]byte{3}, 92)),
		},
	}
}

func TestTransfersOfflineDeliveryAndRevocation(t *testing.T) {
	h := withAccounts(t)
	login, signing, sender := h.registerAccount("transfer-user")
	_, foreignSigning, foreign := h.registerAccount("foreign-user")
	var recipient, bystander account.Session
	login.Name = "Phone"
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusOK, &recipient)
	login.Name = "Spare"
	h.accountRequest(http.MethodPost, "login", "", login, http.StatusOK, &bystander)
	transferRequest(t, h, "GET", "state", sender.Token, nil, 403, nil)
	for _, device := range []account.Session{sender, recipient, bystander, foreign} {
		key := signing
		if device == foreign {
			key = foreignSigning
		}
		h.bind(device, http.StatusNoContent, signedLink(newDevice(t), device, "team-client", "client", key))
		keys := transferKeys(t)
		transferRequest(t, h, "PUT", "device", device.Token, keys, 204, nil)
		transferRequest(t, h, "PUT", "device", device.Token, keys, 204, nil)
		transferRequest(t, h, "PUT", "device", device.Token, transferKeys(t), 409, nil)
	}
	var state account.TransferState
	transferRequest(t, h, "GET", "state", sender.Token, nil, 200, &state)
	if state.RetentionDays != 7 || len(state.Devices) != 3 || state.AccountID != sender.AccountID {
		t.Fatalf("transfer state: %+v", state)
	}
	h.accountRequest(http.MethodPatch, "devices/"+recipient.DeviceID, sender.Token, map[string]string{"name": "Mobile"}, 204, nil)
	transferRequest(t, h, "GET", "state", recipient.Token, nil, 200, &state)
	foundName := false
	for _, row := range state.Devices {
		if row.DeviceID == recipient.DeviceID && row.Name == "Mobile" {
			foundName = true
		}
	}
	if !foundName {
		t.Fatal("renamed device missing from transfer directory")
	}
	transferRequest(t, h, "GET", "state", foreign.Token, nil, 200, &state)
	if len(state.Devices) != 1 || state.Devices[0].DeviceID != foreign.DeviceID {
		t.Fatal("transfer directory exposed another account's devices")
	}
	transferRequest(t, h, "POST", "init", sender.Token, testTransfer(sender.DeviceID, foreign.DeviceID, 0), 409, nil)
	large := testTransfer(sender.DeviceID, recipient.DeviceID, 3<<30)
	transferRequest(t, h, "POST", "init", sender.Token, large, 200, nil)
	transferRequest(t, h, "DELETE", large.ID, sender.Token, nil, 204, nil)
	transferRequest(t, h, "GET", large.ID, sender.Token, nil, 404, nil)

	empty := testTransfer(sender.DeviceID, recipient.DeviceID, 0)
	transferRequest(t, h, "POST", "init", sender.Token, empty, 200, nil)
	var item account.TransferItem
	transferRequest(t, h, "POST", empty.ID+"/commit", sender.Token, nil, 200, &item)
	if item.ExpiresAt-item.CommittedAt != int64(7*24*time.Hour/time.Millisecond) {
		t.Fatalf("default retention: %+v", item)
	}
	in := testTransfer(sender.DeviceID, recipient.DeviceID, account.TransferChunkSize+23)
	transferRequest(t, h, "POST", "init", sender.Token, in, 200, &item)
	if item.NextChunk != 0 || item.CommittedAt != 0 || item.ExpiresAt != 0 || item.Envelope != in.Envelopes[sender.DeviceID] {
		t.Fatalf("init: %+v", item)
	}
	transferRequest(t, h, "GET", in.ID, recipient.Token, nil, 404, nil)
	transferRequest(t, h, "GET", in.ID+"/chunks/0", sender.Token, nil, 404, nil)
	transferRequest(t, h, "POST", in.ID+"/commit", sender.Token, nil, 409, nil)
	first := bytes.Repeat([]byte{4}, account.TransferChunkSize+account.TransferTagSize)
	last := bytes.Repeat([]byte{5}, 23+account.TransferTagSize)
	transferRequest(t, h, "PUT", in.ID+"/chunks/1", sender.Token, last, 409, nil)
	transferRequest(t, h, "PUT", in.ID+"/chunks/0", sender.Token, last, 400, nil)
	transferRequest(t, h, "PUT", in.ID+"/chunks/0", sender.Token, first, 204, nil)
	transferRequest(t, h, "PUT", in.ID+"/chunks/0", sender.Token, first, 204, nil)
	first[0] = 11
	transferRequest(t, h, "PUT", in.ID+"/chunks/0", sender.Token, first, 409, nil)
	first[0] = 4
	transferRequest(t, h, "POST", "init", sender.Token, in, 200, &item)
	if item.NextChunk != 1 {
		t.Fatalf("retry did not recover cursor: %+v", item)
	}
	changed := in
	changed.Size++
	transferRequest(t, h, "POST", "init", sender.Token, changed, 409, nil)
	transferRequest(t, h, "PATCH", "settings", recipient.Token, map[string]int{"retentionDays": 3}, 204, nil)
	transferRequest(t, h, "PUT", in.ID+"/chunks/1", sender.Token, last, 204, nil)
	h.clk.Advance(time.Hour)
	transferRequest(t, h, "POST", in.ID+"/commit", sender.Token, nil, 200, &item)
	expiry := item.ExpiresAt
	if item.CommittedAt != h.clk.Now().UnixMilli() || expiry-item.CommittedAt != int64(3*24*time.Hour/time.Millisecond) {
		t.Fatalf("retention at commit: %+v", item)
	}

	// Each device has only its own key envelope, and no WebSocket needs to
	// be open to read an item that another device committed earlier.
	transferRequest(t, h, "PATCH", "settings", sender.Token, map[string]int{"retentionDays": 9}, 204, nil)
	transferRequest(t, h, "POST", in.ID+"/commit", sender.Token, nil, 200, &item)
	if item.ExpiresAt != expiry {
		t.Fatal("settings change altered the committed item")
	}
	transferRequest(t, h, "GET", in.ID, bystander.Token, nil, 404, nil)
	transferRequest(t, h, "GET", in.ID+"/chunks/0", foreign.Token, nil, 404, nil)
	transferRequest(t, h, "PUT", in.ID+"/chunks/0", recipient.Token, first, 404, nil)
	var page account.TransferPage
	transferRequest(t, h, "GET", "items", recipient.Token, nil, 200, &page)
	if len(page.Items) != 2 || page.Items[0].ID != in.ID || page.Items[0].Envelope != in.Envelopes[recipient.DeviceID] {
		t.Fatalf("recipient listing: %+v", page)
	}
	if got := transferRequest(t, h, "GET", in.ID+"/chunks/0", recipient.Token, nil, 200, nil); !bytes.Equal(got, first) {
		t.Fatal("received chunk changed")
	}
	if got := transferRequest(t, h, "GET", in.ID+"/chunks/1", recipient.Token, nil, 200, nil); !bytes.Equal(got, last) {
		t.Fatal("received tail chunk changed")
	}
	transferRequest(t, h, "POST", in.ID+"/received", recipient.Token, nil, 204, nil)
	received := h.clk.Now().UnixMilli()
	h.clk.Advance(time.Hour)
	transferRequest(t, h, "POST", in.ID+"/received", recipient.Token, nil, 204, nil)
	transferRequest(t, h, "GET", in.ID, sender.Token, nil, 200, &item)
	if item.ReceivedBy[recipient.DeviceID] != received {
		t.Fatalf("receipt changed on replay: %+v", item)
	}
	pending := testTransfer(sender.DeviceID, recipient.DeviceID, 0)
	transferRequest(t, h, "POST", "init", sender.Token, pending, 200, nil)
	h.accountRequest(http.MethodDelete, "devices/"+recipient.DeviceID, sender.Token, nil, 204, nil)
	transferRequest(t, h, "GET", in.ID+"/chunks/0", recipient.Token, nil, 401, nil)
	transferRequest(t, h, "POST", in.ID+"/received", recipient.Token, nil, 401, nil)
	transferRequest(t, h, "POST", pending.ID+"/commit", sender.Token, nil, 409, nil)
	transferRequest(t, h, "POST", "init", sender.Token, testTransfer(sender.DeviceID, recipient.DeviceID, 0), 409, nil)
	h.clk.Advance(time.UnixMilli(expiry).Sub(h.clk.Now()))
	transferRequest(t, h, "GET", in.ID, sender.Token, nil, 404, nil)
}
