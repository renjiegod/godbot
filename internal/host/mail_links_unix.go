//go:build unix

package host

import (
	"os"
	"syscall"
)

func mailSingleLink(_ *os.File, stat os.FileInfo) bool {
	raw, ok := stat.Sys().(*syscall.Stat_t)
	return ok && raw.Nlink == 1
}
