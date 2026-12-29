package workgc

import (
	"errors"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
)

const (
	// WorkDirParent is the hidden directory inside a workspace that holds per-card folders.
	WorkDirParent = ".godbot"
	// WorkDirSubpath is the relative path from a workspace root to per-card isolated directories.
	WorkDirSubpath = ".godbot/work"
	// ScratchDirName is the ephemeral script/log subdirectory inside a card's workRoot.
	ScratchDirName = "scratch"
)

var (
	// CardIDPattern matches canonical Work Board card IDs (GB-1 .. GB-999999999999999).
	CardIDPattern = regexp.MustCompile(`^GB-([1-9][0-9]{0,14})$`)
	// LegacyDirPattern matches legacy top-level per-card directories such as gb133, gb488-controller, gb-502_fix.
	LegacyDirPattern = regexp.MustCompile(`(?i)^gb-?([1-9][0-9]{0,14})(?:$|[-_.].*)`)
)

// FormatCardID returns GB-<n> for a positive card number.
func FormatCardID(number int64) string {
	if number <= 0 {
		return ""
	}
	return "GB-" + strconv.FormatInt(number, 10)
}

// ParseCardNumber extracts the positive card number from GB-<n>, or 0 if invalid.
func ParseCardNumber(cardID string) int64 {
	m := CardIDPattern.FindStringSubmatch(strings.TrimSpace(cardID))
	if m == nil {
		return 0
	}
	n, err := strconv.ParseInt(m[1], 10, 64)
	if err != nil || n <= 0 {
		return 0
	}
	return n
}

// MatchLegacyDir extracts a canonical GB-<n> ID and number from a legacy top-level folder name.
func MatchLegacyDir(dirName string) (string, int64, bool) {
	m := LegacyDirPattern.FindStringSubmatch(strings.TrimSpace(dirName))
	if m == nil {
		return "", 0, false
	}
	n, err := strconv.ParseInt(m[1], 10, 64)
	if err != nil || n <= 0 {
		return "", 0, false
	}
	return FormatCardID(n), n, true
}

// Paths computes the deterministic on-demand workRoot and scratchDir for a card inside workspaceDir.
// It never creates directories on disk.
func Paths(workspaceDir, cardID string) (workRoot, scratchDir string) {
	workspaceDir = strings.TrimSpace(workspaceDir)
	if workspaceDir == "" || !filepath.IsAbs(workspaceDir) || ParseCardNumber(cardID) == 0 {
		return "", ""
	}
	clean := filepath.Clean(workspaceDir)
	if filepath.Dir(clean) == clean {
		return "", ""
	}
	workRoot = filepath.Join(clean, WorkDirParent, "work", cardID)
	scratchDir = filepath.Join(workRoot, ScratchDirName)
	return workRoot, scratchDir
}

// ResolveCanonical resolves symlinks along the deepest existing prefix of path.
func ResolveCanonical(path string) (string, error) {
	if path == "" || !filepath.IsAbs(path) {
		return "", errors.New("path must be absolute")
	}
	cleaned := filepath.Clean(path)
	for at := cleaned; ; at = filepath.Dir(at) {
		if _, err := os.Lstat(at); err == nil {
			root, err := filepath.EvalSymlinks(at)
			if err != nil {
				return "", err
			}
			if at == cleaned {
				return filepath.Clean(root), nil
			}
			rel, err := filepath.Rel(at, cleaned)
			if err != nil {
				return "", err
			}
			return filepath.Clean(filepath.Join(root, rel)), nil
		} else if !errors.Is(err, os.ErrNotExist) || filepath.Dir(at) == at {
			return "", err
		}
	}
}

// PathWithin reports whether child is equal to root or strictly inside root.
func PathWithin(child, root string) bool {
	if child == "" || root == "" {
		return false
	}
	rel, err := filepath.Rel(filepath.Clean(root), filepath.Clean(child))
	if err != nil {
		return false
	}
	return rel == "." || filepath.IsLocal(rel)
}

// ValidateRegisteredPath validates and normalizes an explicitly registered worktree or temp folder path.
// It rejects workspace roots themselves, host data roots, filesystem roots, and primary non-worktree git repositories.
func ValidateRegisteredPath(baseCwd, rawPath string, protectedRoots []string) (string, error) {
	trimmed := strings.TrimSpace(rawPath)
	if trimmed == "" {
		return "", errors.New("worktree path cannot be empty")
	}
	candidate := trimmed
	if !filepath.IsAbs(candidate) {
		if baseCwd == "" || !filepath.IsAbs(baseCwd) {
			return "", errors.New("worktree path must be absolute")
		}
		candidate = filepath.Join(baseCwd, candidate)
	}
	resolved, err := ResolveCanonical(candidate)
	if err != nil {
		return "", err
	}
	if filepath.Dir(resolved) == resolved {
		return "", errors.New("cannot register filesystem root")
	}
	allProtected := make([]string, 0, len(protectedRoots)+1)
	if baseCwd != "" && filepath.IsAbs(baseCwd) {
		if canonBase, err := ResolveCanonical(baseCwd); err == nil {
			allProtected = append(allProtected, canonBase)
		} else {
			allProtected = append(allProtected, filepath.Clean(baseCwd))
		}
	}
	for _, root := range protectedRoots {
		if root == "" || !filepath.IsAbs(root) {
			continue
		}
		if canon, err := ResolveCanonical(root); err == nil {
			allProtected = append(allProtected, canon)
		} else {
			allProtected = append(allProtected, filepath.Clean(root))
		}
	}
	for _, prot := range allProtected {
		// Reject registering a protected root itself or an ancestor that contains a protected root.
		if resolved == prot || PathWithin(prot, resolved) {
			return "", errors.New("cannot register a workspace root or host data directory: " + rawPath)
		}
	}
	// If the path already exists and contains a .git directory (primary repo rather than linked worktree file),
	// refuse unless it lives under a dedicated .godbot/work/ or .worktrees/ container.
	if info, err := os.Lstat(filepath.Join(resolved, ".git")); err == nil && info.IsDir() {
		slashed := filepath.ToSlash(resolved)
		if !strings.Contains(slashed, "/.godbot/work/") && !strings.Contains(slashed, "/.worktrees/") {
			return "", errors.New("cannot register a primary git repository checkout; use a linked git worktree or .godbot/work/GB-<n>/")
		}
	}
	return resolved, nil
}
