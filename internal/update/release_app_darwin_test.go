package update

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/macosapp"
	"golang.org/x/sys/unix"
)

const testAppIcon = "icon resource covered by the bundle signature"

func appRelease(t *testing.T, version string, withIcon bool) []byte {
	t.Helper()
	dir := t.TempDir()
	app := filepath.Join(dir, macosapp.Name)
	exe := filepath.Join(app, macosapp.Executable)
	if err := os.MkdirAll(filepath.Dir(exe), 0o755); err != nil {
		t.Fatal(err)
	}
	code := fmt.Sprintf("#include <stdio.h>\nint main(void) { puts(\"godbot %s\"); }", version)
	compile := exec.Command("cc", "-x", "c", "-", "-o", exe)
	compile.Stdin = strings.NewReader(code)
	if out, err := compile.CombinedOutput(); err != nil {
		t.Fatalf("compile app: %v: %s", err, out)
	}
	binary, err := os.ReadFile(exe)
	if err != nil {
		t.Fatal(err)
	}
	info := `<?xml version="1.0"?><plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>io.github.renjiegod.godbot</string>
<key>CFBundleExecutable</key><string>godbot</string>
<key>CFBundlePackageType</key><string>APPL</string>
`
	if withIcon {
		info += "<key>CFBundleIconFile</key><string>Godbot.icns</string>\n"
		icon := filepath.Join(app, appIcon)
		if err := os.MkdirAll(filepath.Dir(icon), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(icon, []byte(testAppIcon), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	info += "</dict></plist>"
	if err := os.WriteFile(filepath.Join(app, appInfo), []byte(info), 0o644); err != nil {
		t.Fatal(err)
	}
	if out, err := exec.Command("/usr/bin/codesign", "--force", "--sign", "-", app).CombinedOutput(); err != nil {
		t.Fatalf("sign app: %v: %s", err, out)
	}
	files, err := readApp(app)
	if err != nil {
		t.Fatal(err)
	}
	entries := map[string][]byte{"godbot": binary}
	for name, file := range files {
		entries[macosapp.Name+"/"+name] = file
	}
	return tarball(t, entries, false)
}

func TestMacAppMigrationUpdateAndRollback(t *testing.T) {
	ctx := t.Context()
	f := newFeed(t)
	for _, version := range []string{"1.0.1", "1.0.2"} {
		f.add(version, releaseOpts{goos: "darwin", archive: appRelease(t, version, version == "1.0.2")})
		tag := "v" + version
		data, err := json.Marshal(f.releases[len(f.releases)-1])
		if err != nil {
			t.Fatal(err)
		}
		f.files["/repos/"+Repo+"/releases/tags/"+tag] = data
	}
	f.add("1.0.0", releaseOpts{goos: "darwin"})
	cfg := f.config(t, "1.0.1")
	cfg.GOOS = "darwin"
	if err := os.Remove(cfg.Bin); err != nil {
		t.Fatal(err)
	}
	if _, err := cfg.Install(ctx, "1.0.1"); err != nil {
		t.Fatal(err)
	}
	app := macosapp.ForCLI(cfg.Bin)
	if err := os.Mkdir(app, 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := cfg.InstallMacApp(ctx); err == nil {
		t.Fatal("an unrelated app directory was replaced")
	}
	if err := os.Remove(app); err != nil {
		t.Fatal(err)
	}
	if path, err := cfg.InstallMacApp(ctx); err != nil || path != app {
		t.Fatalf("adopt app = %q, %v", path, err)
	}
	assertApp := func(want string) {
		t.Helper()
		if got := reportedVersion(t, cfg.Bin); got != "godbot "+want {
			t.Fatalf("installed CLI reports %q", got)
		}
		if !cfg.appActive(app) {
			t.Fatal("CLI does not resolve into app")
		}
		if err := verifyApp(ctx, app); err != nil {
			t.Fatal(err)
		}
		icon, err := os.ReadFile(filepath.Join(app, appIcon))
		if want == "1.0.2" {
			if err != nil || string(icon) != testAppIcon {
				t.Fatalf("installed icon = %q, %v", icon, err)
			}
		} else if !errors.Is(err, os.ErrNotExist) {
			t.Fatalf("unexpected icon in old bundle: %v", err)
		}
	}
	assertApp("1.0.1")
	// A rollback to the flat version publishes its executable first. Simulate
	// interruption at that point, with the previously verified bundle intact.
	if err := writeExecutable(cfg.Bin, script("1.0.0")); err != nil {
		t.Fatal(err)
	}
	if err := cfg.writeState(State{Current: "1.0.0", Bin: cfg.Bin}); err != nil {
		t.Fatal(err)
	}
	if _, next, err := cfg.ApplyRelease(ctx, "1.0.2"); err != nil || next == nil {
		t.Fatalf("upgrade after interrupted rollback = %#v, %v", next, err)
	}
	assertApp("1.0.2")
	if _, err := cfg.Rollback(ctx); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Lstat(app); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("retired app remains installed: %v", err)
	}
	if got := reportedVersion(t, cfg.Bin); got != "godbot 1.0.0" {
		t.Fatalf("rolled-back CLI reports %q", got)
	}
	for _, version := range []string{"1.0.1", "1.0.2"} {
		if _, _, err := cfg.ApplyRelease(ctx, version); err != nil {
			t.Fatal(err)
		}
		assertApp(version)
	}
	// The launchd supervisor stays on its original executable across swaps.
	release, err := holdSupervisorBundle(app)
	if err != nil {
		t.Fatal(err)
	}
	original, err := os.Stat(app)
	if err != nil {
		t.Fatal(err)
	}
	retained := filepath.Join(filepath.Dir(app), runningAppDir(original), macosapp.Name)
	checkRetained := func() {
		t.Helper()
		got, err := os.Stat(retained)
		if err != nil || !os.SameFile(original, got) {
			t.Fatalf("supervisor lost its original bundle: %v", err)
		}
		if err := verifyApp(ctx, retained); err != nil {
			t.Fatal(err)
		}
	}
	if _, err := cfg.Rollback(ctx); err != nil {
		t.Fatal(err)
	}
	assertApp("1.0.1")
	checkRetained()
	// The previous bundle keeps its sealed icon when rolled back to it.
	if _, err := cfg.Rollback(ctx); err != nil {
		t.Fatal(err)
	}
	assertApp("1.0.2")
	reapSupervisorBundles(filepath.Dir(app))
	checkRetained()
	release()
	if _, err := os.Lstat(filepath.Dir(retained)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("released supervisor bundle was not removed: %v", err)
	}
	assertApp("1.0.2")
}

func TestRetireRunningAppAndRecoverAfterSupervisorExit(t *testing.T) {
	parent := t.TempDir()
	app := filepath.Join(parent, macosapp.Name)
	if err := os.Mkdir(app, 0755); err != nil {
		t.Fatal(err)
	}
	handle, err := lockBundle(app, unix.LOCK_SH)
	if err != nil {
		t.Fatal(err)
	}
	info, err := handle.Stat()
	if err != nil {
		t.Fatal(err)
	}
	dir := filepath.Join(parent, runningAppDir(info))
	if err := retireApp(app); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(dir, macosapp.Name)); err != nil {
		t.Fatal(err)
	}
	// Simulate a supervisor that died without calling its cleanup hook.
	handle.Close()
	unrelated := filepath.Join(parent, runningAppPrefix+"unrelated", macosapp.Name)
	if err := os.MkdirAll(unrelated, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(app, 0755); err != nil {
		t.Fatal(err)
	}
	release, err := holdSupervisorBundle(app)
	if err != nil {
		t.Fatal(err)
	}
	defer release()
	if _, err := os.Stat(dir); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("stale supervisor directory remains: %v", err)
	}
	if _, err := os.Stat(unrelated); err != nil {
		t.Fatalf("unexpected removal of unrelated directory: %v", err)
	}
}
