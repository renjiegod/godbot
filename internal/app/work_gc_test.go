package app

import (
	"bytes"
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/workgc"
)

func runCLIGit(t *testing.T, dir string, args ...string) {
	t.Helper()
	cmd := exec.Command("git", args...)
	cmd.Dir = dir
	cmd.Env = append(os.Environ(),
		"GIT_AUTHOR_NAME=Test",
		"GIT_AUTHOR_EMAIL=test@example.com",
		"GIT_COMMITTER_NAME=Test",
		"GIT_COMMITTER_EMAIL=test@example.com",
	)
	if out, err := cmd.CombinedOutput(); err != nil {
		t.Fatalf("git %v failed: %v\n%s", args, err, string(out))
	}
}

func TestWorkGCAndWorktreeCLI(t *testing.T) {
	ctx := t.Context()
	homeDir := t.TempDir()
	wsDir := t.TempDir()

	home, err := store.OpenHome(ctx, homeDir)
	if err != nil {
		t.Fatal(err)
	}

	// Seed team workDir and two board_cards: GB-1 (done > 48h ago) and GB-2 (dirty cancelled > 48h ago).
	oldMs := time.Now().Add(-48 * time.Hour).UnixMilli()
	teamJSON, _ := json.Marshal(map[string]any{"workDir": wsDir})
	if _, err := home.Main.ExecContext(ctx, "INSERT INTO team_fields(name, value) VALUES('team', ?)", string(teamJSON)); err != nil {
		t.Fatal(err)
	}
	meta1, _ := json.Marshal(map[string]any{"title": "Finished clean", "updated": oldMs, "work": map[string]any{"state": "done"}})
	sum1, _ := json.Marshal(map[string]any{"phase": "done", "lifecycleState": "done", "updated": oldMs})
	if _, err := home.Main.ExecContext(ctx, "INSERT INTO board_cards(number, kind, scope, source_id, meta, summary) VALUES(1, 'work', '', 'w1', ?, ?)", string(meta1), string(sum1)); err != nil {
		t.Fatal(err)
	}
	meta2, _ := json.Marshal(map[string]any{"title": "Cancelled dirty", "updated": oldMs, "work": map[string]any{"state": "cancelled"}})
	sum2, _ := json.Marshal(map[string]any{"phase": "history", "lifecycleState": "cancelled", "updated": oldMs})
	if _, err := home.Main.ExecContext(ctx, "INSERT INTO board_cards(number, kind, scope, source_id, meta, summary) VALUES(2, 'work', '', 'w2', ?, ?)", string(meta2), string(sum2)); err != nil {
		t.Fatal(err)
	}
	home.Close()

	// Set up sub-repository + legacy gb1-scheduler (clean) + managed .godbot/work/GB-2/subrepo (dirty) + external .worktrees/gb1-ext.
	subRepo := filepath.Join(wsDir, "subrepo")
	if err := os.MkdirAll(subRepo, 0o755); err != nil {
		t.Fatal(err)
	}
	runCLIGit(t, subRepo, "init", "-b", "main")
	if err := os.WriteFile(filepath.Join(subRepo, "a.txt"), []byte("a\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	runCLIGit(t, subRepo, "add", "a.txt")
	runCLIGit(t, subRepo, "commit", "-m", "init")

	legacy1 := filepath.Join(wsDir, "gb1-subrepo")
	runCLIGit(t, subRepo, "worktree", "add", "-b", "b-gb1", legacy1, "main")

	ext1 := filepath.Join(wsDir, ".worktrees", "gb1-ext")
	runCLIGit(t, subRepo, "worktree", "add", "-b", "b-gb1-ext", ext1, "main")

	gb2Root, _ := workgc.Paths(wsDir, "GB-2")
	wt2 := filepath.Join(gb2Root, "subrepo")
	runCLIGit(t, subRepo, "worktree", "add", "-b", "b-gb2", wt2, "main")
	if err := os.WriteFile(filepath.Join(wt2, "dirty.txt"), []byte("wip\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	// 1. Test `godbot worktree register GB-1 <ext1> --home <homeDir> --json`
	var out, errBuf bytes.Buffer
	code := Run([]string{"worktree", "register", "GB-1", ext1, "--home", homeDir, "--json"}, "2.0.28", &out, &errBuf)
	if code != 0 {
		t.Fatalf("worktree register exit=%d stderr=%s", code, errBuf.String())
	}

	// 2. Test `godbot work-gc --dry-run --match-legacy --home <homeDir> --json`
	out.Reset()
	errBuf.Reset()
	code = Run([]string{"work-gc", "--dry-run", "--match-legacy", "--home", homeDir, "--json"}, "2.0.28", &out, &errBuf)
	if code != 0 {
		t.Fatalf("work-gc dry-run exit=%d stderr=%s", code, errBuf.String())
	}
	var dry workgc.Report
	if err := json.Unmarshal(out.Bytes(), &dry); err != nil {
		t.Fatalf("decode dry-run json: %v\n%s", err, out.String())
	}
	if dry.Summary.ReclaimableCount != 2 || dry.Summary.QuarantinedCount != 1 {
		t.Fatalf("unexpected dry-run summary: %+v", dry.Summary)
	}

	// 3. Test `godbot work-gc --apply --match-legacy --home <homeDir>`
	out.Reset()
	errBuf.Reset()
	code = Run([]string{"work-gc", "--apply", "--match-legacy", "--home", homeDir}, "2.0.28", &out, &errBuf)
	if code != 0 {
		t.Fatalf("work-gc apply exit=%d stderr=%s", code, errBuf.String())
	}
	if !strings.Contains(out.String(), "Cleaned: 2") || !strings.Contains(out.String(), "Quarantined: 1") {
		t.Fatalf("unexpected human output:\n%s", out.String())
	}
	for _, removed := range []string{legacy1, ext1} {
		if _, err := os.Stat(removed); !os.IsNotExist(err) {
			t.Errorf("expected %s to be cleaned, err=%v", removed, err)
		}
	}
	if _, err := os.Stat(filepath.Join(wt2, "dirty.txt")); err != nil {
		t.Errorf("expected dirty quarantined worktree %s to remain intact, err=%v", wt2, err)
	}
}
