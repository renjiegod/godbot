package host

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"regexp"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/workbench"
)

var sessionLookupID = regexp.MustCompile(`^[a-zA-Z0-9_-]+(?:[.:][a-zA-Z0-9_-]+)*$`)

type debugLocation struct {
	Target   string `json:"target"`
	Computer string `json:"computer"`
	team.DebugSession
}

type debugSource struct {
	workbench.BotMachine
	search team.DebugSearch
	err    error
}

// Locate first, across all authorized computers. Only a unique match gets a
// second, pinned read. Never try an ID as a filesystem path or Bot alias.
func (r *Runtime) lookupSession(ctx context.Context, scope string, body object, limit int) (object, error) {
	id, target := str(body["sessionId"]), str(body["target"])
	query := team.DebugQuery{Digest: team.DebugDigest(id), Workspace: str(body["workspace"]), Limit: limit, Before: str(body["before"])}
	if len(id) > 200 || !sessionLookupID.MatchString(id) || !query.Valid() ||
		target != "" && target != "local" && !botMachineID.MatchString(target) {
		return nil, invalid("Use an exact Godbot session ID and a valid source or cursor.")
	}
	if r.cfg.mobileDevice != "" && (scope != filepath.Base(r.home.Dir) || target != "" && target != "local") {
		return nil, refused("Only this mobile workbench is available.")
	}
	ctx, cancel := context.WithTimeout(ctx, 20*time.Second)
	defer cancel()
	var sources []debugSource
	if target == "" || target == "local" {
		sources = append(sources, debugSource{BotMachine: workbench.BotMachine{ID: "local", Name: machineName()}})
	}
	partial := false
	if target != "local" && r.cfg.mobileDevice == "" {
		listCtx, done := context.WithTimeout(ctx, 4*time.Second)
		machines, err := r.workbenches.BotMachines(listCtx)
		done()
		partial = err != nil
		for _, m := range machines {
			if target == "" || target == m.ID {
				sources = append(sources, debugSource{BotMachine: m})
			}
		}
	}
	if len(sources) == 0 {
		return doctorFailure(workbench.ErrBotGrantUnavailable), nil
	}
	read := func(source *debugSource, q team.DebugQuery) (team.DebugSearch, error) {
		call, stop := context.WithTimeout(ctx, 7*time.Second)
		defer stop()
		if source.ID != "local" {
			return r.workbenches.DebugSession(call, source.BotMachine, q)
		}
		return r.localSessionDebug(call, scope, q), nil
	}
	var wg sync.WaitGroup
	sem := make(chan struct{}, 4)
	for i := range sources {
		source := &sources[i]
		wg.Go(func() {
			select {
			case sem <- struct{}{}:
				defer func() { <-sem }()
			case <-ctx.Done():
				source.err = ctx.Err()
				return
			}
			q := query
			q.Limit, q.Before = 0, ""
			source.search, source.err = read(source, q)
		})
	}
	wg.Wait()
	unavailable := []object{}
	matches := []debugLocation{}
	var selected *debugSource
	for i := range sources {
		source := &sources[i]
		name := team.DebugText(source.Name, nil, 80)
		if source.err != nil {
			row := doctorFailure(source.err)
			row["target"], row["computer"] = source.ID, name
			unavailable = append(unavailable, row)
			partial = true
			continue
		}
		if source.search.Partial {
			partial = true
		}
		for _, m := range source.search.Matches {
			if m.SessionID != id {
				partial = true
				continue
			}
			matches = append(matches, debugLocation{Target: source.ID, Computer: name, DebugSession: m})
			selected = source
		}
	}
	result := object{"sessionId": id, "matches": matches, "checked": len(sources), "partial": partial, "unavailable": unavailable}
	switch len(matches) {
	case 0:
		result["status"] = "not_found"
		if partial {
			result["status"] = "incomplete"
		}
	case 1:
		result["status"] = "found"
		if limit > 0 {
			query.Workspace = matches[0].Workspace
			page, err := read(selected, query)
			if err != nil || len(page.Matches) != 1 || page.Matches[0].SessionID != id || page.Matches[0].Workspace != query.Workspace {
				result["partial"], result["status"] = true, "incomplete"
				if err != nil {
					result["detailError"] = doctorFailure(err)
				}
			} else {
				matches[0].DebugSession = page.Matches[0]
				result["partial"] = partial || page.Partial
			}
		}
	default:
		result["status"] = "ambiguous"
		result["next"] = "Choose the exact target and workspace from the matching sources. No histories were combined."
	}
	return result, nil
}

// An inbound lookup never calls lookupSession. Its authority ends at the
// receiving computer. The same phone ACL applies to discovery and details.
func (r *Runtime) remoteSessionDebug(ctx context.Context, peer link.Request, q team.DebugQuery) (team.DebugSearch, error) {
	page := team.DebugSearch{Matches: []team.DebugSession{}}
	if !r.debugPeer(peer) || !q.Valid() ||
		(q.Limit > 0 && q.Workspace == "") {
		return page, &link.CallError{Code: "FORBIDDEN", Message: "Select a visible workbench session."}
	}
	if q.Workspace == "" || q.Workspace == "desktop" {
		r.addDebugSession(ctx, &page, q, "desktop", r.teamService)
	}
	if q.Workspace != "desktop" {
		reply := r.withPhoneAccess(ctx, peer, true, func(allowed map[string]bool) team.Reply {
			r.addMobileSessions(ctx, &page, q, allowed)
			return team.Success(true)
		})
		if !reply.OK {
			if q.Workspace != "" {
				return page, &link.CallError{Code: "FORBIDDEN", Message: "Mobile workspace access is unavailable."}
			}
			if reply.Error != nil && reply.Error.Code != "bot/forbidden" {
				page.Partial = true
			}
		}
	}
	if !r.debugPeer(peer) {
		return team.DebugSearch{}, &link.CallError{Code: "DEVICE_REVOKED", Message: "The workbench was disconnected."}
	}
	return page, ctx.Err()
}

func (r *Runtime) debugPeer(peer link.Request) bool {
	if !botMachineID.MatchString(peer.DeviceID) || peer.TunnelID == "" || r.cfg.AccountPhone == nil {
		return false
	}
	switch peer.AccountKind {
	case "":
		if peer.AccountRealm != "" || peer.AccountDeviceID != "" {
			return false
		}
		for _, inv := range r.cfg.AccountPhone.WorkbenchInvitations() {
			if inv.ID == peer.DeviceID {
				return true
			}
		}
	case relayaccount.WorkbenchClient:
		s := r.phoneAccount()
		return s.Token != "" && peer.AccountDeviceID != "" && peer.AccountRealm == s.Realm()
	}
	return false
}

func (r *Runtime) localSessionDebug(ctx context.Context, scope string, q team.DebugQuery) team.DebugSearch {
	page := team.DebugSearch{Matches: []team.DebugSession{}}
	if r.cfg.mobileDevice != "" {
		r.addDebugSession(ctx, &page, q, phoneGroupMachine(scope).ID, r.teamService)
		return page
	}
	if q.Workspace == "" || q.Workspace == "desktop" {
		r.addDebugSession(ctx, &page, q, "desktop", r.teamService)
	}
	if q.Workspace != "desktop" {
		var allowed map[string]bool
		if scope != "desktop" {
			allowed = map[string]bool{scope: true}
		}
		r.addMobileSessions(ctx, &page, q, allowed)
	}
	return page
}

func (r *Runtime) addDebugSession(ctx context.Context, page *team.DebugSearch, q team.DebugQuery, workspace string, service *team.Service) {
	if q.Workspace != "" && q.Workspace != workspace {
		return
	}
	if service == nil {
		page.Partial = true
		return
	}
	match, err := service.DebugSession(ctx, q)
	if err != nil {
		page.Partial = true
		return
	}
	if match == nil {
		return
	}
	match.Version, match.BuildID = doctor.Version(r.cfg.DoctorVersion), r.cfg.DoctorBuild
	match.Workspace = workspace
	if workspace == "desktop" && q.Limit > 0 && r.cfg.DoctorLog != nil {
		// The session may also contain private exchanges. Associate warnings
		// only with visible turns on the requested page.
		visible := make(map[int64]bool)
		for _, item := range match.Items {
			if item.Turn > 0 {
				visible[item.Turn] = true
			}
		}
		entries := r.cfg.DoctorLog.Entries()
		for i := len(entries) - 1; i >= 0 && len(match.Errors) < min(q.Limit, 8); i-- {
			entry := entries[i]
			turn, _ := integer(entry["turn"])
			if entry["sessionId"] != match.PartID || !visible[turn] || entry["level"] == "info" {
				continue
			}
			at, _ := integer(entry["time"])
			match.Errors = append(match.Errors, team.DebugItem{Kind: "diagnostic", At: at, Turn: turn, Code: doctor.Code(str(entry["code"]))})
		}
	}
	page.Matches = append(page.Matches, *match)
}

func (r *Runtime) addMobileSessions(ctx context.Context, page *team.DebugSearch, q team.DebugQuery, allowed map[string]bool) {
	root := filepath.Join(r.home.Dir, mobileHomes)
	if _, err := os.Lstat(root); errors.Is(err, os.ErrNotExist) {
		return
	}
	keys, err := phoneHomeKeys(root)
	if err != nil {
		page.Partial = true
		return
	}
	for _, key := range keys {
		if allowed != nil && !allowed[key] {
			continue
		}
		workspace := phoneGroupMachine(key).ID
		if q.Workspace != "" && q.Workspace != workspace {
			continue
		}
		if ctx.Err() != nil || len(page.Matches) >= 32 {
			page.Partial = true
			return
		}
		if !r.readMobileSession(ctx, page, q, key, workspace, filepath.Join(root, key)) {
			page.Partial = true
		}
	}
}

// Reading an old phone chat must never start a worker, resume an interrupted
// turn, create a home or migrate any database on the user's behalf.
func (r *Runtime) readMobileSession(ctx context.Context, page *team.DebugSearch, q team.DebugQuery, key, workspace, path string) bool {
	r.mobile.mu.Lock()
	if r.mobile.closed {
		r.mobile.mu.Unlock()
		return false
	}
	entry := r.mobile.teams[key]
	if entry != nil {
		r.mobile.calls.Add(1)
	}
	r.mobile.mu.Unlock()
	if entry != nil {
		defer r.mobile.calls.Done()
		r.addDebugSession(ctx, page, q, workspace, entry.Service)
		return true
	}
	main := filepath.Join(path, store.MainDB)
	if info, err := os.Lstat(main); err != nil || !info.Mode().IsRegular() {
		return false
	}
	db, err := store.OpenReadOnly(main)
	if err != nil {
		return false
	}
	defer db.Close()
	home := &store.Home{Dir: path, Main: db}
	history := filepath.Join(path, store.HistoryDB)
	if q.Limit > 0 {
		if info, err := os.Lstat(history); err == nil && info.Mode().IsRegular() {
			home.History, _ = store.OpenReadOnly(history)
		}
		if home.History != nil {
			defer home.History.Close()
		} else {
			page.Partial = true
		}
	}
	service := team.NewService(team.NewRepository(home, nil), team.Config{Context: ctx})
	r.addDebugSession(ctx, page, q, workspace, service)
	return true
}
