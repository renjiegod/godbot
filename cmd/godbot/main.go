package main

import (
	"os"
	"path/filepath"
	"runtime"

	"github.com/renjiegod/godbot/internal/app"
	"github.com/renjiegod/godbot/internal/macosapp"
)

// Release builds set version with -ldflags "-X main.version=...".
var version = "dev"

func main() {
	args := os.Args[1:]
	if code, handled := runGraphicalComputer(args, os.Stderr); handled {
		os.Exit(code)
	}
	if runtime.GOOS == "darwin" && len(args) == 0 && os.Getppid() == 1 {
		exe, _ := os.Executable()
		if macosapp.Bundle(filepath.Clean(exe)) != "" {
			args = []string{"open"}
		}
	}
	os.Exit(app.Run(args, version, os.Stdout, os.Stderr))
}
