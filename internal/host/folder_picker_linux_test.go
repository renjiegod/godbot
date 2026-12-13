package host

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

func TestNativeFolderPicker(t *testing.T) {
	bin := t.TempDir()
	// Stand in for the dialog on CI workers without a desktop.
	chooser := `#!/bin/sh
[ "$1" = "--file-selection" ] && [ "$2" = "--directory" ] || exit 2
if [ "$GODBOT_TEST_FOLDER" = "" ]; then exit 1; fi
printf '%s\n' "$GODBOT_TEST_FOLDER"
`
	if err := os.WriteFile(filepath.Join(bin, "zenity"), []byte(chooser), 0o700); err != nil {
		t.Fatal(err)
	}
	r, _ := openConnectorRuntime(t)
	t.Setenv("PATH", bin)
	t.Setenv("DISPLAY", ":test")
	t.Setenv("WAYLAND_DISPLAY", "")

	read := func(caller team.Caller, endpoint string, body object) any {
		t.Helper()
		got, handled := r.Write(t.Context(), caller, endpoint, body)
		if !handled || !got.OK {
			t.Fatalf("%s: %+v", endpoint, got)
		}
		return *got.Value
	}
	browser := func(endpoint string, body object) any { return read(team.BrowserOwner, endpoint, body) }

	original := browser("folders", nil).(map[string]any)
	if original["picker"] != "native" {
		t.Fatalf("desktop folders = %v", original)
	}
	if phone := read(team.PhoneOwner, "folders", nil).(map[string]any); phone["picker"] != "browse" {
		t.Fatalf("paired phone folders = %v", phone)
	}
	for _, caller := range []team.Caller{team.PhoneOwner, team.RemotePeer} {
		got, handled := r.Write(t.Context(), caller, "folder-pick", nil)
		if !handled || got.OK || got.Error.Code != "bot/refused" {
			t.Fatalf("folder-pick for caller %v: %+v", caller, got)
		}
	}
	t.Setenv("GODBOT_TEST_FOLDER", "")
	if got := browser("folder-pick", nil); got != nil {
		t.Fatalf("cancelled folder picker = %v", got)
	}
	if got := browser("folders", nil).(map[string]any)["team"]; got != original["team"] {
		t.Fatalf("cancelling changed workspace to %v", got)
	}
	target := filepath.Join(t.TempDir(), "projects ")
	if err := os.Mkdir(target, 0o700); err != nil {
		t.Fatal(err)
	}
	t.Setenv("GODBOT_TEST_FOLDER", target)
	path := browser("folder-pick", nil)
	if path != target {
		t.Fatalf("folder picker = %q, want %q", path, target)
	}
	if got := browser("team-workspace", object{"path": path}).(map[string]any)["team"]; got != target {
		t.Fatalf("workspace = %q, want %q", got, target)
	}
	t.Setenv("DISPLAY", "")
	if got := browser("folders", nil).(map[string]any)["picker"]; got != "browse" {
		t.Fatalf("headless picker = %v", got)
	}
}
