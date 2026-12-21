package host

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"os"
	"path/filepath"
	"regexp"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/tools"
)

const mobileHomes = "mobile-workbenches"

var mobileHomeKey = regexp.MustCompile(`^[0-9a-f]{64}$`)

// This team endpoint remains local to the execution computer. Remote
// workbenches use a separate authenticated gateway with a filtered roster.
func (r *Runtime) phoneBots(ctx context.Context, caller team.Caller, endpoint string, body object) team.Reply {
	if caller != team.BrowserOwner || r.cfg.AccountPhone == nil || team.PhoneDevice(ctx) != "" || team.WorkbenchSession(ctx) {
		return team.Failure("bot/forbidden", "Manage mobile Bots in the local workbench.")
	}
	return r.phoneBotAction(ctx, endpoint, body, nil)
}

// Only the local owner may pass nil. A remote scope must be checked before
// inspecting a workspace, including its existence and any read errors.
func (r *Runtime) phoneBotAction(ctx context.Context, endpoint string, body object, allowed map[string]bool) team.Reply {
	key := str(body["workspace"])
	if allowed != nil && endpoint != "phone-bots" && !allowed[key] {
		return phoneAccessDenied()
	}
	root := filepath.Join(r.home.Dir, mobileHomes)
	info, err := os.Lstat(root)
	if errors.Is(err, os.ErrNotExist) && endpoint == "phone-bots" {
		return team.Success(object{"bots": []object{}, "unavailable": 0})
	}
	if err != nil || !info.IsDir() {
		return team.Failure("bot/unavailable", "Could not open the mobile workbenches.")
	}
	if endpoint == "phone-bots" {
		return listPhoneBots(ctx, root, allowed)
	}
	if !mobileHomeKey.MatchString(key) {
		return reply(nil, invalid("Select a mobile workbench."))
	}
	switch endpoint {
	case "phone-workbench":
		return r.phoneWorkbench(ctx, key, body)
	case "phone-bot-access":
		if allowed != nil {
			return phoneAccessDenied()
		}
		return r.phoneBotAccess(ctx, key, body)
	case "local-agents", "local-agent-models":
		return r.phoneEditorCatalog(ctx, endpoint, body)
	case "phone-bot-update":
	default:
		return phoneAccessDenied()
	}
	id, version := str(body["id"]), str(body["version"])
	if id == "" || version == "" {
		return reply(nil, invalid("Select a mobile Bot and refresh its settings."))
	}
	patch, err := phoneBotPatch(obj(body["changes"]))
	if err != nil {
		return reply(nil, err)
	}
	patch["id"] = id
	return r.editPhoneBot(ctx, root, key, version, patch)
}

// A version covers just this Bot's settings. A new message or an unrelated
// Bot's edit should not invalidate a draft. Include the workspace and Bot ID
// so even identically named Bots in different homes cannot be interchanged.
func phoneBotView(key string, bot object) object {
	view := pickFields(bot, "id", "name", "role", "instructions", "color", "avatar", "permission",
		"model", "effort", "memoryMode", "memoryOff", "memoryUpkeepOff")
	view["webSearchMode"] = firstString(bot["webSearchMode"], "auto")
	view["workspace"] = key
	view["model"] = firstString(bot["model"], bot["appliedModel"])
	// Switching Agents clears model options, even though the editor does
	// not expose those options. Detect a concurrent phone change to them.
	sum := sha256.Sum256(mustJSON([]any{view, bot["modelOptions"]}))
	view["version"] = hex.EncodeToString(sum[:])
	return view
}

// Read committed rows only. Listing must also work before the first phone
// reconnect after restart, without booting any Agent, scheduler or listener.
func readPhoneBots(ctx context.Context, path string) ([]object, error) {
	info, err := os.Lstat(path)
	if err != nil || !info.IsDir() {
		return nil, store.ErrNotFound
	}
	dbPath := filepath.Join(path, store.MainDB)
	info, err = os.Lstat(dbPath)
	if err != nil || !info.Mode().IsRegular() {
		return nil, store.ErrNotFound
	}
	db, err := store.OpenReadOnly(dbPath)
	if err != nil {
		return nil, err
	}
	defer db.Close()
	home := store.Home{Main: db}
	var bots []object
	err = home.Read(ctx, func(tx *store.ReadTx) error {
		rows, err := tx.Entities("bots")
		if err != nil {
			return err
		}
		for _, row := range rows {
			var bot object
			if decode(row.Data, &bot) != nil || row.ID == "" || str(bot["id"]) != row.ID {
				return store.ErrNotFound
			}
			bots = append(bots, bot)
		}
		return nil
	})
	return bots, err
}

func phoneHomeKeys(root string) ([]string, error) {
	info, err := os.Lstat(root)
	if err != nil || !info.IsDir() {
		return nil, store.ErrNotFound
	}
	entries, err := os.ReadDir(root)
	if err != nil {
		return nil, err
	}
	var keys []string
	for _, dir := range entries {
		if dir.IsDir() && mobileHomeKey.MatchString(dir.Name()) {
			keys = append(keys, dir.Name())
		}
	}
	return keys, nil
}

func listPhoneBots(ctx context.Context, root string, allowed map[string]bool) team.Reply {
	keys, err := phoneHomeKeys(root)
	if err != nil {
		return team.Failure("bot/unavailable", "Could not list mobile workbenches.")
	}
	bots := []object{}
	unavailable := 0
	for _, key := range keys {
		if allowed != nil && !allowed[key] {
			continue
		}
		rows, err := readPhoneBots(ctx, filepath.Join(root, key))
		if err != nil {
			unavailable++
			continue
		}
		for _, bot := range rows {
			bots = append(bots, phoneBotView(key, bot))
		}
	}
	return team.Success(object{"bots": bots, "unavailable": unavailable})
}

func phoneBotPatch(changes object) (object, error) {
	bad := invalid("Invalid mobile Bot settings.")
	if len(changes) == 0 {
		return nil, bad
	}
	patch := object{}
	for k, v := range changes {
		switch k {
		case "role", "name", "instructions", "model", "memoryMode", "effort", "webSearchMode":
			if _, ok := v.(string); !ok && !(v == nil && k == "effort") {
				return nil, bad
			}
		case "changeEngine", "memoryOff", "memoryUpkeepOff":
			if _, ok := v.(bool); !ok {
				return nil, bad
			}
		case "permission":
			if !tools.SandboxMode(str(v)).Valid() {
				return nil, bad
			}
		default:
			return nil, refused("This setting is unavailable for a mobile Bot.")
		}
		patch[k] = v
	}
	if _, confirm := patch["changeEngine"]; confirm && patch["model"] == nil {
		return nil, bad
	}
	return patch, nil
}

// Write holds the parent's update drain. Coordinate with acquireMobile so
// there is only one writer per home and a concurrent first phone connection
// always sees the committed configuration.
func (r *Runtime) editPhoneBot(ctx context.Context, root, key, version string, patch object) team.Reply {
	path := filepath.Join(root, key)
	rows, err := readPhoneBots(ctx, path)
	if err != nil {
		return team.Failure("bot/unavailable", "Could not read this mobile workbench.")
	}
	var current object
	for _, row := range rows {
		if row["id"] == patch["id"] {
			current = row
			break
		}
	}
	check := func(live object) error {
		if live == nil || phoneBotView(key, live)["version"] != version {
			return refusal{"bot/conflict", "This mobile Bot changed. Refresh its settings and try again."}
		}
		return nil
	}
	if err := check(current); err != nil {
		return reply(nil, err)
	}

	m := &r.mobile
	unlock := m.lockHome(key)
	m.mu.Lock()
	if m.closed {
		m.mu.Unlock()
		unlock()
		return reply(nil, refused("Godbot is stopping."))
	}
	m.calls.Add(1)
	defer m.calls.Done()
	entry := m.teams[key]
	m.mu.Unlock()
	var child *Runtime
	if entry != nil {
		unlock()
		child = entry.runtime
	} else {
		defer unlock()
		// Open only the settings writer. Never synthesize a link peer, resume
		// turns, or cache this writer as the phone's authenticated runtime.
		device := phonePolicyOf(current).DeviceID
		if device == "" {
			return reply(nil, refused("This mobile Bot has no phone identity."))
		}
		home, err := store.OpenHome(ctx, path)
		if err != nil {
			return team.Failure("bot/unavailable", "Could not open this mobile workbench.")
		}
		defer home.Close()
		child, err = r.mobileRuntime(home, device, nil)
		if err != nil {
			return team.Failure("bot/unavailable", "Could not load this mobile workbench.")
		}
		defer child.Close()
	}
	if patch["model"] != nil || patch["memoryMode"] == "godbot" {
		ref := firstString(current["model"], current["appliedModel"])
		if patch["model"] != nil {
			ref = str(patch["model"])
		}
		mode := firstString(patch["memoryMode"], memoryMode(current))
		if err := child.local.mobileModel(ctx, ref, true, mode); err != nil {
			return reply(nil, err)
		}
	}
	updated, err := child.updateBotChecked(ctx, patch, botUpdateOptions{beforeCommit: check, phoneSettings: true})
	if err != nil {
		return reply(nil, err)
	}
	return team.Success(phoneBotView(key, updated))
}

// phoneWorkbench never joins the desktop roster or its feed. Reuse the
// conversation gateway for scoped reads, session checks and send receipts.
// No browser request supplies a device ID or inherits a phone control grant.
func (r *Runtime) phoneWorkbench(ctx context.Context, key string, body object) team.Reply {
	endpoint := str(body["endpoint"])
	payload := obj(body["payload"])
	if body["payload"] != nil && payload == nil {
		return reply(nil, invalid("Invalid mobile workbench parameters."))
	}
	// Reject unsupported requests before starting an offline workspace.
	if endpoint != "phone-status" && !team.PhoneWorkbenchAction(endpoint) && team.WorkbenchCapability(endpoint) == "" {
		return team.Failure("bot/forbidden", "This action is unavailable in the mobile workbench.")
	}
	entry, err := r.acquireMobileHome(ctx, key, nil)
	if err != nil {
		return team.Failure("bot/unavailable", "Could not open this mobile workbench.")
	}
	defer r.mobile.calls.Done()
	if endpoint == "phone-status" {
		b := entry.runtime.phoneBinding(str(payload["sessionId"]))
		if b.bot == "" {
			return team.Failure("bot/not-found", "Open the current phone chat.")
		}
		state := object{"online": entry.runtime.mobileOnline(), "active": b.grant != nil, "paused": b.paused}
		if b.grant != nil {
			state["mode"] = b.mode
		}
		return team.Success(state)
	}
	return entry.Service.ServePhoneWorkbench(ctx, team.Request{Endpoint: endpoint, Payload: mustJSON(payload)})
}
