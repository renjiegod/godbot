package account

import (
	"bytes"
	"crypto/ed25519"
	"crypto/rand"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/relay/internal/identity"
)

func TestTransferCiphertextSurvivesRestartAndExpires(t *testing.T) {
	path := filepath.Join(t.TempDir(), "relay.sqlite")
	open := func() *Store {
		t.Helper()
		store, err := Open(path)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { _ = store.Close() })
		return store
	}
	ctx := t.Context()
	now := time.Now()
	store := open()
	pub, key, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	login := Login{Username: "transfer-fixture", LoginProof: identity.ToBase64URL(randBytes(32)), AccountKey: identity.ToBase64URL(pub), Name: "first"}
	makeDevice := func(register bool) Session {
		t.Helper()
		owner, err := store.SignIn(ctx, login, register, now)
		if err != nil {
			t.Fatal(err)
		}
		link := LinkInput{
			Link:        Link{IdentityKey: identity.ToBase64URL(randBytes(32)), Role: "host", Kind: "team-host"},
			AccessToken: identity.ToBase64URL(randBytes(32)),
		}
		link.DeviceID, err = identity.DeviceIDFor(link.IdentityKey)
		if err != nil {
			t.Fatal(err)
		}
		msg := strings.Join([]string{"godbot-account-link-v1", owner.AccountID, owner.DeviceID, link.DeviceID, link.IdentityKey, link.Kind, link.Role}, "\x00")
		link.Signature = identity.ToBase64URL(ed25519.Sign(key, []byte(msg)))
		if _, err := store.Bind(ctx, owner.Token, []LinkInput{link}, nil, now); err != nil {
			t.Fatal(err)
		}
		keys := TransferDeviceKeys{EncryptionKey: link.IdentityKey, SigningKey: identity.ToBase64URL(randBytes(32))}
		if err := store.RegisterTransferDevice(ctx, owner.Token, keys); err != nil {
			t.Fatal(err)
		}
		return owner
	}
	sender := makeDevice(true)
	recipient := makeDevice(false)
	payload := randBytes(TransferChunkSize + TransferTagSize)
	tail := randBytes(TransferTagSize + 1)
	in := TransferInit{
		ID: uuid.NewString(), Targets: []string{recipient.DeviceID}, Size: TransferChunkSize + 1,
		Meta: identity.ToBase64URL(randBytes(45)), Signature: identity.ToBase64URL(randBytes(64)),
		Envelopes: map[string]string{
			sender.DeviceID:    identity.ToBase64URL(randBytes(92)),
			recipient.DeviceID: identity.ToBase64URL(randBytes(92)),
		},
	}
	if _, err := store.InitTransfer(ctx, sender.Token, in, now); err != nil {
		t.Fatal(err)
	}
	if err := store.WriteTransferChunk(ctx, sender.Token, in.ID, 0, payload, now); err != nil {
		t.Fatal(err)
	}
	if err := store.Close(); err != nil {
		t.Fatal(err)
	}
	store = open()
	item, err := store.InitTransfer(ctx, sender.Token, in, now)
	if err != nil || item.NextChunk != 1 {
		t.Fatalf("resume initialization: %+v %v", item, err)
	}
	if err := store.WriteTransferChunk(ctx, sender.Token, in.ID, 1, tail, now); err != nil {
		t.Fatal(err)
	}
	committed, err := store.CommitTransfer(ctx, sender.Token, in.ID, now)
	if err != nil {
		t.Fatal(err)
	}
	if err := store.Close(); err != nil {
		t.Fatal(err)
	}
	// Restore a cold backup to another data directory. The account tables and
	// the ciphertext files must move together, including recipient permissions.
	restored := t.TempDir()
	if err := os.CopyFS(restored, os.DirFS(filepath.Dir(path))); err != nil {
		t.Fatal(err)
	}
	path = filepath.Join(restored, filepath.Base(path))
	store = open()
	if got, err := store.ReadTransferChunk(ctx, recipient.Token, in.ID, 0, now); err != nil || !bytes.Equal(got, payload) {
		t.Fatalf("read first chunk after reopen: %v", err)
	}
	if got, err := store.ReadTransferChunk(ctx, recipient.Token, in.ID, 1, now); err != nil || !bytes.Equal(got, tail) {
		t.Fatalf("read last chunk after reopen: %v", err)
	}
	expires := time.UnixMilli(committed.ExpiresAt)
	if _, err := store.ReadTransferChunk(ctx, recipient.Token, in.ID, 0, expires); !errors.Is(err, ErrTransferNotFound) {
		t.Fatalf("expired ciphertext remained readable: %v", err)
	}
	if err := store.PruneTransfers(ctx, expires); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(path+".transfers", in.ID)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("pruning did not remove ciphertext: %v", err)
	}
	var remaining int
	if err := store.db.QueryRowContext(ctx, "SELECT count(*) FROM relay_transfer_grants WHERE transfer_id = ?", in.ID).Scan(&remaining); err != nil || remaining != 0 {
		t.Fatalf("pruning retained %d grants: %v", remaining, err)
	}
}
