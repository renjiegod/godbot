package secrets

import (
	"bytes"
	"context"
	"encoding/base64"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestLocalVaultKeyPersistsAcrossVaultInstances(t *testing.T) {
	const item, secret = "test:provider:api-key", "local-vault-fixture-key"
	path := filepath.Join(t.TempDir(), "vault.json")
	keys := vaultKeyFiles{directory: path + ".keys"}
	if err := (&Vault{Path: path, Keyring: keys}).Put(item, secret); err != nil {
		t.Fatal(err)
	}
	ciphertext := readVaultTestFile(t, path)
	if bytes.Contains(ciphertext, []byte(item)) || bytes.Contains(ciphertext, []byte(secret)) {
		t.Fatal("vault ciphertext contains plaintext")
	}
	entries, err := os.ReadDir(keys.directory)
	if err != nil || len(entries) != 1 {
		t.Fatalf("expected one published key file: %v, %v", entries, err)
	}
	for path, mode := range map[string]os.FileMode{
		keys.directory: 0o700, filepath.Join(keys.directory, entries[0].Name()): 0o600,
	} {
		info, err := os.Lstat(path)
		if err != nil {
			t.Fatal(err)
		}
		if info.Mode().Perm() != mode || !privateOwner(info) {
			t.Fatalf("unexpected permissions on %s: %v", path, info.Mode())
		}
	}
	reopened := &Vault{Path: path, Keyring: vaultKeyFiles{directory: keys.directory}}
	if value, ok, err := reopened.Get(item); err != nil || !ok || value != secret {
		t.Fatalf("reopened vault could not read the original value: %v", err)
	}
}

func TestImportKeychainKeepsCiphertextAndLegacyKeyIntact(t *testing.T) {
	const item, secret = "test:provider:existing-key", "old-vault-fixture-key"
	legacyKeys := &MemoryKeyring{}
	legacy := newVault(t, legacyKeys)
	if err := legacy.Put(item, secret); err != nil {
		t.Fatal(err)
	}
	before := readVaultTestFile(t, legacy.Path)
	keys := vaultKeyFiles{directory: legacy.Path + ".keys"}
	local := &Vault{Path: legacy.Path, Keyring: keys}
	if _, _, err := local.Get(item); !errors.Is(err, ErrLocalKeyMissing) || !errors.Is(err, ErrLocked) {
		t.Fatalf("legacy vault without the local master key: %v", err)
	}
	reads := 0
	readLegacy := func(_ context.Context, service, account string) (string, error) {
		reads++
		return legacyKeys.Get(service, account)
	}
	// A syntactically valid but different master key must fail authentication
	// before anything is published. A subsequent migration can still succeed.
	wrong := func(context.Context, string, string) (string, error) {
		return base64.StdEncoding.EncodeToString(make([]byte, 32)), nil
	}
	if imported, err := local.importKeychain(t.Context(), wrong); imported || !errors.Is(err, ErrDamaged) {
		t.Fatalf("invalid key migration = %t, %v", imported, err)
	}
	if _, err := os.Stat(keys.directory); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("invalid key created a local store: %v", err)
	}
	if imported, err := local.importKeychain(t.Context(), readLegacy); !imported || err != nil {
		t.Fatalf("key migration = %t, %v", imported, err)
	}
	if imported, err := local.importKeychain(t.Context(), readLegacy); imported || err != nil || reads != 1 {
		t.Fatalf("repeated key migration = %t, %v, %d Keychain reads", imported, err, reads)
	}
	if !bytes.Equal(before, readVaultTestFile(t, legacy.Path)) || legacyKeys.Len() != 1 {
		t.Fatal("migration changed the legacy ciphertext or Keychain entry")
	}
	if value, ok, err := local.Get(item); err != nil || !ok || value != secret {
		t.Fatalf("local vault could not read the migrated item: %v", err)
	}
	if err := local.Put(item, "updated-local-value"); err != nil {
		t.Fatal(err)
	}
	if value, ok, err := legacy.Get(item); err != nil || !ok || value != "updated-local-value" {
		t.Fatalf("legacy vault could not read a subsequent update: %v", err)
	}
}

func TestLocalVaultKeyFilesRejectUnsafePathsAndReplacement(t *testing.T) {
	const service, account = "test-service", "test-account"
	key := base64.StdEncoding.EncodeToString(make([]byte, 32))
	other := base64.StdEncoding.EncodeToString(bytes.Repeat([]byte{1}, 32))
	directory := filepath.Join(t.TempDir(), "vault.json.keys")
	keys := vaultKeyFiles{directory: directory}
	if err := keys.Set(service, account, key); err != nil {
		t.Fatal(err)
	}
	if err := keys.Set(service, account, key); err != nil {
		t.Fatalf("install the same key again: %v", err)
	}
	if err := keys.Set(service, account, other); err == nil {
		t.Fatal("a different key replaced the existing key ID")
	}
	if got, err := keys.Get(service, account); err != nil || got != key {
		t.Fatalf("conflicting install changed the published key: %v", err)
	}
	alias := filepath.Join(t.TempDir(), "linked-keys")
	if err := os.Symlink(directory, alias); err != nil {
		t.Fatal(err)
	}
	if _, err := (vaultKeyFiles{directory: alias}).Get(service, account); err == nil {
		t.Fatal("accepted a linked key directory")
	}
	if err := os.Chmod(directory, 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := keys.Get(service, account); err == nil {
		t.Fatal("accepted a key directory open to another user")
	}
	if err := os.Chmod(directory, 0o700); err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(directory, vaultKeyName(service, account))
	if err := os.Chmod(path, 0o644); err != nil {
		t.Fatal(err)
	}
	if _, err := keys.Get(service, account); err == nil {
		t.Fatal("accepted a key file readable by another user")
	}
	target := filepath.Join(directory, "target")
	if err := os.Rename(path, target); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(target, 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink("target", path); err != nil {
		t.Fatal(err)
	}
	if _, err := keys.Get(service, account); err == nil {
		t.Fatal("accepted a linked key file")
	}
}

func readVaultTestFile(t *testing.T, path string) []byte {
	t.Helper()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	return data
}
