package macosapp

import (
	"os"
	"path/filepath"
)

const (
	Name       = "Godbot.app"
	Executable = "Contents/MacOS/godbot"
	Identifier = "io.github.renjiegod.godbot"
)

// Bundle returns the Godbot app containing the given executable path.
func Bundle(exe string) string {
	contents := filepath.Dir(filepath.Dir(exe))
	bundle := filepath.Dir(contents)
	if filepath.Base(bundle) == Name && filepath.Join(bundle, Executable) == exe {
		return bundle
	}
	return ""
}

// ForCLI keeps custom installs independent of the normal user's app.
func ForCLI(cli string) string {
	if home, err := os.UserHomeDir(); err == nil && cli == filepath.Join(home, ".local", "bin", "godbot") {
		return filepath.Join(home, "Applications", Name)
	}
	return filepath.Join(filepath.Dir(cli), Name)
}

// CLI returns the installation's stable entry point if it resolves to exe.
func CLI(exe string) string {
	bundle := Bundle(exe)
	if bundle == "" {
		return exe
	}
	adjacent := filepath.Join(filepath.Dir(bundle), "godbot")
	if home, err := os.UserHomeDir(); err == nil && bundle == filepath.Join(home, "Applications", Name) {
		cli := filepath.Join(home, ".local", "bin", "godbot")
		if target, err := filepath.EvalSymlinks(cli); err == nil && target == exe {
			return cli
		}
	}
	if target, err := filepath.EvalSymlinks(adjacent); err == nil && target == exe {
		return adjacent
	}
	return exe
}
