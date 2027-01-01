// Local agent CLIs adapted from Godbot 0.2.71 src/host/team-runtime/local-agents.js
// and core/models.js. See THIRD_PARTY_NOTICES.

package host

import (
	"context"
	"encoding/json"
	"errors"
	"maps"
	"os"
	"os/exec"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

// signedInFor is how long a sign-in check stands before the list asks again.
const signedInFor = time.Minute

// localAgents is the team's local agent CLIs (local-agents.js install): the CLIs
// found on this machine, the models each lists, the native binding of every
// conversation that runs on one, and the executor that runs their turns.
type localAgents struct {
	r    *Runtime
	exec *cli.Executor

	mu     sync.Mutex
	found  map[string]*foundAgent
	models map[string][]cli.Model // route → what its CLI listed
	probes map[string]*modelProbe
	logins map[string]*localLogin
	// kickoffs are the greetings sent to a Bot, kept until a turn takes one up, so a
	// sign-in or key failure can hold it again (roster.js sentKickoffs).
	kickoffs  map[string]object
	releasing map[string]bool
	// checkedAt and checkedKind are the last account check the page asked for.
	checkedAt   time.Time
	checkedKind string

	quotaMu     sync.Mutex
	quotaChecks map[string]*quotaCheck
	slash       slashCatalogCache
}

// foundAgent is a CLI found on this machine.
type foundAgent struct {
	def      cli.Definition
	path     string
	version  string
	signedIn *bool
	checked  time.Time
}

type modelProbe struct {
	done chan struct{}
	err  error
}

func newLocalAgents(r *Runtime) *localAgents {
	l := &localAgents{r: r, found: map[string]*foundAgent{}, models: map[string][]cli.Model{}, probes: map[string]*modelProbe{},
		logins: map[string]*localLogin{}, kickoffs: map[string]object{}, releasing: map[string]bool{}}
	l.exec = cli.NewExecutor(cli.ExecutorConfig{
		Runner: cli.RunnerConfig{
			Stall:            cli.ReplyStall,
			LaunchFor:        func(string, *cli.Account) cli.Launch { return l.launch() },
			Secrets:          (hostSecrets{r}).Usable,
			CustomFor:        l.customAgents,
			Instructions:     l.instructions,
			Context:          r.memory.render,
			WorkbenchContext: r.workbenchContext,
			ResolveImage: func(_ context.Context, attachment json.RawMessage) (llm.Image, error) {
				var ref session.ImageRef
				if err := json.Unmarshal(attachment, &ref); err != nil {
					return llm.Image{}, err
				}
				data, err := r.files.ReadImage(ref)
				if err != nil {
					return llm.Image{}, err
				}
				return llm.Image{MediaType: ref.MediaType, Data: data}, nil
			},
			ResolveFile:      r.files.FilePath,
			ResolveSkillPath: r.resolveCLISkillPath,
			ReadFile:         r.files.ReadFile,
			OnDiagnostic: func(sessionID, text string, fields map[string]any) {
				if r.cfg.Diag != nil {
					r.cfg.Diag.Note(turns.Diagnostic{Level: "info", Source: "local-agent", Text: text, SessionID: sessionID, Fields: fields})
				}
			},
		},
		Loop:             r.loop,
		WithdrawApproval: r.toolApprovals.WithdrawAgent,
		Bind:             l.bind,
		SaveRecord:       l.saveRecord,
		BeforeACPPrompt:  r.beforeACPPrompt,
		Tools:            r.tools,
		// The team tools, and the connector tools a session may use, expanded for
		// the CLI (connector-tools.js forStep).
		PhoneStatus: r.canQueryPhone,
		PhoneScope: func(id string) string {
			// Mobile actions only run in the restricted executor, never
			// in a native Agent with access to computer tools.
			if r.cfg.mobileDevice != "" {
				return ""
			}
			binding := r.phoneBinding(id)
			if binding.grant == nil || binding.paused || binding.turn == 0 {
				return ""
			}
			return binding.scope
		},
		SearchMode: r.searchMode,
		TeamTool:   func(name string) bool { return teamToolName(name) || isPhoneTool(name) || r.connectors.isTool(name) },
		Bridge:     r.connectors.bridge,
		Listed: func(sessionID string, names []string) {
			if route, ok := l.routeOf(sessionID); ok {
				r.connectors.listed(sessionID, route, names)
			}
		},
		Background: l.background,
		Native:     r.history.native,
		RequiresTeamTools: func(id string) bool {
			origin := r.engine.CurrentOrigin(id)
			return origin.Unattended || origin.DelegatedBy != "" || origin.RemoteBot || origin.Kind == "handoff" || origin.Kind == "workflow"
		},
		NativeQuestion: r.askNativeQuestion,
		AsyncQuestion:  r.postAsyncQuestion,
		Observe: func(sessionID string, e cli.Event) {
			switch e.Type {
			case cli.EventTasks, cli.EventAccepted, cli.EventCompaction, cli.EventDone:
				r.liveChanged()
			}
		},
		NewID:       r.cfg.NewID,
		StdioBridge: r.cfg.MCPBridge,
	})
	return l
}

// launch is how Godbot starts a CLI: as installed, under the minimal environment
// (internal/cli env.go). Under GODBOT_TEST=1 the host's FAKE_* variables also reach
// the CLI: the e2e suite's fake CLIs take their controls that way (a test seam,
// like the approval-policy file; a real CLI never sees a host variable).
func (l *localAgents) launch() cli.Launch {
	launch := cli.Launch{}
	if l.r.cfg.LookupEnv != nil {
		if value, _ := l.r.cfg.LookupEnv("GODBOT_TEST"); value != "1" {
			return launch
		}
	}
	for _, entry := range os.Environ() {
		key, value, ok := strings.Cut(entry, "=")
		if ok && strings.HasPrefix(key, "FAKE_") {
			if launch.Env == nil {
				launch.Env = map[string]string{}
			}
			launch.Env[key] = value
		}
	}
	return launch
}

// teamToolName says which tools the loopback server offers a CLI: the team tools
// and the permission bridge (local-agents.js toolsFor), not dsh's built-ins, which
// the CLI has its own of.
func teamToolName(name string) bool {
	catalog := tools.Catalog()
	for _, group := range [][]tools.Schema{catalog.Team, catalog.LocalAgent} {
		for _, schema := range group {
			if schema.Name == name {
				return true
			}
		}
	}
	return false
}

// isLocalRef reports a local agent model ref (local-…/model).
func isLocalRef(ref string) bool {
	provider, _ := splitRef(ref)
	return strings.HasPrefix(provider, cli.RoutePrefix)
}

// localSession reports a session whose Bot runs on a local agent.
func (r *Runtime) localSession(sessionID string) bool {
	var local bool
	r.read(func(st *teamState) {
		owner := st.idx.owners[sessionID]
		if bot := st.bot(owner.BotID); bot != nil {
			local = bot["accountProfileId"] != nil || isLocalRef(firstString(bot["model"], bot["appliedModel"]))
		}
	})
	return local
}

// presetOfName is a Godbot preset as a CLI takes it: full access only when the
// session's bundle verifies it; read-only stays read-only; anything else keeps the
// tool requests on the host's approval path (local-agents.js presetFor).
func presetOfName(name string) cli.Preset {
	switch name {
	case string(cli.DangerFullAccess):
		return cli.DangerFullAccess
	case string(cli.ReadOnly):
		return cli.ReadOnly
	}
	return cli.WorkspaceWrite
}

// bind is how a session's CLI runs this turn (cli.ExecutorConfig.Bind).
func (l *localAgents) bind(ctx context.Context, sessionID string) (cli.Binding, bool) {
	r := l.r
	var ref, effort string
	var picks map[string]any
	var bot, record object
	r.read(func(st *teamState) {
		owner := st.idx.owners[sessionID]
		bot = maps.Clone(st.bot(owner.BotID))
		if bot == nil {
			return
		}
		ref = firstString(bot["model"], bot["appliedModel"])
		effort = str(bot["effort"])
		picks = obj(bot["modelOptions"])
		record = maps.Clone(obj(obj(obj(st.fields["localAgents"])["sessions"])[sessionID]))
	})
	route, model := splitRef(ref)
	b := cli.Binding{Route: route, Model: model, Preset: presetOfName(teamView{r}.PermissionPreset(sessionID)), Cwd: r.cwdFor(sessionID)}
	if sandboxBound(bot) || strings.HasPrefix(route, "local-sandbox-") {
		target, err := l.sandboxTurnTarget(ctx, sessionID, route, bot, record)
		if err != nil {
			b.Refuse = &llm.Failure{Code: cli.CodeMissing, Message: err.Error()}
			return b, true
		}
		b.Sandbox = target
		b.Cwd = target.Binding.HostCwd
	}
	if r.board != nil {
		if workID, workDir := r.board.activeWorkItemForEnv(sessionID, b.Cwd); workID != "" {
			b.Env = map[string]string{"GODBOT_WORK_ITEM_ID": workID}
			if workDir != "" {
				b.Env["GODBOT_WORK_ITEM_DIR"] = workDir
			}
		}
	}
	if !isLocalRef(ref) {
		b.Route, b.Model = "", ""
		return b, false
	}
	if effort != "" || len(picks) > 0 {
		models, err := l.readModels(ctx, route, b.Sandbox, false)
		// The catalog probe already exhausted its retries. Don't probe again
		// for the effort or open a session without the requested options.
		if errors.Is(err, cli.ErrModelCatalogUnavailable) {
			b.Refuse = cli.Classify(err, "")
			return b, true
		}
		if len(models) == 0 && len(picks) > 0 {
			b.Refuse = &llm.Failure{Code: cli.CodeModel, Message: "Could not read the CLI's model options. Refresh its model list and try again."}
			return b, true
		}
	}
	if offered := l.offered(route, model); len(offered) > 0 {
		b.Options = cli.NativeOptions(offered, picks)
	}
	if effort != "" && model != "" {
		// A model's efforts are what its CLI listed last: an effort it no longer
		// offers fails the turn before the CLI reads anything (dsh-llm
		// resolveModel), and the next turn asks the CLI again.
		if refusal := l.effortRefusal(ctx, route, model, effort); refusal != nil {
			b.Refuse = refusal
			l.dropModels(route)
		}
	}
	if b.Refuse == nil {
		b.Effort = effort
	}
	if record != nil && str(record["route"]) == route {
		b.Record = cli.Record{Route: route, NativeID: firstString(record["cliSessionId"], record["nativeId"]),
			Handed: firstString(record["handedId"], record["handed"]), Cwd: str(record["cwd"]), Model: str(record["model"]),
			Effort: str(record["effort"]), ACPOptions: strs(record["acpOptions"]), Preset: cli.Preset(str(record["preset"])), PromptHash: str(record["promptHash"]), ContextStart: str(record["contextStart"]), ContextKey: str(record["contextKey"])}
		if fork := obj(record["claudeFork"]); route == "local-claude-code" && fork != nil {
			b.Record.ClaudeFork = &cli.ClaudeFork{From: str(fork["from"]), At: str(fork["at"])}
		}
		if b.Sandbox != nil {
			binding := b.Sandbox.Binding
			b.Record.AccountProfileID, b.Record.SandboxBinding = b.Sandbox.Account.ID, &binding
		}
	}
	return b, true
}

// saveRecord keeps a conversation's native binding in state.localAgents.sessions,
// in the JS host's spelling (cliSessionId, handedId), which the execution history
// and an imported team read.
func (l *localAgents) saveRecord(sessionID string, record cli.Record) {
	_ = l.r.change(l.r.ctx, func(st *teamState) error {
		local := st.objectField("localAgents")
		sessions := obj(local["sessions"])
		if sessions == nil {
			sessions = object{}
			local["sessions"] = sessions
		}
		entry := object{"route": record.Route}
		if fork := record.ClaudeFork; fork != nil && record.Route == "local-claude-code" {
			entry["claudeFork"] = object{"from": fork.From, "at": fork.At}
		}
		if record.SandboxBinding != nil {
			bot := st.bot(st.idx.owners[sessionID].BotID)
			prior := obj(sessions[sessionID])
			if str(bot["accountProfileId"]) != record.AccountProfileID || sandboxBindingOf(bot["sandboxBinding"]) != *record.SandboxBinding ||
				(prior != nil && str(prior["route"]) != record.Route) {
				return nil
			}
			entry["accountProfileId"] = record.AccountProfileID
			entry["sandboxBinding"] = sandboxBindingObject(*record.SandboxBinding)
		}
		if record.NativeID != "" {
			entry["cliSessionId"] = record.NativeID
		}
		if record.Handed != "" {
			entry["handedId"] = record.Handed
		}
		if record.Cwd != "" {
			entry["cwd"] = record.Cwd
		}
		if record.Model != "" {
			entry["model"] = record.Model
		}
		if record.Effort != "" {
			entry["effort"] = record.Effort
		}
		if len(record.ACPOptions) > 0 {
			entry["acpOptions"] = record.ACPOptions
		}
		if record.Preset != "" {
			entry["preset"] = string(record.Preset)
		}
		if record.ContextStart != "" {
			entry["contextStart"] = record.ContextStart
		}
		if record.ContextKey != "" {
			entry["contextKey"] = record.ContextKey
		}
		if record.PromptHash != "" {
			entry["promptHash"] = record.PromptHash
		}
		if string(mustJSON(sessions[sessionID])) == string(mustJSON(entry)) {
			return nil
		}
		sessions[sessionID] = entry
		st.touch("localAgents")
		return nil
	})
}

// background opens the turn that shows what a Bot's CLI said by itself
// (delivery.js deliverBackground): its message never reaches the CLI.
func (l *localAgents) background(sessionID, nativeTurnID, reply string) bool {
	owner := teamView{l.r}.Owner(sessionID)
	if owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember {
		return false
	}
	source := object{"kind": "bot", "form": "background", "role": cli.BackgroundRole, "background": nativeTurnID}
	if reply != "" {
		// Keep the finished reply with its inbox entry so it cannot be drained
		// by another turn while this one waits to run.
		source["background"] = object{"nativeMessageId": nativeTurnID, "reply": reply}
	}
	message := llm.Message{ID: l.r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(cli.BackgroundNote)}, Source: mustJSON(source)}
	go func() {
		if err := l.r.engine.Followup(l.r.ctx, sessionID, message); err != nil {
			l.r.warn("godbot: a background reply of %s was not shown: %s", sessionID, err)
		}
	}()
	return true
}

// appendBackgroundReply projects a finished native reply through the regular
// chat history without dispatching a new prompt.
func (l *localAgents) appendBackgroundReply(ctx context.Context, step *turns.Step) (bool, error) {
	for _, input := range step.Messages {
		reply := turns.NativeBackgroundReply(input)
		if reply == "" {
			continue
		}
		if err := step.AppendInput(ctx); err != nil {
			return true, err
		}
		assistant := llm.Message{ID: l.r.cfg.NewID(), Role: llm.RoleAssistant, Content: []llm.Block{llm.Text(reply)}}
		_, err := step.Append(ctx, session.Draft{Type: session.TypeAssistantMessage, SurfaceOp: session.Append,
			Data: object{"turn": step.Turn, "step": step.Number, "message": assistant}})
		return true, err
	}
	return false, nil
}

// --- the CLIs on this machine ---------------------------------------------------

// scan finds the CLIs installed on this machine (local-agents.js scan).
func (l *localAgents) scan() {
	for _, def := range cli.Builtin() {
		path := ""
		for _, name := range append([]string{def.Command}, def.Commands...) {
			if path = cli.FindExecutable(name); path != "" {
				break
			}
		}
		l.mu.Lock()
		route := def.Route()
		switch {
		case path == "":
			delete(l.found, route)
		case l.found[route] == nil || l.found[route].path != path:
			l.found[route] = &foundAgent{def: def, path: path}
		}
		l.mu.Unlock()
	}
	l.publish()
}

// probe asks the versions and sign-ins the list shows, each bounded.
func (l *localAgents) probe(ctx context.Context) {
	l.mu.Lock()
	var entries []*foundAgent
	for _, entry := range l.found {
		entries = append(entries, entry)
	}
	l.mu.Unlock()
	var wg sync.WaitGroup
	for _, entry := range entries {
		wg.Add(1)
		go func(entry *foundAgent) {
			defer wg.Done()
			l.mu.Lock()
			needVersion := entry.version == ""
			needSignIn := entry.signedIn == nil || time.Since(entry.checked) > signedInFor
			l.mu.Unlock()
			if needVersion {
				version := probeVersion(ctx, entry.path, entry.def.Version)
				l.mu.Lock()
				entry.version = version
				l.mu.Unlock()
			}
			if needSignIn {
				l.checkSignIn(ctx, entry)
			}
		}(entry)
	}
	wg.Wait()
	l.publish()
}

func (l *localAgents) checkSignIn(ctx context.Context, entry *foundAgent) *bool {
	signedIn, known := cli.SignedIn(ctx, entry.def, l.launch())
	l.mu.Lock()
	defer l.mu.Unlock()
	entry.checked = time.Now()
	if known {
		entry.signedIn = &signedIn
	} else {
		entry.signedIn = nil
	}
	return entry.signedIn
}

func probeVersion(ctx context.Context, path string, args []string) string {
	if len(args) == 0 {
		args = []string{"--version"}
	}
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, path, args...)
	cmd.Env, _ = cli.Environment(cli.KindACP, nil, nil, nil)
	out, err := cmd.Output()
	if err != nil {
		return ""
	}
	line, _, _ := strings.Cut(strings.TrimSpace(string(out)), "\n")
	return strings.TrimSpace(line)
}

// detected is the list the Local agents page shows.
func (l *localAgents) detected() []any {
	var guestRoutes []any
	if l.r.cfg.mobileAgents == nil {
		guestRoutes = l.sandboxRoutes()
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	routes := make([]string, 0, len(l.found))
	for route := range l.found {
		routes = append(routes, route)
	}
	order := map[string]int{}
	for i, def := range cli.Builtin() {
		order[def.Route()] = i
	}
	slices.SortFunc(routes, func(a, b string) int { return order[a] - order[b] })
	out := []any{}
	for _, route := range routes {
		entry := l.found[route]
		methods := []any{}
		for _, method := range cli.LoginMethods(entry.def) {
			methods = append(methods, method.ID)
		}
		var version, signedIn any
		if entry.version != "" {
			version = entry.version
		}
		if entry.signedIn != nil {
			signedIn = *entry.signedIn
		}
		out = append(out, object{"route": route, "name": entry.def.Name, "path": entry.path, "version": version,
			"requiresNativeMemory": !canDisableNativeMemory(entry.def.Kind),
			"signIn":               entry.def.SignIn, "signedIn": signedIn, "signInMethods": methods})
	}
	return append(out, guestRoutes...)
}

// publish writes what the read path shows: the CLIs found and the models they
// listed (state.localAgents.detected and .models, catalog.go).
func (l *localAgents) publish() {
	var detected, custom []any
	if l.r.cfg.mobileAgents == nil {
		detected = l.detected()
	} else {
		// Use the same projection on disk and over RPC. The team catalog
		// additionally indexes a custom Agent by the ID in its route.
		catalog := l.mobileCatalog()
		detected, custom = listOf(catalog["detected"]), listOf(catalog["custom"])
		for _, row := range objects(custom) {
			row["id"] = strings.TrimPrefix(str(row["route"]), cli.CustomPrefix)
		}
	}
	l.mu.Lock()
	models := object{}
	for route, list := range l.models {
		rows := []any{}
		for _, model := range list {
			rows = append(rows, modelRow(model))
		}
		models[route] = rows
	}
	l.mu.Unlock()
	_ = l.r.change(l.r.ctx, func(st *teamState) error {
		local := st.objectField("localAgents")
		if custom != nil && string(mustJSON(local["custom"])) != string(mustJSON(custom)) {
			local["custom"] = custom
			st.touch("localAgents")
		}
		if string(mustJSON(local["detected"])) == string(mustJSON(detected)) && string(mustJSON(local["models"])) == string(mustJSON(models)) {
			return nil
		}
		local["detected"] = detected
		local["models"] = models
		st.touch("localAgents")
		return nil
	})
}

// modelRow is a CLI's model as the catalog lists it.
func modelRow(model cli.Model) object {
	row := object{"id": model.ID, "name": model.Name}
	if model.Description != "" {
		row["description"] = model.Description
	}
	if len(model.InputModalities) > 0 {
		row["inputModalities"] = model.InputModalities
	}
	if model.Efforts != nil {
		efforts := []any{}
		for _, effort := range model.Efforts {
			entry := object{"id": effort.ID, "name": effort.Name}
			if effort.Description != "" {
				entry["description"] = effort.Description
			}
			efforts = append(efforts, entry)
		}
		reasoning := object{"efforts": efforts}
		if model.DefaultEffort != "" {
			reasoning["defaultEffort"] = model.DefaultEffort
		}
		row["reasoning"] = reasoning
	}
	if len(model.Options) > 0 {
		var options []any
		_ = decode(mustJSON(model.Options), &options)
		row["options"] = options
	}
	return row
}

// models asks a CLI which models it serves, once; a failure is not kept, so the
// next look tries again (adapter.js probeModels).
func (l *localAgents) probeModels(ctx context.Context, route string) []cli.Model {
	return l.probeModelsFor(ctx, route, nil)
}

func (l *localAgents) probeModelsFor(ctx context.Context, route string, target *sandbox.Target) []cli.Model {
	list, _ := l.readModels(ctx, route, target, false)
	return list
}

func (l *localAgents) readModels(ctx context.Context, route string, target *sandbox.Target, fresh bool) (list []cli.Model, err error) {
	l.mu.Lock()
	if cached, ok := l.models[route]; ok && !fresh {
		l.mu.Unlock()
		return cached, nil
	}
	if probe := l.probes[route]; probe != nil {
		l.mu.Unlock()
		select {
		case <-probe.done:
			if probe.err != nil {
				return nil, probe.err
			}
		case <-ctx.Done():
			return nil, ctx.Err()
		}
		l.mu.Lock()
		defer l.mu.Unlock()
		return l.models[route], nil
	}
	probe := &modelProbe{done: make(chan struct{})}
	l.probes[route] = probe
	l.mu.Unlock()
	defer func() {
		l.mu.Lock()
		if l.probes[route] == probe {
			delete(l.probes, route)
		}
		probe.err = err
		close(probe.done)
		l.mu.Unlock()
	}()
	probeCtx, cancel := context.WithTimeout(ctx, 45*time.Second)
	defer cancel()
	list, err = l.readCLIModels(probeCtx, route, target)
	if err != nil && !errors.Is(err, cli.ErrNoCatalog) {
		return nil, err
	}
	l.mu.Lock()
	if l.probes[route] != probe {
		l.mu.Unlock()
		return nil, refused("The local agent changed while reading its models.")
	}
	l.models[route] = list
	l.mu.Unlock()
	l.publish()
	return list, nil
}

func (l *localAgents) readCLIModels(ctx context.Context, route string, target *sandbox.Target) ([]cli.Model, error) {
	if kind, _, _ := sandbox.RouteInfo(route); sandbox.SupportsACP(kind) {
		if target == nil {
			var err error
			target, err = l.sandboxCatalogTarget(ctx, route)
			if err != nil {
				return nil, err
			}
		}
		return cli.ListSandboxModels(ctx, route, *target)
	}
	def, ok := l.lookup(route)
	if !ok {
		return nil, cli.ErrNoCatalog
	}
	engine, err := cli.NewEngine(def, l.launch())
	if err != nil {
		return nil, err
	}
	defer engine.Close(context.Background())
	dir, err := os.MkdirTemp("", "godbot-probe-")
	if err != nil {
		return nil, err
	}
	defer os.RemoveAll(dir)
	return engine.ListModels(ctx, dir)
}

// listModels is a route's models as local-agent-models answers: the CLI's
// default, what it listed, and what a Bot runs on.
func (l *localAgents) listModels(route string) []any {
	l.mu.Lock()
	list := l.models[route]
	l.mu.Unlock()
	out := []any{object{"provider": route, "id": "default", "name": "CLI default"}}
	seen := map[string]bool{"default": true}
	for _, model := range list {
		row := modelRow(model)
		row["provider"] = route
		if model.ID == "default" {
			out[0] = row
			continue
		}
		out = append(out, row)
		seen[model.ID] = true
	}
	l.r.read(func(st *teamState) {
		for _, bot := range st.all("bots") {
			provider, id := splitRef(firstString(bot["model"], bot["appliedModel"]))
			if provider == route && id != "" && !seen[id] {
				seen[id] = true
				out = append(out, object{"provider": route, "id": id, "name": id})
			}
		}
	})
	return out
}

// offered is a model's options (model-options.js optionsOf).
func (l *localAgents) offered(route, model string) []cli.ModelOption {
	return l.modelInfo(route, model).Options
}

func (l *localAgents) modelInfo(route, model string) cli.Model {
	l.mu.Lock()
	defer l.mu.Unlock()
	for _, entry := range l.models[route] {
		if entry.ID == model {
			return entry
		}
	}
	return cli.Model{ID: model, Name: model}
}

// resolveLocalModel is core/models.js resolveLocalModel: a full ref only, so a
// short name never moves a Bot onto a CLI; the CLI is asked when Godbot does not
// know the model yet.
func (l *localAgents) resolveLocalModel(ctx context.Context, ref string) (string, error) {
	route, model := splitRef(ref)
	if !l.hasModelRoute(route) || model == "" {
		return "", refused("Model " + ref + " is not available. Available models: none")
	}
	known := func() []string {
		var ids []string
		for _, row := range l.listModels(route) {
			ids = append(ids, str(obj(row)["id"]))
		}
		return ids
	}
	if slices.Contains(known(), model) {
		return ref, nil
	}
	l.probeModels(ctx, route)
	ids := known()
	if slices.Contains(ids, model) {
		return ref, nil
	}
	refs := make([]string, 0, len(ids))
	for _, id := range ids {
		refs = append(refs, route+"/"+id)
	}
	return "", refused("Model " + ref + " is not available. Available models: " + strings.Join(refs, ", "))
}

func (l *localAgents) hasModelRoute(route string) bool {
	if kind, _, _ := sandbox.RouteInfo(route); sandbox.SupportsACP(kind) {
		return true
	}
	_, ok := l.lookup(route)
	return ok
}

// localRoute is a Route for a step that runs on a local agent.
func (l *localAgents) route(provider, model string) agent.Route {
	entry := l.modelInfo(provider, model)
	info := llm.ModelInfo{ID: model, Name: entry.Name, DefaultEffort: entry.DefaultEffort}
	for _, effort := range entry.Efforts {
		info.Efforts = append(info.Efforts, llm.EffortLevel{ID: effort.ID, Name: effort.Name, Description: effort.Description})
	}
	return agent.Route{Provider: provider, Model: model, Info: info}
}

// endpoint serves the Local agents page's endpoints.
func (l *localAgents) endpoint(ctx context.Context, endpoint string, body map[string]any) (any, error) {
	switch endpoint {
	case "local-agents":
		l.scan()
		l.probe(ctx)
		return l.view(), nil
	case "local-agent-refresh":
		l.clearSlashCache()
		l.mu.Lock()
		l.models = map[string][]cli.Model{}
		clear(l.probes)
		for _, entry := range l.found {
			entry.signedIn = nil
		}
		l.mu.Unlock()
		l.scan()
		l.probe(ctx)
		return l.view(), nil
	case "local-agent-models":
		route := str(body["route"])
		if !l.hasModelRoute(route) {
			return []any{}, nil
		}
		if fresh, _ := body["fresh"].(bool); fresh {
			if _, err := l.readModels(ctx, route, nil, true); err != nil {
				return nil, err
			}
		} else {
			l.probeModels(ctx, route)
		}
		return l.listModels(route), nil
	}
	return nil, refused("Unknown endpoint " + endpoint)
}

func (l *localAgents) view() object {
	if l.r.cfg.mobileAgents != nil {
		return l.mobileCatalog()
	}
	return object{"available": true, "detected": l.detected(), "custom": l.customView()}
}

// routeOf is the local agent route a session's Bot runs on.
func (l *localAgents) routeOf(sessionID string) (string, bool) {
	var ref string
	l.r.read(func(st *teamState) {
		if bot := st.bot(st.idx.owners[sessionID].BotID); bot != nil {
			ref = firstString(bot["model"], bot["appliedModel"])
		}
	})
	if !isLocalRef(ref) {
		return "", false
	}
	route, _ := splitRef(ref)
	return route, true
}
