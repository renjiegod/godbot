package host

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

// A computer is an execution target for a phone. Its desktop roster, secrets,
// listeners and feed must never become the phone team's defaults. Sessions
// continue running when the phone selects a Bot on a different computer.
type mobileWorkbenches struct {
	directory phoneAccountDirectory
	opening   sync.Map // workspace key → *sync.Mutex, serializes first connection with offline edits
	mu        sync.Mutex
	teams     map[string]*mobileTeam
	calls     sync.WaitGroup
	closed    bool
}

type mobileTeam struct {
	*team.Service
	owner   *Runtime
	runtime *Runtime
	root    *os.Root
	peer    atomic.Pointer[link.Request] // nil until this phone authenticates after a desktop-first open
}

func (m *mobileWorkbenches) close() {
	m.mu.Lock()
	m.closed = true
	teams := m.teams
	m.teams = nil
	m.mu.Unlock()
	for _, entry := range teams {
		entry.runtime.phoneControl.close()
	}
	m.calls.Wait()
	for _, entry := range teams {
		entry.close()
	}
}

func (entry *mobileTeam) close() {
	entry.runtime.Close()
	entry.root.Close()
	entry.runtime.home.Close()
}

func (r *Runtime) serveMobile(ctx context.Context, peer link.Request, call func(link.Team, link.PhoneControl) (any, error)) (any, error) {
	if peer.DeviceID == "" || peer.DeviceID != team.PhoneDevice(ctx) || peer.TunnelID == "" || ctx.Err() != nil ||
		(peer.AccountKind != "" && (peer.AccountRealm == "" || peer.AccountDeviceID == "")) {
		return nil, &link.CallError{Code: "DEVICE_REVOKED", Message: "This mobile workbench is unavailable."}
	}
	entry, err := r.acquireMobile(peer)
	if err != nil {
		return nil, err
	}
	defer r.mobile.calls.Done()
	// A device can be linked for chat without ever registering a control
	// executor. Link handlers use the authenticated tunnel's lifetime.
	links := &entry.runtime.mobileLinks
	if _, loaded := links.LoadOrStore(peer.TunnelID, ctx.Done()); !loaded {
		context.AfterFunc(ctx, func() { links.CompareAndDelete(peer.TunnelID, ctx.Done()) })
	}
	return call(entry, entry.runtime.phoneRPC)
}

func (m *mobileWorkbenches) lockHome(key string) func() {
	lock, _ := m.opening.LoadOrStore(key, &sync.Mutex{})
	mu := lock.(*sync.Mutex)
	mu.Lock()
	return mu.Unlock
}

func (r *Runtime) acquireMobile(peer link.Request) (*mobileTeam, error) {
	key := peer.MobileHomeKey()
	if key == "" {
		return nil, &link.CallError{Code: "DEVICE_REVOKED", Message: "This mobile workbench is unavailable."}
	}
	r.updateDrain.RLock()
	defer r.updateDrain.RUnlock()
	return r.acquireMobileHome(r.ctx, key, &peer)
}

// Both callers hold the owner's update drain. Only an authenticated phone can
// create a workspace or bind a link to its events. An owner opening a chat
// after restart must find an existing home, without making up a link peer.
func (r *Runtime) acquireMobileHome(ctx context.Context, key string, peer *link.Request) (*mobileTeam, error) {
	m := &r.mobile
	defer m.lockHome(key)()
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.closed || r.updateDraining {
		return nil, &link.CallError{Code: "HOST_ERROR", Message: "Godbot is stopping."}
	}
	entry := m.teams[key]
	if entry == nil {
		path := filepath.Join(r.home.Dir, mobileHomes, key)
		var device string
		if peer != nil {
			device = peer.DeviceID
		} else {
			bots, err := readPhoneBots(ctx, path)
			if err != nil || len(bots) == 0 {
				return nil, store.ErrNotFound
			}
			for _, bot := range bots {
				id := phonePolicyOf(bot).DeviceID
				if id == "" || (device != "" && id != device) {
					return nil, store.ErrNotFound
				}
				device = id
			}
		}
		var err error
		entry, err = r.openMobile(device, peer, path)
		if err != nil {
			r.warn("godbot: could not open mobile workbench: %s", err)
			return nil, &link.CallError{Code: "HOST_ERROR", Message: "Could not open the mobile workbench."}
		}
		if m.teams == nil {
			m.teams = make(map[string]*mobileTeam)
		}
		m.teams[key] = entry
	} else if peer != nil {
		if peer.DeviceID != entry.runtime.cfg.mobileDevice {
			return nil, &link.CallError{Code: "DEVICE_REVOKED", Message: "This mobile workbench is unavailable."}
		}
		entry.peer.CompareAndSwap(nil, peer)
	}
	m.calls.Add(1)
	return entry, nil
}

func (r *Runtime) mobileRuntime(home *store.Home, device string, publish func(string, any) error) (*Runtime, error) {
	return Open(r.ctx, Config{
		DoctorVersion: r.cfg.DoctorVersion, DoctorBuild: r.cfg.DoctorBuild,
		mobileDoctor: func(ctx context.Context, target string, limit int) object {
			return r.diagnose(ctx, filepath.Base(home.Dir), target, limit)
		},
		Home: home, mobileDevice: device, mobileAgents: r.local, Publish: publish,
		MCPBridge: r.cfg.MCPBridge, Sandbox: r.cfg.Sandbox, UserHome: r.cfg.UserHome,
		Now: r.cfg.Now, LookupEnv: r.cfg.LookupEnv,
	})
}

func (r *Runtime) openMobile(device string, peer *link.Request, path string) (*mobileTeam, error) {
	home, err := store.OpenHome(r.ctx, path)
	if err != nil {
		return nil, err
	}
	root, err := os.OpenRoot(path)
	if err != nil {
		home.Close()
		return nil, err
	}
	entry := &mobileTeam{owner: r, root: root}
	entry.peer.Store(peer)
	publish := func(event string, value any) error {
		if target := entry.peer.Load(); target != nil {
			return r.cfg.AccountPhone.PublishMobile(*target, event, value)
		}
		return nil
	}
	child, err := r.mobileRuntime(home, device, publish)
	if err != nil {
		root.Close()
		home.Close()
		return nil, err
	}
	service := r.teamService.MobileService(team.NewRepository(home, root), team.Config{
		Context: child.ctx, Writer: child, Changes: child.Changes(), Publish: publish, Now: child.cfg.Now,
	})
	child.SetTeam(service)
	entry.Service, entry.runtime = service, child
	if err = child.Start(r.ctx); err != nil {
		entry.close()
		return nil, err
	}
	return entry, nil
}

// Restrict the phone channel to the workbench's own conversations and work.
// In particular, it cannot edit the executing host's agents or credentials.
func (entry *mobileTeam) Call(ctx context.Context, caller team.Caller, req team.Request) team.Reply {
	if caller != team.PhoneOwner || team.PhoneDevice(ctx) != entry.runtime.cfg.mobileDevice || team.WorkbenchSession(ctx) {
		return team.Failure("bot/forbidden", "This is another phone's workbench.")
	}
	// A request may already have acquired this team when activation begins.
	// Fence the complete team call, leaving control.next long polls outside.
	entry.owner.updateDrain.RLock()
	defer entry.owner.updateDrain.RUnlock()
	if entry.owner.updateDraining {
		return team.Failure("bot/refused", "Godbot is restarting after an update.")
	}
	switch req.Endpoint {
	case "hello":
		return team.WithHelloCapability(entry.Service.Call(ctx, caller, req), "mobile-bot-details-v1")
	case "mobile-bot-folder", "set-flags":
		return entry.mobileBotSetting(ctx, req)
	case "godbot-doctor", "bot-skills", "bot-skill-set", "slash-catalog", "duplicate-bot",
		"notices", "state", "avatar", "models", "efforts", "local-agents", "local-agent-models", "local-agent-refresh",
		"create-bot", "update-bot", "delete-bot", "resume", "bot-new-part", "bot-open-part", "bot-fork-part",
		"chat", "chat-tool", "send", "send-with-references", "conversation-references", "stop-chat", "chat-queue-steer", "chat-queue-update",
		"image", "stage-image", "stage-file", "stage-file-upload", "file-text", "file-download", "markdown-image", "turn-process",
		"approval-answer", "answer-question", "dismiss-question", "view-reply", "dismiss-view",
		"bot-directory", "bot-deliveries", "bot-delivery-stop", "bot-goal-command", "bot-goal-control", "bot-goal-get",
		"background-output", "background-stop", "run-stats", "usage-summary", "local-agent-usage",
		"board-view", "board-item", "board-runs", "board-artifacts", "board-discussion", "board-action", "board-comment", "board-comment-file",
		"memory-view", "memory-add", "memory-edit", "memory-history", "memory-forget", "memory-pin", "memory-layer", "memory-move",
		"memory-restore", "memory-tidy", "memory-ask", "memory-tidy-undo",
		"side-new", "side-ask", "side-cancel", "side-close", "btw-delete":
	default:
		return team.Failure("bot/forbidden", "This action is unavailable in the mobile workbench.")
	}
	if req.Endpoint == "create-bot" || req.Endpoint == "update-bot" {
		var body object
		if json.Unmarshal(req.Payload, &body) != nil || body == nil {
			return team.Failure("bot/invalid", "Invalid Bot settings.")
		}
		for _, key := range []string{"agentRouting", "failover", "workDir", "accountProfileId", "phoneControl"} {
			if _, supplied := body[key]; supplied {
				return team.Failure("bot/forbidden", "This setting is unavailable in the mobile workbench.")
			}
		}
		if _, supplied := body["model"]; supplied || req.Endpoint == "create-bot" {
			if err := entry.runtime.local.mobileModel(ctx, str(body["model"]), req.Endpoint == "create-bot", memoryMode(body)); err != nil {
				return reply(nil, err)
			}
		}
	}
	return entry.Service.Call(ctx, caller, req)
}

// The phone selects a workspace mode, never an arbitrary path on the
// execution computer. Only the authenticated workspace owns these folders.
func (entry *mobileTeam) mobileBotSetting(ctx context.Context, req team.Request) team.Reply {
	var body object
	if json.Unmarshal(req.Payload, &body) != nil || str(body["id"]) == "" {
		return reply(nil, invalid("Invalid Bot settings."))
	}
	id := str(body["id"])
	var found bool
	r := entry.runtime
	r.read(func(st *teamState) { found = st.bot(id) != nil })
	if !found {
		return reply(nil, refused("Unknown Bot"))
	}
	if req.Endpoint == "set-flags" {
		for key, value := range body {
			if key == "id" {
				continue
			}
			if _, ok := value.(bool); !ok || (key != "pinned" && key != "hidden") {
				return reply(nil, invalid("Invalid Bot settings."))
			}
		}
		if len(body) < 2 {
			return reply(nil, invalid("Invalid Bot settings."))
		}
		return entry.Service.Call(ctx, team.PhoneOwner, req)
	}
	if len(body) != 2 || (body["mode"] != "workspace" && body["mode"] != "bot") {
		return reply(nil, invalid("Invalid mobile Bot folder."))
	}
	dir := ""
	if body["mode"] == "bot" {
		name := "bot-" + botFolder(id)
		for _, component := range []string{"workspace", filepath.Join("workspace", name)} {
			if err := entry.root.Mkdir(component, 0700); err != nil && !os.IsExist(err) {
				return reply(nil, refused("Could not open the mobile Bot folder."))
			}
			info, err := entry.root.Lstat(component)
			if err != nil || !info.IsDir() {
				return reply(nil, refused("Could not open the mobile Bot folder."))
			}
		}
		dir = filepath.Join(r.defaultWorkspaceFolder(), name)
	}
	_, err := r.updateBotChecked(ctx, object{"id": id, "workDir": dir}, botUpdateOptions{phoneSettings: true})
	return reply(true, err)
}

func (l *localAgents) mobileCatalog() object {
	detected, custom := []any{}, []any{}
	for _, row := range l.detected() {
		item := obj(row)
		if !yes(item["sandbox"]) {
			if _, ok := cli.Lookup(str(item["route"]), nil); ok {
				detected = append(detected, object{"route": item["route"], "name": item["name"], "signedIn": item["signedIn"], "version": item["version"],
					"requiresNativeMemory": item["requiresNativeMemory"]})
			}
		}
	}
	for _, agent := range l.customAgents() {
		if cli.FindExecutable(agent.Command) != "" {
			custom = append(custom, object{"route": cli.CustomPrefix + agent.ID, "name": agent.Name, "requiresNativeMemory": !canDisableNativeMemory(cli.KindACP)})
		}
	}
	return object{"available": true, "detected": detected, "custom": custom}
}

// Recheck the exact route at submission. Never resolve a missing route by
// falling back to a default provider or another machine.
func (l *localAgents) mobileModel(ctx context.Context, ref string, checkMemory bool, mode string) error {
	unavailable := refused("Choose an available local Agent on this computer.")
	route, model := splitRef(ref)
	if !isLocalRef(ref) || model == "" || strings.TrimSpace(ref) != ref {
		return unavailable
	}
	l.scan()
	l.probe(ctx)
	catalog := l.mobileCatalog()
	for _, kind := range []string{"detected", "custom"} {
		for _, row := range objects(catalog[kind]) {
			if str(row["route"]) == route && row["signedIn"] != false {
				if checkMemory && yes(row["requiresNativeMemory"]) && mode == "godbot" {
					return refused(nativeMemoryUnsupported)
				}
				return nil
			}
		}
	}
	return unavailable
}
