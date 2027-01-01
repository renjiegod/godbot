// Ported from src/drivers/external/acp.js and
// src/host/team-runtime/core/local-agents/acp.js, which adapt DS Bot's Agent Client
// Protocol engine (Apache-2.0). The JSON-RPC client shape is patterned on
// LoopForge's internal/httpapi/assistant_engine_acp.go (MIT, Copyright (C) 2026
// Tencent, commit d458451). See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"regexp"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/llm"
)

const (
	acpMCPServer    = "godbot"
	acpAuthRequired = -32000
)

var (
	acpAuthError    = regexp.MustCompile(`(?i)not signed in|not logged in|login required|unauthorized|authentication`)
	acpTimeoutError = regexp.MustCompile(`(?i)timed out|timeout`)
)

// ACP reports authentication required by code. Keep the RPC reply for callers
// that inspect it. Agents using legacy text still go through Classify.
func acpSignInFailure(err error) error {
	if err == nil || DeliveryUnknown(err) {
		return nil
	}
	var existing *codedError
	if errors.As(err, &existing) && existing.code == CodeSignIn {
		return err
	}
	var rpcErr *RPCError
	if errors.As(err, &rpcErr) && rpcErr.Code == acpAuthRequired {
		return &codedError{code: CodeSignIn, msg: firstNonEmpty(err.Error(), "Authentication required"), cause: err}
	}
	return nil
}

func mapACPError(err error) error {
	if auth := acpSignInFailure(err); auth != nil {
		return auth
	}
	var rpc *RPCError
	if !DeliveryUnknown(err) && errors.As(err, &rpc) {
		var details struct {
			Status, StatusCode, RetryAfterMs int
			ErrorName                        string
		}
		_ = json.Unmarshal(rpc.Data, &details)
		if rpc.Code == 429 || details.Status == 429 || details.StatusCode == 429 || details.ErrorName == "RateLimitError" {
			msg := "the agent reached its usage limit"
			if ms := details.RetryAfterMs; ms > 0 && ms <= 86400000 {
				msg += fmt.Sprintf(" (retry in %d s)", (ms+999)/1000)
			}
			return &codedError{code: CodeQuota, msg: msg, cause: err}
		}
	}
	return err
}

// acpProto is one ACP agent process, which multiplexes sessions. Engines whose
// CLI binds execution policy at startup keep workers for those settings.
type acpProto struct {
	engine        *Engine
	modePrefix    string
	cwd           string // the process's folder, for a per-folder worker
	dshPreset     Preset
	dshCatalog    bool
	cursorCatalog bool

	mu       sync.Mutex
	proc     *process
	peer     *peer
	starting chan struct{}
	startErr error
	caps     acpCaps
	sessionM map[*acpSession]bool
	commands map[string][]ACPCommand // by the agent's session id
	workers  map[string]*acpProto
}

type acpCaps struct {
	nativeSearch                                *bool
	mcp                                         string // http, stdio, none, or "" when the agent did not say
	close                                       bool
	image                                       bool
	load                                        bool
	resume                                      bool
	version                                     int
	openCodeMessages, openCodeLegacyUsage       bool
	agentVersion                                string
	list, fork                                  bool
	steer, eager, systemAppend, audio, embedded bool
}

func newACPProto(e *Engine, cwd string) *acpProto {
	return &acpProto{engine: e, cwd: cwd, modePrefix: "godbot-" + newID()[:8] + "-", sessionM: map[*acpSession]bool{}, commands: map[string][]ACPCommand{}, workers: map[string]*acpProto{}}
}

func (a *acpProto) mcpMode() string {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.caps.mcp
}

func (a *acpProto) ensure(ctx context.Context) (*peer, error) {
	a.mu.Lock()
	if a.peer != nil && a.starting == nil {
		p := a.peer
		a.mu.Unlock()
		return p, nil
	}
	if wait := a.starting; wait != nil {
		a.mu.Unlock()
		select {
		case <-wait:
		case <-ctx.Done():
			return nil, context.Cause(ctx)
		}
		a.mu.Lock()
		p, err := a.peer, a.startErr
		a.mu.Unlock()
		if p != nil {
			return p, nil
		}
		return nil, err
	}
	done := make(chan struct{})
	a.starting = done
	a.mu.Unlock()
	p, err := a.startPeer(context.Background())
	a.mu.Lock()
	a.starting = nil
	a.startErr = err
	a.mu.Unlock()
	close(done)
	return p, err
}

func (a *acpProto) startPeer(ctx context.Context) (*peer, error) {
	name := a.engine.Def.Name
	clientCapabilities := map[string]any{
		"fs":       map[string]any{"readTextFile": false, "writeTextFile": false},
		"terminal": false,
		// session.compaction asks for compaction_update notices.
		"session": map[string]any{"compaction": map[string]any{}},
	}
	if route := a.engine.Def.Route(); route == OpenCodeRoute || route == antigravityRoute {
		clientCapabilities["elicitation"] = map[string]any{"form": map[string]any{}}
	}
	var proc *process
	var cleanup func()
	var err error
	switch a.engine.Def.Route() {
	case OpenCodeRoute:
		clientCapabilities["_meta"] = map[string]any{"opencode/child-session-updates": true}
		proc, err = a.startOpenCode()
	case CursorRoute:
		clientCapabilities["_meta"] = map[string]any{"parameterizedModelPicker": true}
		proc, cleanup, err = a.engine.startCursorACP(a.cwd, a.cursorCatalog)
	case DSHRoute:
		proc, err = a.startDSHACP()
	default:
		proc, err = a.engine.startACP(a.cwd)
	}
	if err != nil {
		return nil, err
	}
	p := newPeer(proc.write)
	p.onNotify = a.onNotice
	p.onRequest = a.onRequest
	a.mu.Lock()
	a.proc, a.peer = proc, p
	a.mu.Unlock()
	go func() {
		proc.lines(p.handleLine)
		<-proc.done
		if cleanup != nil {
			cleanup()
		}
		a.gone(proc, p, coded(CodeExit, proc.exitText(name)))
	}()
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	reply, err := p.request(ctx, "initialize", map[string]any{
		"protocolVersion":    1,
		"clientCapabilities": clientCapabilities,
		"clientInfo":         map[string]any{"name": "godbot", "version": "1"},
	}, 30*time.Second)
	a.mu.Lock()
	replaced := a.proc != proc
	a.mu.Unlock()
	if err == nil && replaced {
		err = coded(CodeExit, name+" closed while starting")
	}
	if err != nil {
		err = mapACPError(err)
		p.close(err)
		a.mu.Lock()
		if a.proc == proc {
			a.proc, a.peer = nil, nil
		}
		a.mu.Unlock()
		_ = proc.stop(true)
		return nil, err
	}
	var init struct {
		ProtocolVersion int `json:"protocolVersion"`
		AgentInfo       struct {
			Version string `json:"version"`
		} `json:"agentInfo"`
		AgentCapabilities struct {
			LoadSession     bool `json:"loadSession"`
			MCPCapabilities *struct {
				HTTP *bool `json:"http"`
				SSE  bool  `json:"sse"`
			} `json:"mcpCapabilities"`
			SessionCapabilities *struct {
				Close  json.RawMessage `json:"close"`
				Resume json.RawMessage `json:"resume"`
				List   json.RawMessage
				Fork   json.RawMessage
			} `json:"sessionCapabilities"`
			PromptCapabilities *struct {
				Image, Audio, EmbeddedContext bool
			} `json:"promptCapabilities"`
			Meta struct {
				WebSearch   *bool `json:"webSearch"`
				Antigravity struct {
					SystemPrompt struct{ Append bool }
				}
			} `json:"_meta"`
		} `json:"agentCapabilities"`
	}
	initErr := json.Unmarshal(reply, &init)
	caps := acpCaps{load: init.AgentCapabilities.LoadSession, version: init.ProtocolVersion}
	// A malformed JSON value can leave a non-nil pointer to a zero bool.
	// Only a valid, explicit capability can turn on the fallback.
	if initErr == nil && init.ProtocolVersion == 1 {
		caps.nativeSearch = init.AgentCapabilities.Meta.WebSearch
	}
	caps.agentVersion = init.AgentInfo.Version
	if a.engine.Def.Route() == antigravityRoute && init.ProtocolVersion == 1 {
		caps.steer = agyAtLeast(caps.agentVersion, 1, 5, 0)
		caps.eager = agyAtLeast(caps.agentVersion, 1, 5, 26)
		caps.systemAppend = init.AgentCapabilities.Meta.Antigravity.SystemPrompt.Append
		if pc := init.AgentCapabilities.PromptCapabilities; pc != nil {
			caps.audio, caps.embedded = pc.Audio, pc.EmbeddedContext
		}
	}
	if a.engine.Def.Route() == OpenCodeRoute {
		caps.openCodeMessages = strings.HasPrefix(init.AgentInfo.Version, "2.")
		caps.openCodeLegacyUsage = strings.HasPrefix(init.AgentInfo.Version, "1.")
	}
	// Streamable HTTP MCP when declared, the stdio bridge when HTTP is refused, and
	// a probe http -> stdio -> none when the agent says nothing.
	if m := init.AgentCapabilities.MCPCapabilities; m != nil && m.HTTP != nil {
		caps.mcp = "stdio"
		if *m.HTTP {
			caps.mcp = "http"
		}
	}
	if s := init.AgentCapabilities.SessionCapabilities; s != nil {
		caps.close = acpSupported(s.Close)
		caps.list, caps.fork = acpSupported(s.List), acpSupported(s.Fork)
		caps.resume = acpSupported(s.Resume)
	}
	if pc := init.AgentCapabilities.PromptCapabilities; pc != nil {
		caps.image = pc.Image
	}
	a.mu.Lock()
	a.caps = caps
	a.mu.Unlock()
	return p, nil
}

func (a *acpProto) gone(proc *process, p *peer, err error) {
	p.close(err)
	a.mu.Lock()
	if a.proc != proc {
		a.mu.Unlock()
		return
	}
	a.proc, a.peer = nil, nil
	var sessions []*acpSession
	for s := range a.sessionM {
		s.isDead = true
		sessions = append(sessions, s)
	}
	a.mu.Unlock()
	for _, s := range sessions {
		s.push(rawEvent{Event: Event{Type: EventDone}, err: err, dead: true})
	}
}

func (a *acpProto) sessionOf(id string) *acpSession {
	for s := range a.sessionM {
		if s.sessionID == id {
			return s
		}
	}
	return nil
}

type acpUpdate struct {
	RootSessionID, ChildSessionID, ParentSessionID, Title, Type string
	SessionID                                                   string                     `json:"sessionId"`
	Status                                                      string                     `json:"status"`
	Update                                                      map[string]json.RawMessage `json:"update"`
}

func (a *acpProto) onNotice(method string, raw json.RawMessage) {
	params := decode[acpUpdate](raw)
	kind := decode[string](params.Update["sessionUpdate"])
	if method == "opencode/session/child_update" {
		params.SessionID = params.RootSessionID
	}
	a.mu.Lock()
	s := a.sessionOf(params.SessionID)
	if s != nil && (s.isDead || s.closingPrompt() != nil) {
		a.mu.Unlock()
		return
	}
	if s != nil {
		if events, child := s.readChild(method, params); child {
			a.mu.Unlock()
			for _, e := range events {
				s.push(e)
			}
			return
		}
	}
	// An agent may list a session's commands before it answers session/new.
	if kind == "available_commands_update" {
		var commands []struct {
			Name        string `json:"name"`
			Description string `json:"description"`
			Input       *struct {
				Hint string `json:"hint"`
			} `json:"input"`
		}
		_ = json.Unmarshal(params.Update["availableCommands"], &commands)
		var parsed []ACPCommand
		for _, c := range commands {
			if c.Name != "" {
				hint := ""
				if c.Input != nil {
					hint = c.Input.Hint
				}
				parsed = append(parsed, ACPCommand{Name: c.Name, Description: c.Description, InputHint: hint})
			}
		}
		a.commands[params.SessionID] = parsed
		a.mu.Unlock()
		return
	}
	if s == nil {
		a.mu.Unlock()
		return
	}
	background := method == "session/update" && !s.loading && s.openCodeReplies.afterPrompt
	if method == "session/update" && kind == "agent_message_chunk" && !s.loading && a.caps.openCodeMessages &&
		s.observeOpenCodeMessage(background, decode[string](params.Update["messageId"])) {
		a.mu.Unlock()
		return
	}
	if background {
		if kind == "agent_message_chunk" || kind == "agent_thought_chunk" {
			a.mu.Unlock()
			return
		}
	}
	// session/load sends historical updates before it answers. Godbot already
	// has the transcript, so only keep state needed to run the next prompt.
	if (s.loading || s.strict && !s.isRunning) && kind != "current_mode_update" && kind != "config_option_update" {
		a.mu.Unlock()
		return
	}
	var events []rawEvent
	push := func(e rawEvent) { events = append(events, e) }
	switch {
	case method == "_cognition.ai/compaction":
		// Devin CLI reports its compaction this way, not as compaction_update.
		status := acpCompaction(params.Status)
		if status == "completed" {
			s.compactions++
		}
		push(rawEvent{Event: Event{Type: EventCompaction, Compaction: status}})
	case method != "session/update":
	case kind == "session_info_update" && a.engine.Def.Route() == OpenCodeRoute && s.isRunning && !background:
		if title := openCodeRetry(params.Update); title != "" {
			push(rawEvent{Event: Event{Type: EventRetry, Detail: title}})
		}
	case kind == "agent_message_chunk":
		push(rawEvent{Event: Event{Type: EventText, Text: acpText(params.Update["content"])}})
	case kind == "agent_thought_chunk":
		push(rawEvent{Event: Event{Type: EventThought, Text: acpText(params.Update["content"])}})
	case kind == "tool_call" || kind == "tool_call_update" || kind == "tool_call_content_chunk":
		// A permission request names the call only by id; its title, kind and input
		// came with the call's own updates, so they are kept here.
		id := decode[string](params.Update["toolCallId"])
		call := mergeCall(s.calls[id], params.Update)
		if id != "" {
			s.calls[id] = call
		}
		if background {
			break
		}
		if acpHostRecordedTool(call) {
			break
		}
		exitCode := acpExitCode(call)
		name := firstNonEmpty(decode[string](call["name"]), decode[string](call["toolName"]), acpToolNames[decode[string](call["kind"])], "工具")
		push(rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{ID: id, Name: name,
			Title: describeCall(call), Summary: decode[string](acpInput(call)["toolSummary"]), Status: acpToolStatus(call, exitCode), Locations: call["locations"], Content: call["content"],
			Input: call["rawInput"], Output: call["rawOutput"], ExitCode: exitCode, Agent: s.antigravityAgent(call)}}})
	case kind == "plan":
		push(rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{Name: "plan", Status: "updated", Title: acpPlan(params.Update["entries"])}}})
	case kind == "usage_update":
		// Devin sends each one twice, the second marked as a subagent's.
		meta := decode[map[string]json.RawMessage](params.Update["_meta"])
		if _, sub := meta["cognition.ai/subagent_context"]; sub {
			break
		}
		var used, size *int
		_ = json.Unmarshal(params.Update["used"], &used)
		_ = json.Unmarshal(params.Update["size"], &size)
		if used != nil {
			context := &ContextUsage{Used: *used}
			if size != nil {
				context.Size = *size
			}
			push(rawEvent{Event: Event{Type: EventContext, Context: context}})
		}
	case kind == "current_mode_update":
		s.mode = decode[string](params.Update["currentModeId"])
	case kind == "config_option_update":
		if options := params.Update["configOptions"]; options != nil {
			s.configOptions = a.modelConfigOptions(decode[[]acpConfigOption](options))
			if s.configChanged != nil {
				close(s.configChanged)
				s.configChanged = nil
			}
		}
	case kind == "compaction_update":
		status := acpCompaction(decode[string](params.Update["status"]))
		if status == "completed" {
			s.compactions++
		}
		push(rawEvent{Event: Event{Type: EventCompaction, Compaction: status}})
	}
	violation := len(s.strictOptions) != 0 && s.isRunning && !s.strictConfigMatches()
	if violation {
		s.isRunning = false
		s.isDead = true
	}
	a.mu.Unlock()
	if violation {
		s.push(rawEvent{Event: Event{Type: EventDone}, err: coded(CodeError, "the ACP agent changed its routing configuration during the turn"), dead: true})
		go a.stopChangedSession(s)
		return
	}
	for _, e := range events {
		s.push(e)
	}
}

// Quarantine only the offending native conversation when possible. An
// unconfirmed close must still stop the worker before more work can run.
func (a *acpProto) stopChangedSession(s *acpSession) {
	a.mu.Lock()
	p, canClose, id := a.peer, a.caps.close, s.sessionID
	a.mu.Unlock()
	if p != nil && canClose {
		if _, err := p.request(context.Background(), "session/close", map[string]any{"sessionId": id}, acpCloseWait); err == nil {
			return
		}
	}
	a.mu.Lock()
	proc := a.proc
	same := a.peer == p
	a.mu.Unlock()
	if same && proc != nil {
		_ = proc.stop(true)
	}
}

var acpToolNames = map[string]string{
	"read": "Read", "edit": "Edit", "delete": "Delete", "move": "Move", "search": "Search",
	"execute": "Shell", "fetch": "Fetch", "think": "Think",
}

func acpCompaction(status string) string {
	switch status {
	case "completed":
		return "completed"
	case "started", "in_progress":
		return "started"
	}
	return "failed"
}

// onRequest handles permissions and Antigravity's native questions. A call to
// Godbot's own team server is allowed once here, after host-side tool admission.
func (a *acpProto) onRequest(method string, raw json.RawMessage, respond func(any, error)) {
	if method == "elicitation/create" && (a.engine.Def.Route() == OpenCodeRoute || a.engine.Def.Route() == antigravityRoute) {
		form := decode[formPrompt](raw)
		a.mu.Lock()
		s := a.sessionOf(form.SessionID)
		ok := s != nil && s.isRunning && !s.loading && !s.released && !s.isDead && s.closingPrompt() == nil
		a.mu.Unlock()
		if !ok {
			respond(map[string]any{"action": "cancel"}, nil)
			return
		}
		handleForm(s.push, "", form, func(reply any) { respond(reply, nil) })
		return
	}
	if method != "session/request_permission" {
		respond(nil, errMethodNotFound(method))
		return
	}
	var params struct {
		SessionID string                     `json:"sessionId"`
		ToolCall  map[string]json.RawMessage `json:"toolCall"`
		Options   []Option                   `json:"options"`
	}
	_ = json.Unmarshal(raw, &params)
	toolID := decode[string](params.ToolCall["toolCallId"])
	question := a.engine.Def.Route() == antigravityRoute && strings.HasPrefix(toolID, "interaction_")
	a.mu.Lock()
	s := a.sessionOf(params.SessionID)
	blocked := s != nil && (s.isDead || s.closingPrompt() != nil || s.loading ||
		(s.strict || question) && (!s.isRunning || s.openCodeReplies.afterPrompt))
	var call map[string]json.RawMessage
	if s != nil {
		call = mergeCall(s.calls[toolID], params.ToolCall)
	}
	a.mu.Unlock()
	if s == nil {
		respond(nil, &RPCError{Code: -32603, Message: "unknown session"})
		return
	}
	if blocked {
		respond(acpCancelledPermission(), nil)
		return
	}
	if question {
		s.askAntigravityQuestion(call, params.Options, respond)
		return
	}
	if s.strict {
		params.Options = slices.DeleteFunc(params.Options, func(option Option) bool {
			return option.Kind != "allow_once" && option.Kind != "reject_once"
		})
		if len(params.Options) == 0 {
			respond(acpCancelledPermission(), nil)
			return
		}
	}
	if ownToolCall(call) {
		for _, option := range params.Options {
			if option.Kind == "allow_once" {
				respond(acpSelectedPermission(option.ID), nil)
				return
			}
		}
	}
	action := describeCall(call)
	ask(s.push, "", Request{Kind: RequestPermission, Action: action, Detail: acpDetail(call, action),
		Options: params.Options, Changes: acpChangeKinds[decode[string](call["kind"])]}, func(answer *Answer) {
		if answer == nil || answer.Decision == "" {
			respond(acpCancelledPermission(), nil)
			return
		}
		respond(acpSelectedPermission(answer.Decision), nil)
	})
}

type acpConfigOption struct {
	ID           string           `json:"id"`
	Category     string           `json:"category"`
	Type         string           `json:"type"`
	Name         string           `json:"name"`
	Description  string           `json:"description"`
	CurrentValue json.RawMessage  `json:"currentValue"`
	Options      []acpOptionValue `json:"options"`
}

type acpOptionValue struct {
	ID          string           `json:"id"`
	Value       *string          `json:"value"`
	Name        string           `json:"name"`
	Description string           `json:"description"`
	Options     []acpOptionValue `json:"options"`
}

func (v acpOptionValue) nativeValue() string {
	if v.Value != nil {
		return *v.Value
	}
	return v.ID
}

func (o acpConfigOption) choices() []acpOptionValue {
	if len(o.Options) == 0 {
		return nil
	}
	var choices []acpOptionValue
	for _, value := range o.Options {
		if value.Options != nil {
			choices = append(choices, value.Options...)
		} else if value.Value != nil || value.ID != "" {
			choices = append(choices, value)
		}
	}
	return choices
}

type acpSessionInfo struct {
	SessionID     string            `json:"sessionId"`
	ConfigOptions []acpConfigOption `json:"configOptions"`
	Modes         *struct {
		CurrentModeID  string `json:"currentModeId"`
		AvailableModes []struct {
			ID string `json:"id"`
		} `json:"availableModes"`
	} `json:"modes"`
	Models *struct {
		CurrentModelID  string `json:"currentModelId"`
		AvailableModels []struct {
			ModelID     string `json:"modelId"`
			Name        string `json:"name"`
			Description string `json:"description"`
			Meta        struct {
				SupportsReasoningEffort *bool  `json:"supportsReasoningEffort"`
				ReasoningEffort         string `json:"reasoningEffort"`
				ReasoningEfforts        []struct {
					Value string `json:"value"`
					Label string `json:"label"`
				} `json:"reasoningEfforts"`
			} `json:"_meta"`
		} `json:"availableModels"`
	} `json:"models"`
}

func configOptionOf(options []acpConfigOption, category string) *acpConfigOption {
	for i := range options {
		if options[i].category() == category {
			return &options[i]
		}
	}
	return nil
}

// acpSession is one ACP session.
type acpSession struct {
	proto              *acpProto
	push               func(rawEvent)
	sessionID          string
	cwd                string
	isDead             bool
	released           bool
	loading            bool // suppress history while the native session is being restored
	isRunning          bool
	pendingPrompt      *acpPendingPrompt
	strict             bool
	strictOptions      map[string]string
	calls              map[string]map[string]json.RawMessage
	configOptions      []acpConfigOption
	configChanged      chan struct{} // next config_option_update, under proto.mu
	modes              []string
	models             []string
	model              string
	mode               string
	compactions        int
	openCodeReplies    openCodeReplies
	children           map[string]*acpChild
	teamTools          bool
	nativeInstructions bool
	submit             sync.Mutex
}

func (a *acpProto) serversFor(m *MCP, mode string) []any {
	if m == nil || mode == "none" {
		return []any{}
	}
	if mode == "stdio" {
		if len(m.StdioCommand) == 0 {
			return nil
		}
		return []any{map[string]any{"name": acpMCPServer, "command": m.StdioCommand[0], "args": m.StdioCommand[1:],
			"env": []any{map[string]string{"name": "GODBOT_MCP_URL", "value": m.URL}, map[string]string{"name": "GODBOT_MCP_TOKEN", "value": m.Token}}}}
	}
	return []any{map[string]any{"type": "http", "name": acpMCPServer, "url": m.URL,
		"headers": []any{map[string]string{"name": "Authorization", "value": "Bearer " + m.Token}}}}
}

// mcpLadder is the order of MCP transports to try: Streamable HTTP, the stdio
// bridge, then a session without team tools.
func (a *acpProto) mcpLadder(m *MCP, strict bool) []string {
	if m == nil {
		if strict {
			return nil
		}
		return []string{"none"}
	}
	var modes []string
	switch a.mcpMode() {
	case "none":
		if strict {
			modes = []string{"http", "stdio"}
		} else {
			return []string{"none"}
		}
	case "stdio":
		modes = []string{"stdio", "none"}
	default:
		modes = []string{"http", "stdio", "none"}
	}
	if len(m.StdioCommand) == 0 || strict {
		var out []string
		for _, mode := range modes {
			if (mode != "stdio" || len(m.StdioCommand) > 0) && (mode != "none" || !strict) {
				out = append(out, mode)
			}
		}
		modes = out
	}
	return modes
}

// A per-folder worker may have gone idle between ensure and registration.
// Acquire its replacement before sending any session request.
func (a *acpProto) attach(ctx context.Context, s *acpSession, o OpenOptions) (*peer, error) {
	for range 2 {
		if cause := context.Cause(ctx); cause != nil {
			return nil, cause
		}
		p, err := a.ensure(ctx)
		if err != nil {
			return nil, err
		}
		if o.StrictACP {
			a.mu.Lock()
			caps := a.caps
			a.mu.Unlock()

			if caps.version != 1 {
				return nil, coded(CodeError, "the agent did not negotiate ACP protocol version 1")
			}
			if o.ResumeID != "" && !caps.load && !caps.resume {
				return nil, coded(CodeError, "the agent cannot load the bound ACP session")
			}
			if len(a.mcpLadder(o.MCP, true)) == 0 {
				return nil, coded(CodeError, "the agent has no supported transport for required Godbot tools")
			}
		}
		a.mu.Lock()
		if p != nil && a.peer == p {
			a.sessionM[s] = true
			a.mu.Unlock()
			return p, nil
		}
		a.mu.Unlock()
	}
	return nil, coded(CodeExit, a.engine.Def.Name+" closed while opening the session")
}

func (a *acpProto) open(ctx context.Context, o OpenOptions, push func(rawEvent)) (native, error) {
	dsh := a.engine.Def.Route() == DSHRoute
	if (a.engine.Def.CwdPerProcess || dsh) && a.cwd == "" {
		key := o.Cwd
		if dsh {
			if o.Preset == "" {
				o.Preset = WorkspaceWrite
			}
			key += "\x00" + string(o.Preset)
		}
		a.mu.Lock()
		worker := a.workers[key]
		if worker == nil {
			worker = newACPProto(a.engine, o.Cwd)
			worker.dshPreset = o.Preset
			a.workers[key] = worker
		}
		a.mu.Unlock()
		return worker.open(ctx, o, push)
	}
	s := &acpSession{proto: a, push: push, loading: o.ResumeID != "", sessionID: o.ResumeID, cwd: o.Cwd,
		strict: o.StrictACP, calls: map[string]map[string]json.RawMessage{}}
	o.transportSelected = func(mode string, nativeInstructions bool) {
		s.teamTools = mode != "none"
		s.nativeInstructions = nativeInstructions
	}
	p, err := a.attach(ctx, s, o)
	if err != nil {
		return nil, err
	}
	if o.MCP != nil && o.MCP.searchCapability != nil {
		a.mu.Lock()
		native := a.caps.nativeSearch
		a.mu.Unlock()
		o.MCP.searchCapability(native)
	}
	var reply json.RawMessage
	if o.ResumeID != "" {
		reply, err = a.load(ctx, p, o)
	} else {
		reply, err = a.newSession(ctx, p, o)
	}
	if err != nil {
		a.mu.Lock()
		delete(a.sessionM, s)
		a.mu.Unlock()
		return nil, err
	}
	var listed acpSessionInfo
	decodeErr := json.Unmarshal(reply, &listed)
	if decodeErr != nil || string(reply) == "null" || (o.StrictACP && o.ResumeID != "" && listed.SessionID != "" && listed.SessionID != o.ResumeID) || (o.ResumeID == "" && listed.SessionID == "") {
		_ = s.release(ctx, false)
		return nil, coded(CodeError, "the agent did not confirm the requested ACP session")
	}
	a.mu.Lock()
	if s.loading && listed.SessionID != "" && listed.SessionID != s.sessionID {
		// Loading failed and the adapter created a replacement. Options sent
		// while loading the old session do not describe the new one.
		s.mode, s.configOptions = "", nil
	}
	s.sessionID = firstNonEmpty(listed.SessionID, s.sessionID)
	s.loading = false
	if listed.ConfigOptions != nil {
		s.configOptions = a.modelConfigOptions(listed.ConfigOptions)
	}
	if listed.Modes != nil {
		s.mode = listed.Modes.CurrentModeID
		for _, m := range listed.Modes.AvailableModes {
			s.modes = append(s.modes, m.ID)
		}
	} else if option := configOptionOf(s.configOptions, "mode"); option != nil {
		for _, value := range option.choices() {
			s.modes = append(s.modes, value.nativeValue())
		}
	}
	if listed.Models != nil {
		s.model = listed.Models.CurrentModelID
		for _, m := range listed.Models.AvailableModels {
			s.models = append(s.models, m.ModelID)
		}
	}
	a.mu.Unlock()
	var cursorParams map[string]string
	if a.engine.Def.Route() == CursorRoute {
		o.Model, cursorParams = s.cursorVariant(o.Model)
	}
	if o.StrictACP {
		if err := s.configureStrict(ctx, o, cursorParams != nil); err != nil {
			_ = s.release(ctx, false)
			return nil, err
		}
		if err := s.configureCursorVariant(ctx, cursorParams, o.Effort); err != nil {
			_ = s.release(ctx, false)
			return nil, err
		}
		return s, nil
	}
	// DSH uses its launch policy. Other agents map the preset to an ACP mode.
	if o.Preset != "" && !dsh {
		if err := s.configureFixedMode(ctx, o.Preset); err != nil {
			_ = s.release(ctx, false)
			return nil, err
		}
	}
	// A model the agent does not take fails the open: going on would answer with a
	// model the user did not pick.
	if o.Model != "" && (o.Model != "default" || cursorParams != nil) {
		setModel := s.setOption
		if a.engine.Def.Route() == CursorRoute {
			setModel = s.confirmStrictOption
		}
		if err := setModel(ctx, "model", o.Model); err != nil {
			_ = s.release(ctx, false)
			if auth := acpSignInFailure(err); auth != nil {
				return nil, auth
			}
			if s.missingAntigravityCatalog(listed, o.Model, err) {
				return nil, ErrModelCatalogUnavailable
			}
			return nil, coded(CodeModel, fmt.Sprintf("%s did not switch to the model %s: %v. Pick another model in the Bot's settings.", a.engine.Def.Name, o.Model, err))
		}
	}
	if err := s.configureCursorVariant(ctx, cursorParams, o.Effort); err != nil {
		_ = s.release(ctx, false)
		return nil, err
	}
	if err := s.applyEffort(ctx, o.Effort); err != nil {
		_ = s.release(ctx, false)
		return nil, err
	}
	return s, nil
}

// Antigravity reports the same invalid-params error for a missing catalog
// and a genuinely unknown ID. Check both the initial list and later updates.
func (s *acpSession) missingAntigravityCatalog(listed acpSessionInfo, model string, err error) bool {
	a := s.proto
	var rpcErr *RPCError
	if a.engine.Def.Route() != antigravityRoute || DeliveryUnknown(err) ||
		!errors.As(err, &rpcErr) || rpcErr.Code != -32602 || rpcErr.Message != "Unknown model ID: "+model ||
		len(acpModels(listed)) != 0 {
		return false
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	option := configOptionOf(s.configOptions, "model")
	return option == nil || len(option.choices()) == 0
}

func (a *acpProto) newSession(ctx context.Context, p *peer, o OpenOptions) (json.RawMessage, error) {
	ladder := a.mcpLadder(o.MCP, o.StrictACP || o.RequireTeamTools)
	var last error
	for i, mode := range ladder {
		params, appended := a.creationParams(o, mode)
		reply, err := p.request(ctx, "session/new", params, 60*time.Second)
		if err == nil {
			if o.transportSelected != nil {
				o.transportSelected(mode, appended)
			}
			return reply, nil
		}
		last = err
		if auth := acpSignInFailure(err); auth != nil {
			return nil, auth
		}
		if o.MCP == nil || !retryMCPTransport(err) || i == len(ladder)-1 {
			return nil, err
		}
	}
	if last == nil {
		last = coded(CodeError, "no supported transport for required Godbot tools")
	}
	return nil, last
}

// load resumes a session over the same transport ladder; a session the agent no
// longer has becomes a new one, which the Runner replays the conversation into.
func (a *acpProto) load(ctx context.Context, p *peer, o OpenOptions) (json.RawMessage, error) {
	a.mu.Lock()
	method := "session/load"
	if a.caps.resume && (!a.caps.load || a.engine.Def.Route() == antigravityRoute) {
		method = "session/resume"
	}
	a.mu.Unlock()
	var last error
	for _, mode := range a.mcpLadder(o.MCP, o.StrictACP || o.RequireTeamTools) {
		reply, err := p.request(ctx, method, map[string]any{"cwd": o.Cwd, "mcpServers": a.serversFor(o.MCP, mode), "sessionId": o.ResumeID}, 30*time.Second)
		if err == nil {
			if o.transportSelected != nil {
				o.transportSelected(mode, false)
			}
			if o.StrictACP {
				return reply, nil
			}
			var listed struct {
				SessionID string `json:"sessionId"`
			}
			if json.Unmarshal(reply, &listed) != nil || string(reply) == "null" || (listed.SessionID != "" && listed.SessionID != o.ResumeID) {
				return nil, coded(CodeError, "the ACP agent did not confirm the requested session. The saved session was retained.")
			}
			if listed.SessionID == "" {
				// Resume replies may omit the id: the session is the one asked for.
				var fields map[string]json.RawMessage
				if json.Unmarshal(reply, &fields) != nil || fields == nil {
					fields = map[string]json.RawMessage{}
				}
				fields["sessionId"], _ = json.Marshal(o.ResumeID)
				reply, _ = json.Marshal(fields)
			}
			return reply, nil
		}
		last = err
		if auth := acpSignInFailure(err); auth != nil {
			return nil, auth
		}
		if nativeSessionGone(err) && !o.StrictACP {
			return a.newSession(ctx, p, o)
		}
		if !retryMCPTransport(err) {
			break
		}
	}
	if last == nil {
		return nil, coded(CodeError, "no supported transport for required Godbot tools")
	}
	return nil, fmt.Errorf("could not load the bound ACP session: %w", last)
}

func (a *acpProto) sessions() int {
	a.mu.Lock()
	defer a.mu.Unlock()
	n := len(a.sessionM)
	for _, worker := range a.workers {
		n += worker.sessions()
	}
	return n
}

func (a *acpProto) close(ctx context.Context, force bool) error {
	a.mu.Lock()
	workers := maps.Clone(a.workers)
	a.workers = map[string]*acpProto{}
	proc := a.proc
	a.proc, a.peer = nil, nil
	a.mu.Unlock()
	var first error
	for _, worker := range workers {
		if err := worker.close(ctx, force); err != nil && first == nil {
			first = err
		}
	}
	if proc != nil {
		if err := proc.stop(force); err != nil && first == nil {
			first = err
		}
	}
	return first
}

func (a *acpProto) currentPeer() *peer {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.peer
}

func (s *acpSession) setOption(ctx context.Context, category, value string) error {
	a := s.proto
	p := a.currentPeer()
	if p == nil {
		return coded(CodeExit, a.engine.Def.Name+" connection closed")
	}
	a.mu.Lock()
	option := configOptionOf(s.configOptions, category)
	hasModels := len(s.models) > 0
	id := s.sessionID
	a.mu.Unlock()
	if category == "model" && option == nil && hasModels {
		_, err := p.request(ctx, "session/set_model", map[string]any{"sessionId": id, "modelId": value}, 15*time.Second)
		return err
	}
	configID := category
	if option != nil {
		configID = option.ID
	}
	reply, err := p.request(ctx, "session/set_config_option", map[string]any{"sessionId": id, "configId": configID, "value": value}, 15*time.Second)
	if err == nil {
		var listed struct {
			ConfigOptions []acpConfigOption `json:"configOptions"`
		}
		if json.Unmarshal(reply, &listed) == nil && listed.ConfigOptions != nil {
			a.mu.Lock()
			s.configOptions = a.modelConfigOptions(listed.ConfigOptions)
			a.mu.Unlock()
			if category == "model" && option != nil && option.accepts(value) {
				if selected := configOptionOf(listed.ConfigOptions, "model"); selected != nil && !selected.matches(value) {
					return coded(CodeModel, "the ACP agent did not confirm the selected model")
				}
			}
		}
		if category == "model" && a.engine.Def.ID == "kiro-cli" && option != nil &&
			option.accepts(value) && listed.ConfigOptions == nil && !s.awaitConfigOption(ctx, option.ID, value) {
			return coded(CodeModel, "Kiro did not confirm the selected model")
		}
		if category == "mode" {
			a.mu.Lock()
			s.mode = value
			a.mu.Unlock()
		}
		return nil
	}
	if auth := acpSignInFailure(err); auth != nil {
		return auth
	}
	// Agents from before configOptions take model and mode by the older requests.
	if category == "model" && option == nil {
		_, err2 := p.request(ctx, "session/set_model", map[string]any{"sessionId": id, "modelId": value}, 15*time.Second)
		return err2
	}
	if category == "mode" {
		_, err2 := p.request(ctx, "session/set_mode", map[string]any{"sessionId": id, "modeId": value}, 15*time.Second)
		if auth := acpSignInFailure(err2); auth != nil {
			return auth
		}
		if err2 == nil {
			a.mu.Lock()
			s.mode = value
			a.mu.Unlock()
			return nil
		}
	}
	return err
}

func acpPrompt(input []Input) []map[string]any {
	var out []map[string]any
	for _, block := range input {
		switch {
		case block.Type == "audio":
			out = append(out, map[string]any{"type": "audio", "mimeType": block.MediaType, "data": block.Data})
		case block.Type == "resource":
			resource := map[string]any{"uri": block.URI, "mimeType": block.MediaType}
			if block.Data != "" {
				resource["blob"] = block.Data
			} else {
				resource["text"] = block.Text
			}
			out = append(out, map[string]any{"type": "resource", "resource": resource})
		case block.Type == "image":
			out = append(out, map[string]any{"type": "image", "mimeType": firstNonEmpty(block.MediaType, "image/png"), "data": block.Data})
		case block.Text != "":
			out = append(out, map[string]any{"type": "text", "text": block.Text})
		}
	}
	if len(out) == 0 {
		out = []map[string]any{{"type": "text", "text": ""}}
	}
	return out
}

// acpUsage reads a prompt's usage. Some CLIs fold cached input into inputTokens
// (Devin), others count cachedReadTokens apart (Antigravity).
func acpUsage(raw json.RawMessage) *llm.Usage {
	var u struct {
		InputTokens       *int `json:"inputTokens"`
		OutputTokens      *int `json:"outputTokens"`
		TotalTokens       *int `json:"totalTokens"`
		CachedReadTokens  int  `json:"cachedReadTokens"`
		CachedWriteTokens int  `json:"cachedWriteTokens"`
		ThoughtTokens     int  `json:"thoughtTokens"`
	}
	if json.Unmarshal(raw, &u) != nil || (u.InputTokens == nil && u.OutputTokens == nil) {
		return nil
	}
	input, output := 0, 0
	if u.InputTokens != nil {
		input = *u.InputTokens
	}
	if u.OutputTokens != nil {
		output = *u.OutputTokens
	}
	read, write := u.CachedReadTokens, u.CachedWriteTokens
	separate := u.TotalTokens != nil && read+write > 0 && *u.TotalTokens >= input+read+write+output
	out := &llm.Usage{InputTokens: input, OutputTokens: output}
	if !separate && read+write <= input {
		out.InputTokens = input - read - write
	}
	if read > 0 {
		out.CacheReadTokens = intPtr(read)
	}
	if write > 0 {
		out.CacheWriteTokens = intPtr(write)
	}
	if u.ThoughtTokens > 0 {
		out.ReasoningTokens = intPtr(u.ThoughtTokens)
	}
	return out
}

func (s *acpSession) nativeID() string {
	s.proto.mu.Lock()
	defer s.proto.mu.Unlock()
	return s.sessionID
}

func (s *acpSession) dead() bool {
	s.proto.mu.Lock()
	defer s.proto.mu.Unlock()
	return s.isDead || s.released
}

func (s *acpSession) canSteer() bool { return s.steerToken() != "" }
func (s *acpSession) steerToken() string {
	s.proto.mu.Lock()
	defer s.proto.mu.Unlock()
	if s.acceptsPromptLocked() {
		return s.pendingPrompt.token
	}
	return ""
}
func (s *acpSession) acceptsPromptLocked() bool {
	call := s.pendingPrompt
	return s.proto.caps.steer && !s.strict && s.isRunning && !s.isDead && !s.released && s.proto.peer != nil &&
		call != nil && call.wire > 0 && !call.stopping && call.closeDone == nil && s.strictConfigMatches()
}

// prompt sends session/prompt, whose answer comes only when the agent's turn ends;
// it returns once the request is away.
func (s *acpSession) prompt(ctx context.Context, input []Input, effort string, _ func(string)) error {
	p := s.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, s.proto.engine.Def.Name+" connection closed")
	}
	if err := s.applyEffort(ctx, effort); err != nil {
		return err
	}
	return s.sendPrompt(p, input)
}

func (s *acpSession) applyEffort(ctx context.Context, effort string) error {
	if effort == "" {
		return nil
	}
	if err := s.confirmStrictOption(ctx, "thought_level", effort); err != nil {
		return fmt.Errorf("%s did not apply thinking level %q: %w", s.proto.engine.Def.Name, effort, err)
	}
	return nil
}

func (s *acpSession) sendPrompt(p *peer, input []Input) error {
	s.submit.Lock()
	defer s.submit.Unlock()
	s.proto.mu.Lock()
	if p != s.proto.peer || s.isDead || s.released || !s.strictConfigMatches() {
		s.proto.mu.Unlock()
		return coded(CodeError, "the ACP binding changed during dispatch")
	}
	waitCtx, cancelWait := context.WithCancel(context.Background())
	call := &acpPendingPrompt{waitCtx: waitCtx, cancelWait: cancelWait, wire: 1, outstanding: 1, token: newID()}
	if s.proto.caps.openCodeLegacyUsage && s.proto.engine != nil && s.proto.engine.Launch.guest == nil && openCodeSessionID.MatchString(s.sessionID) {
		call.started = time.Now().UnixMilli()
	}
	s.openCodeReplies.afterPrompt = false
	s.children = nil
	s.isRunning = true
	s.pendingPrompt = call
	id := s.sessionID
	s.proto.mu.Unlock()
	if err := s.writePrompt(p, id, call, input); err != nil {
		s.finishPendingPrompt(call)
		return err
	}
	return nil
}

func (s *acpSession) steer(ctx context.Context, input []Input, expected string) error {
	s.submit.Lock()
	defer s.submit.Unlock()
	if err := context.Cause(ctx); err != nil {
		return err
	}
	a := s.proto
	a.mu.Lock()
	if !s.acceptsPromptLocked() || s.pendingPrompt.token != expected || len(input) == 0 {
		a.mu.Unlock()
		return ErrSteerRefused
	}
	p, call, id := a.peer, s.pendingPrompt, s.sessionID
	call.wire++
	call.outstanding++
	a.mu.Unlock()
	if err := s.writePrompt(p, id, call, input); err != nil {
		call.outstanding--
		a.mu.Lock()
		call.wire--
		call.stopping = true
		a.mu.Unlock()
		return err
	}
	return nil
}

// A steer may finish before the first prompt. Mark wire completion from the
// protocol reader so a late input cannot attach to an already closed turn.
func (s *acpSession) writePrompt(p *peer, id string, call *acpPendingPrompt, input []Input) error {
	onReply := func(reply rpcResult) {
		a := s.proto
		a.mu.Lock()
		defer a.mu.Unlock()
		call.wire--
		if reply.err != nil {
			call.stopping = true
		}
		if a.caps.openCodeMessages && s.pendingPrompt == call && !s.released && !s.isDead && s.closingPrompt() == nil {
			s.openCodeReplies.afterPrompt = reply.err == nil
		}
	}
	wait, err := p.sendWithReply("session/prompt", map[string]any{"sessionId": id, "prompt": acpPrompt(input)}, onReply)
	if err != nil {
		return err
	}
	go func() {
		reply, err := wait(call.waitCtx, 0)
		event := acpOutcome(reply, err)
		if err == nil && call.started > 0 {
			event.Usage = s.proto.engine.openCodeTurnUsage(id, s.cwd, call.started, event.Usage)
		}
		s.settlePrompt(call, event)
	}()
	return nil
}

// Each response owns its own usage. Retain an earlier failure or truncation,
// and only end the local turn once, after all of its prompts have settled.
func (s *acpSession) settlePrompt(call *acpPendingPrompt, event rawEvent) {
	s.submit.Lock()
	defer s.submit.Unlock()
	call.outstanding--
	if event.err != nil || call.outcome.err == nil && (call.outcome.reason == "" || call.outcome.reason == "completed" || event.reason == "interrupted") {
		call.outcome = event
	}
	if call.outstanding > 0 {
		if event.Usage != nil {
			s.push(rawEvent{Event: Event{Type: EventUsage, Usage: event.Usage}})
		}
		return
	}
	if s.finishPendingPrompt(call) {
		s.push(rawEvent{Event: Event{Type: EventDone}, reason: "interrupted"})
		return
	}
	call.outcome.Usage = event.Usage
	s.push(call.outcome)
}

func acpOutcome(reply json.RawMessage, err error) rawEvent {
	if err != nil {
		return rawEvent{Event: Event{Type: EventDone}, err: mapACPError(err)}
	}
	var result struct {
		StopReason string          `json:"stopReason"`
		Usage      json.RawMessage `json:"usage"`
	}
	if err := json.Unmarshal(reply, &result); err != nil || string(reply) == "null" {
		return rawEvent{Event: Event{Type: EventDone}, err: coded(CodeError, "invalid ACP prompt response")}
	}
	reason := "completed"
	var stop error
	switch result.StopReason {
	case "end_turn", "":
		// Older agents omit the reason. Check for actual output in the session.
	case "max_turn_requests":
		stop = coded(CodeError, "the agent reached the model request limit for this turn (max_turn_requests)")
	case "rate_limit", "quota_exceeded":
		stop = coded(CodeQuota, "the agent reached its usage limit")
	case "cancelled", "canceled", "interrupted":
		reason = "interrupted"
	case "max_tokens":
		reason = "max-tokens"
	case "refusal":
		stop = &llm.Failure{Code: llm.CodeContentRefused, Message: "the agent refused to answer"}
	default:
		stop = coded(CodeError, "unexpected ACP stop reason: "+clipText(result.StopReason, 100))
	}
	return rawEvent{Event: Event{Type: EventDone, Usage: acpUsage(result.Usage)}, reason: reason, err: stop}
}

func (s *acpSession) cancel(context.Context) error {
	s.submit.Lock()
	defer s.submit.Unlock()
	a := s.proto
	a.mu.Lock()
	if s.released || s.isDead || s.closingPrompt() != nil {
		a.mu.Unlock()
		return nil
	}
	p, call, id := a.peer, s.pendingPrompt, s.sessionID
	if call != nil {
		call.stopping = true
	}
	a.mu.Unlock()
	if p == nil {
		return nil
	}
	if err := p.notify("session/cancel", map[string]any{"sessionId": id}); err != nil {
		return err
	}
	a.mu.Lock()
	if a.caps.close && a.peer == p && call != nil && s.pendingPrompt == call && call.timer == nil {
		call.timer = time.AfterFunc(acpCancelGrace, func() { s.closeCancelledPrompt(p, call, id) })
	}
	a.mu.Unlock()
	return nil
}

func (s *acpSession) remember() {
	s.proto.mu.Lock()
	proc := s.proto.proc
	s.proto.mu.Unlock()
	if proc != nil {
		proc.remember()
	}
}

// release takes the session out of the agent's list when the agent supports it.
func (s *acpSession) release(ctx context.Context, _ bool) error {
	a := s.proto
	a.mu.Lock()
	if s.released {
		a.mu.Unlock()
		return nil
	}
	s.released = true
	if s.openCodeReplies.cancel != nil {
		s.openCodeReplies.cancel()
	}
	delete(a.sessionM, s)
	delete(a.commands, s.sessionID)
	closing := s.closingPrompt()
	closeIt := a.caps.close && a.peer != nil && !s.isDead && closing == nil
	p := a.peer
	id := s.sessionID
	empty := len(a.sessionM) == 0 && a.cwd != ""
	a.mu.Unlock()
	if closing != nil {
		closeCtx, cancel := context.WithTimeout(ctx, acpCloseWait)
		select {
		case <-closing:
		case <-closeCtx.Done():
		}
		cancel()
	} else if closeIt {
		closeCtx, cancel := context.WithTimeout(ctx, 15*time.Second)
		_, _ = p.request(closeCtx, "session/close", map[string]any{"sessionId": id}, 15*time.Second)
		cancel()
	}
	// Another session can attach while session/close is in flight. Detach
	// only the same idle per-folder process, under the registration lock.
	if empty {
		a.mu.Lock()
		var proc *process
		if a.peer == p && a.starting == nil && len(a.sessionM) == 0 {
			proc, a.proc, a.peer = a.proc, nil, nil
		}
		a.mu.Unlock()
		if proc != nil {
			return proc.stop(false)
		}
	}
	return nil
}

func acpText(raw json.RawMessage) string {
	var blocks []map[string]json.RawMessage
	if json.Unmarshal(raw, &blocks) != nil {
		var block map[string]json.RawMessage
		if json.Unmarshal(raw, &block) != nil {
			return ""
		}
		blocks = []map[string]json.RawMessage{block}
	}
	var out strings.Builder
	for _, block := range blocks {
		if decode[string](block["type"]) == "text" {
			out.WriteString(decode[string](block["text"]))
		}
	}
	return out.String()
}

func acpPlan(raw json.RawMessage) string {
	var entries []struct {
		Content string `json:"content"`
		Title   string `json:"title"`
	}
	_ = json.Unmarshal(raw, &entries)
	lines := make([]string, len(entries))
	for i, entry := range entries {
		lines[i] = "- " + firstNonEmpty(entry.Content, entry.Title)
	}
	return strings.Join(lines, "\n")
}

func mergeCall(known, update map[string]json.RawMessage) map[string]json.RawMessage {
	out := maps.Clone(known)
	if out == nil {
		out = map[string]json.RawMessage{}
	}
	for key, value := range update {
		if key == "sessionUpdate" || len(value) == 0 || string(value) == "null" {
			continue
		}
		if key == "content" && decode[string](update["sessionUpdate"]) == "tool_call_content_chunk" {
			// ACP emits single content items between snapshots. Bound the
			// accumulated details even when an agent streams unbounded output.
			if len(out[key])+len(value) > 128<<10 {
				continue
			}
			items := decode[[]json.RawMessage](out[key])
			if len(items) < 256 {
				out[key], _ = json.Marshal(append(items, value))
			}
			continue
		}
		out[key] = value
	}
	return out
}

func acpExitCode(call map[string]json.RawMessage) *int {
	candidates := []json.RawMessage{call["exitCode"]}
	output := decode[map[string]json.RawMessage](call["rawOutput"])
	candidates = append(candidates, output["exit_code"], output["exitCode"])
	for _, raw := range candidates {
		var n int
		if len(raw) > 0 && json.Unmarshal(raw, &n) == nil {
			return &n
		}
	}
	return nil
}

func acpToolStatus(call map[string]json.RawMessage, exitCode *int) string {
	status := decode[string](call["status"])
	if status == "in_progress" {
		return "running"
	}
	return toolStatusWithExitCode(firstNonEmpty(status, "pending"), exitCode)
}

// acpChangeKinds are the tool kinds that change files or run something.
var acpChangeKinds = map[string]bool{"edit": true, "delete": true, "move": true, "execute": true}

var acpVerbs = map[string]string{"read": "Read", "edit": "Edit", "delete": "Delete", "move": "Move", "search": "Search",
	"execute": "Run", "think": "Think", "fetch": "Fetch"}

func acpInput(call map[string]json.RawMessage) map[string]json.RawMessage {
	return decode[map[string]json.RawMessage](call["rawInput"])
}

// describeCall is one line a person can act on: what kind of action, on what.
func describeCall(call map[string]json.RawMessage) string {
	input := acpInput(call)
	var target string
	command := firstNonEmpty(decode[string](input["command"]), decode[string](input["cmd"]), decode[string](input["CommandLine"]))
	if command != "" {
		if runes := []rune(command); len(runes) > 160 {
			command = string(runes[:157]) + "…"
		}
		target = "`" + command + "`"
	} else {
		var locations []struct {
			Path string `json:"path"`
		}
		_ = json.Unmarshal(call["locations"], &locations)
		var paths []string
		for _, location := range locations {
			if location.Path != "" {
				paths = append(paths, location.Path)
			}
		}
		target = strings.Join(paths, ", ")
		if target == "" {
			for _, key := range []string{"path", "file_path", "Path", "TargetFile", "url", "query", "pattern"} {
				if value := decode[string](input[key]); value != "" {
					target = value
					break
				}
			}
		}
	}
	verb := acpVerbs[decode[string](call["kind"])]
	title := strings.TrimSpace(decode[string](call["title"]))
	raw := strings.ReplaceAll(target, "`", "")
	if title != "" && (target == "" || (strings.Contains(title, raw) && (verb == "" || title != raw))) {
		return title
	}
	if verb != "" && target != "" {
		return verb + " " + target
	}
	head := firstNonEmpty(title, verb, "Use a tool")
	if target == "" {
		return head
	}
	return head + ": " + target
}

// acpDetail is what the card adds under its one-line action: the call's other
// inputs, one per line.
func acpDetail(call map[string]json.RawMessage, action string) string {
	input := acpInput(call)
	var keys []string
	for key := range input {
		keys = append(keys, key)
	}
	slices.Sort(keys)
	var lines []string
	for _, key := range keys {
		raw := input[key]
		if len(raw) == 0 || string(raw) == "null" || string(raw) == `""` {
			continue
		}
		value := decode[string](raw)
		if value == "" {
			value = string(raw)
		}
		if strings.Contains(action, value) {
			continue
		}
		lines = append(lines, key+": "+value)
	}
	text := strings.Join(lines, "\n")
	if len(text) > 4000 {
		text = text[:4000]
	}
	return text
}

// ownToolCall reports whether a call goes to Godbot's own team server. ACP has no
// standard field for a call's MCP server, so each CLI marks it differently.
func ownToolCall(call map[string]json.RawMessage) bool {
	if call == nil {
		return false
	}
	input := acpInput(call)
	args := decode[map[string]json.RawMessage](call["args"])
	meta := decode[map[string]json.RawMessage](call["_meta"])
	name := firstNonEmpty(decode[string](call["name"]), decode[string](call["toolName"]))
	is := func(raw json.RawMessage) bool { return decode[string](raw) == acpMCPServer }
	return is(input["providerIdentifier"]) || is(input["serverName"]) || is(input["mcpServer"]) ||
		is(meta["mcpServer"]) || is(meta["serverName"]) ||
		strings.HasPrefix(decode[string](meta["cognition.ai/permissionRule"]), "mcp__"+acpMCPServer+"__") ||
		strings.HasPrefix(name, "mcp__"+acpMCPServer+"__") || strings.HasPrefix(name, "mcp_"+acpMCPServer+"_") ||
		strings.HasPrefix(name, acpMCPServer+"__") || strings.HasPrefix(name, acpMCPServer+":") || strings.HasPrefix(name, acpMCPServer+"/") ||
		(name == "call_mcp_tool" && (is(input["ServerName"]) || is(args["ServerName"])))
}

func acpHostRecordedTool(call map[string]json.RawMessage) bool {
	for _, fields := range []map[string]json.RawMessage{call, acpInput(call), decode[map[string]json.RawMessage](call["args"]), decode[map[string]json.RawMessage](call["_meta"])} {
		for _, key := range []string{"name", "toolName", "ToolName", "title", "cognition.ai/permissionRule"} {
			if hostRecordsTool(decode[string](fields[key])) {
				return true
			}
		}
	}
	return false
}

func newID() string { return uuid.NewString() }
