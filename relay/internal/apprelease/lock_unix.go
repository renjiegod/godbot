//go:build unix

package apprelease

import (
	"errors"
	"os"
	"path/filepath"
	"syscall"
)

// lockDir takes an exclusive flock on <dir>/.app-release.lock without
// waiting, the same lock flock(1) takes in a shell script. Closing the file
// releases it, also when the process dies.
func lockDir(dir string) (unlock func(), err error) {
	path := filepath.Join(dir, lockName)
	f, err := os.OpenFile(path, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return nil, fail(CodeIO, "open the release lock: %v", err)
	}
	if err := syscall.Flock(int(f.Fd()), syscall.LOCK_EX|syscall.LOCK_NB); err != nil {
		f.Close()
		if errors.Is(err, syscall.EWOULDBLOCK) {
			return nil, fail(CodeLocked, "another release is in progress: %s is locked", path)
		}
		return nil, fail(CodeIO, "lock %s: %v", path, err)
	}
	return func() { _ = f.Close() }, nil
}
