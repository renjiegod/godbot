package workgc

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"math"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
)

// LoadFromDB reads all known workspaces and Work Board card states from Godbot's MainDB (godbot.db).
func LoadFromDB(ctx context.Context, db *sql.DB, defaultWorkspace string) (workspaces []string, cards map[int64]CardInfo, err error) {
	if db == nil {
		return nil, nil, errors.New("database is unavailable")
	}
	wsSeen := map[string]bool{}
	addWS := func(p string) {
		p = strings.TrimSpace(p)
		if p != "" && filepath.IsAbs(p) && !wsSeen[p] {
			wsSeen[p] = true
			workspaces = append(workspaces, p)
		}
	}

	// 1. Read team workspace & saved workspaces from team_fields.
	var teamJSON string
	if scanErr := db.QueryRowContext(ctx, "SELECT value FROM team_fields WHERE name = 'team'").Scan(&teamJSON); scanErr == nil {
		var teamObj map[string]any
		if json.Unmarshal([]byte(teamJSON), &teamObj) == nil {
			addWS(asString(teamObj["workDir"]))
			if list, ok := teamObj["workspaces"].([]any); ok {
				for _, item := range list {
					if m, ok := item.(map[string]any); ok {
						addWS(asString(m["path"]))
					}
				}
			}
		}
	}
	if len(workspaces) == 0 && defaultWorkspace != "" {
		addWS(defaultWorkspace)
	}

	// 2. Read Bot and Room custom workDirs from entities.
	if rows, qErr := db.QueryContext(ctx, "SELECT kind, data FROM entities WHERE kind IN ('bots', 'rooms')"); qErr == nil {
		for rows.Next() {
			var kind, raw string
			if rows.Scan(&kind, &raw) != nil {
				continue
			}
			var ent map[string]any
			if json.Unmarshal([]byte(raw), &ent) != nil {
				continue
			}
			addWS(asString(ent["workDir"]))
			if kind == "rooms" {
				if memberDirs, ok := ent["memberDirs"].(map[string]any); ok {
					for _, dir := range memberDirs {
						addWS(asString(dir))
					}
				}
			}
		}
		rows.Close()
	}

	// 3. Collect active executions recorded in SQLite tables.
	activeNumbers := map[int64]bool{}
	for _, query := range []string{
		"SELECT DISTINCT number FROM board_work_turns WHERE status IN ('running','background')",
		"SELECT DISTINCT number FROM board_work_outbox WHERE state IN ('queued','sending')",
		"SELECT DISTINCT number FROM cluster_jobs WHERE state IN ('queued','claimed','running')",
		"SELECT DISTINCT number FROM cluster_bot_runs WHERE state = 'running'",
	} {
		if rows, qErr := db.QueryContext(ctx, query); qErr == nil {
			for rows.Next() {
				var n int64
				if rows.Scan(&n) == nil && n > 0 {
					activeNumbers[n] = true
				}
			}
			rows.Close()
		}
	}

	// 4. Preload assigned tasks (`records` collection='tasks') for kind='task' cards.
	tasksByID := map[string]map[string]any{}
	if rows, qErr := db.QueryContext(ctx, "SELECT id, data FROM records WHERE collection = 'tasks'"); qErr == nil {
		for rows.Next() {
			var id, raw string
			if rows.Scan(&id, &raw) == nil {
				var obj map[string]any
				if json.Unmarshal([]byte(raw), &obj) == nil && obj != nil {
					tasksByID[id] = obj
				}
			}
		}
		rows.Close()
	}

	// 5. Load all board_cards.
	cards = map[int64]CardInfo{}
	rows, err := db.QueryContext(ctx, "SELECT number, kind, source_id, meta, COALESCE(summary, '') FROM board_cards")
	if err != nil {
		return workspaces, nil, err
	}
	defer rows.Close()
	for rows.Next() {
		var number int64
		var kind, sourceID, metaRaw, summaryRaw string
		if err := rows.Scan(&number, &kind, &sourceID, &metaRaw, &summaryRaw); err != nil {
			return workspaces, nil, err
		}
		var meta, summary map[string]any
		_ = json.Unmarshal([]byte(metaRaw), &meta)
		if summaryRaw != "" {
			_ = json.Unmarshal([]byte(summaryRaw), &summary)
		}
		info := DecodeCardRow(number, kind, sourceID, meta, summary, tasksByID[sourceID], activeNumbers[number])
		for _, ws := range info.WorkspaceDirs {
			addWS(ws)
		}
		cards[number] = info
	}
	if err := rows.Err(); err != nil {
		return workspaces, nil, err
	}
	return workspaces, cards, nil
}

// DecodeCardRow converts one board_cards row into CardInfo.
func DecodeCardRow(number int64, kind, sourceID string, meta, summary, task map[string]any, dbActive bool) CardInfo {
	c := CardInfo{
		Number:          number,
		ID:              FormatCardID(number),
		Kind:            kind,
		ActiveExecution: dbActive,
	}
	work, _ := meta["work"].(map[string]any)
	c.Title = firstNonEmpty(asString(meta["title"]), asString(summary["title"]))
	if c.Title == "" && task != nil {
		c.Title = asString(task["title"])
	}

	// Updated timestamp (ms).
	for _, v := range []any{meta["updated"], summary["updated"]} {
		if ts := asInt64(v); ts > c.UpdatedAt {
			c.UpdatedAt = ts
		}
	}
	if work != nil {
		if ts := asInt64(work["updatedAt"]); ts > c.UpdatedAt {
			c.UpdatedAt = ts
		}
		if work["terminal"] != nil {
			c.ActiveExecution = true
		}
	}
	if task != nil {
		if ts := asInt64(task["updatedAt"]); ts > c.UpdatedAt {
			c.UpdatedAt = ts
		}
	}

	// Parent relationship (planning meta.parent can be "GB-12" or integer; meta.work.parent is integer).
	c.Parent = parseParentRef(meta["parent"])
	if c.Parent == 0 && work != nil {
		c.Parent = parseParentRef(work["parent"])
	}

	// Workspace dirs and explicitly registered external worktree paths.
	c.WorkspaceDirs = uniqueStrings(append(asStrings(meta["workspaceDirs"]), asStrings(workField(work, "workspaceDirs"))...))
	c.RegisteredPaths = uniqueStrings(append(asStrings(meta["worktreePaths"]), asStrings(workField(work, "worktreePaths"))...))

	// Determine state and strictly-terminal flag (NEVER true for "review"!).
	switch kind {
	case "work":
		state := ""
		if work != nil {
			state = asString(work["state"])
		}
		if state == "" {
			state = asString(summary["lifecycleState"])
		}
		c.State = state
		c.Terminal = state == "done" || state == "cancelled"
	case "task":
		status := ""
		if task != nil {
			status = asString(task["status"])
		}
		phase := asString(summary["phase"])
		c.State = firstNonEmpty(status, phase)
		c.Terminal = slices.Contains([]string{"completed", "done", "cancelled", "canceled", "skipped"}, status) ||
			(status == "" && (phase == "done" || phase == "history"))
	case "draft":
		phase := firstNonEmpty(asString(meta["statusPhase"]), asString(summary["phase"]))
		c.State = firstNonEmpty(asString(meta["statusId"]), phase)
		if meta["dispatchPending"] != nil {
			c.ActiveExecution = true
		}
		c.Terminal = (phase == "done" || phase == "history") && meta["dispatchPending"] == nil
	default:
		phase := asString(summary["phase"])
		c.State = firstNonEmpty(asString(summary["lifecycleState"]), phase)
		c.Terminal = phase == "done" || phase == "history"
	}
	if yesBool(meta["archived"]) && !c.ActiveExecution && c.State != "running" && c.State != "review" {
		// Archived terminal/draft cards remain terminal; active/review cards still keep their state check.
		if c.State == "" {
			c.State = "archived"
			c.Terminal = true
		}
	}
	return c
}

// RegisterPathsInDB records validated external worktree paths in board_cards.meta for offline CLI `godbot worktree register`.
func RegisterPathsInDB(ctx context.Context, db *sql.DB, cardID, baseCwd string, rawPaths, protectedRoots []string) ([]string, error) {
	n := ParseCardNumber(strings.ToUpper(strings.TrimSpace(cardID)))
	if n <= 0 {
		return nil, errors.New("invalid work item ID: " + cardID)
	}
	if len(rawPaths) == 0 {
		return nil, errors.New("at least one worktree path is required")
	}
	var validated []string
	for _, p := range rawPaths {
		v, err := ValidateRegisteredPath(baseCwd, p, protectedRoots)
		if err != nil {
			return nil, err
		}
		if !slices.Contains(validated, v) {
			validated = append(validated, v)
		}
	}
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer func() { _ = tx.Rollback() }()
	var kind, metaRaw string
	err = tx.QueryRowContext(ctx, "SELECT kind, meta FROM board_cards WHERE number = ?", n).Scan(&kind, &metaRaw)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, errors.New("unknown work item " + FormatCardID(n))
	}
	if err != nil {
		return nil, err
	}
	meta := map[string]any{}
	_ = json.Unmarshal([]byte(metaRaw), &meta)
	merged := MergeWorktreePathsInMeta(meta, kind, validated)
	encoded, err := json.Marshal(meta)
	if err != nil {
		return nil, err
	}
	if _, err := tx.ExecContext(ctx, "UPDATE board_cards SET meta = ? WHERE number = ?", string(encoded), n); err != nil {
		return nil, err
	}
	if err := tx.Commit(); err != nil {
		return nil, err
	}
	return merged, nil
}

// MergeWorktreePathsInMeta merges new validated paths into meta (under meta.work.worktreePaths for work cards, and meta.worktreePaths otherwise).
func MergeWorktreePathsInMeta(meta map[string]any, kind string, paths []string) []string {
	work, _ := meta["work"].(map[string]any)
	existing := uniqueStrings(append(asStrings(meta["worktreePaths"]), asStrings(workField(work, "worktreePaths"))...))
	for _, p := range paths {
		if p != "" && !slices.Contains(existing, p) {
			existing = append(existing, p)
		}
	}
	rawList := make([]any, len(existing))
	for i, p := range existing {
		rawList[i] = p
	}
	if work != nil {
		work["worktreePaths"] = rawList
		delete(meta, "worktreePaths")
	} else {
		meta["worktreePaths"] = rawList
	}
	return existing
}

// MergeWorkspaceDirInMeta records a workspace directory on a card's meta so GC always finds its .godbot/work/GB-<n> folder.
func MergeWorkspaceDirInMeta(meta map[string]any, workspaceDir string) bool {
	workspaceDir = strings.TrimSpace(workspaceDir)
	if workspaceDir == "" || !filepath.IsAbs(workspaceDir) {
		return false
	}
	clean := filepath.Clean(workspaceDir)
	work, _ := meta["work"].(map[string]any)
	existing := uniqueStrings(append(asStrings(meta["workspaceDirs"]), asStrings(workField(work, "workspaceDirs"))...))
	if slices.Contains(existing, clean) {
		return false
	}
	existing = append(existing, clean)
	rawList := make([]any, len(existing))
	for i, p := range existing {
		rawList[i] = p
	}
	if work != nil {
		work["workspaceDirs"] = rawList
		delete(meta, "workspaceDirs")
	} else {
		meta["workspaceDirs"] = rawList
	}
	return true
}

func workField(work map[string]any, key string) any {
	if work == nil {
		return nil
	}
	return work[key]
}

func parseParentRef(v any) int64 {
	if n := asInt64(v); n > 0 {
		return n
	}
	if s := asString(v); s != "" {
		if n := ParseCardNumber(strings.ToUpper(s)); n > 0 {
			return n
		}
		if n, err := strconv.ParseInt(s, 10, 64); err == nil && n > 0 {
			return n
		}
	}
	return 0
}

func asString(v any) string {
	s, _ := v.(string)
	return strings.TrimSpace(s)
}

func asInt64(v any) int64 {
	switch n := v.(type) {
	case int64:
		return n
	case int:
		return int64(n)
	case float64:
		if !math.IsNaN(n) && !math.IsInf(n, 0) {
			return int64(n)
		}
	case json.Number:
		if i, err := n.Int64(); err == nil {
			return i
		}
	}
	return 0
}

func asStrings(v any) []string {
	switch list := v.(type) {
	case []string:
		return slices.Clone(list)
	case []any:
		var out []string
		for _, item := range list {
			if s := asString(item); s != "" {
				out = append(out, s)
			}
		}
		return out
	}
	return nil
}

func uniqueStrings(in []string) []string {
	var out []string
	for _, s := range in {
		if s != "" && !slices.Contains(out, s) {
			out = append(out, s)
		}
	}
	return out
}

func yesBool(v any) bool {
	b, _ := v.(bool)
	return b
}
