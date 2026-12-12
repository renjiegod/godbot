package secrets

import (
	"context"
	"errors"
	"fmt"
	"regexp"
	"runtime"
	"time"
)

var vaultKeyID = regexp.MustCompile(`^[a-f0-9]{16}$`)

// ImportRuntimeKeychain explicitly copies the master key of an older macOS
// vault. A fresh or already usable vault needs no import. The ciphertext and
// the Keychain item stay in place so the previous host can still open it.
func ImportRuntimeKeychain(ctx context.Context, home string) (bool, error) {
	if runtime.GOOS != "darwin" {
		return false, errors.New("vault-key migration is available on macOS")
	}
	v := RuntimeVault(home)
	if _, ok := v.Keyring.(vaultKeyFiles); !ok {
		return false, errors.New("vault-key migration requires the local macOS vault")
	}
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	return v.importKeychain(ctx, (MacKeychain{Command: "/usr/bin/security"}).get)
}

func (v *Vault) importKeychain(ctx context.Context, read func(context.Context, string, string) (string, error)) (bool, error) {
	v.mu.Lock()
	defer v.mu.Unlock()
	file, err := readVaultFile(v.Path)
	if err != nil || file == nil {
		return false, err
	}
	if file.Key == KeySourcePassphrase {
		return false, nil
	}
	if file.Key != KeySourceKeyring || !vaultKeyID.MatchString(file.KeyID) {
		return false, ErrDamaged
	}
	service, account := v.service(), keyAccount(file.KeyID)
	encoded, err := v.Keyring.Get(service, account)
	importing := errors.Is(err, ErrNotFound)
	if importing {
		encoded, err = read(ctx, service, account)
		switch {
		case errors.Is(err, ErrNotFound):
			return false, fmt.Errorf("%w: no matching master key in this Mac login keychain", ErrLocked)
		case errors.Is(err, context.DeadlineExceeded):
			return false, errors.New("the macOS Keychain read timed out. Unlock the original login keychain and retry")
		}
	}
	if err != nil {
		return false, err
	}
	key, err := decodeMasterKey(encoded)
	if err != nil {
		return false, err
	}
	defer clear(key)
	if _, err := openVault(*file, key); err != nil {
		return false, err
	}
	if !importing {
		// Complete a prior import if it published the key but stopped before
		// syncing the directory.
		if files, ok := v.Keyring.(vaultKeyFiles); ok {
			return false, files.sync()
		}
		return false, nil
	}
	if err := ctx.Err(); err != nil {
		return false, err
	}
	if err := v.Keyring.Set(service, account, encoded); err != nil {
		return false, err
	}
	return true, nil
}
