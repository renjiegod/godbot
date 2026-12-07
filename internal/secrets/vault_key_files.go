package secrets

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"io"
	"os"
	"path/filepath"
	"syscall"

	"github.com/google/uuid"
)

// vaultKeyFiles stores the vault's master keys in a private directory next to
// the ciphertext. A key ID is immutable once published.
type vaultKeyFiles struct{ directory string }

func (k vaultKeyFiles) open(create bool) (*os.Root, error) {
	if create {
		if err := os.MkdirAll(k.directory, 0o700); err != nil {
			return nil, err
		}
	}
	info, err := os.Lstat(k.directory)
	if errors.Is(err, os.ErrNotExist) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	if !info.IsDir() || !privateOwner(info) {
		return nil, errors.New("the local vault key directory must be owned and accessible only by this user")
	}
	root, err := os.OpenRoot(k.directory)
	if err != nil {
		return nil, err
	}
	opened, err := root.Stat(".")
	if err != nil || !os.SameFile(info, opened) || !privateOwner(opened) {
		root.Close()
		return nil, errors.New("the local vault key directory changed during access")
	}
	return root, nil
}

func privateOwner(info os.FileInfo) bool {
	stat, ok := info.Sys().(*syscall.Stat_t)
	return ok && int(stat.Uid) == os.Geteuid() && info.Mode().Perm()&0o077 == 0
}

func vaultKeyName(service, account string) string {
	digest := sha256.Sum256([]byte(service + "\x00" + account))
	return hex.EncodeToString(digest[:])
}

func readLocalVaultKey(root *os.Root, name string) (string, error) {
	info, err := root.Lstat(name)
	if errors.Is(err, os.ErrNotExist) {
		return "", ErrNotFound
	}
	if err != nil {
		return "", err
	}
	const encodedMasterSize = 44 // 32 bytes in standard base64.
	if !info.Mode().IsRegular() || !privateOwner(info) || info.Size() != encodedMasterSize {
		return "", errors.New("the local vault key must be an owner-only key file")
	}
	file, err := root.OpenFile(name, os.O_RDONLY|syscall.O_NOFOLLOW|syscall.O_NONBLOCK, 0)
	if err != nil {
		return "", err
	}
	defer file.Close()
	opened, err := file.Stat()
	if err != nil || !os.SameFile(info, opened) || !privateOwner(opened) {
		return "", errors.New("the local vault key file changed during access")
	}
	data, err := io.ReadAll(io.LimitReader(file, encodedMasterSize+1))
	if err != nil {
		return "", err
	}
	defer clear(data)
	return string(data), nil
}

func (k vaultKeyFiles) Get(service, account string) (string, error) {
	root, err := k.open(false)
	if err != nil {
		return "", err
	}
	defer root.Close()
	return readLocalVaultKey(root, vaultKeyName(service, account))
}

func (k vaultKeyFiles) Set(service, account, value string) error {
	root, err := k.open(true)
	if err != nil {
		return err
	}
	defer root.Close()
	temp := ".key-" + uuid.NewString() + ".tmp"
	file, err := root.OpenFile(temp, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o600)
	if err != nil {
		return err
	}
	defer root.Remove(temp)
	_, writeErr := io.WriteString(file, value)
	if err := errors.Join(writeErr, file.Sync(), file.Close()); err != nil {
		return err
	}
	name := vaultKeyName(service, account)
	if err := root.Link(temp, name); err != nil {
		if !errors.Is(err, os.ErrExist) {
			return err
		}
		current, err := readLocalVaultKey(root, name)
		if err != nil {
			return err
		}
		if current != value {
			return errors.New("a different local vault key already exists for this key ID")
		}
	}
	if err := root.Remove(temp); err != nil {
		return err
	}
	return k.syncDirectory(root)
}

func (k vaultKeyFiles) syncDirectory(root *os.Root) error {
	directory, err := root.Open(".")
	if err != nil {
		return err
	}
	if err := errors.Join(directory.Sync(), directory.Close()); err != nil {
		return err
	}
	return syncVaultDirectory(filepath.Dir(k.directory))
}

func (k vaultKeyFiles) sync() error {
	root, err := k.open(false)
	if err != nil {
		return err
	}
	defer root.Close()
	return k.syncDirectory(root)
}

func (k vaultKeyFiles) Delete(service, account string) error {
	root, err := k.open(false)
	if err != nil {
		return err
	}
	defer root.Close()
	err = root.Remove(vaultKeyName(service, account))
	if errors.Is(err, os.ErrNotExist) {
		return ErrNotFound
	}
	return err
}
