//go:build unix

package apprelease

import (
	"os"
	"reflect"
	"syscall"
	"testing"
)

// holdLock takes the release lock the way another process (or flock(1))
// would: a separate open file with its own flock.
func holdLock(t *testing.T, dir string) (release func()) {
	t.Helper()
	f, err := os.OpenFile(dir+"/"+lockName, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		t.Fatal(err)
	}
	if err := syscall.Flock(int(f.Fd()), syscall.LOCK_EX|syscall.LOCK_NB); err != nil {
		t.Fatal(err)
	}
	return func() { _ = f.Close() }
}

func TestLockBusy(t *testing.T) {
	f := newFixture(t)
	v1, v2 := f.signed("v1"), f.signed("v2")
	f.publish(f.opts(v1, "0.1.1", 101))
	f.publish(f.opts(v2, "0.1.2", 102))

	release := holdLock(t, f.dir)
	before := f.snapshot()
	_, err := f.r.Publish(f.opts(f.signed("v3"), "0.1.3", 103))
	wantCode(t, err, CodeLocked)
	_, err = f.r.Rollback(RollbackOptions{Dir: f.dir})
	wantCode(t, err, CodeLocked)
	if !reflect.DeepEqual(before, f.snapshot()) {
		t.Fatal("a locked-out command changed the App directory")
	}
	// Status reads without the lock.
	if _, err := f.r.Status(StatusOptions{Dir: f.dir}); err != nil {
		t.Fatal(err)
	}
	release()
	f.publish(f.opts(f.signed("v3"), "0.1.3", 103))

	// A command releases the lock when it fails, too.
	_, err = f.r.Publish(f.opts(f.signed("v0"), "0.1.0", 100))
	wantCode(t, err, CodeVersionNotNewer)
	holdLock(t, f.dir)()
}
