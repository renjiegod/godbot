package transfers

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

func TestBotFileStagingCommitReplayAndReceive(t *testing.T) {
	ctx := t.Context()
	account := uuid.NewString()
	senderID, receiverID, id := uuid.NewString(), uuid.NewString(), uuid.NewString()
	senderIdentity, senderKeys := testTransferIdentity(t)
	receiverIdentity, receiverKeys := testTransferIdentity(t)
	devices := []device{{ID: senderID, publicKeys: senderKeys}, {ID: receiverID, publicKeys: receiverKeys}}
	var mu sync.Mutex
	var item relayItem
	var init itemInit
	chunkData := map[string][]byte{}
	relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		defer mu.Unlock()
		deviceID, send := receiverID, r.Header.Get("Authorization") == "Bearer send"
		if send {
			deviceID = senderID
		}
		switch path := strings.TrimPrefix(r.URL.Path, relayPath); {
		case r.Method == http.MethodGet && path == "state":
			writeJSON(w, http.StatusOK, relayState{AccountID: account, DeviceID: deviceID, RetentionDays: 7, Devices: devices})
		case send && r.Method == http.MethodPost && path == "init":
			var got itemInit
			if err := json.NewDecoder(r.Body).Decode(&got); err != nil {
				t.Error(err)
				w.WriteHeader(http.StatusBadRequest)
				return
			}
			if item.ID == "" {
				init = got
				item = relayItem{ID: got.ID, SenderID: senderID, Targets: got.Targets, Size: got.Size, Meta: got.Meta, Signature: got.Signature}
			} else if got.Signature != init.Signature {
				t.Error("commit retry created a different encrypted transfer")
				w.WriteHeader(http.StatusConflict)
				return
			}
			writeJSON(w, http.StatusOK, item)
		case send && r.Method == http.MethodPut && strings.HasPrefix(path, id+"/chunks/"):
			data, err := io.ReadAll(r.Body)
			if err != nil {
				t.Error(err)
				w.WriteHeader(http.StatusBadRequest)
				return
			}
			chunkData[path] = data
			item.NextChunk++
		case send && r.Method == http.MethodPost && path == id+"/commit":
			item.CommittedAt, item.ExpiresAt = time.Now().UnixMilli(), time.Now().Add(time.Hour).UnixMilli()
			// Commit succeeded but the response was lost.
			w.WriteHeader(http.StatusBadGateway)
		case !send && r.Method == http.MethodGet && path == id:
			item.Envelope = init.Envelopes[deviceID]
			writeJSON(w, http.StatusOK, item)
		case !send && r.Method == http.MethodGet && strings.HasPrefix(path, id+"/chunks/"):
			_, _ = w.Write(chunkData[path])
		case !send && r.Method == http.MethodPost && path == id+"/received":
			item.ReceivedBy = map[string]int64{deviceID: time.Now().UnixMilli()}
		default:
			t.Errorf("unexpected request %s %s", r.Method, r.URL.Path)
			w.WriteHeader(http.StatusNotFound)
		}
	}))
	defer relay.Close()
	newService := func(dir, deviceID, token string, identity identity, keys publicKeys) (*Service, *profile) {
		session := relayaccount.Session{Server: "ws" + strings.TrimPrefix(relay.URL, "http"), Token: token, AccountID: account, DeviceID: deviceID}
		profile := &profile{ctx: ctx, session: session, dir: dir, identity: identity, public: keys,
			outgoing: map[string]bool{}, incoming: map[string]bool{}, imageDownloads: make(chan struct{}, 3)}
		return &Service{ctx: ctx, account: func() relayaccount.Session { return session }, current: profile}, profile
	}
	send, source := newService(t.TempDir(), senderID, "send", senderIdentity, senderKeys)
	data := bytes.Repeat([]byte{0x00, 0xff, 0x5a}, int(chunkSize)/3+1)
	stage := func(data []byte) error {
		return send.StageBotFile(ctx, source.session, id, receiverID, "logs/data.bin", int64(len(data)), bytes.NewReader(data))
	}
	if err := stage(data); err != nil {
		t.Fatal(err)
	}
	if err := stage(data); err != nil {
		t.Fatalf("could not repeat staged attachment: %v", err)
	}
	wrongData := bytes.Clone(data)
	wrongData[0]++
	if err := stage(wrongData); !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("accepted changed bytes under the same attachment ID: %v", err)
	}
	if ready, err := send.BotFileReady(source.session, id, receiverID); ready || err != nil {
		t.Fatalf("staged file is already committed: %v, %v", ready, err)
	}
	if err := send.StartBotFile(source.session, id, uuid.NewString()); !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("attachment was accepted for the wrong destination: %v", err)
	}
	if err := send.StartBotFile(source.session, id, receiverID); err != nil {
		t.Fatal(err)
	}
	source.workers.Wait()
	if ready, err := send.BotFileReady(source.session, id, receiverID); ready || err != nil {
		t.Fatalf("lost commit response unexpectedly completed the local job: %v, %v", ready, err)
	}
	send, source = newService(source.dir, senderID, "send", source.identity, senderKeys)
	if err := send.StartBotFile(source.session, id, receiverID); err != nil {
		t.Fatal(err)
	}
	source.workers.Wait()
	if ready, err := send.BotFileReady(source.session, id, receiverID); !ready || err != nil {
		t.Fatalf("could not recover committed transfer: %v, %v", ready, err)
	}
	if job, err := source.loadUpload(id); err != nil || len(job.Key) != 0 || job.Init.ID != "" {
		t.Fatalf("committed attachment retained upload keys: %v", err)
	}
	if _, err := os.Stat(filepath.Join(source.uploadDir(id), "content")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("committed attachment retained plaintext: %v", err)
	}
	receive, dest := newService(t.TempDir(), receiverID, "receive", receiverIdentity, receiverKeys)
	open := func(expected relayaccount.Session, sender string) (*os.File, string, int64, error) {
		return receive.OpenBotFile(ctx, expected, id, sender, int64(len(data)))
	}
	if f, _, _, err := receive.OpenBotFile(ctx, dest.session, id, senderID, int64(len(data))-1); f != nil || !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("accepted an attachment over budget: %v", err)
	}
	if _, err := os.Stat(dest.inboxDir(id)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("over-budget attachment started a download: %v", err)
	}
	if f, _, _, err := open(dest.session, uuid.NewString()); f != nil || !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("accepted a reference from the wrong sender: %v", err)
	}
	other := dest.session
	other.AccountKey = "different"
	if f, _, _, err := open(other, senderID); f != nil || !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("accepted a reference under another account key: %v", err)
	}
	if f, _, _, err := open(dest.session, senderID); f != nil || !errors.Is(err, ErrBotFilePending) {
		t.Fatalf("expected download to start: %v", err)
	}
	dest.workers.Wait()
	file, name, size, err := open(dest.session, senderID)
	if err != nil {
		t.Fatal(err)
	}
	got, err := io.ReadAll(file)
	_ = file.Close()
	if name != "data.bin" || size != int64(len(data)) || !bytes.Equal(got, data) || err != nil {
		t.Fatalf("received incorrect attachment %q (%d bytes): %v", name, size, err)
	}
	if err := os.WriteFile(filepath.Join(dest.inboxDir(id), "content"), wrongData, 0o600); err != nil {
		t.Fatal(err)
	}
	if f, _, _, err := open(dest.session, senderID); f != nil || !errors.Is(err, ErrBotFileRejected) {
		t.Fatalf("accepted corrupt cached bytes: %v", err)
	}
}

func TestDiscardAndRecoverOnlyStagedBotFiles(t *testing.T) {
	now := time.Now()
	old := now.Add(-2 * botStagingLifetime)
	target, other := uuid.NewString(), uuid.NewString()
	session := relayaccount.Session{Token: "upload", AccountID: uuid.NewString(), DeviceID: uuid.NewString()}
	p := &profile{ctx: t.Context(), dir: t.TempDir(), session: session}
	s := &Service{ctx: p.ctx, account: func() relayaccount.Session { return session }, current: p}
	create := func(target, status string, staged time.Time) string {
		t.Helper()
		id := uuid.NewString()
		job := uploadJob{uploadView: uploadView{ID: id, Status: status, uploadRequest: uploadRequest{Targets: []string{target}}},
			BotSHA256: "staged file digest", BotStagedAt: staged.UnixMilli()}
		if err := saveJSON(p.uploadPath(id), job); err != nil {
			t.Fatal(err)
		}
		return id
	}
	discarded := create(target, "staging", now)
	otherDevice := create(other, "staging", now)
	interrupted := create(target, "staging", old)
	started := create(target, "error", old)
	temp, err := os.MkdirTemp(filepath.Dir(p.uploadDir(discarded)), ".bot-staging-*")
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Chtimes(temp, old, old); err != nil {
		t.Fatal(err)
	}
	if err := s.DiscardStagedBotFiles(session, target, []string{discarded, otherDevice, started, uuid.NewString()}); err != nil {
		t.Fatal(err)
	}
	p.recover()
	for _, removed := range []string{p.uploadDir(discarded), p.uploadDir(interrupted), temp} {
		if _, err := os.Stat(removed); !errors.Is(err, os.ErrNotExist) {
			t.Fatalf("abandoned staging data still exists: %s, %v", removed, err)
		}
	}
	for _, retained := range []string{otherDevice, started} {
		if _, err := p.loadUpload(retained); err != nil {
			t.Fatalf("discarded another target's or a started upload: %v", err)
		}
	}
}
