package host

import (
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"
)

const macFolderPicker = `
on run argv
	activate
	try
		if (count of argv) is 0 then
			set selectedFolder to choose folder
		else
			set selectedFolder to choose folder default location ((POSIX file (item 1 of argv)) as alias)
		end if
		return POSIX path of selectedFolder
	on error number -128
		return ""
	end try
end run
`

func folderChooser() string {
	switch runtime.GOOS {
	case "darwin":
		return "/usr/bin/osascript"
	case "linux":
		if os.Getenv("DISPLAY") == "" && os.Getenv("WAYLAND_DISPLAY") == "" {
			return ""
		}
		for _, name := range []string{"zenity", "kdialog"} {
			if path, err := exec.LookPath(name); err == nil {
				return path
			}
		}
	}
	return ""
}

func (r *Runtime) pickFolder(ctx context.Context) (any, error) {
	chooser := folderChooser()
	if chooser == "" {
		return nil, refused("This Godbot host has no folder chooser.")
	}
	var start string
	r.read(func(st *teamState) { start = r.workspaceFolder(st) })
	if info, err := os.Stat(start); err != nil || !info.IsDir() {
		start = ""
	}
	var args []string
	switch filepath.Base(chooser) {
	case "osascript":
		args = []string{"-e", macFolderPicker, "--"}
		if start != "" {
			args = append(args, start)
		}
	case "zenity":
		args = []string{"--file-selection", "--directory"}
		if start != "" {
			args = append(args, "--filename="+start+string(os.PathSeparator))
		}
	case "kdialog":
		args = []string{"--getexistingdirectory", start}
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Minute)
	defer cancel()
	output, err := exec.CommandContext(ctx, chooser, args...).Output()
	if err != nil {
		var exit *exec.ExitError
		if runtime.GOOS == "linux" && errors.As(err, &exit) && exit.ExitCode() == 1 {
			return nil, nil
		}
		return nil, refused("Could not open the system folder chooser.")
	}
	path := strings.TrimSuffix(string(output), "\n")
	if path == "" {
		return nil, nil
	}
	if !filepath.IsAbs(path) {
		return nil, refused("The system folder chooser did not return a folder.")
	}
	if info, err := os.Stat(path); err != nil || !info.IsDir() {
		return nil, refused("The system folder chooser did not return a folder.")
	}
	return filepath.Clean(path), nil
}
