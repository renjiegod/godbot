// Ported from src/drivers/external/codex.js and
// src/host/team-runtime/core/local-agents/codex.js, which adapt DS Bot's Codex
// app-server engine (Apache-2.0). The JSON-RPC client shape is patterned on
// LoopForge's internal/httpapi/assistant_engine_codex.go (MIT, Copyright (C) 2026
// Tencent, commit d458451). See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
)

// codexMCPServer is the name Godbot's loopback team server has in each thread's
// configuration.
const codexMCPServer = "godbot"

// codexProto is `codex app-server --listen stdio://`: one JSON-RPC process that
// multiplexes threads, one thread per conversation.
type codexProto struct {
	engine *Engine

	mu       sync.Mutex
	proc     *process
	peer     *peer
	starting chan struct{}
	startErr error
	threads  map[*codexThread]bool
	releases map[string]chan struct{}
}

func newCodexProto(e *Engine) *codexProto {
	return &codexProto{engine: e, threads: map[*codexThread]bool{}, releases: map[string]chan struct{}{}}
}

// ensure starts the process once; concurrent callers wait for the same handshake,
// and a failed one leaves nothing behind, so the next call retries.
func (c *codexProto) ensure(ctx context.Context) (*peer, error) {
	c.mu.Lock()
	if c.peer != nil && c.starting == nil {
		p := c.peer
		c.mu.Unlock()
		return p, nil
	}
	if wait := c.starting; wait != nil {
		c.mu.Unlock()
		select {
		case <-wait:
		case <-ctx.Done():
			return nil, context.Cause(ctx)
		}
		c.mu.Lock()
		p, err := c.peer, c.startErr
		c.mu.Unlock()
		if p != nil {
			return p, nil
		}
		return nil, err
	}
	done := make(chan struct{})
	c.starting = done
	c.mu.Unlock()
	p, err := c.startPeer()
	c.mu.Lock()
	c.starting = nil
	c.startErr = err
	c.mu.Unlock()
	close(done)
	return p, err
}

func (c *codexProto) startPeer() (*peer, error) {
	name := c.engine.Def.Name
	bin, args, err := c.engine.executable()
	if err != nil {
		return nil, err
	}
	env, err := c.engine.env(nil)
	if err != nil {
		return nil, err
	}
	dir := c.engine.Launch.phoneCwd
	if dir != "" {
		args = phoneCodexArgs(args)
	}
	proc, err := startProcess(procSpec{Path: bin, Args: args, Env: env, Dir: dir, SignalFirst: true})
	if err != nil {
		return nil, coded(CodeExit, fmt.Sprintf("%s could not start: %v", name, err))
	}
	p := newPeer(proc.write)
	p.onNotify = c.onNotice
	p.onRequest = c.onRequest
	c.mu.Lock()
	c.proc, c.peer = proc, p
	c.mu.Unlock()
	go func() {
		proc.lines(p.handleLine)
		<-proc.done
		c.gone(proc, p, coded(CodeExit, proc.exitText(name)))
	}()
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	_, err = p.request(ctx, "initialize", map[string]any{
		"clientInfo":   map[string]any{"name": "godbot", "title": "Godbot", "version": "1"},
		"capabilities": map[string]any{"experimentalApi": true},
	}, 30*time.Second)
	c.mu.Lock()
	replaced := c.proc != proc
	c.mu.Unlock()
	if err == nil && replaced {
		err = coded(CodeExit, name+" closed while starting")
	}
	if err != nil {
		p.close(err)
		c.mu.Lock()
		if c.proc == proc {
			c.proc, c.peer = nil, nil
		}
		c.mu.Unlock()
		_ = proc.stop(true)
		return nil, err
	}
	_ = p.notify("initialized", map[string]any{})
	return p, nil
}

// gone: the process ended. Every thread on it is dead; a process close() let go
// of must not take its replacement along.
func (c *codexProto) gone(proc *process, p *peer, err error) {
	p.close(err)
	c.mu.Lock()
	if c.proc != proc {
		c.mu.Unlock()
		return
	}
	c.proc, c.peer = nil, nil
	var threads []*codexThread
	for thread := range c.threads {
		thread.isDead = true
		threads = append(threads, thread)
	}
	c.mu.Unlock()
	for _, thread := range threads {
		thread.push(rawEvent{Event: Event{Type: EventDone}, err: err, dead: true})
	}
}

func (c *codexProto) threadOf(threadID string) *codexThread {
	if threadID == "" {
		return nil
	}
	for thread := range c.threads {
		if thread.threadID == threadID {
			return thread
		}
	}
	return nil
}

type codexParams struct {
	ThreadID  string `json:"threadId"`
	TurnID    string `json:"turnId"`
	WillRetry bool   `json:"willRetry"`
	Turn      *struct {
		ID     string          `json:"id"`
		Status string          `json:"status"`
		Items  json.RawMessage `json:"items"`
		Error  *struct {
			Message        string          `json:"message"`
			CodexErrorInfo json.RawMessage `json:"codexErrorInfo"`
		} `json:"error"`
	} `json:"turn"`
	Item       map[string]json.RawMessage `json:"item"`
	ItemID     string                     `json:"itemId"`
	Delta      string                     `json:"delta"`
	TokenUsage *struct {
		Total              map[string]int `json:"total"`
		Last               map[string]int `json:"last"`
		ModelContextWindow *int           `json:"modelContextWindow"`
	} `json:"tokenUsage"`
	ThreadSettings *struct {
		Model             string `json:"model"`
		Effort            string `json:"effort"`
		CollaborationMode *struct {
			Mode string `json:"mode"`
		} `json:"collaborationMode"`
	} `json:"threadSettings"`
}

func (c *codexProto) onNotice(method string, raw json.RawMessage) {
	params := decode[codexParams](raw)
	c.mu.Lock()
	thread := c.threadOf(params.ThreadID)
	if thread == nil {
		owner, child := c.childOwner(params.ThreadID)
		event := child.notice(owner, method, params)
		c.mu.Unlock()
		if event != nil {
			owner.push(*event)
		}
		return
	}
	var events []rawEvent
	push := func(e rawEvent) { events = append(events, e) }
	switch method {
	case "error":
		if params.WillRetry && params.TurnID != "" {
			push(rawEvent{Event: Event{Type: EventRetry}, turn: params.TurnID})
		}
	case "thread/settings/updated":
		if s := params.ThreadSettings; s != nil {
			thread.model, thread.effort = s.Model, s.Effort
			if s.CollaborationMode != nil {
				thread.mode = s.CollaborationMode.Mode
			}
			if thread.settingsChanged != nil {
				select {
				case thread.settingsChanged <- struct{}{}:
				default:
				}
			}
		}
	case "turn/started":
		if params.Turn != nil && params.Turn.ID != "" {
			thread.turnID = params.Turn.ID
			if thread.compactTurn != nil {
				select {
				case thread.compactTurn <- params.Turn.ID:
				default:
				}
				thread.compactTurn = nil
			}
			push(rawEvent{Event: Event{Type: EventStarted}, turn: params.Turn.ID})
		}
	case "item/started", "item/completed":
		item := params.Item
		kind := decode[string](item["type"])
		id := decode[string](item["id"])
		turn := params.TurnID
		started := method == "item/started"
		switch kind {
		case "contextCompaction":
			// Codex condenses as an item of its own, in a turn of its own or mid-turn.
			status := "completed"
			if started {
				status = "started"
				if turn != "" {
					thread.turnID = turn
					if thread.compactTurn != nil {
						select {
						case thread.compactTurn <- turn:
						default:
						}
						thread.compactTurn = nil
					}
				}
			} else {
				thread.compactions++
				if thread.compactTurn != nil {
					select {
					case thread.compactTurn <- turn:
					default:
					}
					thread.compactTurn = nil
				}
			}
			push(rawEvent{Event: Event{Type: EventCompaction, Compaction: status}})
		case "agentMessage", "agent_message":
			if !started && decode[string](item["delivery"]) == "async" {
				questions := nativeQuestions(decode[[]map[string]json.RawMessage](item["questions"]), false, true)
				if len(questions) > 0 {
					push(rawEvent{Event: Event{Type: EventAsyncQuestion, Request: &Request{ID: id, Kind: RequestQuestion, Questions: questions}}, turn: turn})
				}
			}
			if !started && !thread.deltas[id] {
				push(rawEvent{Event: Event{Type: EventText, Text: decode[string](item["text"]), TextKey: id}, turn: turn})
			}
			delete(thread.deltas, id)
		case "reasoning":
			if !started {
				text := codexReasoning(item)
				if partial := thread.thoughts[id]; partial != nil {
					if suffix, found := strings.CutPrefix(text, partial.String()); found {
						text = suffix
					} else {
						text = ""
					}
				}
				if text != "" {
					push(rawEvent{Event: Event{Type: EventThought, Text: text}, turn: turn})
				}
				delete(thread.thoughts, id)
			}
		case "userMessage", "":
		case "collabAgentToolCall", "subAgentActivity":
			if event := thread.agentNotice(item, turn, started); event != nil {
				push(*event)
			}
		default:
			status := "running"
			var exitCode *int
			if raw, ok := item["exitCode"]; ok {
				var n int
				if json.Unmarshal(raw, &n) == nil {
					exitCode = &n
				}
			}
			if !started {
				status = toolStatusWithExitCode(firstNonEmpty(decode[string](item["status"]), "completed"), exitCode)
			}
			// Godbot's own team server sends its calls through the team tools; only a
			// transport failure that never reached it is the CLI's to show.
			present := func(raw json.RawMessage) bool { return len(raw) > 0 && string(raw) != "null" }
			if c.engine.Launch.phoneCwd == "" && kind == "mcpToolCall" && decode[string](item["server"]) == codexMCPServer &&
				(started || !present(item["error"]) || present(item["result"])) {
				break
			}
			input := item["arguments"]
			if input == nil {
				input = item["command"]
			}
			var output json.RawMessage
			if text := decode[string](item["aggregatedOutput"]); text != "" {
				if len(text) > 12000 {
					text = text[:12000]
				}
				output, _ = json.Marshal(text)
			} else if kind == "mcpToolCall" && status == "completed" {
				output = codexAutomationReceipt(item)
			}
			tool := &ToolEvent{ID: id, Name: kind, Title: codexActivity(item), Status: status, Input: input, Output: output, ExitCode: exitCode,
				Cwd: decode[string](item["cwd"])}
			if kind == "fileChange" {
				tool.Content = codexFileChanges(item["changes"])
			}
			if raw, ok := item["durationMs"]; ok {
				var n int64
				if json.Unmarshal(raw, &n) == nil {
					tool.DurationMs = &n
				}
			}
			tool.Kind, tool.Target = codexToolKind(item)
			push(rawEvent{Event: Event{Type: EventTool, Tool: tool}, turn: turn})
		}
	case "item/commandExecution/outputDelta", "item/fileChange/outputDelta":
		if params.ItemID != "" && params.Delta != "" {
			push(rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{ID: params.ItemID, Status: "updated", OutputDelta: params.Delta}}, turn: params.TurnID})
		}
	case "item/agentMessage/delta", "item/reasoning/summaryTextDelta", "item/reasoning/textDelta":
		event := Event{Type: EventText, Text: params.Delta, TextKey: params.ItemID}
		if method == "item/agentMessage/delta" {
			thread.deltas[params.ItemID] = true
		} else {
			event.Type = EventThought
			if thread.thoughts == nil {
				thread.thoughts = map[string]*strings.Builder{}
			}
			if thread.thoughts[params.ItemID] == nil {
				thread.thoughts[params.ItemID] = &strings.Builder{}
			}
			if partial := thread.thoughts[params.ItemID]; partial.Len() < 64<<10 {
				partial.WriteString(params.Delta)
			}
		}
		push(rawEvent{Event: event, turn: params.TurnID})
	case "turn/completed":
		turn := params.Turn
		if turn == nil {
			break
		}
		// Only the turn that finished is cleared: a late notice for an earlier turn
		// must not clear the one running now.
		thread.completedTurnID = turn.ID
		if turn.ID == "" || thread.turnID == turn.ID {
			thread.turnID = ""
		}
		switch turn.Status {
		case "failed":
			message := "the turn failed"
			if turn.Error != nil && turn.Error.Message != "" {
				message = turn.Error.Message
			}
			err := errors.New(message)
			if turn.Error != nil && decode[string](turn.Error.CodexErrorInfo) == "contextWindowExceeded" {
				err = &llm.Failure{Code: llm.CodeContextWindowExceeded, Message: message}
			}
			push(rawEvent{Event: Event{Type: EventDone}, turn: turn.ID, err: err})
		case "interrupted", "completed":
			push(rawEvent{Event: Event{Type: EventDone}, turn: turn.ID, reason: turn.Status})
		default:
			push(rawEvent{Event: Event{Type: EventDone}, turn: turn.ID, err: errors.New("unknown Codex turn outcome: " + turn.Status)})
		}
	case "thread/tokenUsage/updated":
		usage := params.TokenUsage
		if usage == nil || usage.Last == nil {
			break
		}
		last := usage.Last
		context := &ContextUsage{Used: last["totalTokens"]}
		if usage.ModelContextWindow != nil {
			context.Size = *usage.ModelContextWindow
		}
		push(rawEvent{Event: Event{Type: EventContext, Context: context}})
		// Codex folds cached input into inputTokens; Godbot counts it apart.
		cached := last["cachedInputTokens"]
		u := &llm.Usage{InputTokens: max(0, last["inputTokens"]-cached), OutputTokens: last["outputTokens"]}
		if cached > 0 {
			u.CacheReadTokens = intPtr(cached)
		}
		if r := last["reasoningOutputTokens"]; r > 0 {
			u.ReasoningTokens = intPtr(r)
		}
		id := ""
		if total, ok := usage.Total["totalTokens"]; ok {
			id = fmt.Sprintf("total-%d", total)
		}
		push(rawEvent{Event: Event{Type: EventUsage, Usage: u, UsageID: id}, turn: params.TurnID})
	}
	c.mu.Unlock()
	for _, e := range events {
		thread.push(e)
	}
}

func codexFileChanges(raw json.RawMessage) json.RawMessage {
	type change struct {
		Type string `json:"type"`
		Path string `json:"path"`
		Diff string `json:"diff"`
	}
	changes := decode[[]change](raw)
	if len(changes) == 0 {
		return nil
	}
	for index := range changes {
		changes[index].Type = "diff"
	}
	content, _ := json.Marshal(changes)
	return content
}

// codexToolKind is the activity kind and target of a Codex item (local-agents.js
// codexTool): a command's single read or search action, a file change's paths.
func codexToolKind(item map[string]json.RawMessage) (kind, target string) {
	type action struct {
		Type    string `json:"type"`
		Path    string `json:"path"`
		Command string `json:"command"`
	}
	paths := func(list []action) string {
		var out []string
		for _, a := range list {
			if a.Path != "" && len(out) < 3 {
				out = append(out, a.Path)
			}
		}
		return strings.Join(out, ", ")
	}
	switch decode[string](item["type"]) {
	case "commandExecution":
		actions := decode[[]action](item["commandActions"])
		if len(actions) == 1 {
			switch actions[0].Type {
			case "read", "listFiles":
				kind = "read"
			case "search":
				kind = "search"
			}
		}
		target = paths(actions)
		if target == "" {
			command := decode[string](item["command"])
			for _, a := range actions {
				if a.Command != "" {
					command = a.Command
					break
				}
			}
			target, _, _ = strings.Cut(strings.TrimSpace(command), " ")
		}
	case "fileChange":
		kind = "edit"
		target = paths(decode[[]action](item["changes"]))
	case "webSearch":
		kind = "webSearch"
	case "imageView":
		kind, target = "read", decode[string](item["path"])
	case "imageGeneration":
		kind = "image"
	}
	return kind, target
}

func codexReasoning(item map[string]json.RawMessage) string {
	for _, key := range []string{"summary", "content"} {
		if parts := decode[[]string](item[key]); len(parts) > 0 {
			return strings.Join(parts, "")
		}
	}
	return decode[string](item["text"])
}

func codexActivity(item map[string]json.RawMessage) string {
	var text string
	switch decode[string](item["type"]) {
	case "commandExecution":
		text = firstNonEmpty(decode[string](item["command"]), "command")
	case "fileChange":
		text = "edit"
	case "mcpToolCall":
		text = firstNonEmpty(decode[string](item["tool"]), "tool")
	default:
		text = firstNonEmpty(decode[string](item["title"]), decode[string](item["type"]))
	}
	text, _, _ = strings.Cut(text, "\n")
	if runes := []rune(text); len(runes) > 120 {
		text = string(runes[:120])
	}
	return text
}

type codexRequestParams struct {
	Permissions        map[string]json.RawMessage   `json:"permissions"`
	ThreadID           string                       `json:"threadId"`
	TurnID             string                       `json:"turnId"`
	Reason             string                       `json:"reason"`
	Command            json.RawMessage              `json:"command"`
	Changes            json.RawMessage              `json:"changes"`
	Patch              json.RawMessage              `json:"patch"`
	AvailableDecisions []json.RawMessage            `json:"availableDecisions"`
	Questions          []map[string]json.RawMessage `json:"questions"`
	ServerName         string                       `json:"serverName"`
	Message            string                       `json:"message"`
	Meta               struct {
		ApprovalKind string `json:"codex_approval_kind"`
		ToolName     string `json:"tool_name"`
	} `json:"_meta"`
}

// onRequest answers what the app-server asks: approvals and questions become
// Requests, surfaced in wire order and answered when the person does; an approval
// for Godbot's own team server is given here.
func (c *codexProto) onRequest(method string, raw json.RawMessage, respond func(any, error)) {
	if c.engine.Launch.phoneCwd != "" {
		respond(nil, errPhoneDecision)
		return
	}
	params := decode[codexRequestParams](raw)
	c.mu.Lock()
	thread := c.threadOf(params.ThreadID)
	c.mu.Unlock()
	if thread == nil {
		respond(nil, errors.New("unknown Codex thread"))
		return
	}
	switch method {
	case "item/commandExecution/requestApproval", "item/fileChange/requestApproval", "execCommandApproval", "applyPatchApproval":
		decisions := []string{"accept", "decline"}
		if params.AvailableDecisions != nil {
			decisions = nil
			for _, raw := range params.AvailableDecisions {
				if id := decode[string](raw); id != "" {
					decisions = append(decisions, id)
				}
			}
		}
		options := make([]Option, len(decisions))
		for i, id := range decisions {
			kind := "reject_once"
			switch id {
			case "accept", "approved":
				kind = "allow_once"
			case "acceptForSession", "approved_for_session":
				kind = "allow_always"
			}
			options[i] = Option{ID: id, Name: id, Kind: kind}
		}
		command := decode[string](params.Command)
		if command == "" && len(params.Command) > 0 && string(params.Command) != "null" {
			command = string(params.Command)
		}
		detail := []string{}
		for _, part := range []string{command, params.Reason} {
			if part != "" {
				detail = append(detail, part)
			}
		}
		if changes := firstRaw(params.Changes, params.Patch); changes != nil {
			detail = append(detail, string(changes))
		}
		text := strings.Join(detail, "\n")
		if len(text) > 4000 {
			text = text[:4000]
		}
		refusal := "decline"
		if !strings.Contains(method, "/") {
			refusal = "denied"
		}
		ask(thread.push, params.TurnID, Request{Kind: RequestPermission, Action: firstNonEmpty(params.Reason, command, "Allow Codex action"),
			Detail: text, Options: options, Changes: true}, func(answer *Answer) {
			if answer == nil || answer.Decision == "" {
				respond(map[string]any{"decision": refusal}, nil)
				return
			}
			respond(map[string]any{"decision": answer.Decision}, nil)
		})
		return
	case "item/permissions/requestApproval":
		grant := map[string]json.RawMessage{}
		for _, k := range []string{"network", "fileSystem"} {
			if v := params.Permissions[k]; len(v) > 0 && string(v) != "null" {
				grant[k] = v
			}
		}
		body, _ := json.Marshal(grant)
		deny := map[string]any{"permissions": map[string]any{}, "scope": "turn"}
		if len(grant) == 0 || len(body) > 3600 {
			respond(deny, nil)
			return
		}
		req := oneTimeApproval("Grant Codex access for this turn", string(body)+"\n"+clipText(params.Reason, 400))
		ask(thread.push, params.TurnID, req, func(answer *Answer) {
			if answer != nil && answer.Decision == "allow" {
				respond(map[string]any{"permissions": grant, "scope": "turn"}, nil)
			} else {
				respond(deny, nil)
			}
		})
		return
	case "item/tool/requestUserInput":
		questions := nativeQuestions(params.Questions, false, false)
		if len(questions) == 0 {
			respond(map[string]any{"answers": map[string]any{}}, nil)
			return
		}
		ask(thread.push, params.TurnID, Request{Kind: RequestQuestion, Questions: questions}, func(answer *Answer) {
			answers := map[string]any{}
			if answer != nil {
				for id, values := range answer.Answers {
					answers[id] = map[string]any{"answers": values}
				}
			}
			respond(map[string]any{"answers": answers}, nil)
		})
		return
	case "mcpServer/elicitation/request":
		// Codex asks before every MCP tool call under on-request. A call to Godbot's
		// own loopback server is approved here: the host already narrowed what the
		// Bot may call. External servers still need a human response.
		if params.ServerName == codexMCPServer && params.Meta.ApprovalKind == "mcp_tool_call" {
			respond(map[string]any{"action": "accept", "content": nil, "_meta": nil}, nil)
			return
		}
		if params.Meta.ApprovalKind == "mcp_tool_call" {
			req := oneTimeApproval("MCP · "+clipText(params.ServerName, 180)+" / "+clipText(params.Meta.ToolName, 180), clipText(params.Message, 3000))
			ask(thread.push, params.TurnID, req, func(answer *Answer) {
				action := "decline"
				if answer != nil && answer.Decision == "allow" {
					action = "accept"
				}
				respond(map[string]any{"action": action, "content": nil, "_meta": nil}, nil)
			})
			return
		}
		handleForm(thread.push, params.TurnID, decode[formPrompt](raw), func(reply any) { respond(reply, nil) })
		return
	}
	respond(nil, errMethodNotFound(method))
}

func firstRaw(values ...json.RawMessage) json.RawMessage {
	for _, value := range values {
		if len(value) > 0 && string(value) != "null" {
			return value
		}
	}
	return nil
}

// ask surfaces a request and calls answered once with its answer (nil when it is
// withdrawn).
func ask(push func(rawEvent), turn string, request Request, answered func(*Answer)) {
	if request.ID == "" {
		request.ID = newID()
	}
	var once sync.Once
	push(rawEvent{Event: Event{Type: EventRequest}, turn: turn, request: &pendingRequest{Request: request,
		reply: func(answer *Answer) error {
			once.Do(func() { answered(answer) })
			return nil
		}}})
}

// codexThread is one conversation: a Codex thread.
type codexThread struct {
	proto           *codexProto
	push            func(rawEvent)
	threadID        string
	turnID          string
	completedTurnID string
	isDead          bool
	released        bool
	cwd             string
	deltas          map[string]bool
	thoughts        map[string]*strings.Builder
	children        []*codexChild
	model           string
	effort          string
	mode            string
	compactions     int
	resetEffort     bool
	settingsChanged chan struct{}
	compactTurn     chan string
	// options are the next turn's per-turn settings in the app-server's terms
	// (serviceTier), set by the Runner before it writes the turn.
	options map[string]any
}

// retune switches the live thread's model (thread/settings/update), keeping it.
func (t *codexThread) retune(ctx context.Context, model string) error {
	return t.restoreModelDefaults(ctx, model)
}

func (t *codexThread) configureTurn(ctx context.Context, effort string, _ map[string]any) error {
	t.proto.mu.Lock()
	model, reset := t.model, t.resetEffort
	t.proto.mu.Unlock()
	if effort == "" && reset {
		return t.restoreModelDefaults(ctx, model)
	}
	return nil
}

// A fresh ephemeral thread resolves the user's active native config for a model.
// Codex retains a turn's explicit effort, and a null top-level effort alone
// leaves it set. Apply the fresh settings back to the existing conversation.
func (t *codexThread) restoreModelDefaults(ctx context.Context, model string) error {
	p := t.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, t.proto.engine.Def.Name+" connection closed")
	}
	probe := map[string]any{"cwd": t.cwd, "ephemeral": true}
	if model != "" && model != "default" {
		probe["model"] = model
	}
	reply, err := p.request(ctx, "thread/start", probe, 15*time.Second)
	if err != nil {
		return err
	}
	defaults := decode[struct {
		Model           string `json:"model"`
		ReasoningEffort string `json:"reasoningEffort"`
		Thread          struct {
			ID string `json:"id"`
		} `json:"thread"`
	}](reply)
	if defaults.Thread.ID != "" {
		_, _ = p.request(context.WithoutCancel(ctx), "thread/unsubscribe", map[string]any{"threadId": defaults.Thread.ID}, 5*time.Second)
	}
	if defaults.Model == "" {
		return coded(CodeModel, "Codex did not report the native default model")
	}
	params := map[string]any{"threadId": t.nativeID(), "model": defaults.Model}
	changed := make(chan struct{}, 1)
	t.proto.mu.Lock()
	t.settingsChanged = changed
	mode := firstNonEmpty(t.mode, "default")
	t.proto.mu.Unlock()
	defer func() {
		t.proto.mu.Lock()
		t.settingsChanged = nil
		t.proto.mu.Unlock()
	}()
	if defaults.ReasoningEffort != "" {
		params["effort"] = defaults.ReasoningEffort
	} else {
		params["collaborationMode"] = map[string]any{
			"mode": mode, "settings": map[string]any{"model": defaults.Model, "reasoning_effort": nil, "developer_instructions": nil},
		}
	}
	if _, err := p.request(ctx, "thread/settings/update", params, 15*time.Second); err != nil {
		return err
	}
	wait, cancel := context.WithTimeout(ctx, 6*time.Second)
	defer cancel()
	for {
		t.proto.mu.Lock()
		matches := t.model == defaults.Model && t.effort == defaults.ReasoningEffort
		if matches {
			t.resetEffort = false
		}
		t.proto.mu.Unlock()
		if matches {
			return nil
		}
		select {
		case <-changed:
		case <-wait.Done():
			return coded(CodeModel, "Codex did not confirm the selected model and native thinking level")
		}
	}
}

// setTurnOptions takes the model options of the next turn (model-options.js
// nativeOptions): the Bot's speed as a service tier, null when it has none, so the
// user's own Codex config applies (codexTurnOptions).
func (t *codexThread) setTurnOptions(options map[string]any) {
	t.proto.mu.Lock()
	defer t.proto.mu.Unlock()
	t.options = options
}

// withOwnInstructions puts the team's instructions first and the user's own from
// their Codex configuration after, so those keep the last word.
func withOwnInstructions(team, own string) string {
	if own == "" {
		return team
	}
	return team + "\n\nThe developer instructions from the user's own Codex configuration still apply:\n\n" + own
}

func (c *codexProto) open(ctx context.Context, o OpenOptions, push func(rawEvent)) (native, error) {
	p, err := c.ensure(ctx)
	if err != nil {
		return nil, err
	}
	thread := &codexThread{proto: c, push: push, cwd: o.Cwd, deltas: map[string]bool{}}
	params := map[string]any{"cwd": o.Cwd}
	if o.Model != "" && o.Model != "default" {
		params["model"] = o.Model
	}
	// Codex 0.166 reads ThreadStartParams from the top level and the MCP servers
	// from config; it drops unknown keys without a word.
	if mode := NativeMode(KindCodex, o.Preset); mode != "" {
		params["sandbox"] = mode
		params["approvalPolicy"] = "on-request"
		if o.Preset == DangerFullAccess {
			params["approvalPolicy"] = "never"
		}
	}
	if o.MCP != nil {
		params["config"] = map[string]any{"mcp_servers": map[string]any{codexMCPServer: map[string]any{
			"url": o.MCP.URL, "http_headers": map[string]string{"Authorization": "Bearer " + o.MCP.Token}}}}
	}
	if o.DisableNativeMemory {
		config, _ := params["config"].(map[string]any)
		if config == nil {
			config = map[string]any{}
			params["config"] = config
		}
		config["memories.use_memories"] = false
		config["memories.generate_memories"] = false
		config["features.memories"] = false
		if o.Review {
			config["features.shell_tool"] = false
			config["features.unified_exec"] = false
			config["features.apps"] = false
			config["web_search"] = "disabled"
		}
	}
	if o.ResumeID != "" {
		// A thread let go of a moment ago is resumed only once Codex has let go of it,
		// or the resume keeps what the thread was loaded with.
		c.mu.Lock()
		release := c.releases[o.ResumeID]
		c.mu.Unlock()
		if release != nil {
			select {
			case <-release:
			case <-ctx.Done():
				return nil, context.Cause(ctx)
			}
		}
		resume := map[string]any{"threadId": o.ResumeID}
		for key, value := range params {
			resume[key] = value
		}
		c.mu.Lock()
		thread.threadID = o.ResumeID
		c.threads[thread] = true
		c.mu.Unlock()
		reply, err := p.request(ctx, "thread/resume", resume, 30*time.Second)
		if err == nil {
			var result struct{ Thread struct{ ID string } }
			if json.Unmarshal(reply, &result) != nil || result.Thread.ID != o.ResumeID {
				c.drop(thread)
				return nil, coded(CodeError, "Codex did not confirm the requested thread. The saved thread was retained.")
			}
			c.remember(thread, reply)
			c.mu.Lock()
			thread.resetEffort = true
			c.mu.Unlock()
			return thread, nil
		}
		if !nativeSessionGone(err) {
			c.drop(thread)
			return nil, fmt.Errorf("could not resume the saved Codex thread: %w", err)
		}
		// The thread is gone: a new one takes the conversation, which the Runner
		// replays into it.
		c.mu.Lock()
		thread.threadID = ""
		c.mu.Unlock()
	} else {
		c.mu.Lock()
		c.threads[thread] = true
		c.mu.Unlock()
	}
	start := map[string]any{}
	for key, value := range params {
		start[key] = value
	}
	if c.engine.Launch.phoneCwd != "" {
		if err := preparePhoneCodex(ctx, p, start, o); err != nil {
			c.drop(thread)
			return nil, err
		}
	} else if o.Instructions != "" {
		start["developerInstructions"] = withOwnInstructions(o.Instructions, c.ownInstructions(ctx, p, o.Cwd))
	}
	if o.Ephemeral {
		start["ephemeral"] = true
	}
	reply, err := p.request(ctx, "thread/start", start, 60*time.Second)
	if err != nil {
		c.drop(thread)
		return nil, err
	}
	id := decode[struct {
		Thread struct {
			ID string `json:"id"`
		} `json:"thread"`
		ThreadID string `json:"threadId"`
	}](reply)
	c.mu.Lock()
	thread.threadID = firstNonEmpty(id.Thread.ID, id.ThreadID)
	c.mu.Unlock()
	if thread.threadID == "" {
		c.drop(thread)
		return nil, errors.New("codex did not name the new thread")
	}
	if c.engine.Launch.phoneCwd != "" {
		if err := verifyPhoneCodex(ctx, p, thread.threadID, reply); err != nil {
			c.drop(thread)
			return nil, err
		}
	}
	c.remember(thread, reply)
	return thread, nil
}

func (c *codexProto) remember(thread *codexThread, reply json.RawMessage) {
	settings := decode[struct {
		Model             string `json:"model"`
		ReasoningEffort   string `json:"reasoningEffort"`
		CollaborationMode *struct {
			Mode string `json:"mode"`
		} `json:"collaborationMode"`
	}](reply)
	c.mu.Lock()
	thread.model, thread.effort = settings.Model, settings.ReasoningEffort
	if settings.CollaborationMode != nil {
		thread.mode = settings.CollaborationMode.Mode
	}
	c.mu.Unlock()
}

func (c *codexProto) drop(thread *codexThread) {
	c.mu.Lock()
	delete(c.threads, thread)
	c.mu.Unlock()
}

// ownInstructions reads the developer instructions of the user's own Codex
// configuration: developerInstructions replaces them for the thread instead of
// adding to them.
func (c *codexProto) ownInstructions(ctx context.Context, p *peer, cwd string) string {
	reply, err := p.request(ctx, "config/read", map[string]any{"cwd": cwd, "includeLayers": false}, 15*time.Second)
	if err != nil {
		return ""
	}
	return strings.TrimSpace(decode[struct {
		Config struct {
			DeveloperInstructions string `json:"developer_instructions"`
		} `json:"config"`
	}](reply).Config.DeveloperInstructions)
}

func (c *codexProto) sessions() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return len(c.threads)
}

func (c *codexProto) close(_ context.Context, force bool) error {
	c.mu.Lock()
	proc := c.proc
	c.proc, c.peer = nil, nil
	c.mu.Unlock()
	if proc == nil {
		return nil
	}
	return proc.stop(force)
}

func (c *codexProto) currentPeer() *peer {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.peer
}

func codexInput(input []Input) []map[string]any {
	var out []map[string]any
	for _, block := range input {
		switch {
		case block.Type == "skill" && block.SkillName != "" && block.SkillPath != "":
			out = append(out, map[string]any{"type": "skill", "name": block.SkillName, "path": block.SkillPath})
		case block.Type == "image":
			url := block.Data
			if !strings.HasPrefix(url, "data:") {
				url = "data:" + firstNonEmpty(block.MediaType, "image/png") + ";base64," + block.Data
			}
			out = append(out, map[string]any{"type": "image", "url": url})
		case block.Text != "":
			out = append(out, map[string]any{"type": "text", "text": block.Text})
		}
	}
	if len(out) == 0 {
		out = []map[string]any{{"type": "text", "text": ""}}
	}
	return out
}

func (t *codexThread) nativeID() string {
	t.proto.mu.Lock()
	defer t.proto.mu.Unlock()
	return t.threadID
}

func (t *codexThread) dead() bool {
	t.proto.mu.Lock()
	defer t.proto.mu.Unlock()
	return t.isDead || t.released
}

func (t *codexThread) canSteer() bool {
	t.proto.mu.Lock()
	defer t.proto.mu.Unlock()
	return t.turnID != ""
}

func (t *codexThread) prompt(ctx context.Context, input []Input, effort string, bind func(string)) error {
	if len(input) == 1 && input[0].Type == "codex-command" {
		return t.promptCommand(ctx, input[0].Command, input[0].Text, effort, bind)
	}
	if err := t.configureTurn(ctx, effort, nil); err != nil {
		return err
	}
	p := t.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, t.proto.engine.Def.Name+" connection closed")
	}
	params := map[string]any{"threadId": t.nativeID(), "input": codexInput(input)}
	if t.proto.engine.Launch.phoneCwd != "" {
		params["environments"] = []any{}
	}
	// The app-server takes the level per turn and keeps it for the next ones.
	if effort != "" {
		params["effort"] = effort
	}
	t.proto.mu.Lock()
	if effort != "" {
		t.resetEffort = true
	}
	if speed, ok := t.options["speed"]; ok {
		params["serviceTier"] = speed
	}
	t.proto.mu.Unlock()
	reply, err := p.request(ctx, "turn/start", params, 60*time.Second)
	if err != nil {
		return err
	}
	return t.bindTurnReply(reply, bind)
}

func (t *codexThread) bindTurnReply(reply json.RawMessage, bind func(string)) error {
	turn := decode[struct {
		Turn struct {
			ID string `json:"id"`
		} `json:"turn"`
		ID string `json:"id"`
	}](reply)
	id := firstNonEmpty(turn.Turn.ID, turn.ID)
	if id == "" {
		return deliveryUnknown{errors.New("codex did not name the accepted turn")}
	}
	// Notifications in the answer's batch may already have ended the turn.
	t.proto.mu.Lock()
	if t.completedTurnID == id {
		t.turnID = ""
	} else {
		t.turnID = id
	}
	t.proto.mu.Unlock()
	bind(id)
	return nil
}

func (t *codexThread) promptCommand(ctx context.Context, command, args, effort string, bind func(string)) error {
	p := t.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, t.proto.engine.Def.Name+" connection closed")
	}
	trimmed := strings.TrimSpace(args)
	switch command {
	case "review":
		if err := t.configureTurn(ctx, effort, nil); err != nil {
			return err
		}
		target := map[string]any{"type": "uncommittedChanges"}
		if trimmed != "" {
			target = map[string]any{"type": "custom", "instructions": trimmed}
		}
		reply, err := p.request(ctx, "review/start", map[string]any{
			"threadId": t.nativeID(),
			"delivery": "inline",
			"target":   target,
		}, 60*time.Second)
		var rpcErr *RPCError
		if errors.As(err, &rpcErr) && rpcErr.Code == -32601 {
			fallback := "/review"
			if trimmed != "" {
				fallback += " " + trimmed
			}
			return t.prompt(ctx, []Input{TextInput(fallback)}, effort, bind)
		}
		if err != nil {
			return err
		}
		return t.bindTurnReply(reply, bind)
	case "compact":
		wait := make(chan string, 1)
		t.proto.mu.Lock()
		t.compactTurn = wait
		t.proto.mu.Unlock()
		defer func() {
			t.proto.mu.Lock()
			if t.compactTurn == wait {
				t.compactTurn = nil
			}
			t.proto.mu.Unlock()
		}()
		reply, err := p.request(ctx, "thread/compact/start", map[string]any{"threadId": t.nativeID()}, 60*time.Second)
		var rpcErr *RPCError
		if errors.As(err, &rpcErr) && rpcErr.Code == -32601 {
			return t.prompt(ctx, []Input{TextInput("/compact")}, effort, bind)
		}
		if err != nil {
			return err
		}
		parsed := decode[struct {
			Turn struct {
				ID string `json:"id"`
			} `json:"turn"`
			ID string `json:"id"`
		}](reply)
		if id := firstNonEmpty(parsed.Turn.ID, parsed.ID); id != "" {
			return t.bindTurnReply(reply, bind)
		}
		timer := time.NewTimer(2 * time.Second)
		defer timer.Stop()
		select {
		case turnID := <-wait:
			if turnID != "" {
				t.proto.mu.Lock()
				if t.completedTurnID == turnID {
					t.turnID = ""
				} else {
					t.turnID = turnID
				}
				t.proto.mu.Unlock()
				bind(turnID)
				return nil
			}
		case <-timer.C:
		case <-ctx.Done():
			return context.Cause(ctx)
		}
		synthetic := "compact-" + newID()[:8]
		bind(synthetic)
		t.push(rawEvent{Event: Event{Type: EventDone}, turn: synthetic, reason: "completed"})
		return nil
	default:
		fallback := "/" + command
		if trimmed != "" {
			fallback += " " + trimmed
		}
		return t.prompt(ctx, []Input{TextInput(fallback)}, effort, bind)
	}
}

// steer: the app-server refuses a steer that does not name the live turn it
// steers; the refusal reaches the caller, which starts a turn of its own instead.
func (t *codexThread) steer(ctx context.Context, input []Input, expected string) error {
	t.proto.mu.Lock()
	live := t.turnID
	t.proto.mu.Unlock()
	if expected == "" || live != expected {
		return ErrSteerRefused
	}
	p := t.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, t.proto.engine.Def.Name+" connection closed")
	}
	_, err := p.request(ctx, "turn/steer", map[string]any{"threadId": t.nativeID(), "expectedTurnId": expected, "input": codexInput(input)}, 15*time.Second)
	return err
}

func (t *codexThread) cancel(ctx context.Context) error {
	t.proto.mu.Lock()
	turn := t.turnID
	t.proto.mu.Unlock()
	if turn == "" {
		return nil
	}
	p := t.proto.currentPeer()
	if p == nil {
		return coded(CodeExit, t.proto.engine.Def.Name+" connection closed")
	}
	_, err := p.request(ctx, "turn/interrupt", map[string]any{"threadId": t.nativeID(), "turnId": turn}, 15*time.Second)
	return err
}

func (t *codexThread) remember() {
	t.proto.mu.Lock()
	proc := t.proto.proc
	t.proto.mu.Unlock()
	if proc != nil {
		proc.remember()
	}
}

// release lets go of the thread. While other conversations keep the process, the
// thread is unsubscribed: a thread/resume of a loaded thread ignores what it asks
// for (Codex 0.172), so the next open must load it again.
func (t *codexThread) release(ctx context.Context, force bool) error {
	c := t.proto
	c.mu.Lock()
	if t.released {
		c.mu.Unlock()
		return nil
	}
	t.released = true
	delete(c.threads, t)
	others := len(c.threads)
	p := c.peer
	id := t.threadID
	var done chan struct{}
	if p != nil && others > 0 && id != "" && !force && c.releases[id] == nil {
		done = make(chan struct{})
		c.releases[id] = done
	}
	c.mu.Unlock()
	if done == nil {
		return nil
	}
	_, _ = p.request(ctx, "thread/unsubscribe", map[string]any{"threadId": id}, 10*time.Second)
	c.mu.Lock()
	if c.releases[id] == done {
		delete(c.releases, id)
	}
	c.mu.Unlock()
	close(done)
	return nil
}

// instruct sends follow-up instructions to a live thread (Codex injects a
// developer item); they replace the team's earlier ones.
func (t *codexThread) instruct(ctx context.Context, text string) error {
	p := t.proto.currentPeer()
	if p == nil {
		return errors.New("the Codex connection closed before receiving updated instructions")
	}
	if text == "" {
		return nil
	}
	_, err := p.request(ctx, "thread/inject_items", map[string]any{"threadId": t.nativeID(),
		"items": []map[string]any{{"type": "developerMessage", "text": text}}}, 15*time.Second)
	return err
}
