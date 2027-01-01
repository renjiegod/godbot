package host

import (
	"context"
	"path/filepath"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/workgc"
)

const autoWorkGCInterval = 30 * time.Minute

func (env *boardEnv) placeFolder(place agent.Place) string {
	if env == nil {
		return ""
	}
	if place.RoomID != "" {
		if room := env.rooms[place.RoomID]; room != nil {
			if dir := str(room["workDir"]); dir != "" {
				return dir
			}
			if picked, ok := obj(room["memberDirs"])[place.BotID]; place.BotID != "" && ok {
				return firstString(picked, env.teamWorkDir)
			}
		}
	}
	if place.BotID != "" {
		if bot := env.bots[place.BotID]; bot != nil {
			if dir := str(bot["workDir"]); dir != "" {
				return dir
			}
		}
	}
	return env.teamWorkDir
}

func (env *boardEnv) cwdOfSession(sessionID string) string {
	if env == nil || sessionID == "" {
		return ""
	}
	if place, ok := env.places[sessionID]; ok {
		return env.placeFolder(place)
	}
	if place, ok := env.past[sessionID]; ok {
		return env.placeFolder(place)
	}
	return env.teamWorkDir
}

func (env *boardEnv) cwdForTarget(botID, roomID, sessionID string) string {
	if sessionID != "" {
		if dir := env.cwdOfSession(sessionID); dir != "" {
			return dir
		}
	}
	return env.placeFolder(agent.Place{BotID: botID, RoomID: roomID})
}

func attachWorkPaths(out object, cwd string, number int64, meta object) {
	if out == nil || number <= 0 {
		return
	}
	id := cardID(number)
	if workRoot, scratchDir := workgc.Paths(cwd, id); workRoot != "" {
		out["workRoot"] = workRoot
		out["scratchDir"] = scratchDir
	}
	if meta != nil {
		work := workOfMeta(meta)
		paths := strs(meta["worktreePaths"])
		if work != nil {
			paths = append(paths, strs(work["worktreePaths"])...)
		}
		var dedup []any
		seen := map[string]bool{}
		for _, p := range paths {
			if p != "" && !seen[p] {
				seen[p] = true
				dedup = append(dedup, p)
			}
		}
		if len(dedup) > 0 {
			out["worktreePaths"] = dedup
		}
	}
}

func dispatchWorkDirLine(cwd string, number int64) string {
	workRoot, scratchDir := workgc.Paths(cwd, cardID(number))
	if workRoot == "" {
		return ""
	}
	return "Work directory: " + workRoot + " (scratch: " + scratchDir + ")"
}

func recordMetaWorkspace(meta object, cwd string) bool {
	if meta == nil || cwd == "" {
		return false
	}
	return workgc.MergeWorkspaceDirInMeta(meta, cwd)
}

func recordToolWorktreePaths(env *boardEnv, kind string, meta object, cwd string, args object) ([]string, bool) {
	raw, exists := args["worktree_paths"]
	if !exists || raw == nil {
		return nil, false
	}
	list, ok := raw.([]any)
	if !ok {
		throwRefused("worktree_paths must be an array of directory paths.")
	}
	if len(list) > 16 {
		throwRefused("At most 16 worktree_paths can be registered per call.")
	}
	if len(list) == 0 {
		return nil, false
	}
	var protected []string
	if env != nil {
		protected = env.protectedRoots
	}
	var validated []string
	for _, item := range list {
		s, ok := item.(string)
		if !ok || strings.TrimSpace(s) == "" {
			throwRefused("Each entry in worktree_paths must be a non-empty path string.")
		}
		v, err := workgc.ValidateRegisteredPath(cwd, s, protected)
		if err != nil {
			throwRefused(err.Error())
		}
		if !slices.Contains(validated, v) {
			validated = append(validated, v)
		}
	}
	merged := workgc.MergeWorktreePathsInMeta(meta, kind, validated)
	return merged, true
}

// activeWorkItemForEnv returns (GB-<n>, workRoot) when sessionID currently runs a turn bound to exactly one non-auxiliary work item.
func (b *board) activeWorkItemForEnv(sessionID, cwd string) (string, string) {
	if b == nil || sessionID == "" {
		return "", ""
	}
	b.mu.Lock()
	var single int64
	count := 0
	if run := b.life.active[sessionID]; run != nil {
		for _, bound := range run.bindings {
			if bound != nil && !bound.auxiliary && bound.number > 0 {
				single = bound.number
				count++
			}
		}
	}
	b.mu.Unlock()
	if count != 1 || single <= 0 {
		return "", ""
	}
	id := cardID(single)
	workRoot, _ := workgc.Paths(cwd, id)
	return id, workRoot
}

// maybeAutoSweep schedules an asynchronous, non-blocking Work-GC pass for managed .godbot/work/GB-<n> folders
// at most once per autoWorkGCInterval outside test runs.
func (b *board) maybeAutoSweep() {
	if b == nil {
		return
	}
	if b.r.cfg.LookupEnv != nil {
		if v, _ := b.r.cfg.LookupEnv("GODBOT_TEST"); v == "1" {
			return
		}
	}
	// Register the worker before close can mark the board closed and wait for it.
	b.timerMu.Lock()
	defer b.timerMu.Unlock()
	if b.isClosed() {
		return
	}
	nowMs := b.r.now()
	last := b.lastAutoGCMs
	if last != 0 && nowMs-last < autoWorkGCInterval.Milliseconds() {
		return
	}
	b.lastAutoGCMs = nowMs
	if !b.gcRunning.CompareAndSwap(false, true) {
		return
	}
	b.gcWg.Go(func() {
		defer b.gcRunning.Store(false)
		if b.isClosed() {
			return
		}
		ctx, cancel := context.WithTimeout(b.r.ctx, 45*time.Second)
		defer cancel()
		_, _ = b.r.runWorkGC(ctx, workGCParams{
			Apply:        true,
			MatchLegacy:  false,
			Retention:    workgc.DefaultRetention,
			RetentionSet: true,
		})
	})
}

type workGCParams struct {
	Apply        bool
	MatchLegacy  bool
	Retention    time.Duration
	RetentionSet bool
	OnlyIDs      []string
	Workspace    string
}

func (r *Runtime) snapshotWorkGCOptions(ctx context.Context, params workGCParams) (workgc.Options, error) {
	if r.board != nil {
		r.board.flush()
	}
	workspaces, cards, err := workgc.LoadFromDB(ctx, r.home.Main, r.cfg.WorkDir)
	if err != nil {
		return workgc.Options{}, err
	}

	// Overlay live in-memory workspaces, protected roots, active session/turn bindings, and active tool cwds.
	var protected []string
	var occupied []string
	r.read(func(st *teamState) {
		if tw := r.workspaceFolder(st); tw != "" && !slices.Contains(workspaces, tw) {
			workspaces = append(workspaces, tw)
		}
		for _, ws := range objects(obj(st.fields["team"])["workspaces"]) {
			if p := str(ws["path"]); p != "" && !slices.Contains(workspaces, p) {
				workspaces = append(workspaces, p)
			}
		}
		for _, kind := range []string{"bots", "rooms"} {
			for _, entry := range st.all(kind) {
				if p := str(entry["workDir"]); p != "" && !slices.Contains(workspaces, p) {
					workspaces = append(workspaces, p)
				}
			}
		}
		protected = append(protected, r.folderDataRoots()...)
		if filepath.IsAbs(r.cfg.UserHome) {
			protected = append(protected, resolvedFolder(r.cfg.UserHome))
		}
	})
	if r.set != nil {
		occupied = append(occupied, r.set.ActiveCwds()...)
	}

	if r.board != nil {
		type activePair struct {
			sessionID string
			number    int64
		}
		var activePairs []activePair
		r.board.mu.Lock()
		for sessionID, run := range r.board.life.active {
			for number := range run.bindings {
				activePairs = append(activePairs, activePair{sessionID: sessionID, number: number})
				if c, ok := cards[number]; ok {
					c.ActiveExecution = true
					cards[number] = c
				}
			}
		}
		for number := range cards {
			if r.board.life.bound(number) {
				c := cards[number]
				c.ActiveExecution = true
				cards[number] = c
			}
		}
		r.board.mu.Unlock()
		for _, pair := range activePairs {
			if dir := r.cwdFor(pair.sessionID); dir != "" {
				if root, _ := workgc.Paths(dir, cardID(pair.number)); root != "" {
					occupied = append(occupied, root)
				}
			}
		}
	}

	if params.Workspace != "" {
		expanded := r.expandFolder(strings.TrimSpace(params.Workspace))
		if !filepath.IsAbs(expanded) {
			return workgc.Options{}, refused("Give the full path of the workspace folder.")
		}
		workspaces = []string{expanded}
	}

	return workgc.Options{
		Workspaces:     workspaces,
		ProtectedRoots: append(slices.Clone(protected), workspaces...),
		Cards:          cards,
		BoardLoaded:    true,
		OccupiedPaths:  occupied,
		Now:            time.UnixMilli(r.now()),
		Retention:      params.Retention,
		RetentionSet:   params.RetentionSet,
		MatchLegacy:    params.MatchLegacy,
		Apply:          params.Apply,
		OnlyIDs:        params.OnlyIDs,
	}, nil
}

func (r *Runtime) runWorkGC(ctx context.Context, params workGCParams) (workgc.Report, error) {
	opts, err := r.snapshotWorkGCOptions(ctx, params)
	if err != nil {
		return workgc.Report{}, err
	}
	return workgc.Run(ctx, opts)
}

func (r *Runtime) registerWorkItemPaths(cardRef, baseCwd string, rawPaths []string) (object, error) {
	if r.board == nil {
		return nil, refused("The work board is unavailable.")
	}
	n := workgc.ParseCardNumber(strings.ToUpper(strings.TrimSpace(cardRef)))
	if n <= 0 {
		return nil, invalid("Give a valid work item ID such as GB-123.")
	}
	if len(rawPaths) == 0 || len(rawPaths) > 16 {
		return nil, invalid("Provide 1 to 16 worktree paths.")
	}
	r.board.flush()
	r.board.mu.Lock()
	defer r.board.mu.Unlock()
	env := r.board.env()
	if baseCwd == "" {
		baseCwd = env.teamWorkDir
	}
	var validated []string
	for _, p := range rawPaths {
		v, err := workgc.ValidateRegisteredPath(baseCwd, p, env.protectedRoots)
		if err != nil {
			return nil, refused(err.Error())
		}
		if !slices.Contains(validated, v) {
			validated = append(validated, v)
		}
	}
	var merged []string
	err := r.board.transact(func(t *btx) {
		row := t.card(n)
		if row == nil {
			throw(refusal{"bot/not-found", "Unknown work item " + cardID(n)})
		}
		meta := row.meta()
		if meta == nil {
			meta = object{}
		}
		merged = workgc.MergeWorktreePathsInMeta(meta, row.kind, validated)
		t.exec("UPDATE board_cards SET meta=? WHERE number=?", string(jsonText(meta)), row.number)
		r.board.project(t, env, t.card(row.number))
		r.board.changed(t)
	})
	if err != nil {
		return nil, err
	}
	r.board.schedule()
	out := object{"workItemId": cardID(n), "worktreePaths": anyStrings(merged)}
	if workRoot, scratchDir := workgc.Paths(baseCwd, cardID(n)); workRoot != "" {
		out["workRoot"] = workRoot
		out["scratchDir"] = scratchDir
	}
	return out, nil
}

// workGCEndpoint serves the work-gc RPC endpoint for Web, Android, and local CLI owner socket.
func (r *Runtime) workGCEndpoint(ctx context.Context, caller team.Caller, body map[string]any) team.Reply {
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Work directory cleanup requires the profile owner.")
	}
	op := str(body["op"])
	if op == "register" {
		res, err := r.registerWorkItemPaths(str(body["id"]), str(body["cwd"]), strs(body["paths"]))
		return reply(res, err)
	}
	apply := op == "apply" || yes(body["apply"])
	matchLegacy := yes(body["matchLegacy"])
	immediate := yes(body["immediate"])
	retention := workgc.DefaultRetention
	retentionSet := false
	if immediate {
		retention = 0
		retentionSet = true
	} else if body["retentionHours"] != nil {
		if h, ok := body["retentionHours"].(float64); ok && h >= 0 && h <= 24*365 {
			retention = time.Duration(h * float64(time.Hour))
			retentionSet = true
		}
	}
	report, err := r.runWorkGC(ctx, workGCParams{
		Apply:        apply,
		MatchLegacy:  matchLegacy,
		Retention:    retention,
		RetentionSet: retentionSet,
		OnlyIDs:      strs(body["ids"]),
		Workspace:    str(body["workspace"]),
	})
	return reply(report, err)
}
