//go:build unix

package hostrelease

import (
	"errors"
	"os"
	"path/filepath"
	"syscall"
)

func lockDir(dir string) (unlock func(), err error) {
	path := filepath.Join(dir, lockName)
	f, err := os.OpenFile(path, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return nil, fail(CodeIO, "open the host release lock: %v", err)
	}
	if err := syscall.Flock(int(f.Fd()), syscall.LOCK_EX|syscall.LOCK_NB); err != nil {
		f.Close()
		if errors.Is(err, syscall.EWOULDBLOCK) {
			return nil, fail(CodeLocked, "another host release is in progress: %s is locked", path)
		}
		return nil, fail(CodeIO, "lock %s: %v", path, err)
	}
	return func() { _ = f.Close() }, nil
}
