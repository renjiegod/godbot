package tools

import (
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"testing"
)

func TestFileToolsProtectLocalVaultKeys(t *testing.T) {
	workspace := t.TempDir()
	directory := filepath.Join(workspace, "vault.json.keys")
	if err := os.Mkdir(directory, 0o700); err != nil {
		t.Fatal(err)
	}
	key := filepath.Join(directory, "fixture-key")
	if err := os.WriteFile(key, []byte("test-private-marker"), 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(workspace, "notes.txt"), []byte("public notes"), 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(key, filepath.Join(workspace, "alias")); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(filepath.Join(directory, "missing"), filepath.Join(workspace, "dangling")); err != nil {
		t.Fatal(err)
	}
	set := New(Config{VaultKeyDirectory: directory, Sessions: fixedSessions{"bot": {Kind: Bot, BotID: "ada", Cwd: workspace}}})
	for _, tc := range []struct {
		tool string
		args map[string]any
	}{
		{"read", map[string]any{"file_path": key}},
		{"read", map[string]any{"file_path": "alias"}},
		{"read_image", map[string]any{"file_path": "alias"}},
		{"write", map[string]any{"file_path": "dangling", "content": "changed"}},
		{"edit", map[string]any{"file_path": key, "old_string": "test-private-marker", "new_string": "changed"}},
		{"present", map[string]any{"files": []map[string]string{{"path": "alias"}}}},
		{"glob", map[string]any{"path": directory, "pattern": "*"}},
		{"grep", map[string]any{"path": "alias", "pattern": "test-private-marker"}},
	} {
		if result, err := run(t, set, "bot", tc.tool, tc.args); codeOf(err) != CodeSandboxDenied {
			t.Fatalf("%s returned %q, %v", tc.tool, text(result), err)
		}
	}
	if result, err := run(t, set, "bot", "glob", map[string]any{"pattern": "*"}); err != nil || text(result) != "notes.txt" {
		t.Fatalf("ancestor glob returned %q, %v", text(result), err)
	}
	if result, err := run(t, set, "bot", "grep", map[string]any{"pattern": "test-private-marker"}); err != nil || text(result) != "No matches found" {
		t.Fatalf("ancestor grep returned %q, %v", text(result), err)
	}
}

func TestSeatbeltProtectsLocalVaultKeys(t *testing.T) {
	if runtime.GOOS != "darwin" {
		t.Skip("Seatbelt runs on macOS")
	}
	runner := DetectRunner()
	if runner.Name != "seatbelt" {
		t.Skip("Seatbelt is unavailable")
	}
	workspace := canonicalParent(t.TempDir())
	directory := filepath.Join(workspace, "vault.json.keys")
	if err := os.Mkdir(directory, 0o700); err != nil {
		t.Fatal(err)
	}
	key := filepath.Join(directory, "fixture-key")
	if err := os.WriteFile(key, []byte("private fixture"), 0o600); err != nil {
		t.Fatal(err)
	}
	policy := SandboxPolicy{Mode: WorkspaceWrite, WorkspaceRoot: workspace, vaultKeyDirectory: directory}
	write := func(path string) error {
		argv := runner.Wrap(policy, []string{"/bin/sh", "-c", `printf written > "$1"`, "test", path})
		return exec.CommandContext(t.Context(), argv[0], argv[1:]...).Run()
	}
	if err := write(filepath.Join(workspace, "public")); err != nil {
		t.Fatalf("write outside key directory: %v", err)
	}
	if err := write(key); err == nil {
		t.Fatal("Seatbelt allowed a vault key write")
	}
	argv := runner.Wrap(policy, []string{"/bin/cat", key})
	if output, err := exec.CommandContext(t.Context(), argv[0], argv[1:]...).Output(); err == nil || len(output) != 0 {
		t.Fatalf("Seatbelt exposed a vault key: %v", err)
	}
}
