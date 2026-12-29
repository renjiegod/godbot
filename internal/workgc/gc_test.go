package workgc

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func runGitTest(t *testing.T, dir string, args ...string) string {
	t.Helper()
	cmd := exec.Command("git", args...)
	cmd.Dir = dir
	cmd.Env = append(os.Environ(),
		"GIT_AUTHOR_NAME=Test",
		"GIT_AUTHOR_EMAIL=test@example.com",
		"GIT_COMMITTER_NAME=Test",
		"GIT_COMMITTER_EMAIL=test@example.com",
	)
	out, err := cmd.CombinedOutput()
	if err != nil {
		t.Fatalf("git %v in %s failed: %v\n%s", args, dir, err, string(out))
	}
	return strings.TrimSpace(string(out))
}

func initSubRepo(t *testing.T, parentDir, name string) (repoDir, bareRemote string) {
	t.Helper()
	bareRemote = filepath.Join(t.TempDir(), name+"-origin.git")
	if err := os.MkdirAll(bareRemote, 0o755); err != nil {
		t.Fatal(err)
	}
	runGitTest(t, bareRemote, "init", "--bare", "-b", "main")

	repoDir = filepath.Join(parentDir, name)
	if err := os.MkdirAll(repoDir, 0o755); err != nil {
		t.Fatal(err)
	}
	runGitTest(t, repoDir, "init", "-b", "main")
	if err := os.WriteFile(filepath.Join(repoDir, "README.md"), []byte("# "+name+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	runGitTest(t, repoDir, "add", "README.md")
	runGitTest(t, repoDir, "commit", "-m", "initial")
	runGitTest(t, repoDir, "remote", "add", "origin", bareRemote)
	runGitTest(t, repoDir, "push", "-u", "origin", "main")
	return repoDir, bareRemote
}

func TestPathsAndLegacyMatching(t *testing.T) {
	root, scratch := Paths("/Users/test/code/fanshu", "GB-552")
	if root != "/Users/test/code/fanshu/.godbot/work/GB-552" {
		t.Fatalf("workRoot = %q", root)
	}
	if scratch != "/Users/test/code/fanshu/.godbot/work/GB-552/scratch" {
		t.Fatalf("scratchDir = %q", scratch)
	}
	if r, s := Paths("relative/path", "GB-1"); r != "" || s != "" {
		t.Fatal("expected empty paths for relative workspace")
	}
	if r, s := Paths("/Users/test/code/fanshu", "gb-1"); r != "" || s != "" {
		t.Fatal("expected empty paths for lowercase card ID")
	}

	cases := []struct {
		dir    string
		wantID string
		wantOK bool
	}{
		{"gb133", "GB-133", true},
		{"gb502", "GB-502", true},
		{"gb488-controller", "GB-488", true},
		{"GB-550_scheduler", "GB-550", true},
		{"gb0", "", false},
		{"gopher", "", false},
		{"tgic-ai-controller", "", false},
	}
	for _, tc := range cases {
		id, _, ok := MatchLegacyDir(tc.dir)
		if ok != tc.wantOK || id != tc.wantID {
			t.Errorf("MatchLegacyDir(%q) = (%q, %v), want (%q, %v)", tc.dir, id, ok, tc.wantID, tc.wantOK)
		}
	}
}

func TestValidateRegisteredPathRejectsPrimaryRepoAndWorkspaceRoot(t *testing.T) {
	ws := t.TempDir()
	subRepo, _ := initSubRepo(t, ws, "tgic-ai-scheduler")

	if _, err := ValidateRegisteredPath(ws, ws, []string{ws}); err == nil {
		t.Fatal("expected workspace root itself to be rejected")
	}
	if _, err := ValidateRegisteredPath(ws, subRepo, []string{ws}); err == nil {
		t.Fatal("expected primary sub-repository checkout to be rejected")
	}

	extWt := filepath.Join(ws, ".worktrees", "gb200-scheduler")
	runGitTest(t, subRepo, "worktree", "add", "-b", "feat-200", extWt, "main")
	got, err := ValidateRegisteredPath(ws, ".worktrees/gb200-scheduler", []string{ws})
	if err != nil || got == "" {
		t.Fatalf("expected linked worktree under .worktrees to validate, got %q, err=%v", got, err)
	}
}

func TestMultiRepoFourGateLifecycleGC(t *testing.T) {
	// Non-git parent directory containing multiple independent git repositories, matching fanshu's layout.
	ws := t.TempDir()
	schedRepo, _ := initSubRepo(t, ws, "tgic-ai-scheduler")
	ctrlRepo, _ := initSubRepo(t, ws, "tgic-ai-controller")

	now := time.Date(2026, 12, 29, 15, 0, 0, 0, time.UTC)
	settledOld := now.Add(-48 * time.Hour).UnixMilli()
	settledRecent := now.Add(-2 * time.Hour).UnixMilli()

	// 1. GB-101: Done > 48h ago, has 2 clean merged subrepo worktrees + scratch => should be cleaned & pruned!
	gb101Root, gb101Scratch := Paths(ws, "GB-101")
	if err := os.MkdirAll(gb101Scratch, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(gb101Scratch, "verify.sh"), []byte("echo ok\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	wt101Sched := filepath.Join(gb101Root, "tgic-ai-scheduler")
	wt101Ctrl := filepath.Join(gb101Root, "tgic-ai-controller")
	runGitTest(t, schedRepo, "worktree", "add", "-b", "gb101-sched", wt101Sched, "main")
	runGitTest(t, ctrlRepo, "worktree", "add", "-b", "gb101-ctrl", wt101Ctrl, "main")
	// Commit in wt101Sched and merge + push to origin/main.
	if err := os.WriteFile(filepath.Join(wt101Sched, "feature.txt"), []byte("merged\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	runGitTest(t, wt101Sched, "add", "feature.txt")
	runGitTest(t, wt101Sched, "commit", "-m", "gb101 feature")
	runGitTest(t, schedRepo, "merge", "--ff-only", "gb101-sched")
	runGitTest(t, schedRepo, "push", "origin", "main")

	// 2. GB-102: In `review` state (work_submit called, awaiting merge/release) => MUST NOT be cleaned!
	gb102Root, _ := Paths(ws, "GB-102")
	wt102Sched := filepath.Join(gb102Root, "tgic-ai-scheduler")
	runGitTest(t, schedRepo, "worktree", "add", "-b", "gb102-review", wt102Sched, "main")

	// 3. GB-103: Done > 48h ago, BUT has a child GB-104 still in `running` => MUST NOT be cleaned (family gate)!
	gb103Root, _ := Paths(ws, "GB-103")
	wt103Ctrl := filepath.Join(gb103Root, "tgic-ai-controller")
	runGitTest(t, ctrlRepo, "worktree", "add", "-b", "gb103-parent", wt103Ctrl, "main")

	// 4. GB-105: Cancelled > 48h ago, has uncommitted file + scratch => worktree QUARANTINED, only scratch reclaimed!
	gb105Root, gb105Scratch := Paths(ws, "GB-105")
	if err := os.MkdirAll(gb105Scratch, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(gb105Scratch, "temp.log"), []byte("temporary log data"), 0o644); err != nil {
		t.Fatal(err)
	}
	wt105Sched := filepath.Join(gb105Root, "tgic-ai-scheduler")
	runGitTest(t, schedRepo, "worktree", "add", "-b", "gb105-dirty", wt105Sched, "main")
	if err := os.WriteFile(filepath.Join(wt105Sched, "wip.go"), []byte("package wip\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	// 5. GB-106: Done > 48h ago, clean status, BUT has unmerged/unpushed local commit => QUARANTINED!
	gb106Root, _ := Paths(ws, "GB-106")
	wt106Ctrl := filepath.Join(gb106Root, "tgic-ai-controller")
	runGitTest(t, ctrlRepo, "worktree", "add", "-b", "gb106-unmerged", wt106Ctrl, "main")
	if err := os.WriteFile(filepath.Join(wt106Ctrl, "unpushed.txt"), []byte("important\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	runGitTest(t, wt106Ctrl, "add", "unpushed.txt")
	runGitTest(t, wt106Ctrl, "commit", "-m", "local only commit")

	// 6. GB-107: Done 2h ago (within 24h cooldown) => StatusCooling!
	gb107Root, _ := Paths(ws, "GB-107")
	wt107Ctrl := filepath.Join(gb107Root, "tgic-ai-controller")
	runGitTest(t, ctrlRepo, "worktree", "add", "-b", "gb107-recent", wt107Ctrl, "main")

	// 7. GB-108: Done > 48h ago, clean, BUT occupied by an active process/job path => StatusOccupied!
	gb108Root, _ := Paths(ws, "GB-108")
	wt108Sched := filepath.Join(gb108Root, "tgic-ai-scheduler")
	runGitTest(t, schedRepo, "worktree", "add", "-b", "gb108-busy", wt108Sched, "main")

	// 8. Legacy top-level `gb109-controller` (Done > 48h ago, clean worktree) and `gb999` (unknown card on board).
	legacy109 := filepath.Join(ws, "gb109-controller")
	runGitTest(t, ctrlRepo, "worktree", "add", "-b", "gb109-legacy", legacy109, "main")
	legacy999 := filepath.Join(ws, "gb999")
	if err := os.MkdirAll(legacy999, 0o755); err != nil {
		t.Fatal(err)
	}

	cards := map[int64]CardInfo{
		101: {Number: 101, ID: "GB-101", Title: "Clean merged", State: "done", Terminal: true, UpdatedAt: settledOld},
		102: {Number: 102, ID: "GB-102", Title: "Pending review", State: "review", Terminal: false, UpdatedAt: settledOld},
		103: {Number: 103, ID: "GB-103", Title: "Parent done", State: "done", Terminal: true, UpdatedAt: settledOld},
		104: {Number: 104, ID: "GB-104", Title: "Child running", State: "running", Terminal: false, Parent: 103, UpdatedAt: settledRecent},
		105: {Number: 105, ID: "GB-105", Title: "Cancelled WIP", State: "cancelled", Terminal: true, UpdatedAt: settledOld},
		106: {Number: 106, ID: "GB-106", Title: "Unpushed commit", State: "done", Terminal: true, UpdatedAt: settledOld},
		107: {Number: 107, ID: "GB-107", Title: "Recent done", State: "done", Terminal: true, UpdatedAt: settledRecent},
		108: {Number: 108, ID: "GB-108", Title: "Occupied dir", State: "done", Terminal: true, UpdatedAt: settledOld},
		109: {Number: 109, ID: "GB-109", Title: "Legacy clean", State: "done", Terminal: true, UpdatedAt: settledOld},
	}

	// Pass 1: Dry-run with MatchLegacy=true
	dryReport, err := Run(t.Context(), Options{
		Workspaces:    []string{ws},
		Cards:         cards,
		BoardLoaded:   true,
		OccupiedPaths: []string{wt108Sched},
		Now:           now,
		Retention:     24 * time.Hour,
		RetentionSet:  true,
		MatchLegacy:   true,
		Apply:         false,
	})
	if err != nil {
		t.Fatal(err)
	}
	statusByCard := map[string]Candidate{}
	for _, item := range dryReport.Items {
		statusByCard[item.CardID] = item
	}
	wantStatuses := map[string]string{
		"GB-101": StatusReclaimable,
		"GB-102": StatusActive,
		"GB-103": StatusActive,
		"GB-105": StatusQuarantined,
		"GB-106": StatusQuarantined,
		"GB-107": StatusCooling,
		"GB-108": StatusOccupied,
		"GB-109": StatusReclaimable,
		"GB-999": StatusUnknown,
	}
	for id, want := range wantStatuses {
		got, ok := statusByCard[id]
		if !ok {
			t.Fatalf("missing candidate for %s", id)
		}
		if got.Status != want {
			t.Errorf("%s status = %q (reason=%q), want %q", id, got.Status, got.Reason, want)
		}
	}

	// Pass 2: Apply cleanup!
	applyReport, err := Run(t.Context(), Options{
		Workspaces:    []string{ws},
		Cards:         cards,
		BoardLoaded:   true,
		OccupiedPaths: []string{wt108Sched},
		Now:           now,
		Retention:     24 * time.Hour,
		RetentionSet:  true,
		MatchLegacy:   true,
		Apply:         true,
	})
	if err != nil {
		t.Fatal(err)
	}
	if applyReport.Summary.CleanedCount != 2 {
		t.Fatalf("CleanedCount = %d, want 2 (GB-101 and legacy GB-109)", applyReport.Summary.CleanedCount)
	}

	// Verify GB-101 and legacy109 are completely gone from disk AND unregistered from git worktree list!
	for _, removed := range []string{gb101Root, legacy109, gb105Scratch} {
		if _, err := os.Stat(removed); !os.IsNotExist(err) {
			t.Errorf("expected %s to be removed, stat err=%v", removed, err)
		}
	}
	// Verify protected/quarantined/active/cooling/occupied/unknown directories STILL exist intact!
	for _, kept := range []string{wt102Sched, wt103Ctrl, filepath.Join(wt105Sched, "wip.go"), filepath.Join(wt106Ctrl, "unpushed.txt"), wt107Ctrl, wt108Sched, legacy999} {
		if _, err := os.Stat(kept); err != nil {
			t.Errorf("expected %s to be preserved, stat err=%v", kept, err)
		}
	}
	// Verify git worktree list in both subrepos has NO references to gb101 or gb109!
	for _, repo := range []string{schedRepo, ctrlRepo} {
		wtList := runGitTest(t, repo, "worktree", "list", "--porcelain")
		if strings.Contains(wtList, "GB-101") || strings.Contains(wtList, "gb109") {
			t.Errorf("dangling worktree entry remained in %s:\n%s", repo, wtList)
		}
	}

	// Pass 3: Manual immediate cleanup (`Retention: 0, RetentionSet: true`) cleans GB-107 (which was in cooldown)!
	immReport, err := Run(t.Context(), Options{
		Workspaces:    []string{ws},
		Cards:         cards,
		BoardLoaded:   true,
		OccupiedPaths: []string{wt108Sched},
		Now:           now,
		Retention:     0,
		RetentionSet:  true,
		Apply:         true,
	})
	if err != nil {
		t.Fatal(err)
	}
	if immReport.Summary.CleanedCount != 1 {
		t.Fatalf("immediate CleanedCount = %d, want 1 (GB-107)", immReport.Summary.CleanedCount)
	}
	if _, err := os.Stat(gb107Root); !os.IsNotExist(err) {
		t.Fatalf("expected GB-107 to be cleaned on immediate trigger, err=%v", err)
	}
}
