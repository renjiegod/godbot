// Ported from src/host/team-runtime/core/local-agents/adapter.js (the stream a
// turn reads, the bridged calls, showBackground) and
// src/host/team-runtime/local-agents.js. See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/turns"
)

// ApproveTool is the permission bridge: a CLI's permission prompt reaches the user
// as an approval card through this tool's call (local-agents.js approve_agent_action).
const ApproveTool = "approve_agent_action"

// BackgroundRole is the source role of the message that opens a turn showing what
// a CLI said by itself (core/delivery.js deliverBackground).
const BackgroundRole = "background"

// BackgroundNote is that message's text; it never reaches the CLI.
const BackgroundNote = "[Background turn · something you left running reported back, and you went on by yourself; what you said follows]"

// Binding is how a conversation's CLI runs, as the host reads it for each turn.
type Binding struct {
	Route   string
	Model   string
	Effort  string
	Preset  Preset
	Cwd     string
	Env     map[string]string
	Account *Account
	Sandbox *sandbox.Target
	// Options are the model's per-turn options in the CLI's values (NativeOptions).
	Options map[string]any
	// Record is the saved native binding.
	Record Record
	// Refuse is why a turn cannot start on this binding before the CLI reads
	// anything (a reasoning effort its CLI does not offer); nil when it can.
	Refuse *llm.Failure
	// StrictACP requires the qualified ACP path and durable prompt dispatch.
	// ACPProfileKey identifies the immutable binding, including its generation.
	StrictACP     bool
	ACPProfileKey string
	desktopTools  []llm.ToolSchema
	phoneScope    string
	searchMode    string
}

// ExecutorConfig wires an Executor.
type ExecutorConfig struct {
	WithdrawApproval func(sessionID, requestID string)
	// Runner configures the CLI sessions; the executor takes its OnEvent and
	// OnRecord (the host's hooks are below).
	Runner RunnerConfig
	// Loop is the agent loop whose external steps the executor runs: the log, the
	// request header, the assistant message and the tool batch are shared with the
	// model-routed Bots.
	Loop *agent.Executor
	// Bind says how a session's CLI runs; ok false when the session does not run
	// on a local agent.
	Bind func(ctx context.Context, sessionID string) (Binding, bool)
	// SaveRecord keeps a conversation's native binding.
	SaveRecord func(sessionID string, record Record)
	// BeforeACPPrompt durably arms one strict ACP attempt and saves its binding.
	BeforeACPPrompt func(ctx context.Context, sessionID string, turn int64, record Record) error
	// Tools are the session's tools; the team server offers those TeamTool names.
	Tools      agent.Toolset
	TeamTool   func(name string) bool
	SearchMode func(sessionID string) string
	// PhoneStatus admits a direct owner prompt to a status-only endpoint
	// when no grant has been bound to the turn.
	PhoneStatus func(sessionID string, claimed []llm.Message) bool
	// PhoneScope rotates the loopback tool server for each direct phone grant.
	PhoneScope func(sessionID string) string
	// Bridge is the schema the team server lists a tool with (a connector tool's
	// expanded input schema); false leaves the tool out (one the CLI transport
	// cannot express). Nil lists every TeamTool as it is.
	Bridge func(schema llm.ToolSchema) (llm.ToolSchema, bool)
	// Listed sees the tools a CLI's tools/list was answered with.
	Listed func(sessionID string, names []string)
	// Background opens a turn of its own for what a CLI said by itself
	// (deliverBackground); false when the session cannot show one.
	Background func(sessionID, nativeTurnID, reply string) bool
	// Native receives the CLI's own tool calls of a running turn (the execution
	// history the chat and turn-process read).
	Native            func(sessionID string, turn int64, tool ToolEvent)
	RequiresTeamTools func(sessionID string) bool
	// NativeQuestion waits for an owner response. AsyncQuestion posts a
	// non-blocking card whose answer will be a new message.
	NativeQuestion func(ctx context.Context, sessionID string, request Request) Answer
	AsyncQuestion  func(sessionID string, request Request)
	// Observe sees every event of every conversation (context, tasks, sessions).
	Observe func(sessionID string, e Event)
	// Ended is called after a turn the CLI ran ended (the context check).
	Ended func(sessionID string)
	NewID func() string
	// StdioBridge starts the stdio MCP bridge (`godbot mcp --bridge`) for an ACP
	// agent that cannot reach the team server over Streamable HTTP; empty leaves
	// such an agent without team tools.
	StdioBridge []string
}

// Executor runs the turns of Bots routed to a local agent CLI (plan decision 4):
// a turns.Executor whose steps are the CLI's turn as it happens. The CLI's text and
// thinking stream into the step's assistant message; a team tool it calls over the
// loopback server, or a permission it asks for, ends the step with that call, which
// Godbot runs (approval card included) before the next step answers the CLI with
// the result; the CLI's own tool calls go to the execution history.
type Executor struct {
	cfg    ExecutorConfig
	runner *Runner

	mu            sync.Mutex
	turns         map[string]*liveTurn
	servers       map[string]*TeamServer
	scopedServers map[string]scopedTeamServer
	shown         map[string]string // sessions whose CLI's own turn a background turn shows
	closed        bool
}

var _ turns.Executor = (*Executor)(nil)

// NewExecutor builds the executor and its Runner.
func NewExecutor(cfg ExecutorConfig) *Executor {
	if cfg.NewID == nil {
		cfg.NewID = uuid.NewString
	}
	x := &Executor{cfg: cfg, turns: map[string]*liveTurn{}, servers: map[string]*TeamServer{}, scopedServers: map[string]scopedTeamServer{}, shown: map[string]string{}}
	rc := cfg.Runner
	rc.toolOutcomes = true
	rc.OnEvent = x.onEvent
	rc.OnRecord = func(sessionID string, record Record) {
		if cfg.SaveRecord != nil {
			cfg.SaveRecord(sessionID, record)
		}
	}
	x.runner = NewRunner(rc)
	return x
}

// Runner is the executor's CLI sessions, for the host's endpoints (presets,
// background tasks, context).
func (x *Executor) Runner() *Runner { return x.runner }

// liveTurn is a CLI turn as the steps of a Godbot turn read it.
type liveTurn struct {
	sessionID  string
	id         string // the Runner's turn id
	turn       int64  // the engine's turn number
	background bool   // a turn showing what the CLI said by itself
	signIn     string
	acpKey     string
	toolScope  string
	acpArmed   bool
	acpEnding  bool

	mu           sync.Mutex
	queue        []item
	wake         chan struct{}
	pending      map[string]pendingCall
	ended        bool
	compacting   bool
	steerWake    bool
	carry        []Input // input a refused steer left for a turn of its own
	messages     []llm.Message
	claimed      []llm.Message
	binding      Binding
	desktopTools []llm.ToolSchema
	abort        sync.Once
	question     context.CancelFunc // while a native question waits for the owner
	questionID   string
	stopping     bool
}

type item struct {
	event Event
	call  *teamCall
	steer bool
}

type teamCall struct {
	TeamCall
	ctx   context.Context
	reply chan TeamResult
}

type pendingCall struct {
	call    *teamCall
	request string // a permission request's id
}

func (lt *liveTurn) push(it item) {
	lt.mu.Lock()
	lt.queue = append(lt.queue, it)
	lt.mu.Unlock()
	select {
	case lt.wake <- struct{}{}:
	default:
	}
}

// next waits for the turn's next item.
func (lt *liveTurn) next(ctx context.Context) (item, bool) {
	for {
		lt.mu.Lock()
		if len(lt.queue) > 0 {
			it := lt.queue[0]
			lt.queue = lt.queue[1:]
			if it.steer {
				lt.steerWake = false
			}
			lt.mu.Unlock()
			return it, true
		}
		lt.mu.Unlock()
		select {
		case <-lt.wake:
		case <-ctx.Done():
			return item{}, false
		}
	}
}

func newLiveTurn(sessionID, id string, turn int64) *liveTurn {
	return &liveTurn{sessionID: sessionID, id: id, turn: turn, wake: make(chan struct{}, 1), pending: map[string]pendingCall{}}
}

// Step runs one step of a CLI turn (turns.Executor).
func (x *Executor) Step(ctx context.Context, step *turns.Step) (turns.StepEnd, error) {
	b, ok := x.cfg.Bind(ctx, step.SessionID)
	if !ok {
		return 0, &llm.Failure{Code: CodeMissing, Message: "this conversation does not run on a local agent"}
	}
	return x.StepBound(ctx, step, b)
}

// A separate endpoint keeps status-only clients from acquiring action
// tools if an owner grants control during or after their turn.
const phoneStatusScope = "status"

// StepBound runs a step using the binding selected by host admission.
func (x *Executor) StepBound(ctx context.Context, step *turns.Step, b Binding) (turns.StepEnd, error) {
	claimed := step.Messages
	if x.cfg.PhoneScope != nil && b.Sandbox == nil && !isBackground(claimed) {
		b.phoneScope = x.cfg.PhoneScope(step.SessionID)
		if b.phoneScope == "" && x.cfg.PhoneStatus != nil && x.cfg.PhoneStatus(step.SessionID, claimed) {
			b.phoneScope = phoneStatusScope
		}
	}
	b.searchMode = x.searchForBinding(step.SessionID, b)
	var desktopTools, localTools []agent.Tool
	for _, tool := range x.desktopToolsForStep(step, b) {
		if tool.Definition().Name == agent.DesktopWindowToolName {
			desktopTools = append(desktopTools, tool)
		} else {
			localTools = append(localTools, tool)
		}
		b.desktopTools = append(b.desktopTools, tool.Definition())
	}
	end, err := x.cfg.Loop.ExternalStep(ctx, step, agent.External{
		Provider: b.Route, Model: b.Model, Effort: b.Effort,
		DesktopTools: desktopTools, LocalTools: localTools, WebSearch: b.searchMode,
		Open: func(ctx context.Context, messages []llm.Message) (llm.Stream, error) {
			return x.open(ctx, step.SessionID, step.Turn, step.Number == 1, claimed, b, messages)
		},
		Results: func(results map[string]agent.ToolResult) { x.answer(step.SessionID, results) },
	})
	if err != nil {
		// A stopped or failed step leaves no CLI turn running behind Godbot's back.
		x.abandon(step.SessionID, context.Cause(ctx))
		return end, err
	}
	if cause := step.TransferCause(); cause != nil {
		// ExternalStep already delivered the tool result. Do not leave the CLI
		// working after the host has transferred the request to a different turn.
		x.abandon(step.SessionID, cause)
		return turns.StepCompleted, nil
	}
	if end == turns.StepCompleted && x.running(step.SessionID) {
		// A tool that concludes a model's turn does not end the CLI's: it decides.
		return turns.StepContinue, nil
	}
	return end, nil
}

// running reports a CLI turn the steps still read.
func (x *Executor) running(sessionID string) bool {
	x.mu.Lock()
	defer x.mu.Unlock()
	lt := x.turns[sessionID]
	return lt != nil && !lt.isEnded()
}

// ChatSteer checks the current native turn. The wake only closes the host's
// stream segment so the next step can send the input through the CLI protocol.
func (x *Executor) ChatSteer(sessionID string, turn int64) (func(), bool) {
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt == nil || lt.turn != turn || lt.background || lt.acpKey != "" {
		return nil, false
	}
	lt.mu.Lock()
	id, ready := lt.id, !lt.ended && !lt.compacting && lt.question == nil && len(lt.pending) == 0 && len(lt.carry) == 0
	lt.mu.Unlock()
	if !ready || !x.runner.canSteerTurn(sessionID, id) {
		return nil, false
	}
	return lt.wakeForSteer, true
}

func (lt *liveTurn) wakeForSteer() {
	lt.mu.Lock()
	if lt.steerWake || lt.ended {
		lt.mu.Unlock()
		return
	}
	lt.steerWake = true
	lt.queue = append(lt.queue, item{steer: true})
	lt.mu.Unlock()
	select {
	case lt.wake <- struct{}{}:
	default:
	}
}

func (lt *liveTurn) isEnded() bool {
	lt.mu.Lock()
	defer lt.mu.Unlock()
	return lt.ended
}

// Stream opens a model request on a local agent route: a turn failing over from a
// model to a CLI (turns.md §8.1). The CLI reads the conversation as it does for its
// own Bot, under the same instructions: the request's system prompt, written for
// Godbot's model loop, is not what a CLI reads (the prompt rewrite of
// local-agents.js system-prompt/assemble).
func (x *Executor) Stream(ctx context.Context, req llm.Request) (llm.Stream, error) {
	b, _ := x.cfg.Bind(ctx, req.SessionID)
	b.Route, b.Model, b.Effort = req.Provider, req.Model, req.ReasoningEffort
	if b.Model == "" {
		b.Model = "default"
	}
	b.Options = nil
	if b.Record.Route != req.Provider {
		b.Record = Record{}
	}
	var claimed []turns.Message
	for i := len(req.Messages) - 1; i >= 0 && req.Messages[i].Role == llm.RoleUser; i-- {
		claimed = append([]turns.Message{req.Messages[i]}, claimed...)
	}
	// The tool results of a step that answered the CLI's calls.
	results := map[string]agent.ToolResult{}
	for _, m := range req.Messages {
		if m.Role == llm.RoleTool && m.ToolCallID != "" {
			results[m.ToolCallID] = agent.ToolResult{Content: m.Content, IsError: m.IsError}
		}
	}
	x.answer(req.SessionID, results)
	return x.open(ctx, req.SessionID, 0, false, claimed, b, req.Messages)
}

// open is the response of one step: the turn under way, which the step's input
// steers, or a new CLI turn.
func (x *Executor) open(ctx context.Context, sessionID string, turn int64, first bool, claimed []turns.Message, b Binding, messages []llm.Message) (llm.Stream, error) {
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt != nil {
		if lt.acpKey != "" && (turn != lt.turn || !b.StrictACP || b.ACPProfileKey != lt.acpKey) {
			return nil, coded(CodeBusy, "the ACP turn is still running on its selected binding")
		}
		lt.mu.Lock()
		lt.desktopTools = nil
		if lt.turn == turn && lt.toolScope == b.teamToolScope() {
			lt.desktopTools = b.desktopTools
		}
		lt.mu.Unlock()
		if lt.acpKey != "" {
			lt.mu.Lock()
			ending := lt.acpEnding
			lt.mu.Unlock()
			if ending {
				return nil, coded(CodeInterrupted, "the ACP turn is stopping")
			}
		} else if input := x.inputOf(ctx, sessionID, claimed); len(input) > 0 && !lt.background {
			lt.mu.Lock()
			id := lt.id
			lt.mu.Unlock()
			if err := x.runner.steer(ctx, sessionID, id, input, claimed); err != nil {
				if DeliveryUnknown(err) && slices.ContainsFunc(claimed, turns.IsChatSteer) {
					return nil, coded(CodeError, "The native Agent did not confirm receiving the follow-up.")
				}
				// The CLI's turn ended meanwhile: the input starts one of its own
				// when this one's end has been read.
				lt.mu.Lock()
				lt.carry = append(lt.carry, input...)
				lt.messages, lt.binding = messages, b
				lt.claimed = append(lt.claimed, claimed...)
				lt.mu.Unlock()
			}
		}
		return &turnStream{x: x, lt: lt, ctx: ctx}, nil
	}
	if isBackground(claimed) {
		return x.showBackground(ctx, sessionID, turn), nil
	}
	if b.StrictACP && !first {
		return nil, coded(CodeError, "a strict ACP turn can dispatch only from its first step")
	}
	return x.start(ctx, sessionID, turn, b, claimed, messages)
}

// start begins a CLI turn.
func (x *Executor) start(ctx context.Context, sessionID string, turn int64, b Binding, claimed, messages []llm.Message) (llm.Stream, error) {
	def, _ := Lookup(b.Route, x.cfg.Runner.custom())
	if b.Sandbox != nil {
		def, _ = sandboxDefinition(b.Route, b.Sandbox)
	}
	if b.Refuse != nil {
		if d := turns.InboxDeliveryOf(ctx); d != nil {
			// The binding rejected this call before we opened a CLI session.
			d.Refused(b.Refuse, false)
		}
		if b.StrictACP {
			return nil, acpPreparationFailure(b.Refuse, def.SignIn)
		}
		return nil, b.Refuse
	}
	if b.StrictACP && (b.ACPProfileKey == "" || x.cfg.BeforeACPPrompt == nil || turn <= 0) {
		return nil, coded(CodeError, "strict ACP requires a profile key, a durable dispatch hook and an admitted turn")
	}
	server, err := x.serverForBinding(sessionID, b)
	if err != nil {
		return nil, err
	}
	lt := newLiveTurn(sessionID, x.cfg.NewID(), turn)
	lt.signIn = def.SignIn
	lt.toolScope = b.teamToolScope()
	lt.desktopTools = b.desktopTools
	if b.StrictACP {
		lt.acpKey = b.ACPProfileKey
	}
	x.mu.Lock()
	x.turns[sessionID] = lt
	x.mu.Unlock()
	t := Turn{claimed: WithoutMemory(conversationOf(claimed)), SessionID: sessionID, TurnID: lt.id, Route: b.Route, Model: b.Model, Effort: b.Effort, Preset: b.Preset, Cwd: b.Cwd,
		Env: b.Env, Account: b.Account, Sandbox: b.Sandbox, MCP: x.mcpOf(server), Messages: conversationOf(messages), Record: b.Record, Options: b.Options}
	t.RequireTeamTools = x.cfg.RequiresTeamTools != nil && x.cfg.RequiresTeamTools(sessionID)
	for _, m := range claimed {
		if decode[string](decode[map[string]json.RawMessage](m.Source)["workItemId"]) != "" {
			t.RequireTeamTools = true
		}
	}
	attemptedBarrier := false
	if b.StrictACP {
		t.ACPProfileKey, t.ACPInput = b.ACPProfileKey, conversationOf(claimed)
		t.BeforeACPPrompt = func(ctx context.Context, record Record) error {
			attemptedBarrier = true
			if err := x.cfg.BeforeACPPrompt(ctx, sessionID, turn, record); err != nil {
				return err
			}
			lt.mu.Lock()
			if lt.acpEnding {
				lt.mu.Unlock()
				return coded(CodeInterrupted, "the ACP turn stopped before dispatch")
			}
			lt.acpArmed = true
			lt.mu.Unlock()
			return nil
		}
	}
	if d := turns.InboxDeliveryOf(ctx); d != nil {
		t.Delivery = &Delivery{ID: d.ID, Starting: d.Starting, Accepted: d.Accepted, Refused: d.Refused}
	}
	if err := x.runner.Start(ctx, t); err != nil {
		x.drop(lt)
		if errors.Is(err, ErrBusy) {
			return nil, &llm.Failure{Code: CodeBusy, Message: def.Name + " is still finishing a turn"}
		}
		if lt.toolScope != "" {
			x.revokeScopedServer(sessionID, server)
		}
		if b.StrictACP {
			if !attemptedBarrier && context.Cause(ctx) == nil {
				return nil, acpPreparationFailure(err, def.SignIn)
			}
		}
		return nil, Classify(err, def.SignIn)
	}
	return &turnStream{x: x, lt: lt, ctx: ctx}, nil
}

// The phone executor owns these requests and responses. A later replay or
// steer to a CLI with computer access must never issue them again.
func phoneOnlyMessage(m llm.Message) bool {
	var source struct {
		Kind      string `json:"kind"`
		Principal struct {
			Task string `json:"phoneTask"`
		} `json:"principal"`
	}
	if len(m.Source) == 0 {
		return false
	}
	_ = json.Unmarshal(m.Source, &source)
	return (m.Role == llm.RoleUser && source.Principal.Task != "") ||
		(m.Role == llm.RoleAssistant && source.Kind == "phone-result")
}

// conversationOf excludes system, developer and phone-only messages.
func conversationOf(messages []llm.Message) []llm.Message {
	out := make([]llm.Message, 0, len(messages))
	for _, m := range messages {
		if m.Role == llm.RoleSystem || m.Role == "developer" || phoneOnlyMessage(m) {
			continue
		}
		out = append(out, m)
	}
	return out
}

func (x *Executor) drop(lt *liveTurn) {
	x.mu.Lock()
	if x.turns[lt.sessionID] == lt {
		delete(x.turns, lt.sessionID)
	}
	x.mu.Unlock()
}

// inputOf is the claimed input as the CLI reads it.
func (x *Executor) inputOf(ctx context.Context, sessionID string, claimed []turns.Message) []Input {
	resolve := x.runner.resolveImage
	if lv := x.runner.get(sessionID); lv != nil {
		lv.mu.Lock()
		s := lv.session
		lv.mu.Unlock()
		if s != nil {
			resolve = x.runner.attachmentResolver(s, false)
		}
	}
	var out []Input
	for _, m := range claimed {
		if isBackground([]turns.Message{m}) || phoneOnlyMessage(m) {
			continue
		}
		out = append(out, blocksOfMessage(ctx, m, -1, resolve)...)
	}
	return mergeTextBlocks(out)
}

type sourceRole struct {
	Kind       string `json:"kind"`
	Role       string `json:"role"`
	Background string `json:"background"`
}

func isBackground(claimed []turns.Message) bool {
	if len(claimed) == 0 {
		return false
	}
	for _, m := range claimed {
		if decode[sourceRole](m.Source).Role != BackgroundRole {
			return false
		}
	}
	return true
}

// showBackground is the turn that shows what the CLI said by itself: nothing goes
// to the CLI; the stream is what it said, kept and then live, until its own turn
// ends (adapter.js showBackground).
func (x *Executor) showBackground(ctx context.Context, sessionID string, turn int64) llm.Stream {
	lt := newLiveTurn(sessionID, "background-"+x.cfg.NewID(), turn)
	lt.background = true
	x.mu.Lock()
	x.turns[sessionID] = lt
	x.mu.Unlock()
	if text := x.runner.drainBackground(sessionID); text != "" {
		lt.push(item{event: Event{Type: EventText, Text: text}})
	}
	if !x.runner.BackgroundTurn(sessionID) {
		end := turns.EndReason{Kind: turns.EndCompleted}
		lt.push(item{event: Event{Type: EventDone, Status: "completed", End: &end}})
	}
	return &turnStream{x: x, lt: lt, ctx: ctx}
}

// answer settles the CLI's calls a step ran: the team server's callers get their
// results, a permission request its decision. A call the step did not run (a
// stopped turn) is cancelled.
func (x *Executor) answer(sessionID string, results map[string]agent.ToolResult) {
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt == nil {
		return
	}
	lt.mu.Lock()
	settled := map[string]pendingCall{}
	for id, call := range lt.pending {
		if _, ok := results[id]; ok {
			settled[id] = call
			delete(lt.pending, id)
		}
	}
	lt.mu.Unlock()
	for id, call := range settled {
		result := results[id]
		text := agent.ResultText(result)
		if call.call != nil {
			if text == "" && result.IsError {
				text = "the call failed"
			}
			response := TeamResult{Text: text, IsError: result.IsError}
			switch name := call.call.Name; {
			case name == agent.DesktopWindowToolName || name == agent.PhoneScreenshotTool:
				call.call.addImage(&response, lt, result.DesktopImage)
			case strings.HasPrefix(name, "mcp__") && result.ConnectorImages != nil:
				for _, image := range result.ConnectorImages.Images {
					call.call.addImage(&response, lt, image)
				}
			}
			call.call.finish(response)
			continue
		}
		_ = x.runner.Approve(context.Background(), sessionID, call.request, text, result.IsError)
	}
}

// abandon stops a CLI turn a stopped or failed step leaves behind, and fails the
// calls that wait on it.
func (x *Executor) abandon(sessionID string, cause error) {
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt == nil {
		return
	}
	x.abandonTurn(lt, cause)
}

func (x *Executor) abandonTurn(lt *liveTurn, cause error) {
	lt.abort.Do(func() { x.stopTurn(lt, cause) })
}

func (x *Executor) stopTurn(lt *liveTurn, cause error) {
	sessionID := lt.sessionID
	lt.mu.Lock()
	lt.stopping = true
	if lt.question != nil {
		lt.question()
	}
	pending := lt.pending
	lt.pending = map[string]pendingCall{}
	ended := lt.ended
	lt.mu.Unlock()
	for _, call := range pending {
		if call.call != nil {
			call.call.finish(TeamResult{Text: "the call was cancelled", IsError: true})
		} else {
			_ = x.runner.Approve(context.Background(), sessionID, call.request, "", true)
		}
	}
	if lt.background {
		// A stopped background turn stops the CLI's own turn too: what it says from
		// now on is not shown.
		_ = x.runner.Stop(context.Background(), sessionID, turns.Cause{Kind: turns.CauseUser})
	}
	if !ended && !lt.background {
		stopCause := turns.Cause{Kind: turns.CauseUser}
		if c, ok := turns.CauseOf(cause); ok {
			stopCause = c
		}
		if lt.acpKey != "" {
			_ = x.runner.stop(context.Background(), sessionID, lt.id, stopCause)
		} else {
			_ = x.runner.Stop(context.Background(), sessionID, stopCause)
		}
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		for {
			it, ok := lt.next(ctx)
			if !ok || it.event.Type == EventDone {
				break
			}
			if it.call != nil {
				it.call.finish(TeamResult{Text: "the turn was stopped", IsError: true})
			}
		}
	}
	x.drop(lt)
	if x.cfg.Ended != nil {
		x.cfg.Ended(sessionID)
	}
}

// onEvent takes the Runner's events: a running turn's go to its steps; what the CLI
// says by itself while no turn shows it opens a turn of its own.
func (x *Executor) onEvent(sessionID string, e Event) {
	if x.cfg.Observe != nil {
		x.cfg.Observe(sessionID, e)
	}
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if e.Type == EventTool && e.Tool != nil && e.Tool.Late {
		if x.cfg.Native != nil {
			x.cfg.Native(sessionID, 0, *e.Tool)
		}
		return
	}
	if e.Type == EventBackground && e.Background != nil {
		if e.Background.Of == "reply" {
			if x.cfg.Background != nil {
				x.cfg.Background(sessionID, e.NativeTurnID, e.Background.Text)
			}
			return
		}
		// One turn of Godbot's shows one turn of the CLI's own: it opens at the
		// first words and ends with the CLI's result.
		x.mu.Lock()
		open := false
		if e.Background.Of == "result" {
			delete(x.shown, sessionID)
		} else if _, shown := x.shown[sessionID]; !shown {
			x.shown[sessionID] = e.NativeTurnID
			open = !(lt != nil && lt.background)
		}
		x.mu.Unlock()
		if lt != nil && lt.background {
			lt.push(item{event: e})
			return
		}
		if open && e.Background.Of == "text" && x.cfg.Background != nil {
			x.cfg.Background(sessionID, e.NativeTurnID, "")
		} else if open {
			x.mu.Lock()
			delete(x.shown, sessionID)
			x.mu.Unlock()
		}
		return
	}
	if lt == nil || lt.background {
		if e.Type == EventRequest && e.Request != nil && e.Request.Kind == RequestQuestion {
			_ = x.runner.Answer(context.Background(), sessionID, e.Request.ID, Answer{Cancel: true})
		}
		return
	}
	lt.mu.Lock()
	id := lt.id
	lt.mu.Unlock()
	if e.TurnID != "" && e.TurnID != id {
		return
	}
	if e.Type == EventRequest && e.Request != nil && e.Request.Kind == RequestQuestion {
		x.bridgeNativeQuestion(lt, *e.Request)
		return
	}
	if e.Type == EventAsyncQuestion && e.Request != nil && x.cfg.AsyncQuestion != nil {
		x.cfg.AsyncQuestion(sessionID, *e.Request)
		return
	}
	if e.Type == EventWithdraw {
		if x.cfg.WithdrawApproval != nil {
			x.cfg.WithdrawApproval(sessionID, e.CommandID)
		}
		lt.mu.Lock()
		if lt.question != nil && lt.questionID == e.CommandID {
			lt.question()
		}
		lt.mu.Unlock()
		return
	}
	// Save receipts in protocol order so a late result can always find the
	// running call it belongs to, independently of the active step's reader.
	if e.Type == EventTool && e.Tool != nil && x.cfg.Native != nil && lt.turn > 0 {
		x.cfg.Native(sessionID, lt.turn, *e.Tool)
	}
	switch e.Type {
	case EventDone:
		lt.mu.Lock()
		if lt.question != nil {
			lt.question()
		}
		lt.mu.Unlock()
		lt.push(item{event: e})
	case EventCompaction:
		lt.mu.Lock()
		lt.compacting = e.Compaction == "started"
		lt.mu.Unlock()
	case EventText, EventThought, EventTool, EventRequest, EventUsage, EventRetry, EventAccepted:
		if e.Type == EventRetry && e.Detail != "" && x.cfg.Native != nil {
			x.cfg.Native(sessionID, lt.turn, ToolEvent{ID: newID(), Name: "Retry", Title: e.Detail, Status: "updated"})
		}
		lt.push(item{event: e})
	}
}

// server is a session's loopback team server, started with its first turn.
func (x *Executor) server(sessionID string) (*TeamServer, error) {
	x.mu.Lock()
	defer x.mu.Unlock()
	if x.closed {
		return nil, errServerClosed
	}
	if s := x.servers[sessionID]; s != nil {
		return s, nil
	}
	s, err := x.startTeamServer(sessionID, "")
	if err == nil {
		x.servers[sessionID] = s
	}
	return s, err
}

func (x *Executor) startTeamServer(sessionID, scope string) (*TeamServer, error) {
	return StartTeamServer(func() []llm.ToolSchema {
		list := x.teamTools(sessionID, scope)
		if x.cfg.Listed != nil {
			names := make([]string, 0, len(list))
			for _, schema := range list {
				names = append(names, schema.Name)
			}
			x.cfg.Listed(sessionID, names)
		}
		return list
	},
		func(ctx context.Context, call TeamCall) TeamResult { return x.teamCall(ctx, sessionID, scope, call) })
}

// mcpOf is how a CLI session reaches its team server: over HTTP, or through the
// stdio bridge.
func (x *Executor) mcpOf(server *TeamServer) *MCP {
	m := server.MCP()
	m.StdioCommand = x.cfg.StdioBridge
	return m
}

// Ordinary mobile chats have a status-only phone endpoint. Only an active
// phone action grant or sandbox excludes search. Native Codex and Claude
// own search by default. ACP may explicitly report its absence on initialize.
func (x *Executor) searchForBinding(sid string, b Binding) string {
	if x.cfg.SearchMode == nil || b.Sandbox != nil || (b.phoneScope != "" && b.phoneScope != phoneStatusScope) {
		return ""
	}
	mode := x.cfg.SearchMode(sid)
	switch mode {
	case "on":
		return mode
	case "auto":
		if def, known := Lookup(b.Route, x.cfg.Runner.custom()); known && def.Kind == KindACP {
			return mode
		}
	}
	return ""
}

// Check both discovery and actual calls against the current setting and
// admitted endpoint. A cached tool list is never a grant.
func (x *Executor) offersWebSearch(sid, scope string) bool {
	if x.cfg.SearchMode == nil || scope == "" {
		return false
	}
	mode := x.cfg.SearchMode(sid)
	x.mu.Lock()
	defer x.mu.Unlock()
	active := x.scopedServers[sid]
	if active.server == nil || active.key != scope || active.searchMode != mode {
		return false
	}
	return mode == "on" || mode == "auto" && active.server.needsSearch.Load()
}

func (x *Executor) teamTools(sessionID, scope string) []llm.ToolSchema {
	out := x.desktopToolSchemas(sessionID, scope)
	if x.cfg.Tools == nil {
		return out
	}
	tools, err := x.cfg.Tools.Tools(context.Background(), sessionID)
	if err != nil {
		return out
	}
	phoneOK := false
	if x.cfg.PhoneScope != nil && strings.Contains(scope, "\x00phone:") {
		phone := x.cfg.PhoneScope(sessionID)
		phoneOK = phone != "" && strings.HasSuffix(scope, "\x00phone:"+phone)
	}
	for _, tool := range tools {
		schema := tool.Definition()
		if strings.HasPrefix(schema.Name, "phone_") && !phoneOK &&
			!(schema.Name == "phone_status" && strings.HasSuffix(scope, "\x00phone:"+phoneStatusScope)) {
			continue
		}
		if schema.Name == "web_search" {
			if !x.offersWebSearch(sessionID, scope) {
				continue
			}
		} else if x.cfg.TeamTool != nil && !x.cfg.TeamTool(schema.Name) {
			continue
		}
		if x.cfg.Bridge != nil {
			var ok bool
			if schema, ok = x.cfg.Bridge(schema); !ok {
				continue
			}
		}
		out = append(out, schema)
	}
	return out
}

// teamCall hands a tools/call to the turn that runs: the step ends with it, and
// the result comes back when the step's batch has run it.
func (x *Executor) teamCall(ctx context.Context, sessionID, scope string, call TeamCall) TeamResult {
	known := false
	for _, schema := range x.teamTools(sessionID, scope) {
		known = known || schema.Name == call.Name
	}
	if !known {
		return TeamResult{Text: "unknown tool " + call.Name, IsError: true}
	}
	if call.Name == "save_secret" {
		if _, ok := secrets.ParseWrite(string(call.Arguments)); !ok {
			return TeamResult{Text: "Use only a credential name, non-sensitive purpose, source and optional staging receipt. Never send a key.", IsError: true}
		}
	}
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt == nil || !lt.acceptsTool(scope) {
		return TeamResult{Text: "no turn is running in this conversation", IsError: true}
	}
	release := x.runner.holdStall(sessionID)
	defer release()
	// These MCP calls become assistant tool blocks in the session log.
	// Keep a native CLI's accidental echoes out of the log and its receipts,
	// including late results after the granted value has been rotated.
	var mask secrets.Masker
	if live := x.runner.get(sessionID); live != nil && live.engine != nil {
		mask = live.engine.mask
		if len(mask) != 0 {
			call.Arguments = secrets.RedactJSON(call.Arguments, mask.Redact)
		}
	}
	tc := &teamCall{TeamCall: call, ctx: ctx, reply: make(chan TeamResult)}
	lt.push(item{call: tc})
	select {
	case result := <-tc.reply:
		result.Text = mask.Redact(result.Text)
		return result
	case <-ctx.Done():
		return TeamResult{Text: "the call was cancelled", IsError: true}
	}
}

// InboxTarget is the live native turn of a conversation's CLI that can take a Bot
// inbox delivery as a steer (adapter.js inboxTarget): Codex, running the turn this
// executor's step reads, with no call or request of the CLI waiting on Godbot.
// binding is where the CLI records it; send steers the text into that turn only.
func (x *Executor) InboxTarget(sessionID string) (binding json.RawMessage, send func(ctx context.Context, text string) error, ok bool) {
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	// A delegated message must take a separate turn and pass admission.
	// Native inbox steering would bypass the host's phone grant checks.
	if lt == nil || lt.background || lt.isEnded() || strings.Contains(lt.toolScope, "\x00phone:") {
		return nil, nil, false
	}
	lt.mu.Lock()
	waiting := len(lt.pending) > 0 || len(lt.carry) > 0
	id := lt.id
	lt.mu.Unlock()
	if waiting {
		return nil, nil, false
	}
	turnID, nativeTurn, thread, cwd, ok := x.runner.SteerTarget(sessionID)
	if !ok || turnID != id || thread == "" {
		return nil, nil, false
	}
	route := ""
	if record, known := x.runner.Record(sessionID); known {
		route = record.Route
	}
	binding, _ = json.Marshal(map[string]string{"route": route, "cliSessionId": thread, "cwd": cwd, "turnId": nativeTurn})
	return binding, func(ctx context.Context, text string) error {
		return x.runner.SteerNative(ctx, sessionID, turnID, nativeTurn, []Input{TextInput(text)})
	}, true
}

// InboxBusy reports a CLI that still runs a native turn of a conversation that no
// Godbot turn reads.
func (x *Executor) InboxBusy(sessionID string) bool { return x.runner.NativeBusy(sessionID) }

// Close stops the team servers. The Runner's sessions close with Shutdown.
func (x *Executor) Close(ctx context.Context, recover bool) {
	x.mu.Lock()
	x.closed = true
	servers := x.servers
	x.servers = map[string]*TeamServer{}
	scopedServers := x.scopedServers
	x.scopedServers = map[string]scopedTeamServer{}
	x.mu.Unlock()
	x.runner.Shutdown(ctx, recover)
	for _, s := range servers {
		s.Close()
	}
	for _, scope := range scopedServers {
		scope.server.Close()
	}
}

// turnStream is a step's response: the CLI turn's items as model chunks.
type turnStream struct {
	x   *Executor
	lt  *liveTurn
	ctx context.Context

	out      []llm.Chunk
	index    int
	text     int
	thought  int
	open     bool
	usage    *llm.Usage
	finished bool
	// textKey is the CLI message the open text block holds; thinking is what the
	// open reasoning block says so far.
	textKey  string
	thinking string
}

func (s *turnStream) Close() error { return nil }

// Abort stops native work a failed step must leave before a backup begins.
func (s *turnStream) Abort() {
	if !s.lt.isEnded() {
		s.x.abandonTurn(s.lt, context.Cause(s.ctx))
	}
}

func (s *turnStream) emit(c ...llm.Chunk) { s.out = append(s.out, c...) }

func (s *turnStream) closeText() {
	if s.open && s.text >= 0 {
		s.emit(llm.Chunk{Type: llm.ChunkBlockEnd, Index: s.text})
		s.text = -1
	}
}

func (s *turnStream) closeBlocks() {
	s.closeText()
	if s.open && s.thought >= 0 {
		s.emit(llm.Chunk{Type: llm.ChunkBlockEnd, Index: s.thought})
		s.thought = -1
		s.thinking = ""
	}
}

// think adds to the open reasoning block, which closes the text block.
func (s *turnStream) think(text string) {
	if s.thought < 0 {
		s.closeText()
		s.thought = s.index
		s.index++
		s.thinking = ""
		s.emit(llm.Chunk{Type: llm.ChunkBlockStart, Index: s.thought, BlockType: llm.BlockReasoning})
	}
	s.thinking += text
	s.emit(llm.Chunk{Type: llm.ChunkReasoningDelta, Index: s.thought, Text: text})
}

func (s *turnStream) call(id, name string, args json.RawMessage) {
	s.closeBlocks()
	if len(args) == 0 {
		args = json.RawMessage(`{}`)
	}
	at := s.index
	s.index++
	block := llm.ToolCall(id, name, string(args))
	s.emit(llm.Chunk{Type: llm.ChunkBlockStart, Index: at, BlockType: llm.BlockToolCall},
		llm.Chunk{Type: llm.ChunkToolCallDelta, Index: at, ID: id, Name: name, ArgumentsDelta: string(args)},
		llm.Chunk{Type: llm.ChunkBlockEnd, Index: at, Block: &block},
		llm.Chunk{Type: llm.ChunkFinish, Finish: &llm.Finish{Kind: llm.FinishToolCalls}})
	s.finished = true
}

func (s *turnStream) Recv() (llm.Chunk, error) {
	if !s.open {
		s.open, s.text, s.thought = true, -1, -1
	}
	ctx := s.ctx
	if ctx == nil {
		ctx = context.Background()
	}
	for {
		if len(s.out) > 0 {
			c := s.out[0]
			s.out = s.out[1:]
			return c, nil
		}
		if s.finished {
			return llm.Chunk{}, io.EOF
		}
		it, ok := s.lt.next(ctx)
		if !ok {
			// The step was stopped: Step stops the CLI turn.
			return llm.Chunk{}, io.EOF
		}
		s.read(it)
	}
}

// read turns one item into chunks.
// addUsage emits the cumulative measurement for this assistant step. Some
// protocols stream usage, and others include it in their completion receipt.
func (s *turnStream) addUsage(usage *llm.Usage) {
	if usage == nil {
		return
	}
	if s.usage == nil {
		copied := *usage
		s.usage = &copied
	} else {
		s.usage.InputTokens += usage.InputTokens
		s.usage.OutputTokens += usage.OutputTokens
		s.usage.CacheReadTokens = addTokens(s.usage.CacheReadTokens, usage.CacheReadTokens)
		s.usage.CacheWriteTokens = addTokens(s.usage.CacheWriteTokens, usage.CacheWriteTokens)
		s.usage.ReasoningTokens = addTokens(s.usage.ReasoningTokens, usage.ReasoningTokens)
	}
	snapshot := *s.usage
	s.emit(llm.Chunk{Type: llm.ChunkUsage, Usage: &snapshot})
}

func (s *turnStream) read(it item) {
	x, lt := s.x, s.lt
	if it.steer {
		s.closeBlocks()
		s.emit(llm.Chunk{Type: llm.ChunkFinish, Finish: &llm.Finish{Kind: llm.FinishStop}})
		s.finished = true
		return
	}
	if it.call != nil {
		lt.mu.Lock()
		lt.pending[it.call.ID] = pendingCall{call: it.call}
		lt.mu.Unlock()
		s.call(it.call.ID, it.call.Name, it.call.Arguments)
		return
	}
	e := it.event
	switch e.Type {
	case EventAccepted:
		// Claude names the prompt locally when writing it. Only its matching
		// acknowledgement counts. Read in order, before a possible error.
		if e.NativeTurnID != "" && e.Meta["requestId"] == e.NativeTurnID {
			if d := turns.InboxDeliveryOf(s.ctx); d != nil {
				d.Accepted(nil)
			}
		}
	case EventText:
		if e.Text == "" {
			return
		}
		if e.TextKey != s.textKey {
			// Another message of the CLI is a text block of its own (adapter.js drain).
			s.closeText()
		}
		s.textKey = e.TextKey
		if s.text < 0 {
			if s.thought >= 0 {
				s.emit(llm.Chunk{Type: llm.ChunkBlockEnd, Index: s.thought})
				s.thought = -1
				s.thinking = ""
			}
			s.text = s.index
			s.index++
			s.emit(llm.Chunk{Type: llm.ChunkBlockStart, Index: s.text, BlockType: llm.BlockText})
		}
		s.emit(llm.Chunk{Type: llm.ChunkTextDelta, Index: s.text, Text: e.Text})
	case EventThought:
		if e.Text == "" {
			return
		}
		s.think(e.Text)
	case EventUsage:
		s.addUsage(e.Usage)
	case EventRetry:
		agent.ReportRetry(s.ctx)
	case EventTool:
		if e.Tool != nil {
			// The call's activity line stands in the reasoning where it ran, which is
			// where the chat shows it (adapter.js drain, activity).
			if line, ok := ActivityLine(*e.Tool); ok {
				prefix := ""
				if s.thinking != "" && !strings.HasSuffix(s.thinking, "\n") {
					prefix = "\n"
				}
				s.think(prefix + line + "\n")
			}
		}
	case EventRequest:
		request := e.Request
		if request == nil {
			return
		}
		if request.Kind != RequestPermission {
			// Questions are handled by the native bridge before streaming.
			_ = x.runner.Answer(context.Background(), lt.sessionID, request.ID, Answer{Cancel: true})
			return
		}
		args := map[string]string{"action": firstNonEmpty(request.Action, "Run an action")}
		if request.Detail != "" {
			args["detail"] = request.Detail
		}
		raw, _ := json.Marshal(args)
		lt.mu.Lock()
		lt.pending[request.ID] = pendingCall{request: request.ID}
		lt.mu.Unlock()
		s.call(request.ID, ApproveTool, raw)
	case EventBackground:
		if e.Background == nil {
			return
		}
		switch e.Background.Of {
		case "text":
			s.read(item{event: Event{Type: EventText, Text: e.Background.Text}})
		case "result":
			x.runner.drainBackground(lt.sessionID)
			end := turns.EndReason{Kind: turns.EndCompleted}
			s.read(item{event: Event{Type: EventDone, Status: "completed", End: &end, Usage: e.Background.Usage}})
		}
	case EventDone:
		s.addUsage(e.Usage)
		lt.mu.Lock()
		carry := lt.carry
		lt.carry = nil
		messages, binding, claimed := lt.messages, lt.binding, lt.claimed
		lt.claimed = nil
		lt.mu.Unlock()
		completed := e.End == nil || e.End.Kind == turns.EndCompleted
		if completed && len(carry) > 0 && !lt.background {
			// A steer the CLI refused as its turn ended starts the next one, in the
			// same Godbot step.
			next := Turn{claimed: claimed, SessionID: lt.sessionID, TurnID: x.cfg.NewID(), Route: binding.Route, Model: binding.Model, Effort: binding.Effort,
				Preset: binding.Preset, Cwd: binding.Cwd, Env: binding.Env, Account: binding.Account,
				Messages: conversationOf(messages), Record: binding.Record, Options: binding.Options}
			if server, err := x.serverForBinding(lt.sessionID, binding); err == nil {
				next.MCP = x.mcpOf(server)
			}
			lt.mu.Lock()
			lt.id = next.TurnID
			lt.mu.Unlock()
			if err := x.runner.Start(context.Background(), next); err == nil {
				return
			}
		}
		lt.mu.Lock()
		lt.ended = true
		lt.mu.Unlock()
		x.drop(lt)
		s.closeBlocks()
		finish := llm.Finish{Kind: llm.FinishStop}
		if e.End != nil {
			switch e.End.Kind {
			case turns.EndCompleted:
			case turns.EndAborted:
				finish = llm.Finish{Kind: llm.FinishAborted, Failure: &llm.Failure{Code: llm.CodeAborted, Message: "the turn was stopped"}}
			case turns.EndMaxTokens:
				finish = llm.Finish{Kind: llm.FinishMaxTokens}
			default:
				failure := e.End.Error
				if failure == nil {
					failure = e.Failure
				}
				if failure == nil {
					failure = &llm.Failure{Code: CodeError, Message: "the agent failed"}
				}
				if failure.Code == CodeSignIn && lt.signIn != "" && !strings.Contains(failure.Message, "Sign in with:") {
					copied := *failure
					copied.Message += " Sign in with: " + lt.signIn + "."
					failure = &copied
				}
				finish = llm.Finish{Kind: llm.FinishError, Failure: failure}
			}
		}
		s.emit(llm.Chunk{Type: llm.ChunkFinish, Finish: &finish})
		s.finished = true
		if x.cfg.Ended != nil {
			go x.cfg.Ended(lt.sessionID)
		}
	}
}

func addTokens(a, b *int) *int {
	if a == nil && b == nil {
		return nil
	}
	n := 0
	if a != nil {
		n += *a
	}
	if b != nil {
		n += *b
	}
	return &n
}
