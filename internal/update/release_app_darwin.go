package update

import (
	"context"
	"fmt"
	"os/exec"

	"github.com/renjiegod/godbot/internal/macosapp"
	"golang.org/x/sys/unix"
)

func verifyApp(ctx context.Context, bundle string) error {
	requirement := "identifier \"" + macosapp.Identifier + "\""
	cmd := exec.CommandContext(ctx, "/usr/bin/codesign", "--verify", "--strict", "--all-architectures", "-R="+requirement, "--", bundle)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("%w: Godbot.app signature: %v: %s", ErrRefused, err, out)
	}
	return nil
}

func swapApp(src, dst string, replace bool) error {
	flags := uint32(unix.RENAME_EXCL)
	if replace {
		flags = unix.RENAME_SWAP
	}
	return unix.RenameatxNp(unix.AT_FDCWD, src, unix.AT_FDCWD, dst, flags)
}
