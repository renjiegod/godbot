// Ported from src/host/team-runtime/core/local-agents/adapter.js and
// src/host/team-runtime/local-agents.js. The stall and timeout limits are patterned
// on LoopForge's internal/procwatch (MIT, Copyright (C) 2026 Tencent, commit
// d458451). See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

// Limits of a live CLI session (adapter.js).
const (
	// IdleClose: a process the CLI said nothing in for this long leaves; the native
	// session stays and the next turn resumes it.
	IdleClose = 10 * time.Minute
	// BackgroundIdleClose: background tasks die with their process, so a process
	// that still runs some stays until they end, but not this long without a word.
	BackgroundIdleClose = 2 * time.Hour
	// ReplyStall bounds the host's wait for progress from a native agent.
	ReplyStall = 10 * time.Minute
	// ReplayMessages and ReplayBytes bound the replay a new or unresumable native
	// session stands up on.
	ReplayMessages = 12
	ReplayBytes    = 24 * 1024
	replayTextCap  = 2000
)

// custom is the custom agents a route may name.
func (c RunnerConfig) custom() []CustomAgent {
	if c.CustomFor != nil {
		return c.CustomFor()
	}
	return c.Custom
}

// RunnerConfig configures a Runner.
type RunnerConfig struct {
	// WorkbenchContext is regenerated at each native dispatch. It is
	// neither memory nor part of the stable instructions or replay log.
	WorkbenchContext func(sessionID string, claimed []llm.Message, teamTools bool) string
	// Instructions is evaluated after AppendInput establishes the turn's origin.
	// Binding the route earlier can still see the previous turn's delegation.
	Instructions func(sessionID string) string
	// Context runs before session selection, including backup and strict ACP routes.
	Context             func(sessionID, route string, kind Kind, messages []llm.Message) (TurnContext, error)
	Clock               Clock         // SystemClock when nil
	IdleClose           time.Duration // IdleClose when zero
	BackgroundIdleClose time.Duration // BackgroundIdleClose when zero
	// Stall stops a turn without progress while no tool or approval is running.
	// Zero disables it.
	Stall time.Duration
	// TurnTimeout bounds a whole turn; zero disables it.
	TurnTimeout time.Duration
	Custom      []CustomAgent
	// CustomFor, when set, is the custom agents as the user keeps them now (they
	// change while the host runs); Custom is then ignored.
	CustomFor func() []CustomAgent
	// LaunchFor says how a route starts for an account; nil starts the installed
	// CLI as the account.
	LaunchFor func(route string, account *Account) Launch
	// Secrets resolves only the current Bot's grants at turn dispatch. Discovery,
	// sign-in, auxiliary requests and sandbox guests never use this hook.
	Secrets func(context.Context, string) ([]secrets.Named, error)
	// OnEvent receives every conversation's events, in order per conversation.
	OnEvent func(sessionID string, e Event)
	// OnRecord receives a conversation's native binding whenever it changes, for
	// the host to persist.
	OnRecord func(sessionID string, record Record)
	// ResolveImage loads an image block's bytes for the CLI.
	ResolveImage func(ctx context.Context, attachment json.RawMessage) (llm.Image, error)
	// ResolveFile gives the local CLI a handle to a read-only file attachment.
	ResolveFile func(session.FileRef) (string, error)
	// ResolveSkillPath resolves a server-validated cli-skill name to its SKILL.md path.
	ResolveSkillPath func(sessionID, route, cwd, name string) string
	// ReadFile verifies an attachment before it is handed to a sandbox guest.
	ReadFile func(session.FileRef) ([]byte, error)
	// OnDiagnostic receives the protocols' notable moments.
	OnDiagnostic func(sessionID, text string, fields map[string]any)
	toolOutcomes bool
}

// Record is what the host keeps to resume a conversation's native session.
type Record struct {
	ClaudeFork       *ClaudeFork      `json:"claudeFork,omitempty"`
	ContextStart     string           `json:"contextStart,omitempty"`
	ContextKey       string           `json:"contextKey,omitempty"`
	Route            string           `json:"route"`
	NativeID         string           `json:"nativeId,omitempty"`
	Handed           string           `json:"handed,omitempty"` // the last message the CLI has read
	Cwd              string           `json:"cwd,omitempty"`
	Model            string           `json:"model,omitempty"`
	Effort           string           `json:"effort,omitempty"` // the explicit ACP thought level applied to this session
	ACPOptions       []string         `json:"acpOptions,omitempty"`
	Preset           Preset           `json:"preset,omitempty"` // creation preset for DSH's persistent native session
	PromptHash       string           `json:"promptHash,omitempty"`
	AccountProfileID string           `json:"accountProfileId,omitempty"`
	SandboxBinding   *sandbox.Binding `json:"sandboxBinding,omitempty"`
	ACPProfileKey    string           `json:"acpProfileKey,omitempty"`
}

// TurnContext is rebuilt at dispatch. Data is never put in developer instructions.
type TurnContext struct {
	// Keep a live thread across additions. A missing fingerprint requires a
	// clean thread, even if a note with the same ID was edited in place.
	Policy              string
	Inventory           map[[sha256.Size]byte]struct{}
	Restricted          bool
	Key                 string
	SharedKey           string // matching shared context for a private turn, if any
	Data                string
	DisableNativeMemory bool
}

func containsInventory(next, previous map[[sha256.Size]byte]struct{}) bool {
	for key := range previous {
		if _, ok := next[key]; !ok {
			return false
		}
	}
	return true
}

// Turn is a turn the engine asks a CLI Bot to run.
type Turn struct {
	claimed          []llm.Message
	context          TurnContext
	SessionID        string
	TurnID           string
	Route            string
	Model            string
	Effort           string
	Preset           Preset
	Cwd              string
	Env              map[string]string
	Account          *Account
	Sandbox          *sandbox.Target
	Instructions     string
	MCP              *MCP
	RequireTeamTools bool
	// Messages is the conversation as the engine holds it, ending with this turn's
	// input. What the CLI has read (Record.Handed) is not sent again; a new or
	// unresumable native session is replayed the last 12 messages or 24 KB.
	Messages []llm.Message
	// Record is the saved binding; zero for a conversation the CLI never saw.
	Record Record
	// Options are the model's per-turn options in the CLI's own values
	// (model-options.js nativeOptions): option id → native value, nil where the
	// Bot has no pick and the CLI's own setting applies.
	Options map[string]any
	// Delivery is the Bot inbox delivery the turn reads, for a CLI that names the
	// turn it reads it in (Codex): nil for any other turn.
	Delivery *Delivery
	// Strict ACP turns read only the input just claimed by Godbot and dispatch
	// only after the host has saved their native binding and attempt.
	ACPProfileKey   string
	ACPInput        []llm.Message
	BeforeACPPrompt func(context.Context, Record) error
}

// Delivery is how a turn that reads a Bot inbox delivery reports it: where the CLI
// will record it before it is sent, the turn the CLI names for it, or a refusal.
type Delivery struct {
	// ID is the marker the input carries (turns.InboxMarker).
	ID       string
	Starting func(binding json.RawMessage) error
	Accepted func(native json.RawMessage)
	Refused  func(err error, unknown bool)
}

// ContextState is how full a conversation's CLI context is, and how often the CLI
// condensed it on its own.
type ContextState struct {
	Used        int
	Size        int
	Compactions int
}

// Runner keeps a live CLI session per Godbot conversation.
type Runner struct {
	cfg   RunnerConfig
	clock Clock

	mu      sync.Mutex
	live    map[string]*live
	engines map[string]*Engine
}

// NewRunner returns a Runner.
func NewRunner(cfg RunnerConfig) *Runner {
	if cfg.Clock == nil {
		cfg.Clock = SystemClock
	}
	if cfg.IdleClose == 0 {
		cfg.IdleClose = IdleClose
	}
	if cfg.BackgroundIdleClose == 0 {
		cfg.BackgroundIdleClose = BackgroundIdleClose
	}
	return &Runner{cfg: cfg, clock: cfg.Clock, live: map[string]*live{}, engines: map[string]*Engine{}}
}

type live struct {
	id            string
	def           Definition
	engine        *Engine
	sandboxTag    string
	acpProfileKey string

	mu              sync.Mutex
	gen             int
	session         *Session
	sandboxOpening  context.CancelFunc
	sandboxDetached bool
	model           string
	preset          Preset
	cwd             string
	mcpURL          string
	record          Record
	handedBefore    string
	promptBefore    string
	// A live thread already holds this projection. Never persist data bodies.
	dataHash     [sha256.Size]byte
	memoryPolicy string
	inventory    map[[sha256.Size]byte]struct{}
	turn         string
	current      *Turn
	retried      bool
	queue        [][]Input
	pending      map[string]Request
	tools        map[string]bool
	bridgeCalls  int
	idle         Timer
	stall        Timer
	stallEpoch   uint64
	timeout      Timer
	heard        time.Time
	ownTurn      bool   // the CLI runs a turn of its own now
	muted        bool   // the user stopped: the CLI's own words go nowhere until its turn ends
	unshown      string // what the CLI said in its own turns, not shown yet
	context      ContextState
}

func engineKey(route string, account *Account) string {
	if account == nil {
		return route
	}
	return route + "\x00" + account.ID + "\x00" + account.Home
}

func (r *Runner) engineFor(def Definition, account *Account) (*Engine, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	key := engineKey(def.Route(), account)
	if e := r.engines[key]; e != nil {
		return e, nil
	}
	e, err := r.newEngine(def, account, nil)
	if err == nil {
		r.engines[key] = e
	}
	return e, err
}

func (r *Runner) newEngine(def Definition, account *Account, grants map[string]string) (*Engine, error) {
	launch := Launch{Account: account}
	if r.cfg.LaunchFor != nil {
		launch = r.cfg.LaunchFor(def.Route(), account)
		if launch.Account == nil {
			launch.Account = account
		}
	}
	launch.grants = grants
	return NewEngine(def, launch)
}

func (r *Runner) get(sessionID string) *live {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.live[sessionID]
}

// Start runs a turn: it opens or reuses the conversation's CLI session, sends what
// the CLI has not read, and returns once the CLI has the input. The turn's events
// and its end reach OnEvent.
func (r *Runner) Start(ctx context.Context, turn Turn) error {
	strict := turn.ACPProfileKey != ""
	def, ok := Lookup(turn.Route, r.cfg.custom())
	tag := ""
	if turn.Sandbox != nil {
		def, ok = sandboxDefinition(turn.Route, turn.Sandbox)
		tag = turn.Sandbox.Binding.Tag()
	}
	if !ok {
		return coded(CodeMissing, "unknown local agent route "+turn.Route)
	}
	if strict && (!def.SupportsStrictRouting() || turn.BeforeACPPrompt == nil || len(turn.Options) > 0) {
		return coded(CodeError, "strict ACP requires a qualified agent, a dispatch hook and supported model options")
	}
	if strict {
		if turn.Record.NativeID != "" && (turn.Record.ACPProfileKey != turn.ACPProfileKey || turn.Record.Route != turn.Route || turn.Record.Cwd != turn.Cwd) {
			return coded(CodeError, "the recorded ACP session belongs to a different binding")
		}
		turn.Record.ACPProfileKey = turn.ACPProfileKey
	}
	if r.cfg.Instructions != nil {
		turn.Instructions = r.cfg.Instructions(turn.SessionID)
	}
	if r.cfg.Context != nil {
		data, err := r.cfg.Context(turn.SessionID, turn.Route, def.Kind, turn.Messages)
		if err != nil {
			return err
		}
		turn.context = data
		turn.Messages = WithoutMemory(turn.Messages)
		turn.ACPInput = WithoutMemory(turn.ACPInput)
	}
	var engine *Engine
	if turn.Sandbox == nil {
		var err error
		var grants map[string]string
		if r.cfg.Secrets != nil && turn.Account == nil {
			values, err := r.cfg.Secrets(ctx, turn.SessionID)
			if err != nil {
				return err
			}
			grants = secrets.Environment(values)
		}
		if len(grants) != 0 || strict || turn.Route == CursorRoute || turn.Route == OpenCodeRoute {
			// Process environment and some ACP preferences are process-wide.
			// Never put a credential-bearing engine in the shared route pool.
			prior := r.get(turn.SessionID)
			if prior != nil && prior.engine != nil && prior.def.Route() == turn.Route &&
				prior.acpProfileKey == turn.ACPProfileKey && maps.Equal(prior.engine.Launch.grants, grants) &&
				engineKey(turn.Route, prior.engine.Launch.Account) == engineKey(turn.Route, turn.Account) {
				engine = prior.engine
			} else {
				engine, err = r.newEngine(def, turn.Account, grants)
			}
		} else {
			engine, err = r.engineFor(def, turn.Account)
		}
		if err != nil {
			return err
		}
	}
	r.mu.Lock()
	lv := r.live[turn.SessionID]
	if lv == nil || lv.engine != engine || lv.sandboxTag != tag || lv.acpProfileKey != turn.ACPProfileKey {
		if lv != nil {
			r.mu.Unlock()
			if err := r.closeLive(ctx, lv, TextSessionClosed, CodeInterrupted); err != nil {
				return err
			}
			r.mu.Lock()
		}
		lv = &live{id: turn.SessionID, def: def, engine: engine, sandboxTag: tag, acpProfileKey: turn.ACPProfileKey, record: turn.Record, pending: map[string]Request{}}
		lv.record.Route = turn.Route
		r.live[turn.SessionID] = lv
	}
	r.mu.Unlock()

	lv.mu.Lock()
	if lv.sandboxDetached {
		lv.mu.Unlock()
		return coded(CodeBusy, "Sandbox process cleanup is still pending")
	}
	if lv.turn != "" {
		lv.mu.Unlock()
		return ErrBusy
	}
	if turn.Record.NativeID != "" && lv.session == nil {
		lv.record = turn.Record
		lv.record.Route = turn.Route
	}
	// A persisted thread can contain revoked information, including pre-upgrade
	// system instructions. Rebuild it from the filtered conversation on change.
	changed := turn.context.Key != "" && lv.record.ContextKey != turn.context.Key
	if changed && lv.session != nil && lv.memoryPolicy != "" && lv.memoryPolicy == turn.context.Policy && containsInventory(turn.context.Inventory, lv.inventory) {
		changed = false
	}
	lv.memoryPolicy, lv.inventory = turn.context.Policy, turn.context.Inventory
	if changed {
		if turn.context.Restricted || lv.record.ContextKey != "" {
			lv.record.ContextStart = turn.replayStart(lv.record)
		}
		lv.record.ClaudeFork = nil
		lv.record.NativeID, lv.record.Handed, lv.record.PromptHash = "", "", ""
	}
	if turn.context.Key != "" {
		lv.record.ContextKey = turn.context.Key
	}
	// Reopen the native session when its preset, folder or tool endpoint changes.
	// A model change retunes the live session where the CLI supports it.
	resetACP := def.Kind == KindACP && !strict && acpRestoreDefault(turn, lv.record)
	reopen := lv.session != nil && (changed || lv.session.Dead() || lv.preset != turn.Preset || lv.cwd != turn.Cwd || lv.mcpURL != mcpURL(turn.MCP) || turn.RequireTeamTools && !lv.session.Capabilities().TeamTools || resetACP)
	if liveClaude, ok := nativeOf[*claudeSession](lv.session); ok {
		reopen = reopen || liveClaude.lifecycleSettingsChanged(turn.Effort, turn.Options)
	}
	var retune interface {
		retune(context.Context, string) error
	}
	if !reopen && lv.session != nil && lv.model != turn.Model {
		if native, ok := lv.session.native.(interface {
			retune(context.Context, string) error
		}); ok {
			retune = native
		} else {
			reopen = true
		}
	}
	lv.turn = turn.TurnID
	lv.tools = nil
	lv.bridgeCalls = 0
	t := turn
	lv.current = &t
	lv.retried = false
	lv.muted = false
	lv.stopTimer(&lv.idle)
	lv.mu.Unlock()
	if retune != nil {
		if err := retune.retune(ctx, turn.Model); err == nil {
			lv.mu.Lock()
			lv.model = turn.Model
			lv.record.Model = turn.Model
			lv.mu.Unlock()
		} else {
			reopen = true
		}
	}
	var runErr error
	if reopen {
		runErr = r.dropSession(lv)
	}
	if runErr == nil {
		runErr = r.run(ctx, lv, turn)
	}
	if runErr != nil {
		lv.mu.Lock()
		lv.dataHash = [sha256.Size]byte{}
		if lv.turn == turn.TurnID {
			lv.turn = ""
			lv.current = nil
			lv.stopTimer(&lv.stall)
			lv.stopTimer(&lv.timeout)
		}
		lv.armIdle(r)
		lv.mu.Unlock()
		if strict {
			if cleanup := r.closeLive(context.Background(), lv, TextSessionClosed, CodeInterrupted); cleanup != nil {
				return errors.Join(runErr, ErrBusy, cleanup)
			}
		}
		if engine != nil {
			runErr = maskedError(engine.mask, runErr)
		}
		return runErr
	}
	return nil
}

func (lv *live) stopTimer(timer *Timer) {
	if *timer != nil {
		(*timer).Stop()
		*timer = nil
	}
}

func acpRestoreDefault(turn Turn, previous Record) bool {
	useCLIModel := turn.Model == "" || turn.Model == "default"
	hadExplicitModel := previous.Model != "" && previous.Model != "default"
	if (useCLIModel && hadExplicitModel) || (previous.Effort != "" && turn.Effort == "") {
		return true
	}
	for _, option := range previous.ACPOptions {
		if turn.Options[option] == nil {
			return true
		}
	}
	return false
}

func recordACPSettings(record *Record, turn Turn, possiblyPartial bool) {
	options := []string{}
	if possiblyPartial {
		options = slices.Clone(record.ACPOptions)
	}
	for id, value := range turn.Options {
		if value != nil {
			options = append(options, id)
		}
	}
	slices.Sort(options)
	record.ACPOptions = slices.Compact(options)
	if !possiblyPartial || turn.Effort != "" {
		record.Effort = turn.Effort
	}
}

// run opens the session if it has none and sends the turn's input.
func (r *Runner) run(ctx context.Context, lv *live, turn Turn) error {
	lv.mu.Lock()
	session := lv.session
	resume := lv.record.NativeID
	claudeFork := lv.record.ClaudeFork
	strict := turn.ACPProfileKey != ""
	restoreDefault := lv.def.Kind == KindACP && !strict && acpRestoreDefault(turn, lv.record)
	dshPresetChanged := turn.Route == DSHRoute && lv.record.Preset != turn.Preset
	lv.mu.Unlock()
	newSession := false
	if session == nil {
		// ACP agents can retain native selections when resuming. A fresh session
		// starts at the CLI's defaults and receives the chat history.
		if restoreDefault || dshPresetChanged {
			resume = ""
		}
		o := OpenOptions{ClaudeFork: claudeFork, DisableNativeMemory: turn.context.DisableNativeMemory, Cwd: turn.Cwd, Env: turn.Env, ResumeID: resume, Preset: turn.Preset, Model: turn.Model, Effort: turn.Effort, MCP: turn.MCP, RequireTeamTools: turn.RequireTeamTools, StrictACP: strict, toolOutcomes: r.cfg.toolOutcomes,
			claudeThinking: turn.Options[claudeThinkingOption],
			OnDiagnostic: func(text string, fields map[string]any) {
				if r.cfg.OnDiagnostic != nil {
					r.cfg.OnDiagnostic(turn.SessionID, text, fields)
				}
			}}
		if lv.def.Kind == KindACP && !strict {
			o.Effort = ""
		}
		// Claude Code appends the team instructions to its system prompt and Codex
		// takes them as a new thread's developer instructions. ACP only
		// appends them natively if the agent declares that capability.
		o.Instructions = turn.Instructions
		lv.mu.Lock()
		lv.gen++
		gen := lv.gen
		openCtx := ctx
		if turn.Sandbox != nil {
			if lv.sandboxDetached {
				lv.mu.Unlock()
				return coded(CodeInterrupted, TextSessionClosed)
			}
			var cancel context.CancelFunc
			openCtx, cancel = context.WithCancel(ctx)
			lv.sandboxOpening = cancel
			defer cancel()
		}
		lv.mu.Unlock()
		onEvent := func(e Event) { r.handle(lv, gen, e) }
		var opened *Session
		var err error
		if turn.Sandbox != nil {
			opened, err = openSandbox(openCtx, lv.def, *turn.Sandbox, o, onEvent)
		} else {
			opened, err = lv.engine.Open(openCtx, o, onEvent)
		}
		lv.mu.Lock()
		lv.sandboxOpening = nil
		if err != nil {
			lv.mu.Unlock()
			return err
		}
		if cause := context.Cause(openCtx); turn.Sandbox != nil && cause != nil {
			lv.mu.Unlock()
			_ = opened.ForceClose(context.Background())
			return cause
		}
		native := opened.NativeID()
		lv.session = opened
		lv.dataHash = [sha256.Size]byte{}
		lv.model, lv.preset, lv.cwd = turn.Model, turn.Preset, turn.Cwd
		lv.mcpURL = mcpURL(turn.MCP)
		// A resume that failed over to a new native session lost the conversation:
		// it is replayed.
		newSession = resume == "" || (native != "" && native != resume)
		if native != "" {
			lv.record.NativeID = native
		}
		if newSession {
			lv.record.Handed = ""
			lv.record.PromptHash = ""
		}
		lv.record.Cwd, lv.record.Model = turn.Cwd, turn.Model
		if turn.Route == DSHRoute {
			lv.record.Preset = turn.Preset
		}
		if turn.Sandbox != nil {
			binding := turn.Sandbox.Binding
			lv.record.AccountProfileID, lv.record.SandboxBinding = turn.Sandbox.Account.ID, &binding
		}
		lv.mu.Unlock()
		session = opened
	}

	if turn.MCP != nil && lv.def.Kind == KindACP && !session.Capabilities().TeamTools {
		if turn.RequireTeamTools || strict || turn.Delivery != nil {
			return coded(CodeError, "this task requires Godbot tools, but the agent did not accept the MCP connection")
		}
		r.notice(lv, turn.TurnID, "Godbot tools unavailable", "This conversation has no team tools. Delegation and work board actions are unavailable.")
	}
	if newSession && resume != "" {
		r.notice(lv, turn.TurnID, "Native history unavailable", "The original session was not found. A new session will receive recent conversation history.")
	}
	if configurable, ok := session.native.(interface {
		configureTurn(context.Context, string, map[string]any) error
	}); ok && !strict {
		if err := configurable.configureTurn(ctx, turn.Effort, turn.Options); err != nil {
			if lv.def.Kind == KindACP {
				// A multi-option request may have changed some controls before
				// failing. Reset those too if the user clears them on retry.
				lv.mu.Lock()
				recordACPSettings(&lv.record, turn, true)
				record := lv.record
				lv.mu.Unlock()
				r.persist(lv.id, record)
			}
			return err
		}
	}
	lv.mu.Lock()
	record := lv.record
	previousData := lv.dataHash
	lv.mu.Unlock()
	hash := ""
	if turn.Instructions != "" {
		sum := sha256.Sum256([]byte(turn.Instructions))
		hash = hex.EncodeToString(sum[:])
	}
	at := -1
	if record.Handed != "" {
		for i, m := range turn.Messages {
			if m.ID == record.Handed {
				at = i
			}
		}
	}
	fresh := record.Handed == "" || at == -1
	acp, _ := session.native.(*acpSession)
	nativeHead := newSession && acp != nil && acp.nativeInstructions
	resolve := r.attachmentResolver(session, strict)
	cmdName, cmdArgs, isNativeCmd := extractNativeSlash(turn.claimed)
	var blocks []Input
	var dataHash [sha256.Size]byte
	if isNativeCmd {
		// Explicit native CLI slash commands must arrive at character 0 without
		// runtime/memory/instruction prefixes. Deferred context hashes stay
		// unadvanced so the next normal turn still delivers them.
		dataHash = previousData
		if !newSession {
			hash = record.PromptHash
		}
		if lv.def.Kind == KindCodex && (cmdName == "review" || cmdName == "compact") {
			blocks = []Input{{Type: "codex-command", Command: cmdName, Text: cmdArgs}}
		} else {
			rawCmd := "/" + cmdName
			if cmdArgs != "" {
				rawCmd += " " + cmdArgs
			}
			blocks = []Input{TextInput(rawCmd)}
		}
	} else {
		if strict {
			blocks = renderDelta(ctx, turn.ACPInput, resolve)
		} else if fresh {
			head := ""
			if lv.def.Kind == KindACP && newSession && !nativeHead {
				head = turn.Instructions
			}
			blocks = renderReplay(ctx, replayWindow(turn.Messages, record.ContextStart, turn.claimed), head, resolve)
		} else {
			blocks = renderDelta(ctx, turn.Messages[at+1:], resolve)
		}
		if turn.context.Data != "" {
			dataHash = sha256.Sum256([]byte(turn.context.Data))
		}
		if len(blocks) > 0 && (fresh || dataHash != previousData) {
			data := turn.context.Data
			if data == "" && !fresh && previousData != ([sha256.Size]byte{}) {
				data = "The previous Godbot memory context has been cleared."
			}
			if data != "" {
				blocks = mergeTextBlocks(append([]Input{TextInput(data)}, blocks...))
			}
		}
		switch {
		case turn.Instructions == "" || nativeHead:
		case strict && (newSession || record.PromptHash != hash):
			header := TextInput("Follow these instructions from the user's team for this conversation.\n\n" + turn.Instructions)
			blocks = mergeTextBlocks(append([]Input{header}, blocks...))
		case strict:
		case newSession && lv.def.Kind != KindACP:
			// The new session took them when it opened.
		case newSession && lv.def.Kind == KindACP:
			if len(blocks) == 0 {
				blocks = []Input{TextInput("Follow these instructions from the user's team for everything you do here. Respect higher-priority rules and permission limits.\n\n" + turn.Instructions)}
			}
		case record.PromptHash != hash:
			updated := "Updated team instructions (replace earlier ones):\n\n" + turn.Instructions
			if thread, ok := session.native.(*codexThread); ok {
				if err := thread.instruct(ctx, updated); err != nil {
					return err
				}
			} else {
				blocks = mergeTextBlocks(append([]Input{TextInput(updated)}, blocks...))
			}
		}
	}
	lv.mu.Lock()
	if len(blocks) > 0 {
		lv.dataHash = dataHash
	}
	lv.handedBefore = lv.record.Handed
	lv.promptBefore = lv.record.PromptHash
	if lv.def.Kind == KindACP && !strict {
		recordACPSettings(&lv.record, turn, false)
	}
	if n := len(turn.Messages); n > 0 {
		lv.record.Handed = turn.Messages[n-1].ID
	}
	if hash != "" {
		lv.record.PromptHash = hash
	}
	record = lv.record
	r.armTurnLimits(lv, turn.TurnID)
	lv.mu.Unlock()
	r.persist(lv.id, record)
	if len(blocks) == 0 {
		if strict {
			return coded(CodeError, "the strict ACP turn has no input to dispatch")
		}
		// Nothing the CLI has not read: the turn has nothing to do.
		end := turns.EndReason{Kind: turns.EndCompleted}
		r.handle(lv, r.genOf(lv), Event{Type: EventDone, TurnID: turn.TurnID, Status: "completed", End: &end})
		return nil
	}
	if o, ok := session.native.(interface{ setTurnOptions(map[string]any) }); ok {
		o.setTurnOptions(turn.Options)
	}
	d := turn.Delivery
	if d != nil && lv.def.Kind == KindCodex {
		// Where the CLI records the delivery is saved before it is sent, and the
		// input carries its marker, so a lost receipt can be read back.
		binding, _ := json.Marshal(map[string]string{"route": turn.Route, "cliSessionId": session.NativeID(), "cwd": turn.Cwd})
		if err := d.Starting(binding); err != nil {
			// Nothing was sent: the input is still unread.
			lv.mu.Lock()
			lv.record.Handed = lv.handedBefore
			lv.record.PromptHash = lv.promptBefore
			lv.dataHash = [sha256.Size]byte{}
			record := lv.record
			lv.mu.Unlock()
			r.persist(lv.id, record)
			return err
		}
		blocks = mergeTextBlocks(append(blocks, TextInput(turns.InboxMarker(d.ID))))
	} else {
		d = nil
	}
	var barrier func(context.Context) error
	if strict {
		barrier = func(ctx context.Context) error { return turn.BeforeACPPrompt(ctx, record) }
	}
	if !isNativeCmd {
		blocks = r.withWorkbenchContext(turn.SessionID, turn.claimed, session, blocks)
		if lv.def.Kind == KindCodex {
			if skills := codexSkillBlocks(turn.claimed, turn.SessionID, turn.Route, turn.Cwd, r.cfg.ResolveSkillPath); len(skills) > 0 {
				blocks = append(blocks, skills...)
			}
		}
	}
	named, err := session.startNamed(ctx, turn.TurnID, blocks, turn.Effort, barrier)
	if err != nil {
		r.rollback(lv)
		if d != nil {
			d.Refused(err, DeliveryUnknown(err))
		}
		return err
	}
	if d != nil && named != "" {
		native, _ := json.Marshal(map[string]string{"turnId": named})
		d.Accepted(native)
	}
	return nil
}

func mcpURL(mcp *MCP) string {
	if mcp == nil {
		return ""
	}
	return mcp.URL
}

// SteerTarget is the native turn a conversation's Codex runs now, for a Bot inbox
// delivery: the runner's turn, the CLI's own turn id, its thread and folder; ok
// false while no such turn can take a steer.
func (r *Runner) SteerTarget(sessionID string) (turnID, nativeTurn, thread, cwd string, ok bool) {
	lv := r.get(sessionID)
	if lv == nil {
		return "", "", "", "", false
	}
	lv.mu.Lock()
	turnID, session, muted, own, pending := lv.turn, lv.session, lv.muted, lv.ownTurn, len(lv.pending)
	cwd = lv.cwd
	lv.mu.Unlock()
	if lv.def.Kind != KindCodex || turnID == "" || session == nil || muted || own || pending > 0 || session.Dead() {
		return "", "", "", "", false
	}
	nativeTurn = session.NativeTurn(turnID)
	if nativeTurn == "" || len(session.Pending()) > 0 {
		return "", "", "", "", false
	}
	return turnID, nativeTurn, session.NativeID(), cwd, true
}

// SteerNative steers a Bot inbox delivery into the native turn SteerTarget named,
// only while it still runs.
func (r *Runner) SteerNative(ctx context.Context, sessionID, turnID, nativeTurn string, input []Input) error {
	lv := r.get(sessionID)
	if lv == nil {
		return ErrSteerRefused
	}
	lv.mu.Lock()
	current, session := lv.turn, lv.session
	lv.mu.Unlock()
	if current != turnID || session == nil {
		return ErrSteerRefused
	}
	return session.SteerNative(ctx, turnID, nativeTurn, input)
}

// NativeBusy reports a Codex that still runs a native turn of a conversation while
// the runner has no turn of its own there.
func (r *Runner) NativeBusy(sessionID string) bool {
	lv := r.get(sessionID)
	if lv == nil {
		return false
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.def.Kind == KindCodex && lv.turn == "" && lv.ownTurn
}

func (r *Runner) genOf(lv *live) int {
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.gen
}

func (r *Runner) persist(sessionID string, record Record) {
	if r.cfg.OnRecord != nil && record.ACPProfileKey == "" {
		r.cfg.OnRecord(sessionID, record)
	}
}

// rollback: a Claude Code that died before it reported its session never read the
// prompt it was handed; the marker goes back so the next turn sends it again.
func (r *Runner) rollback(lv *live) {
	lv.mu.Lock()
	cs, ok := nativeOf[*claudeSession](lv.session)
	if !ok || !cs.unread() {
		lv.mu.Unlock()
		return
	}
	lv.record.Handed = lv.handedBefore
	lv.record.PromptHash = lv.promptBefore
	lv.dataHash = [sha256.Size]byte{}
	record := lv.record
	lv.mu.Unlock()
	r.persist(lv.id, record)
}

func nativeOf[T native](s *Session) (T, bool) {
	var zero T
	if s == nil {
		return zero, false
	}
	n, ok := s.native.(T)
	return n, ok
}

func (r *Runner) resolveImage(ctx context.Context, block llm.Block) Input {
	if block.Offloaded {
		return TextInput("[image offloaded]")
	}
	if r.cfg.ResolveImage == nil || len(block.Attachment) == 0 {
		return TextInput("[image unavailable]")
	}
	image, err := r.cfg.ResolveImage(ctx, block.Attachment)
	if err != nil {
		return TextInput("[image unavailable]")
	}
	return Input{Type: "image", MediaType: image.MediaType, Data: encodeBase64(image.Data)}
}

func (r *Runner) resolveFile(ctx context.Context, attachment json.RawMessage, guest *sandbox.Execution) Input {
	var ref session.FileRef
	if json.Unmarshal(attachment, &ref) != nil {
		return TextInput("[file unavailable]")
	}
	path := ""
	switch {
	case guest != nil:
		if r.cfg.ReadFile != nil && ref.Bytes >= 0 && ref.Bytes <= sandbox.MaxGuestAttachmentBytes {
			if data, err := r.cfg.ReadFile(ref); err == nil {
				path, _ = guest.StageAttachment(ctx, ref, data)
			}
		}
	case r.cfg.ResolveFile != nil:
		path, _ = r.cfg.ResolveFile(ref)
	}
	return TextInput(agent.FileHandleText(ref, path))
}

// notice is an execution-history receipt. It stays out of the reply and
// conversation replay, even for sessions using non-text tools.
func (r *Runner) notice(lv *live, turnID, title, detail string) {
	if r.cfg.OnDiagnostic != nil {
		r.cfg.OnDiagnostic(lv.id, title, map[string]any{"detail": detail})
	}
	if r.cfg.OnEvent != nil {
		output, _ := json.Marshal(detail)
		r.cfg.OnEvent(lv.id, Event{Type: EventTool, TurnID: turnID, Tool: &ToolEvent{ID: newID(), Name: "Godbot", Title: title, Status: "updated", Output: output}})
	}
}

// armTurnLimits starts the stall and timeout clocks of a turn. Callers hold lv.mu.
func (r *Runner) armTurnLimits(lv *live, turnID string) {
	lv.heard = r.clock.Now()
	gen := lv.gen
	if r.cfg.TurnTimeout > 0 {
		lv.stopTimer(&lv.timeout)
		lv.timeout = r.clock.AfterFunc(r.cfg.TurnTimeout, func() {
			r.limit(lv, gen, turnID, 0, fmt.Sprintf("%s ran past %s without finishing; Godbot stopped the turn.", lv.def.Name, r.cfg.TurnTimeout))
		})
	}
	r.armStall(lv, turnID)
}

func (r *Runner) armStall(lv *live, turnID string) {
	lv.stopTimer(&lv.stall)
	lv.stallEpoch++
	if r.cfg.Stall <= 0 || len(lv.pending) > 0 || len(lv.tools) > 0 || lv.bridgeCalls > 0 {
		return
	}
	gen, epoch := lv.gen, lv.stallEpoch
	lv.stall = r.clock.AfterFunc(r.cfg.Stall, func() {
		r.limit(lv, gen, turnID, epoch, fmt.Sprintf("%s made no progress for %s; Godbot stopped the turn.", lv.def.Name, r.cfg.Stall))
	})
}

// holdStall covers a tool this runner's CLI handed to Godbot over the bridge.
func (r *Runner) holdStall(sessionID string) func() {
	lv := r.get(sessionID)
	if lv == nil {
		return func() {}
	}
	lv.mu.Lock()
	gen, turn := lv.gen, lv.turn
	if turn == "" {
		lv.mu.Unlock()
		return func() {}
	}
	lv.bridgeCalls++
	r.armStall(lv, turn)
	lv.mu.Unlock()
	return func() {
		lv.mu.Lock()
		defer lv.mu.Unlock()
		if lv.gen == gen && lv.turn == turn {
			lv.bridgeCalls--
			r.armStall(lv, turn)
		}
	}
}

// limit stops a turn that stalled or ran too long: its session closes, and the
// turn fails with TIMEOUT. The native session survives for the next turn.
func (r *Runner) limit(lv *live, gen int, turnID string, epoch uint64, detail string) {
	lv.mu.Lock()
	session := lv.session
	if lv.gen != gen || lv.turn != turnID || session == nil || (epoch != 0 && epoch != lv.stallEpoch) {
		lv.mu.Unlock()
		return
	}
	lv.mu.Unlock()
	ctx := context.Background()
	if closed, err := session.close(ctx, false, detail, llm.CodeTimeout, turnID); closed {
		_ = r.finishSessionClose(ctx, lv, session, err)
	}
}

// turnProgress tracks native work before deciding whether to restart the silence
// clock. Retry notices and background/accounting events do not extend it.
func (lv *live) turnProgress(e Event) bool {
	if lv.turn == "" || lv.turn != e.TurnID {
		return false
	}
	switch e.Type {
	case EventStarted, EventAccepted, EventRequest, EventCompaction:
		return true
	case EventText, EventThought:
		return e.Text != ""
	case EventTool:
		if e.Tool == nil || e.Tool.Late {
			return false
		}
		switch e.Tool.Status {
		case "running":
			if e.Tool.ID != "" {
				if lv.tools == nil {
					lv.tools = map[string]bool{}
				}
				lv.tools[e.Tool.ID] = true
			}
		case "updated", "pending":
		default:
			delete(lv.tools, e.Tool.ID)
		}
		return true
	}
	return false
}

// handle reads a session's event on its way to the engine.
func (r *Runner) handle(lv *live, gen int, e Event) {
	lv.mu.Lock()
	if gen != lv.gen {
		lv.mu.Unlock()
		return
	}
	lv.heard = r.clock.Now()
	session := lv.session
	forward := true
	var record *Record
	var answer *Answer
	var requestID string
	var next []Input
	var retry *Turn
	switch e.Type {
	case EventSession:
		if e.NativeID != "" && (e.NativeID != lv.record.NativeID || lv.record.ClaudeFork != nil) {
			lv.record.ClaudeFork = nil
			lv.record.NativeID = e.NativeID
			rec := lv.record
			record = &rec
		}
	case EventWithdraw:
		delete(lv.pending, e.CommandID)
		if lv.turn != "" && len(lv.pending) == 0 {
			r.armStall(lv, lv.turn)
		}
	case EventRequest:
		if decision, decided := presetAnswer(lv.preset, *e.Request); decided {
			// The preset answers what it already decides: full access allows,
			// read-only refuses a change.
			answer, requestID, forward = &decision, e.Request.ID, false
		} else {
			lv.pending[e.Request.ID] = *e.Request
		}
	case EventContext:
		if e.Context.Used > 0 {
			lv.context.Used = e.Context.Used
		}
		if e.Context.Size > 0 {
			lv.context.Size = e.Context.Size
		}
	case EventCompaction:
		if e.Compaction == "completed" {
			lv.context.Compactions++
			lv.dataHash = [sha256.Size]byte{}
			lv.record.PromptHash = ""
			rec := lv.record
			record = &rec
		}
	case EventBackground:
		switch e.Background.Of {
		case "reply":
			// The payload is complete and travels with its own Godbot turn.
		case "result":
			lv.ownTurn = false
			lv.muted = false
		case "text":
			lv.ownTurn = true
			if !lv.muted {
				lv.unshown += e.Background.Text
			}
		default:
			lv.ownTurn = true
		}
		forward = !lv.muted || e.Background.Of == "result"
	case EventDone:
		if e.TurnID != lv.turn {
			break
		}
		failed := e.Status == "failed" || e.Status == "lost"
		cs, isClaude := nativeOf[*claudeSession](session)
		switch {
		case lv.acpProfileKey == "" && e.Status == "completed" && len(lv.queue) > 0:
			// An ACP agent takes one prompt at a time: input that arrived meanwhile
			// goes out as the next prompt of the same turn.
			next = lv.queue[0]
			lv.queue = lv.queue[1:]
			lv.tools = nil
			lv.pending = map[string]Request{}
			r.armStall(lv, lv.turn)
			forward = false
		case failed && isClaude && cs.resumeLost() && !lv.retried && lv.current != nil:
			// The saved conversation is gone: once, start over in a new one with the
			// conversation replayed, so the user sees the answer, not this failure.
			lv.retried = true
			lv.record.ClaudeFork = nil
			lv.record.NativeID, lv.record.Handed, lv.record.PromptHash = "", "", ""
			rec := lv.record
			record = &rec
			retry = lv.current
			forward = false
		default:
			if failed && isClaude && cs.unread() {
				lv.record.Handed = lv.handedBefore
				lv.record.PromptHash = lv.promptBefore
				lv.dataHash = [sha256.Size]byte{}
				rec := lv.record
				record = &rec
			}
			lv.turn = ""
			lv.current = nil
			lv.queue = nil
			lv.pending = map[string]Request{}
			lv.tools = nil
			lv.stopTimer(&lv.stall)
			lv.stopTimer(&lv.timeout)
			lv.armIdle(r)
		}
	}
	if lv.turnProgress(e) {
		r.armStall(lv, lv.turn)
	}
	turnID := lv.turn
	lv.mu.Unlock()
	if record != nil {
		r.persist(lv.id, *record)
	}
	if answer != nil && session != nil {
		_ = session.Respond(context.Background(), requestID, *answer)
	}
	if next != nil && session != nil {
		if err := session.Start(context.Background(), turnID, next, ""); err != nil {
			failure := Classify(err, lv.def.SignIn)
			end := EndOf("failed", nil, failure, "")
			r.handle(lv, gen, Event{Type: EventDone, TurnID: turnID, Status: "failed", Failure: failure, End: &end})
		}
	}
	if retry != nil {
		go func() {
			err := r.dropSession(lv)
			if err == nil {
				err = r.run(context.Background(), lv, *retry)
			}
			if err != nil {
				failure := Classify(err, lv.def.SignIn)
				end := EndOf("failed", nil, failure, "")
				r.handle(lv, r.genOf(lv), Event{Type: EventDone, TurnID: retry.TurnID, Status: "failed", Failure: failure, End: &end})
			}
		}()
	}
	if forward && r.cfg.OnEvent != nil {
		r.cfg.OnEvent(lv.id, e)
	}
}

// presetAnswer is what the Bot's preset answers without asking.
func presetAnswer(preset Preset, request Request) (Answer, bool) {
	if request.Kind != RequestPermission {
		return Answer{}, false
	}
	switch {
	case preset == DangerFullAccess && !request.Explicit:
		if option := optionOf(request.Options, "allow"); option != "" {
			return Answer{Decision: option}, true
		}
	case preset == ReadOnly && request.Changes:
		if option := optionOf(request.Options, "reject"); option != "" {
			return Answer{Decision: option}, true
		}
		return Answer{Cancel: true}, true
	}
	return Answer{}, false
}

// optionOf is the agent's one-time option of a kind ("allow" or "reject"), else
// any of that kind: a one-time allow leaves the agent's saved rules as they were.
func optionOf(options []Option, kind string) string {
	for _, option := range options {
		if option.Kind == kind+"_once" {
			return option.ID
		}
	}
	for _, option := range options {
		if strings.HasPrefix(option.Kind, kind) {
			return option.ID
		}
	}
	return ""
}

// Approve settles a bridged permission request with the result of the approval
// tool: only the structured {"decision":"allow"} picks the agent's one-time allow;
// free text, an error or a denial refuses the action (SEM-APR-008).
func (r *Runner) Approve(ctx context.Context, sessionID, requestID, result string, isError bool) error {
	lv := r.get(sessionID)
	if lv == nil {
		return ErrInteractionEnded
	}
	lv.mu.Lock()
	request, ok := lv.pending[requestID]
	session := lv.session
	if ok {
		delete(lv.pending, requestID)
		if lv.turn != "" {
			r.armStall(lv, lv.turn)
		}
	}
	lv.mu.Unlock()
	if !ok || session == nil {
		return ErrInteractionEnded
	}
	var decision struct {
		Decision string `json:"decision"`
	}
	allow := !isError && json.Unmarshal([]byte(result), &decision) == nil && decision.Decision == "allow"
	if allow {
		if option := optionOf(request.Options, "allow"); option != "" {
			return session.Respond(ctx, requestID, Answer{Decision: option})
		}
	}
	return session.Respond(ctx, requestID, Answer{Cancel: true})
}

// Answer answers a request directly: a question, or a permission by option.
func (r *Runner) Answer(ctx context.Context, sessionID, requestID string, answer Answer) error {
	lv := r.get(sessionID)
	if lv == nil {
		return ErrInteractionEnded
	}
	lv.mu.Lock()
	_, ok := lv.pending[requestID]
	delete(lv.pending, requestID)
	session := lv.session
	if ok && lv.turn != "" {
		r.armStall(lv, lv.turn)
	}
	lv.mu.Unlock()
	if !ok || session == nil {
		return ErrInteractionEnded
	}
	return session.Respond(ctx, requestID, answer)
}

// Pending lists the requests that wait on a person.
func (r *Runner) Pending(sessionID string) []Request {
	lv := r.get(sessionID)
	if lv == nil {
		return nil
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	out := make([]Request, 0, len(lv.pending))
	for _, request := range lv.pending {
		out = append(out, request)
	}
	return out
}

// Steer adds input to the running turn: Codex and Claude Code take it into their
// turn; an ACP agent gets it as its next prompt within the same turn. A Codex
// refusal (ErrSteerRefused) leaves the input undelivered: it belongs to a later
// turn (SEM-INBOX-005). A user message never answers a pending request.
func (r *Runner) Steer(ctx context.Context, sessionID string, input []Input) error {
	return r.steer(ctx, sessionID, "", input, nil)
}

func (r *Runner) canSteerTurn(sessionID, turnID string) bool {
	lv := r.get(sessionID)
	if lv == nil {
		return false
	}
	lv.mu.Lock()
	session := lv.session
	ready := lv.turn == turnID && !lv.muted && !lv.ownTurn && len(lv.pending) == 0
	lv.mu.Unlock()
	return ready && session != nil && session.canSteerTurn(turnID)
}

func (r *Runner) withWorkbenchContext(id string, claimed []llm.Message, session *Session, input []Input) []Input {
	if len(input) != 0 && r.cfg.WorkbenchContext != nil {
		if data := r.cfg.WorkbenchContext(id, claimed, session.Capabilities().TeamTools); data != "" {
			return append([]Input{TextInput(data)}, input...)
		}
	}
	return input
}

func (r *Runner) steer(ctx context.Context, sessionID, expectedTurn string, input []Input, claimed []llm.Message) error {
	lv := r.get(sessionID)
	if lv == nil {
		return ErrTurnEnded
	}
	if lv.acpProfileKey != "" {
		return ErrSteerUnsupported
	}
	lv.mu.Lock()
	turnID, session := lv.turn, lv.session
	if turnID == "" || session == nil || (expectedTurn != "" && turnID != expectedTurn) {
		lv.mu.Unlock()
		return ErrTurnEnded
	}
	lv.mu.Unlock()
	input = r.withWorkbenchContext(sessionID, claimed, session, input)
	lv.mu.Lock()
	if lv.turn != turnID || lv.session != session {
		lv.mu.Unlock()
		return ErrTurnEnded
	}
	if lv.def.Kind == KindACP && !session.Capabilities().Steer {
		lv.queue = append(lv.queue, input)
		lv.mu.Unlock()
		return nil
	}
	lv.mu.Unlock()
	return session.Steer(ctx, turnID, input)
}

// Stop stops the running turn with the cause the turn ends with; what the CLI
// says by itself from now on until its own turn ends is not shown.
func (r *Runner) Stop(ctx context.Context, sessionID string, cause turns.Cause) error {
	return r.stop(ctx, sessionID, "", cause)
}

func (r *Runner) stop(ctx context.Context, sessionID, expectedTurn string, cause turns.Cause) error {
	lv := r.get(sessionID)
	if lv == nil {
		return nil
	}
	lv.mu.Lock()
	turnID, session := lv.turn, lv.session
	if expectedTurn != "" && turnID != expectedTurn {
		lv.mu.Unlock()
		return nil
	}
	lv.queue = nil
	lv.unshown = ""
	lv.muted = lv.ownTurn
	own := lv.ownTurn
	lv.mu.Unlock()
	if session == nil {
		return nil
	}
	if turnID != "" {
		return session.Interrupt(ctx, turnID, cause)
	}
	if own {
		// A turn the CLI runs by itself stops too.
		return session.native.cancel(ctx)
	}
	return nil
}

// TakeBackground returns what the CLI said in turns of its own since it was last
// taken: the reply the engine shows in a role=background turn. Nothing is written
// to the CLI for it.
func (r *Runner) TakeBackground(sessionID string) (string, bool) {
	lv := r.get(sessionID)
	if lv == nil {
		return "", false
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	if lv.unshown == "" || lv.ownTurn {
		return "", false
	}
	text := lv.unshown
	lv.unshown = ""
	return text, true
}

// BackgroundTurn reports whether the CLI runs a turn of its own: its record stays
// until that turn ends or is stopped.
func (r *Runner) BackgroundTurn(sessionID string) bool {
	lv := r.get(sessionID)
	if lv == nil {
		return false
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.ownTurn && !lv.muted
}

// SetPreset changes a conversation's permissions. A native session running with
// full access is closed when they are narrowed: its process keeps the access it
// started with (SEM-APR-010).
func (r *Runner) SetPreset(ctx context.Context, sessionID string, preset Preset) {
	lv := r.get(sessionID)
	if lv == nil {
		return
	}
	lv.mu.Lock()
	narrowed := lv.session != nil && lv.preset == DangerFullAccess && preset != DangerFullAccess
	lv.mu.Unlock()
	if narrowed {
		r.closeSession(ctx, lv, TextPermissionsNarrow, CodeInterrupted)
	}
}

// Context reports how full a conversation's CLI context is.
func (r *Runner) Context(sessionID string) ContextState {
	lv := r.get(sessionID)
	if lv == nil {
		return ContextState{}
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.context
}

// Record returns a conversation's native binding.
func (r *Runner) Record(sessionID string) (Record, bool) {
	lv := r.get(sessionID)
	if lv == nil {
		return Record{}, false
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.record, true
}

// Live reports whether the conversation has a CLI process.
func (r *Runner) Live(sessionID string) bool {
	lv := r.get(sessionID)
	if lv == nil {
		return false
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.session != nil && !lv.session.Dead()
}

func (r *Runner) session(sessionID string) *Session {
	lv := r.get(sessionID)
	if lv == nil {
		return nil
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	return lv.session
}

// BackgroundTasks lists the background tasks a conversation's CLI process runs.
func (r *Runner) BackgroundTasks(sessionID string) []BackgroundTask {
	if s := r.session(sessionID); s != nil {
		return s.Tasks()
	}
	return nil
}

// TaskOutput reads the end of a listed background task's output; a task no longer
// listed gives ErrTaskEnded (bot/stale, SEM-SUB-006).
func (r *Runner) TaskOutput(ctx context.Context, sessionID, taskID string) (TaskOutput, error) {
	s := r.session(sessionID)
	if s == nil {
		return TaskOutput{}, ErrTaskEnded
	}
	return s.TaskOutput(ctx, taskID)
}

// StopTask stops a listed background task; a task no longer listed gives
// ErrTaskEnded.
func (r *Runner) StopTask(ctx context.Context, sessionID, taskID string) error {
	s := r.session(sessionID)
	if s == nil {
		return ErrTaskEnded
	}
	return s.StopTask(ctx, taskID)
}

// armIdle schedules the idle check of a conversation with no turn. Callers hold
// lv.mu.
func (lv *live) armIdle(r *Runner) {
	lv.scheduleIdle(r, r.cfg.IdleClose)
}

func (lv *live) scheduleIdle(r *Runner, d time.Duration) {
	lv.stopTimer(&lv.idle)
	gen := lv.gen
	lv.idle = r.clock.AfterFunc(d, func() { r.idleOut(lv, gen) })
}

// idleOut closes a process that has been quiet for the idle limit. Background
// tasks the CLI still runs, or a reply it gave by itself that is not shown yet,
// keep it until they end and the limit passes again, or until it has been quiet
// for the longer limit (a `sleep infinity` never ends).
func (r *Runner) idleOut(lv *live, gen int) {
	lv.mu.Lock()
	if lv.gen != gen || lv.session == nil {
		lv.mu.Unlock()
		return
	}
	if lv.turn != "" {
		lv.scheduleIdle(r, r.cfg.IdleClose)
		lv.mu.Unlock()
		return
	}
	session := lv.session
	waits := lv.ownTurn || lv.unshown != ""
	left := r.cfg.BackgroundIdleClose - r.clock.Now().Sub(lv.heard)
	lv.mu.Unlock()
	if left > 0 && (waits || len(session.Tasks()) > 0) {
		lv.mu.Lock()
		if lv.gen == gen {
			lv.scheduleIdle(r, min(left, r.cfg.IdleClose))
		}
		lv.mu.Unlock()
		return
	}
	r.closeSession(context.Background(), lv, TextSessionClosed, CodeInterrupted)
}

// closeSession closes a conversation's CLI session; a running turn ends with the
// detail and code. The native session survives for a later resume.
func (r *Runner) closeSession(ctx context.Context, lv *live, detail, code string) error {
	lv.mu.Lock()
	session := lv.session
	if lv.sandboxOpening != nil {
		lv.sandboxOpening()
	}
	lv.mu.Unlock()
	if session == nil {
		return nil
	}
	return r.finishSessionClose(ctx, lv, session, session.closeFor(ctx, detail, code))
}

func (r *Runner) finishSessionClose(ctx context.Context, lv *live, session *Session, err error) error {
	if err != nil && lv.sandboxTag != "" {
		lv.mu.Lock()
		lv.sandboxDetached = true
		lv.mu.Unlock()
		return err
	}
	// The end of the closed turn reaches the engine before anything else happens to
	// the conversation.
	select {
	case <-session.Delivered():
	case <-time.After(5 * time.Second):
	}
	lv.mu.Lock()
	if lv.session == session {
		lv.session = nil
		lv.gen++
		lv.stopTimer(&lv.idle)
		lv.stopTimer(&lv.stall)
		lv.stopTimer(&lv.timeout)
	}
	lv.mu.Unlock()
	r.releaseEngine(ctx, lv.engine)
	return nil
}

// dropSession lets go of a session whose turn is being replaced or reopened.
func (r *Runner) dropSession(lv *live) error {
	lv.mu.Lock()
	session := lv.session
	lv.session = nil
	lv.gen++
	lv.mu.Unlock()
	if session != nil {
		if err := session.Close(context.Background()); err != nil && lv.sandboxTag != "" {
			lv.mu.Lock()
			lv.session = session
			lv.sandboxDetached = true
			lv.mu.Unlock()
			return err
		}
	}
	return nil
}

// releaseEngine stops an engine's process once no conversation uses it.
func (r *Runner) releaseEngine(ctx context.Context, engine *Engine) {
	if engine != nil && engine.Sessions() == 0 {
		_ = engine.proto.close(ctx, false)
	}
}

func (r *Runner) closeLive(ctx context.Context, lv *live, detail, code string) error {
	if lv.sandboxTag != "" {
		lv.mu.Lock()
		lv.sandboxDetached = true
		lv.mu.Unlock()
	}
	if err := r.closeSession(ctx, lv, detail, code); err != nil {
		return err
	}
	if lv.engine != nil && (len(lv.engine.Launch.grants) != 0 || lv.acpProfileKey != "" || lv.def.Route() == CursorRoute || lv.def.Route() == OpenCodeRoute) {
		if err := lv.engine.proto.close(ctx, true); err != nil {
			return err
		}
	}
	r.mu.Lock()
	if r.live[lv.id] == lv {
		delete(r.live, lv.id)
	}
	r.mu.Unlock()
	return nil
}

// Close closes a conversation's CLI session; a running turn ends with reason. Its
// record stays with the host for a later resume.
func (r *Runner) Close(ctx context.Context, sessionID, reason string) {
	_ = r.CloseVerified(ctx, sessionID, reason)
}

// CloseVerified refuses a native handoff until guest process cleanup is confirmed.
func (r *Runner) CloseVerified(ctx context.Context, sessionID, reason string) error {
	lv := r.get(sessionID)
	if lv == nil {
		return nil
	}
	if reason == "" {
		reason = TextSessionClosed
	}
	return r.closeLive(ctx, lv, reason, CodeInterrupted)
}

// Shutdown closes every conversation and engine. With recover, running turns end
// as interrupted by the restart, which recovery takes over (turns.md §2.3).
func (r *Runner) Shutdown(ctx context.Context, recover bool) {
	code := CodeInterrupted
	if recover {
		code = CodeRuntimeInterrupted
	}
	r.mu.Lock()
	lives := make([]*live, 0, len(r.live))
	for _, lv := range r.live {
		lives = append(lives, lv)
	}
	engines := make([]*Engine, 0, len(r.engines))
	for _, e := range r.engines {
		engines = append(engines, e)
	}
	r.engines = map[string]*Engine{}
	r.mu.Unlock()
	for _, lv := range lives {
		r.closeLive(ctx, lv, TextSessionClosed, code)
	}
	for _, e := range engines {
		_ = e.proto.close(ctx, false)
	}
}

// drainBackground takes what the CLI said in its own turns so far, also while that
// turn still runs: the turn that shows it streams the rest live.
func (r *Runner) drainBackground(sessionID string) string {
	lv := r.get(sessionID)
	if lv == nil {
		return ""
	}
	lv.mu.Lock()
	defer lv.mu.Unlock()
	text := lv.unshown
	lv.unshown = ""
	return text
}
