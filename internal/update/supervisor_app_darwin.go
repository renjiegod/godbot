package update

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"syscall"

	"github.com/renjiegod/godbot/internal/macosapp"
	"golang.org/x/sys/unix"
)

// macOS attributes the worker's privacy checks to the launchd supervisor.
// Swapping bundles preserves its identity, but unlinking the original bundle
// breaks that attribution even when the new worker has the same signature.
const runningAppPrefix = ".godbot-running-"

// HoldSupervisorApp keeps the original signed bundle addressable across all
// worker restarts. The directory lock follows the inode through RENAME_SWAP.
func HoldSupervisorApp() (func(), error) {
	exe, err := os.Executable()
	if err != nil {
		return nil, err
	}
	exe, err = filepath.EvalSymlinks(exe)
	if err != nil {
		return nil, err
	}
	bundle := macosapp.Bundle(exe)
	if bundle == "" {
		return func() {}, nil
	}
	return holdSupervisorBundle(bundle)
}

func holdSupervisorBundle(bundle string) (func(), error) {
	handle, err := lockBundle(bundle, unix.LOCK_SH)
	if err != nil {
		return nil, err
	}
	parent := filepath.Dir(bundle)
	// Reap only previously retained bundles, including after a hard stop.
	reapSupervisorBundles(parent)
	return func() {
		handle.Close()
		reapSupervisorBundles(parent)
	}, nil
}

func lockBundle(path string, mode int) (*os.File, error) {
	fd, err := unix.Open(path, unix.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW|unix.O_CLOEXEC, 0)
	if err != nil {
		return nil, err
	}
	if err := unix.Flock(fd, mode|unix.LOCK_NB); err != nil {
		unix.Close(fd)
		return nil, err
	}
	return os.NewFile(uintptr(fd), path), nil
}

func runningAppDir(info os.FileInfo) string {
	stat := info.Sys().(*syscall.Stat_t)
	return fmt.Sprintf("%s%x-%x-%x", runningAppPrefix, stat.Ino, stat.Birthtimespec.Sec, stat.Birthtimespec.Nsec)
}

// After an exchange, the staging directory contains the displaced app. Only
// a live supervisor needs to keep it. Never overwrite another retention dir.
func discardPublishedStage(stage string) {
	bundle := filepath.Join(stage, macosapp.Name)
	handle, err := lockBundle(bundle, unix.LOCK_EX)
	if errors.Is(err, os.ErrNotExist) {
		_ = os.Remove(stage)
		return
	}
	if err == nil {
		defer handle.Close()
		_ = os.RemoveAll(stage)
		return
	}
	if errors.Is(err, unix.EWOULDBLOCK) {
		if info, err := os.Lstat(bundle); err == nil && info.IsDir() {
			_ = swapApp(stage, filepath.Join(filepath.Dir(stage), runningAppDir(info)), false)
		}
	}
}

func reapSupervisorBundles(parent string) {
	entries, _ := os.ReadDir(parent)
	for _, entry := range entries {
		if !entry.IsDir() || !strings.HasPrefix(entry.Name(), runningAppPrefix) {
			continue
		}
		dir := filepath.Join(parent, entry.Name())
		info, err := entry.Info()
		if err != nil || info.Mode().Perm() != 0700 || info.Sys().(*syscall.Stat_t).Uid != uint32(os.Geteuid()) {
			continue
		}
		if reapSupervisorBundle(dir, info) {
			_ = os.Remove(dir)
		}
	}
}

func reapSupervisorBundle(dir string, expected os.FileInfo) bool {
	root, err := os.OpenRoot(dir)
	if err != nil {
		return false
	}
	defer root.Close()
	if info, err := root.Stat("."); err != nil || !os.SameFile(info, expected) {
		return false
	}
	handle, err := root.OpenFile(macosapp.Name, os.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW, 0)
	if err != nil {
		return false
	}
	defer handle.Close()
	if unix.Flock(int(handle.Fd()), unix.LOCK_EX|unix.LOCK_NB) != nil {
		return false
	}
	// Leave replacements, symlinks and unrelated files in the directory alone.
	info, err := handle.Stat()
	if err != nil || runningAppDir(info) != expected.Name() {
		return false
	}
	current, err := root.Lstat(macosapp.Name)
	return err == nil && os.SameFile(info, current) && root.RemoveAll(macosapp.Name) == nil
}
