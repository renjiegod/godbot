package workgc

import (
	"bytes"
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"
	"time"
)

const (
	maxDiscoveryDepth = 4
	maxDirtyPreview   = 10
	gitCmdTimeout     = 5 * time.Second
)

var skippedWalkDirs = map[string]bool{
	"node_modules": true,
	"vendor":       true,
	".venv":        true,
	"venv":         true,
	"target":       true,
	"dist":         true,
	"build":        true,
	".next":        true,
	".gradle":      true,
	"__pycache__":  true,
}

// WorktreeInfo describes one discovered git working tree inside a work item directory.
type WorktreeInfo struct {
	Path           string   `json:"path"`
	MainRepo       string   `json:"mainRepo,omitempty"`
	GitDir         string   `json:"gitDir,omitempty"`
	Linked         bool     `json:"linked"`
	Branch         string   `json:"branch,omitempty"`
	HeadSHA        string   `json:"headSha,omitempty"`
	Dirty          bool     `json:"dirty"`
	DirtyFiles     []string `json:"dirtyFiles,omitempty"`
	Unmerged       bool     `json:"unmerged"`
	UnmergedReason string   `json:"unmergedReason,omitempty"`
	Broken         bool     `json:"broken,omitempty"`
}

// CleanAndMerged reports whether this worktree passed Gate 3 and is safe to remove without --force.
func (w WorktreeInfo) CleanAndMerged() bool {
	return !w.Broken && !w.Dirty && !w.Unmerged
}

// DiscoverWorktrees finds all git worktrees (or standalone git checkouts) rooted at or inside rootDir.
func DiscoverWorktrees(ctx context.Context, rootDir string) ([]WorktreeInfo, error) {
	info, err := os.Lstat(rootDir)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil, nil
		}
		return nil, err
	}
	if !info.IsDir() {
		return nil, nil
	}
	gitBin, _ := exec.LookPath("git")
	var found []WorktreeInfo
	var walk func(dir string, depth int) error
	walk = func(dir string, depth int) error {
		if err := ctx.Err(); err != nil {
			return err
		}
		dotGit := filepath.Join(dir, ".git")
		if st, err := os.Lstat(dotGit); err == nil && (st.IsDir() || st.Mode().IsRegular()) {
			found = append(found, inspectWorktree(ctx, gitBin, dir, dotGit, st.Mode().IsRegular()))
			return nil
		}
		if depth >= maxDiscoveryDepth {
			return nil
		}
		entries, err := os.ReadDir(dir)
		if err != nil {
			return nil
		}
		for _, entry := range entries {
			name := entry.Name()
			if name == ".git" || skippedWalkDirs[name] {
				continue
			}
			if !entry.IsDir() {
				continue
			}
			if err := walk(filepath.Join(dir, name), depth+1); err != nil {
				return err
			}
		}
		return nil
	}
	if err := walk(rootDir, 0); err != nil {
		return found, err
	}
	return found, nil
}

func inspectWorktree(ctx context.Context, gitBin, dir, dotGit string, isFile bool) WorktreeInfo {
	wt := WorktreeInfo{Path: dir, Linked: isFile}
	if isFile {
		gitDir, mainRepo, err := parseDotGitFile(dir, dotGit)
		wt.GitDir = gitDir
		wt.MainRepo = mainRepo
		if err != nil {
			wt.Broken = true
			wt.Dirty = true
			wt.UnmergedReason = err.Error()
			return wt
		}
		if _, err := os.Stat(gitDir); err != nil {
			wt.Broken = true
			wt.Dirty = true
			wt.UnmergedReason = "linked gitdir is missing: " + gitDir
			return wt
		}
	} else {
		wt.GitDir = dotGit
	}
	if gitBin == "" {
		wt.Broken = true
		wt.Dirty = true
		wt.UnmergedReason = "git binary unavailable to verify worktree safety"
		return wt
	}

	// 1. Branch and HEAD SHA.
	if out, err := runGit(ctx, gitBin, dir, "rev-parse", "--abbrev-ref", "HEAD"); err == nil {
		wt.Branch = strings.TrimSpace(out)
	}
	headOut, headErr := runGit(ctx, gitBin, dir, "rev-parse", "--verify", "HEAD")
	if headErr == nil {
		wt.HeadSHA = strings.TrimSpace(headOut)
	}

	// 2. Dirty check (tracked modifications, staged changes, and untracked non-ignored files).
	statusOut, err := runGit(ctx, gitBin, dir, "status", "--porcelain", "--untracked-files=normal")
	if err != nil {
		wt.Broken = true
		wt.Dirty = true
		wt.UnmergedReason = "git status failed: " + strings.TrimSpace(err.Error())
		return wt
	}
	if trimmed := strings.TrimRight(statusOut, "\r\n"); trimmed != "" {
		wt.Dirty = true
		lines := strings.Split(trimmed, "\n")
		for _, line := range lines[:min(len(lines), maxDirtyPreview)] {
			wt.DirtyFiles = append(wt.DirtyFiles, strings.TrimRight(line, "\r"))
		}
	}

	// If the repo has no commits at all (unborn HEAD), cleanliness is sufficient if linked, else quarantine if dirty.
	if headErr != nil || wt.HeadSHA == "" {
		if !wt.Linked && wt.Dirty {
			wt.Unmerged = true
			wt.UnmergedReason = "unborn standalone git repository with uncommitted files"
		}
		return wt
	}

	// 3. Merge / push verification (Gate 3).
	repoForRefs := dir
	if wt.MainRepo != "" {
		repoForRefs = wt.MainRepo
	}
	merged, reason := checkHeadMergedOrPushed(ctx, gitBin, dir, repoForRefs, wt.HeadSHA, wt.Branch, wt.Linked)
	if !merged {
		wt.Unmerged = true
		wt.UnmergedReason = reason
	}
	return wt
}

func parseDotGitFile(worktreeDir, dotGitFile string) (gitDir, mainRepo string, err error) {
	raw, err := os.ReadFile(dotGitFile)
	if err != nil {
		return "", "", err
	}
	firstLine, _, _ := strings.Cut(string(raw), "\n")
	firstLine = strings.TrimSpace(firstLine)
	const prefix = "gitdir:"
	if !strings.HasPrefix(strings.ToLower(firstLine), prefix) {
		return "", "", errors.New("invalid .git worktree pointer")
	}
	target := strings.TrimSpace(firstLine[len(prefix):])
	if target == "" {
		return "", "", errors.New("empty gitdir in .git file")
	}
	if !filepath.IsAbs(target) {
		target = filepath.Join(worktreeDir, target)
	}
	gitDir = filepath.Clean(target)
	if resolved, err := ResolveCanonical(gitDir); err == nil {
		gitDir = resolved
	}

	// Standard Git linked worktrees have <gitDir>/commondir pointing to <mainRepo>/.git.
	commonBytes, err := os.ReadFile(filepath.Join(gitDir, "commondir"))
	if err == nil {
		commonRel := strings.TrimSpace(string(commonBytes))
		if commonRel != "" {
			commonDir := commonRel
			if !filepath.IsAbs(commonDir) {
				commonDir = filepath.Join(gitDir, commonDir)
			}
			commonDir = filepath.Clean(commonDir)
			if resolved, err := ResolveCanonical(commonDir); err == nil {
				commonDir = resolved
			}
			if filepath.Base(commonDir) == ".git" {
				mainRepo = filepath.Dir(commonDir)
			} else {
				mainRepo = commonDir
			}
			return gitDir, mainRepo, nil
		}
	}
	// Fallback: <mainRepo>/.git/worktrees/<name>
	parent := filepath.Dir(gitDir)
	if filepath.Base(parent) == "worktrees" {
		dotGitDir := filepath.Dir(parent)
		if filepath.Base(dotGitDir) == ".git" {
			mainRepo = filepath.Dir(dotGitDir)
		} else {
			mainRepo = dotGitDir
		}
	}
	return gitDir, mainRepo, nil
}

func checkHeadMergedOrPushed(ctx context.Context, gitBin, wtDir, refRepo, headSHA, branch string, linked bool) (bool, string) {
	// Fast check 1: Is HEAD reachable from any remote baseline branch?
	remoteBaselines := []string{
		"refs/remotes/origin/HEAD",
		"refs/remotes/origin/main",
		"refs/remotes/origin/master",
		"refs/remotes/origin/develop",
		"refs/remotes/origin/test",
		"refs/remotes/origin/release",
	}
	var existingBaselines []string
	for _, ref := range remoteBaselines {
		if refExists(ctx, gitBin, refRepo, ref) {
			existingBaselines = append(existingBaselines, ref)
			if isAncestor(ctx, gitBin, wtDir, headSHA, ref) {
				return true, ""
			}
		}
	}

	// Fast check 2: Is HEAD contained in ANY remote-tracking ref (e.g. pushed to origin/<branch>, zero local-only commits)?
	if out, err := runGit(ctx, gitBin, wtDir, "for-each-ref", "--count=1", "--format=%(refname)", "--contains="+headSHA, "refs/remotes"); err == nil && strings.TrimSpace(out) != "" {
		return true, ""
	}

	// Fast check 3: Squash-merge / cherry-pick equivalence against remote baselines (`git cherry <base> HEAD`).
	for _, base := range existingBaselines {
		if allPatchMerged(ctx, gitBin, wtDir, base, headSHA) {
			return true, ""
		}
	}

	// Fast check 4: For linked worktrees in local-only repositories (or when remotes are absent),
	// check local baseline branches in the main repository (main / master / trunk).
	if linked {
		hasRemotes := false
		if out, err := runGit(ctx, gitBin, refRepo, "remote"); err == nil && strings.TrimSpace(out) != "" {
			hasRemotes = true
		}
		localBaselines := []string{"refs/heads/main", "refs/heads/master", "refs/heads/trunk"}
		for _, ref := range localBaselines {
			short := strings.TrimPrefix(ref, "refs/heads/")
			if short == branch || !refExists(ctx, gitBin, refRepo, ref) {
				continue
			}
			if isAncestor(ctx, gitBin, wtDir, headSHA, ref) || allPatchMerged(ctx, gitBin, wtDir, ref, headSHA) {
				return true, ""
			}
		}
		// What if the worktree is checked out directly on main/master or detached at main/master?
		for _, ref := range localBaselines {
			if refSHA, err := runGit(ctx, gitBin, refRepo, "rev-parse", "--verify", ref); err == nil && strings.TrimSpace(refSHA) == headSHA {
				return true, ""
			}
		}
		if hasRemotes {
			return false, "HEAD has local commits not merged into origin baseline or pushed to remote"
		}
		return false, "HEAD has local commits not merged into main/master"
	}

	return false, "standalone git repository has unpushed local commits"
}

func refExists(ctx context.Context, gitBin, dir, ref string) bool {
	_, err := runGit(ctx, gitBin, dir, "rev-parse", "--verify", "--quiet", ref)
	return err == nil
}

func isAncestor(ctx context.Context, gitBin, dir, ancestor, descendant string) bool {
	_, err := runGit(ctx, gitBin, dir, "merge-base", "--is-ancestor", ancestor, descendant)
	return err == nil
}

func allPatchMerged(ctx context.Context, gitBin, dir, baseRef, headSHA string) bool {
	out, err := runGit(ctx, gitBin, dir, "cherry", baseRef, headSHA)
	if err != nil {
		return false
	}
	for line := range strings.SplitSeq(strings.TrimSpace(out), "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "+") {
			return false
		}
	}
	return true
}

// RemoveLinkedWorktree safely removes a clean linked worktree via `git -C <mainRepo> worktree remove <wtPath>` (never --force).
func RemoveLinkedWorktree(ctx context.Context, wt WorktreeInfo) error {
	gitBin, err := exec.LookPath("git")
	if err != nil {
		return err
	}
	if !wt.CleanAndMerged() {
		return errors.New("refusing to remove dirty or unmerged worktree: " + wt.Path)
	}
	if wt.Linked && wt.MainRepo != "" {
		if _, err := os.Stat(wt.MainRepo); err == nil {
			if _, err := runGit(ctx, gitBin, wt.MainRepo, "worktree", "remove", wt.Path); err != nil {
				return err
			}
			return nil
		}
	}
	// Clean & pushed standalone clone inside .godbot/work/ or legacy folder: verify once more status is empty before removal.
	statusOut, err := runGit(ctx, gitBin, wt.Path, "status", "--porcelain", "--untracked-files=normal")
	if err != nil || strings.TrimSpace(statusOut) != "" {
		return errors.New("worktree became dirty before removal")
	}
	return os.RemoveAll(wt.Path)
}

// PruneWorktrees runs `git -C <mainRepo> worktree prune` on each affected parent repository.
func PruneWorktrees(ctx context.Context, mainRepos []string) []string {
	gitBin, err := exec.LookPath("git")
	if err != nil {
		return nil
	}
	seen := map[string]bool{}
	var pruned []string
	slices.Sort(mainRepos)
	for _, repo := range mainRepos {
		if repo == "" || seen[repo] {
			continue
		}
		seen[repo] = true
		if info, err := os.Stat(repo); err != nil || !info.IsDir() {
			continue
		}
		if _, err := runGit(ctx, gitBin, repo, "worktree", "prune"); err == nil {
			pruned = append(pruned, repo)
		}
	}
	return pruned
}

func runGit(ctx context.Context, gitBin, cwd string, args ...string) (string, error) {
	cctx, cancel := context.WithTimeout(ctx, gitCmdTimeout)
	defer cancel()
	cmd := exec.CommandContext(cctx, gitBin, args...)
	cmd.Dir = cwd
	cmd.WaitDelay = time.Second
	env := make([]string, 0, 10)
	for _, entry := range os.Environ() {
		k, _, ok := strings.Cut(entry, "=")
		if !ok {
			continue
		}
		if k == "PATH" || k == "HOME" || k == "TMPDIR" || k == "USER" || k == "LOGNAME" {
			env = append(env, entry)
		}
	}
	env = append(env,
		"LANG=C",
		"LC_ALL=C",
		"GIT_TERMINAL_PROMPT=0",
		"GIT_OPTIONAL_LOCKS=0",
	)
	cmd.Env = env
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	err := cmd.Run()
	if err != nil {
		msg := strings.TrimSpace(stderr.String())
		if msg == "" {
			msg = err.Error()
		}
		return stdout.String(), errors.New(msg)
	}
	return stdout.String(), nil
}
