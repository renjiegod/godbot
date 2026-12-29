package workgc

import (
	"context"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"strings"
	"time"
)

// DefaultRetention is the default reopen grace period after a work item enters done/cancelled (24h).
const DefaultRetention = 24 * time.Hour

// Candidate status constants.
const (
	StatusReclaimable = "reclaimable"
	StatusCleaned     = "cleaned"
	StatusPartial     = "partial"
	StatusQuarantined = "quarantined"
	StatusCooling     = "cooling"
	StatusOccupied    = "occupied"
	StatusActive      = "active"
	StatusUnknown     = "unknown"
)

// Candidate source constants.
const (
	SourceManaged    = "managed"
	SourceRegistered = "registered"
	SourceLegacy     = "legacy"
)

// CardInfo holds the Work Board lifecycle metadata of one GB-<n> card for Gate 1 verification.
type CardInfo struct {
	Number          int64
	ID              string
	Title           string
	Kind            string
	State           string
	Terminal        bool
	UpdatedAt       int64 // epoch milliseconds
	Parent          int64
	ActiveExecution bool
	WorkspaceDirs   []string
	RegisteredPaths []string
}

// Options configures a Work-GC scan or cleanup pass.
type Options struct {
	Workspaces     []string
	ProtectedRoots []string
	Cards          map[int64]CardInfo
	BoardLoaded    bool
	OccupiedPaths  []string
	Now            time.Time
	Retention      time.Duration
	RetentionSet   bool
	MatchLegacy    bool
	Apply          bool
	OnlyIDs        []string
}

// Candidate is one inspected per-card directory and its 4-gate safety classification.
type Candidate struct {
	CardNumber          int64          `json:"-"`
	CardID              string         `json:"cardId"`
	Title               string         `json:"title,omitempty"`
	CardState           string         `json:"cardState,omitempty"`
	Path                string         `json:"path"`
	Workspace           string         `json:"workspace,omitempty"`
	Source              string         `json:"source"`
	Status              string         `json:"status"`
	Reason              string         `json:"reason,omitempty"`
	Bytes               int64          `json:"bytes"`
	ReclaimedBytes      int64          `json:"reclaimedBytes,omitempty"`
	RemainingCooldownMs int64          `json:"remainingCooldownMs,omitempty"`
	HasScratch          bool           `json:"hasScratch,omitempty"`
	ScratchBytes        int64          `json:"scratchBytes,omitempty"`
	Worktrees           []WorktreeInfo `json:"worktrees,omitempty"`
}

// Summary aggregates counts and disk usage across all inspected candidates.
type Summary struct {
	TotalCount       int      `json:"totalCount"`
	TotalBytes       int64    `json:"totalBytes"`
	ReclaimableCount int      `json:"reclaimableCount"`
	ReclaimableBytes int64    `json:"reclaimableBytes"`
	CoolingCount     int      `json:"coolingCount"`
	CoolingBytes     int64    `json:"coolingBytes"`
	QuarantinedCount int      `json:"quarantinedCount"`
	QuarantinedBytes int64    `json:"quarantinedBytes"`
	ActiveCount      int      `json:"activeCount"`
	ActiveBytes      int64    `json:"activeBytes"`
	OccupiedCount    int      `json:"occupiedCount"`
	OccupiedBytes    int64    `json:"occupiedBytes"`
	UnknownCount     int      `json:"unknownCount"`
	UnknownBytes     int64    `json:"unknownBytes"`
	CleanedCount     int      `json:"cleanedCount"`
	ReclaimedBytes   int64    `json:"reclaimedBytes"`
	PrunedRepos      []string `json:"prunedRepos,omitempty"`
}

// Report is the result of a Work-GC dry-run or apply pass.
type Report struct {
	Mode           string      `json:"mode"`
	MatchLegacy    bool        `json:"matchLegacy"`
	RetentionHours float64     `json:"retentionHours"`
	Workspaces     []string    `json:"workspaces"`
	Summary        Summary     `json:"summary"`
	Items          []Candidate `json:"items"`
}

type discoveredTarget struct {
	number    int64
	cardID    string
	path      string
	workspace string
	source    string
}

// Run inspects managed (.godbot/work/GB-<n>), registered (meta.work.worktreePaths),
// and optional legacy (gb<n>*) directories, evaluates all 4 safety gates, and optionally applies safe cleanup.
func Run(ctx context.Context, opts Options) (Report, error) {
	now := opts.Now
	if now.IsZero() {
		now = time.Now()
	}
	retention := opts.Retention
	if !opts.RetentionSet && retention == 0 {
		retention = DefaultRetention
	}
	if retention < 0 {
		retention = 0
	}
	mode := "dry-run"
	if opts.Apply {
		mode = "apply"
	}

	onlySet := map[int64]bool{}
	for _, raw := range opts.OnlyIDs {
		if n := ParseCardNumber(strings.ToUpper(strings.TrimSpace(raw))); n > 0 {
			onlySet[n] = true
		}
	}

	workspaces := normalizeDirs(opts.Workspaces)
	cardWorkspaces := map[string]bool{}
	for _, ws := range workspaces {
		cardWorkspaces[ws] = true
	}
	for _, card := range opts.Cards {
		for _, ws := range normalizeDirs(card.WorkspaceDirs) {
			if !cardWorkspaces[ws] {
				cardWorkspaces[ws] = true
				workspaces = append(workspaces, ws)
			}
		}
	}
	slices.Sort(workspaces)

	targets := collectTargets(workspaces, opts.Cards, opts.ProtectedRoots, opts.MatchLegacy, onlySet)
	childrenMap := buildChildrenMap(opts.Cards)
	occupied := CaptureOccupied(ctx, opts.OccupiedPaths)

	report := Report{
		Mode:           mode,
		MatchLegacy:    opts.MatchLegacy,
		RetentionHours: retention.Hours(),
		Workspaces:     workspaces,
		Items:          make([]Candidate, 0, len(targets)),
	}

	var reposToPrune []string

	for _, target := range targets {
		if err := ctx.Err(); err != nil {
			return report, err
		}
		item := evaluateTarget(ctx, target, opts, childrenMap, occupied, now, retention)
		if opts.Apply && item.Status == StatusReclaimable {
			applyCleanup(ctx, &item, &reposToPrune)
		} else if opts.Apply && item.Status == StatusQuarantined && item.Source == SourceManaged && item.HasScratch {
			// Requirement 3.4: pure scratch/ non-git temporary directory can still be safely reclaimed
			// when the card is terminal, past cooldown, and unoccupied, while preserving the quarantined worktree!
			reclaimManagedScratchOnly(ctx, &item, occupied)
		}
		accumulateSummary(&report.Summary, item)
		report.Items = append(report.Items, item)
	}

	if opts.Apply && len(reposToPrune) > 0 {
		report.Summary.PrunedRepos = PruneWorktrees(ctx, reposToPrune)
	}
	return report, nil
}

func normalizeDirs(raw []string) []string {
	seen := map[string]bool{}
	var out []string
	for _, dir := range raw {
		dir = strings.TrimSpace(dir)
		if dir == "" || !filepath.IsAbs(dir) {
			continue
		}
		canon := filepath.Clean(dir)
		if resolved, err := ResolveCanonical(dir); err == nil {
			canon = resolved
		}
		if info, err := os.Stat(canon); err != nil || !info.IsDir() {
			continue
		}
		if !seen[canon] {
			seen[canon] = true
			out = append(out, canon)
		}
	}
	return out
}

func collectTargets(workspaces []string, cards map[int64]CardInfo, protectedRoots []string, matchLegacy bool, onlySet map[int64]bool) []discoveredTarget {
	seenPaths := map[string]bool{}
	var out []discoveredTarget
	add := func(t discoveredTarget) {
		if len(onlySet) > 0 && !onlySet[t.number] {
			return
		}
		canon := filepath.Clean(t.path)
		if resolved, err := ResolveCanonical(t.path); err == nil {
			canon = resolved
		}
		if seenPaths[canon] {
			return
		}
		info, err := os.Lstat(canon)
		if err != nil || !info.IsDir() || info.Mode()&os.ModeSymlink != 0 {
			return
		}
		t.path = canon
		seenPaths[canon] = true
		out = append(out, t)
	}

	// 1. Standard managed directories: <workspace>/.godbot/work/GB-<n>
	for _, ws := range workspaces {
		workBase := filepath.Join(ws, WorkDirParent, "work")
		entries, err := os.ReadDir(workBase)
		if err != nil {
			continue
		}
		for _, entry := range entries {
			if !entry.IsDir() {
				continue
			}
			n := ParseCardNumber(entry.Name())
			if n <= 0 {
				continue
			}
			add(discoveredTarget{
				number:    n,
				cardID:    FormatCardID(n),
				path:      filepath.Join(workBase, entry.Name()),
				workspace: ws,
				source:    SourceManaged,
			})
		}
	}

	// 2. Explicitly registered external worktree paths on cards: meta.work.worktreePaths
	protected := append(slices.Clone(protectedRoots), workspaces...)
	cardNums := make([]int64, 0, len(cards))
	for n := range cards {
		cardNums = append(cardNums, n)
	}
	slices.Sort(cardNums)
	for _, n := range cardNums {
		card := cards[n]
		for _, rawPath := range card.RegisteredPaths {
			validated, err := ValidateRegisteredPath("", rawPath, protected)
			if err != nil {
				continue
			}
			add(discoveredTarget{
				number: n,
				cardID: FormatCardID(n),
				path:   validated,
				source: SourceRegistered,
			})
		}
	}

	// 3. Optional legacy top-level directories: <workspace>/gb<n>*
	if matchLegacy {
		for _, ws := range workspaces {
			entries, err := os.ReadDir(ws)
			if err != nil {
				continue
			}
			for _, entry := range entries {
				if !entry.IsDir() {
					continue
				}
				id, n, ok := MatchLegacyDir(entry.Name())
				if !ok {
					continue
				}
				candidatePath := filepath.Join(ws, entry.Name())
				// Skip if a legacy-named folder happens to be one of the configured workspaces itself.
				if slices.Contains(workspaces, candidatePath) {
					continue
				}
				add(discoveredTarget{
					number:    n,
					cardID:    id,
					path:      candidatePath,
					workspace: ws,
					source:    SourceLegacy,
				})
			}
		}
	}

	sort.Slice(out, func(i, j int) bool {
		if out[i].number != out[j].number {
			return out[i].number < out[j].number
		}
		return out[i].path < out[j].path
	})
	return out
}

func buildChildrenMap(cards map[int64]CardInfo) map[int64][]int64 {
	children := map[int64][]int64{}
	for n, c := range cards {
		if c.Parent > 0 && c.Parent != n {
			children[c.Parent] = append(children[c.Parent], n)
		}
	}
	for p := range children {
		slices.Sort(children[p])
	}
	return children
}

// familyGate checks that the card AND its entire parent/child connected family are terminal and idle.
func familyGate(number int64, cards map[int64]CardInfo, children map[int64][]int64) (ok bool, latestUpdated int64, blocker string) {
	card, exists := cards[number]
	if !exists {
		return false, 0, ""
	}
	// Walk up to root ancestor.
	root := number
	visitedUp := map[int64]bool{root: true}
	for {
		cur, ok := cards[root]
		if !ok || cur.Parent <= 0 || visitedUp[cur.Parent] {
			break
		}
		if _, parentExists := cards[cur.Parent]; !parentExists {
			return false, 0, FormatCardID(cur.Parent) + " (parent card missing)"
		}
		visitedUp[cur.Parent] = true
		root = cur.Parent
	}

	// BFS down all descendants from root.
	queue := []int64{root}
	visited := map[int64]bool{root: true}
	latest := card.UpdatedAt
	for len(queue) > 0 {
		currID := queue[0]
		queue = queue[1:]
		c, ok := cards[currID]
		if !ok {
			return false, 0, FormatCardID(currID) + " (missing)"
		}
		if c.UpdatedAt > latest {
			latest = c.UpdatedAt
		}
		if c.ActiveExecution {
			return false, latest, c.ID + " has an active turn or queued delivery"
		}
		if !c.Terminal {
			state := c.State
			if state == "" {
				state = "in-progress"
			}
			if currID == number {
				return false, latest, "card state is " + state
			}
			return false, latest, "related card " + c.ID + " is in state " + state
		}
		for _, child := range children[currID] {
			if !visited[child] {
				visited[child] = true
				queue = append(queue, child)
			}
		}
	}
	return true, latest, ""
}

func evaluateTarget(ctx context.Context, target discoveredTarget, opts Options, children map[int64][]int64, occupied OccupiedSnapshot, now time.Time, retention time.Duration) Candidate {
	c := Candidate{
		CardNumber: target.number,
		CardID:     target.cardID,
		Path:       target.path,
		Workspace:  target.workspace,
		Source:     target.source,
		Bytes:      dirBytes(target.path),
	}
	scratchPath := filepath.Join(target.path, ScratchDirName)
	if target.source == SourceManaged {
		if st, err := os.Lstat(scratchPath); err == nil && st.IsDir() {
			c.HasScratch = true
			c.ScratchBytes = dirBytes(scratchPath)
		}
	}

	// Always discover worktrees so UI and dry-run show visibility into what sits inside each folder.
	wts, _ := DiscoverWorktrees(ctx, target.path)
	c.Worktrees = wts

	// Gate 1: Work Board terminal state & family check.
	if !opts.BoardLoaded {
		c.Status = StatusUnknown
		c.Reason = "work board state unavailable"
		return c
	}
	card, exists := opts.Cards[target.number]
	if !exists {
		c.Status = StatusUnknown
		c.Reason = "work item not found on this host's work board"
		return c
	}
	c.Title = card.Title
	c.CardState = card.State

	settled, latestUpdated, blocker := familyGate(target.number, opts.Cards, children)
	if !settled {
		c.Status = StatusActive
		c.Reason = blocker
		return c
	}

	// Gate 2: Process & session occupancy check.
	if activePath, busy := occupied.Overlaps(target.path); busy {
		c.Status = StatusOccupied
		c.Reason = "directory is currently in use (" + activePath + ")"
		return c
	}

	// Cooldown / grace period check (before destructive removal, after confirming terminal & idle).
	if retention > 0 && latestUpdated > 0 {
		elapsed := now.Sub(time.UnixMilli(latestUpdated))
		if elapsed < retention {
			remaining := retention - elapsed
			c.RemainingCooldownMs = remaining.Milliseconds()
			// Note: even during cooldown, if a worktree is dirty/unmerged we still surface that detail in Worktrees,
			// while keeping status = cooling so automatic GC waits out the reopen window.
			c.Status = StatusCooling
			c.Reason = "within reopen retention window"
			return c
		}
	}

	// Gate 3 & Gate 4: Git cleanliness & baseline merge verification; quarantine dirty/unmerged worktrees.
	var dirtyReasons []string
	for _, wt := range wts {
		if wt.CleanAndMerged() {
			continue
		}
		rel := filepath.Base(wt.Path)
		if r, err := filepath.Rel(target.path, wt.Path); err == nil && r != "." {
			rel = r
		}
		switch {
		case wt.Broken:
			dirtyReasons = append(dirtyReasons, rel+": "+firstNonEmpty(wt.UnmergedReason, "broken git metadata"))
		case wt.Dirty && wt.Unmerged:
			dirtyReasons = append(dirtyReasons, rel+": uncommitted changes and "+wt.UnmergedReason)
		case wt.Dirty:
			dirtyReasons = append(dirtyReasons, rel+": uncommitted or untracked changes")
		case wt.Unmerged:
			dirtyReasons = append(dirtyReasons, rel+": "+wt.UnmergedReason)
		}
	}
	if len(dirtyReasons) > 0 {
		c.Status = StatusQuarantined
		c.Reason = strings.Join(dirtyReasons, "; ")
		return c
	}

	c.Status = StatusReclaimable
	return c
}

func applyCleanup(ctx context.Context, item *Candidate, reposToPrune *[]string) {
	beforeBytes := item.Bytes
	for _, wt := range item.Worktrees {
		if err := RemoveLinkedWorktree(ctx, wt); err != nil {
			item.Status = StatusQuarantined
			item.Reason = "git worktree remove refused: " + err.Error()
			item.ReclaimedBytes = max(0, beforeBytes-dirBytes(item.Path))
			return
		}
		if wt.Linked && wt.MainRepo != "" {
			*reposToPrune = append(*reposToPrune, wt.MainRepo)
		}
	}

	// Re-check that no nested .git marker remains inside item.Path before deleting non-git files/scratch.
	remaining, _ := DiscoverWorktrees(ctx, item.Path)
	if len(remaining) > 0 {
		item.Status = StatusQuarantined
		item.Reason = "nested git repository remained after worktree removal"
		item.ReclaimedBytes = max(0, beforeBytes-dirBytes(item.Path))
		return
	}

	if err := os.RemoveAll(item.Path); err != nil && !errors.Is(err, os.ErrNotExist) {
		item.Status = StatusQuarantined
		item.Reason = "remove directory failed: " + err.Error()
		item.ReclaimedBytes = max(0, beforeBytes-dirBytes(item.Path))
		return
	}
	// Best-effort tidy of empty .godbot/work container when last item is cleaned.
	if item.Source == SourceManaged {
		workContainer := filepath.Dir(item.Path)
		_ = os.Remove(workContainer)
		_ = os.Remove(filepath.Dir(workContainer))
	}
	item.Status = StatusCleaned
	item.ReclaimedBytes = beforeBytes
}

func reclaimManagedScratchOnly(ctx context.Context, item *Candidate, occupied OccupiedSnapshot) {
	scratchPath := filepath.Join(item.Path, ScratchDirName)
	if _, busy := occupied.Overlaps(scratchPath); busy {
		return
	}
	// Never remove scratch/ if someone accidentally placed a git worktree inside scratch/.
	if nested, _ := DiscoverWorktrees(ctx, scratchPath); len(nested) > 0 {
		return
	}
	// Also remove any clean sibling worktrees? Wait: cleaning clean sibling worktrees + scratch while keeping only the dirty worktree
	// frees maximum space safely! Let's check: scratch removal alone is 100% safe and predictable.
	scratchSize := dirBytes(scratchPath)
	if err := os.RemoveAll(scratchPath); err == nil {
		item.HasScratch = false
		item.ScratchBytes = 0
		item.ReclaimedBytes += scratchSize
		item.Bytes = max(0, item.Bytes-scratchSize)
	}
}

func accumulateSummary(s *Summary, item Candidate) {
	s.TotalCount++
	s.TotalBytes += item.Bytes
	switch item.Status {
	case StatusReclaimable:
		s.ReclaimableCount++
		s.ReclaimableBytes += item.Bytes
	case StatusCleaned:
		s.CleanedCount++
		s.ReclaimedBytes += item.ReclaimedBytes
		s.TotalBytes = max(0, s.TotalBytes-item.ReclaimedBytes)
	case StatusPartial:
		s.QuarantinedCount++
		s.QuarantinedBytes += item.Bytes
		s.ReclaimedBytes += item.ReclaimedBytes
	case StatusQuarantined:
		s.QuarantinedCount++
		s.QuarantinedBytes += item.Bytes
		s.ReclaimedBytes += item.ReclaimedBytes
	case StatusCooling:
		s.CoolingCount++
		s.CoolingBytes += item.Bytes
	case StatusOccupied:
		s.OccupiedCount++
		s.OccupiedBytes += item.Bytes
	case StatusActive:
		s.ActiveCount++
		s.ActiveBytes += item.Bytes
	default:
		s.UnknownCount++
		s.UnknownBytes += item.Bytes
	}
}

func dirBytes(root string) int64 {
	var total int64
	_ = filepath.WalkDir(root, func(_ string, d fs.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if d.Type().IsRegular() {
			if info, statErr := d.Info(); statErr == nil {
				total += info.Size()
			}
		}
		return nil
	})
	return total
}

func firstNonEmpty(a, b string) string {
	if a != "" {
		return a
	}
	return b
}
