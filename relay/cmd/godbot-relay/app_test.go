package main

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"os"
	"path/filepath"
	"reflect"
	"sort"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/apk"
	"github.com/renjiegod/godbot/relay/internal/apk/apktest"
)

var testCert = []byte("CLI test certificate")

// runApp runs godbot-relay app and checks that stdout is exactly one line
// of JSON.
func runApp(t *testing.T, env map[string]string, args ...string) (int, map[string]any, string) {
	t.Helper()
	var stdout, stderr strings.Builder
	code := appCommand(args, func(k string) (string, bool) { v, ok := env[k]; return v, ok }, &stdout, &stderr)
	out := stdout.String()
	if strings.Count(out, "\n") != 1 || !strings.HasSuffix(out, "\n") {
		t.Fatalf("%v: stdout is not one line: %q", args, out)
	}
	var m map[string]any
	if err := json.Unmarshal([]byte(out), &m); err != nil {
		t.Fatalf("%v: stdout is not JSON: %v %q", args, err, out)
	}
	return code, m, stderr.String()
}

func keys(m map[string]any) []string {
	var k []string
	for key := range m {
		k = append(k, key)
	}
	sort.Strings(k)
	return k
}

func TestAppCommandLineErrors(t *testing.T) {
	sha := strings.Repeat("ab", 32)
	publish := []string{"publish", "--apk", "x.apk", "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha}
	with := func(extra ...string) []string { return append(append([]string{}, publish...), extra...) }
	tests := []struct {
		name   string
		args   []string
		action string
		match  string
	}{
		{"no command", nil, "", "missing command"},
		{"unknown command", []string{"deploy"}, "", `unknown command "deploy"`},
		{"help", []string{"help"}, "", "help requested"},
		{"unknown flag", with("--nope"), "publish", "-nope"},
		{"positional argument", with("extra"), "publish", `unexpected argument "extra"`},
		{"missing --apk", []string{"publish", "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha}, "publish", "--apk is required"},
		{"missing --version-code", []string{"publish", "--apk", "x.apk", "--version-name", "0.1.1", "--sha256", sha}, "publish", "--version-code is required"},
		{"bad --version-name", with("--version-name", "1.2"), "publish", "--version-name must look like"},
		{"bad --version-code", with("--version-code", "abc"), "publish", "-version-code"},
		{"--version-code too large", with("--version-code", "2100000001"), "publish", "from 1 to 2100000000"},
		{"bad --sha256", with("--sha256", "xyz"), "publish", "--sha256 must be 64 hex digits"},
		{"--size 0", with("--size", "0"), "publish", "--size must be a positive number"},
		{"bad --cert-sha256", with("--cert-sha256", "AB:CD"), "publish", "-cert-sha256"},
		{"--notes too long", with("--notes", strings.Repeat("x", 2001)), "publish", "--notes must be"},
		{"--url not https", []string{"publish", "--url", "http://example.com/a.apk", "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha, "--size", "10"}, "publish", "--url must be an absolute https URL"},
		{"--url without --size", []string{"publish", "--url", "https://example.com/a.apk", "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha}, "publish", "--size is required with --url"},
		{"publish -h", []string{"publish", "-h"}, "publish", "help requested"},
		{"bad --deep", []string{"status", "--deep=maybe"}, "status", "-deep"},
		{"--to-version-code 0", []string{"rollback", "--to-version-code", "0"}, "rollback", "--to-version-code must be from 1"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			code, out, stderr := runApp(t, nil, tt.args...)
			want := []string{"code", "error", "ok"}
			if tt.action != "" {
				want = []string{"action", "code", "error", "ok"}
			}
			if code != 2 || out["ok"] != false || out["code"] != "bad-input" || !reflect.DeepEqual(keys(out), want) {
				t.Fatalf("exit %d, %v", code, out)
			}
			if out["action"] != nil && out["action"] != tt.action {
				t.Fatalf("action %v", out["action"])
			}
			if msg, _ := out["error"].(string); !strings.Contains(msg, tt.match) {
				t.Fatalf("error %q lacks %q", msg, tt.match)
			}
			if !strings.Contains(stderr, "usage: godbot-relay app") {
				t.Fatalf("no usage on stderr: %q", stderr)
			}
		})
	}
}

func TestAppFailures(t *testing.T) {
	dir := t.TempDir()
	tests := []struct {
		name string
		env  map[string]string
		args []string
		code string
	}{
		{"no App directory", nil, []string{"status"}, "bad-input"},
		{"missing env file", nil, []string{"status", "--env-file", filepath.Join(dir, "relay.env")}, "bad-input"},
		{"nothing published", map[string]string{"GODBOT_RELAY_APP_DIR": dir}, []string{"rollback"}, "no-manifest"},
		{"unpinned", map[string]string{"GODBOT_RELAY_APP_DIR": dir}, []string{"publish", "--apk", "x.apk", "--version-name", "0.1.1", "--version-code", "1", "--sha256", strings.Repeat("0", 64)}, "unpinned"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			code, out, _ := runApp(t, tt.env, tt.args...)
			if code != 1 || out["ok"] != false || out["code"] != tt.code || out["action"] != tt.args[0] || len(out) != 4 {
				t.Fatalf("exit %d, %v", code, out)
			}
		})
	}
}

func TestAppPublishStatusRollback(t *testing.T) {
	root := t.TempDir()
	dir := filepath.Join(root, "app")
	if err := os.Mkdir(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	fp := apk.FormatFingerprint(sha256.Sum256(testCert))
	envFile := filepath.Join(root, "relay.env")
	if err := os.WriteFile(envFile, []byte("GODBOT_RELAY_APP_DIR="+dir+"\nGODBOT_RELAY_APP_CERT_SHA256="+fp+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	write := func(name string) (path, sha string) {
		data := apktest.Signed(testCert, "contents of "+name)
		path = filepath.Join(root, name+".apk")
		if err := os.WriteFile(path, data, 0o644); err != nil {
			t.Fatal(err)
		}
		sum := sha256.Sum256(data)
		return path, hex.EncodeToString(sum[:])
	}

	// The directory and the pin come from the env file.
	apk1, sha1 := write("v1")
	code, out, stderr := runApp(t, nil, "publish", "--env-file", envFile, "--apk", apk1, "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha1, "--notes", "first")
	if code != 0 || out["ok"] != true || out["action"] != "publish" || out["unchanged"] != false || out["certSha256"] != fp ||
		!reflect.DeepEqual(keys(out), []string{"action", "certSha256", "files", "manifest", "ok", "previous", "unchanged"}) {
		t.Fatalf("exit %d, %v", code, out)
	}
	wantManifest := map[string]any{"versionName": "0.1.1", "versionCode": 101.0, "url": "/download/godbot-0.1.1.apk", "sha256": sha1, "size": out["manifest"].(map[string]any)["size"], "notes": "first"}
	if !reflect.DeepEqual(out["manifest"], wantManifest) || out["previous"] != nil {
		t.Fatalf("manifest %v", out["manifest"])
	}
	if !strings.Contains(stderr, "app publish: hashing") {
		t.Fatalf("no progress on stderr: %q", stderr)
	}

	// The directory from the environment, the pin from the flag.
	apk2, sha2 := write("v2")
	env := map[string]string{"GODBOT_RELAY_APP_DIR": dir}
	code, out, _ = runApp(t, env, "publish", "--apk", apk2, "--version-name", "0.1.2", "--version-code", "102", "--sha256", sha2, "--cert-sha256", strings.ToLower(fp))
	if code != 0 || out["previous"].(map[string]any)["versionCode"] != 101.0 {
		t.Fatalf("exit %d, %v", code, out)
	}
	code, out, _ = runApp(t, env, "publish", "--apk", apk1, "--version-name", "0.1.1", "--version-code", "101", "--sha256", sha1, "--cert-sha256", fp)
	if code != 1 || out["code"] != "version-not-newer" {
		t.Fatalf("exit %d, %v", code, out)
	}

	code, out, _ = runApp(t, env, "status", "--deep")
	if code != 0 || out["ok"] != true || !reflect.DeepEqual(keys(out), []string{"action", "apk", "dir", "gz", "manifest", "ok", "previous", "releases"}) {
		t.Fatalf("exit %d, %v", code, out)
	}
	if len(out["releases"].([]any)) != 2 || len(out["previous"].([]any)) != 1 {
		t.Fatalf("status %v", out)
	}

	code, out, _ = runApp(t, env, "rollback")
	if code != 0 || out["action"] != "rollback" || out["manifest"].(map[string]any)["versionName"] != "0.1.1" || out["from"] != "latest.json.prev-0.1.2" ||
		!strings.Contains(out["note"].(string), "cannot downgrade") ||
		!reflect.DeepEqual(keys(out), []string{"action", "certSha256", "files", "from", "manifest", "note", "ok", "previous"}) {
		t.Fatalf("exit %d, %v", code, out)
	}

	// An inconsistent release: the report comes with the failure.
	if err := os.Remove(filepath.Join(dir, "godbot-0.1.1.apk")); err != nil {
		t.Fatal(err)
	}
	code, out, _ = runApp(t, env, "status", "--dir", dir)
	if code != 1 || out["ok"] != false || out["code"] != "missing-file" || out["manifest"] == nil || out["problems"] == nil {
		t.Fatalf("exit %d, %v", code, out)
	}
}

func TestAppPublishExternalURL(t *testing.T) {
	dir := t.TempDir()
	env := map[string]string{"GODBOT_RELAY_APP_DIR": dir}
	sha := strings.Repeat("ab", 32)
	ghURL := "https://github.com/renjiegod/godbot/releases/download/android-v0.1.82/godbot-0.1.82.apk"

	code, out, stderr := runApp(t, env, "publish", "--url", ghURL, "--version-name", "0.1.82", "--version-code", "108299", "--sha256", sha, "--size", "57048435", "--notes", "GitHub")
	if code != 0 || out["ok"] != true || out["unchanged"] != false {
		t.Fatalf("exit %d, %v", code, out)
	}
	wantManifest := map[string]any{"versionName": "0.1.82", "versionCode": 108299.0, "url": ghURL, "sha256": sha, "size": 57048435.0, "notes": "GitHub"}
	if !reflect.DeepEqual(out["manifest"], wantManifest) {
		t.Fatalf("manifest %v", out["manifest"])
	}
	if !strings.Contains(stderr, "app publish: external URL") {
		t.Fatalf("stderr %q", stderr)
	}

	code, out, _ = runApp(t, env, "status")
	if code != 0 || out["ok"] != true || out["apk"].(map[string]any)["external"] != true {
		t.Fatalf("status exit %d, %v", code, out)
	}
}
