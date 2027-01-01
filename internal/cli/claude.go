// Ported from src/drivers/external/claude.js and
// src/host/team-runtime/core/local-agents/claude.js, which adapt DS Bot's Claude
// Code engine (Apache-2.0). See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/llm"
)

// claudeReadTools are Claude Code tools that only read; the rest may change files
// or run something.
var claudeReadTools = map[string]bool{"Read": true, "Glob": true, "Grep": true, "LS": true, "WebFetch": true,
	"WebSearch": true, "TodoWrite": true, "NotebookRead": true}

// ClaudeSchedulingTools are Claude Code's own timers, loops and cloud schedules. A
// Bot schedules with Godbot's automation instead: an idle CLI process closes, and
// its timers would die with it (native-schedulers.js).
var ClaudeSchedulingTools = []string{"CronCreate", "CronDelete", "CronList", "ScheduleWakeup", "RemoteTrigger", "Skill(loop)", "Skill(schedule)"}

type claudeProto struct {
	engine *Engine
	mu     sync.Mutex
	live   map[*claudeSession]bool
}

func newClaudeProto(e *Engine) *claudeProto {
	return &claudeProto{engine: e, live: map[*claudeSession]bool{}}
}

func (c *claudeProto) open(ctx context.Context, o OpenOptions, push func(rawEvent)) (native, error) {
	s := &claudeSession{proto: c, push: push, resumeID: o.ResumeID, turns: newClaudeTurns(), thinking: o.claudeThinking,
		tasks: newClaudeTaskBook(time.Now), controls: map[string]chan claudeControlReply{}, sent: map[string]bool{},
		partial: map[string]bool{}, diagnostic: o.OnDiagnostic, toolOutcomes: o.toolOutcomes,
		toolCalls: map[string]*claudeToolCall{}, rounds: map[string]*claudeRound{}}
	if err := s.start(ctx, o); err != nil {
		return nil, err
	}
	c.mu.Lock()
	c.live[s] = true
	c.mu.Unlock()
	return s, nil
}

func (c *claudeProto) sessions() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return len(c.live)
}

func (c *claudeProto) close(ctx context.Context, force bool) error {
	c.mu.Lock()
	sessions := make([]*claudeSession, 0, len(c.live))
	for s := range c.live {
		sessions = append(sessions, s)
	}
	c.mu.Unlock()
	var first error
	for _, s := range sessions {
		if err := s.release(ctx, force); err != nil && first == nil {
			first = err
		}
	}
	return first
}

// claudeLine is one stream-json line, with the fields any of its types uses.
type claudeLine struct {
	Type             string                     `json:"type"`
	Subtype          string                     `json:"subtype"`
	SessionID        string                     `json:"session_id"`
	Model            string                     `json:"model"`
	CommandUUID      string                     `json:"command_uuid"`
	State            string                     `json:"state"`
	UUID             string                     `json:"uuid"`
	IsReplay         bool                       `json:"isReplay"`
	Status           string                     `json:"status"`
	UserMessageUUIDs []string                   `json:"user_message_uuids"`
	Message          *claudeMessageBody         `json:"message"`
	Event            json.RawMessage            `json:"event"`
	Error            json.RawMessage            `json:"error"`
	ParentToolUseID  *string                    `json:"parent_tool_use_id"`
	ToolUseResult    map[string]json.RawMessage `json:"tool_use_result"`
	RequestID        string                     `json:"request_id"`
	Request          json.RawMessage            `json:"request"`
	Response         json.RawMessage            `json:"response"`
	IsError          bool                       `json:"is_error"`
	NumTurns         *int                       `json:"num_turns"`
	Result           json.RawMessage            `json:"result"`
	StopReason       json.RawMessage            `json:"stop_reason"`
	Usage            *claudeUsage               `json:"usage"`
	ModelUsage       map[string]struct {
		ContextWindow int `json:"contextWindow"`
	} `json:"modelUsage"`
	Origin       json.RawMessage `json:"origin"`
	Tasks        json.RawMessage `json:"tasks"`
	TaskID       string          `json:"task_id"`
	ToolUseID    string          `json:"tool_use_id"`
	Description  string          `json:"description"`
	SubagentType  string          `json:"subagent_type"`
	WorkflowName  string          `json:"workflow_name"`
	Patch         json.RawMessage `json:"patch"`
	Summary       string          `json:"summary"`
	SlashCommands []string        `json:"slash_commands"`
	Skills        []string        `json:"skills"`
}

type claudeMessageBody struct {
	ID         string                       `json:"id"`
	Content    []map[string]json.RawMessage `json:"content"`
	Usage      *claudeUsage                 `json:"usage"`
	StopReason string                       `json:"stop_reason"`
}

type claudeUsage struct {
	InputTokens              int `json:"input_tokens"`
	OutputTokens             int `json:"output_tokens"`
	CacheReadInputTokens     int `json:"cache_read_input_tokens"`
	CacheCreationInputTokens int `json:"cache_creation_input_tokens"`
}

func (u *claudeUsage) usage() *llm.Usage {
	if u == nil {
		return nil
	}
	out := &llm.Usage{InputTokens: u.InputTokens, OutputTokens: u.OutputTokens}
	if u.CacheReadInputTokens > 0 {
		out.CacheReadTokens = intPtr(u.CacheReadInputTokens)
	}
	if u.CacheCreationInputTokens > 0 {
		out.CacheWriteTokens = intPtr(u.CacheCreationInputTokens)
	}
	return out
}

type claudeControlReply struct {
	response json.RawMessage
	err      error
}

// claudeSession is one Claude Code process: stdin takes user and control
// messages, stdout streams the assistant's events until the `result` of the turn
// that ran the prompt ends it.
type claudeSession struct {
	proto      *claudeProto
	push       func(rawEvent)
	proc       *process
	diagnostic func(string, map[string]any)
	promptDir  string
	resumeID   string

	mu               sync.Mutex
	cliSessionID     string
	model            string
	initSeen         bool
	slashCommands    []string
	skills           []string
	isDead           bool
	resumeMissing    bool
	turns            *claudeTurns
	tasks            *claudeTaskBook
	partial          map[string]bool
	partialMessageID string
	partialTools     map[string]bool
	apiError         string
	interruptPending string
	interruptAck     bool
	controls         map[string]chan claudeControlReply
	sent             map[string]bool
	compactions      int
	toolOutcomes     bool
	toolCalls        map[string]*claudeToolCall
	rounds           map[string]*claudeRound
	closedCalls      []string
	// Session flag overlays last requested by Godbot. Thinking is a startup
	// setting and stays fixed for the lifetime of the process.
	effort           string
	fast, ultracode  any
	flagsDirty       bool
	thinking         any
	thinkingVerified bool
}

func (s *claudeSession) name() string { return s.proto.engine.Def.Name }

func (s *claudeSession) note(text string, fields map[string]any) {
	if s.diagnostic == nil {
		return
	}
	if fields == nil {
		fields = map[string]any{}
	}
	if _, ok := fields["nativeSessionId"]; !ok {
		fields["nativeSessionId"] = firstNonEmpty(s.cliSessionID, s.resumeID)
	}
	s.diagnostic(text, fields)
}

func (s *claudeSession) start(ctx context.Context, o OpenOptions) error {
	engine := s.proto.engine
	bin, args, err := engine.executable()
	if err != nil {
		return err
	}
	var extra map[string]string
	if len(o.Env) > 0 || o.DisableNativeMemory {
		extra = make(map[string]string, len(o.Env)+1)
		for k, v := range o.Env {
			extra[k] = v
		}
		if o.DisableNativeMemory {
			extra["CLAUDE_CODE_DISABLE_AUTO_MEMORY"] = "1"
		}
	}
	env, err := engine.env(extra)
	if err != nil {
		return err
	}
	phone := engine.Launch.phoneCwd != ""
	if !phone && o.Instructions != "" && takesPromptFile(ctx, bin, args, env) {
		if dir, err := os.MkdirTemp("", "godbot-claude-"); err == nil {
			path := filepath.Join(dir, "instructions.md")
			if os.WriteFile(path, []byte(o.Instructions), 0o600) == nil {
				s.promptDir = dir
				args = append(args, "--append-system-prompt-file", path)
			} else {
				os.RemoveAll(dir)
			}
		}
	}
	// The stream-json formats exist only in print mode.
	args = append(args, "--print", "--input-format", "stream-json", "--output-format", "stream-json", "--verbose",
		"--include-partial-messages", "--replay-user-messages")
	if phone {
		// No installed hooks, plugins, skills, MCP, session replay or default
		// tools. Unsupported flags fail startup, never fall back to chat.
		args = append(args, "--restricted", "--safe-mode", "--tools", "", "--strict-mcp-config", "--disable-slash-commands",
			"--no-session-persistence", "--settings", `{"disableAllHooks":true}`, "--max-turns", "1",
			"--system-prompt", o.Instructions, "--permission-mode", "dontAsk")
	} else if o.Review {
		args = append(args, "--tools", "", "--strict-mcp-config", "--no-session-persistence")
	}
	if fork := o.ClaudeFork; fork != nil {
		if !nativeUUID.MatchString(fork.From) || !nativeUUID.MatchString(fork.At) || !nativeUUID.MatchString(o.ResumeID) || fork.From == o.ResumeID {
			return errors.New("invalid Claude Code fork binding")
		}
		args = append(args, "--resume", fork.From, "--fork-session", "--session-id", o.ResumeID, "--resume-session-at", fork.At)
	} else if o.ResumeID != "" {
		args = append(args, "--resume", o.ResumeID)
	}
	if !phone && o.Instructions != "" && s.promptDir == "" {
		args = append(args, "--append-system-prompt", o.Instructions)
	}
	if mode := NativeMode(KindClaude, o.Preset); !phone && mode != "" {
		args = append(args, "--permission-mode", mode)
	}
	if o.Model != "" && o.Model != "default" {
		args = append(args, "--model", o.Model)
	}
	if thinking, ok := s.thinking.(bool); ok {
		settings := `{"alwaysThinkingEnabled":false}`
		if thinking {
			settings = `{"alwaysThinkingEnabled":true}`
		}
		args = append(args, "--settings", settings)
	}
	// Print mode has no one to ask: without a prompt tool a call that needs
	// permission is refused outright. `stdio` sends it here as a can_use_tool
	// control request, which becomes the Bot's approval card.
	args = append(args, "--permission-prompt-tool", "stdio")
	args = append(args, "--disallowedTools", strings.Join(ClaudeSchedulingTools, ","))
	if o.MCP != nil {
		config, _ := json.Marshal(map[string]any{"mcpServers": map[string]any{"godbot": map[string]any{
			"type": "http", "url": o.MCP.URL, "headers": map[string]string{"Authorization": "Bearer " + o.MCP.Token}}}})
		// Godbot's own team tools need no approval: the host already narrowed what
		// the Bot may call.
		args = append(args, "--mcp-config", string(config), "--allowedTools", "mcp__godbot")
	}
	proc, err := startProcess(procSpec{Path: bin, Args: args, Env: env, Dir: o.Cwd})
	if err != nil {
		s.removePromptFile()
		return coded(CodeExit, fmt.Sprintf("%s could not start: %v", s.name(), err))
	}
	s.proc = proc
	go s.read()
	// The CLI sends system/init only once the first message arrives: a started
	// process counts as open.
	return nil
}

// Confirm that CLI customizations and MCP integrations are absent before
// passing screen text to a Claude process. --tools "" removes built-ins.
func (s *claudeSession) verifyPhone(ctx context.Context) error {
	raw, err := s.control(ctx, map[string]any{"subtype": "initialize"})
	var init struct {
		Mode     string `json:"current_permission_mode"`
		Commands []json.RawMessage
	}
	if err != nil || json.Unmarshal(raw, &init) != nil || init.Mode != "dontAsk" || init.Commands == nil || len(init.Commands) > 0 {
		return errPhoneDecision
	}
	raw, err = s.control(ctx, map[string]any{"subtype": "mcp_status"})
	var status struct{ MCPServers []json.RawMessage }
	if err != nil || json.Unmarshal(raw, &status) != nil || status.MCPServers == nil || len(status.MCPServers) > 0 {
		return errPhoneDecision
	}
	return nil
}

func (s *claudeSession) removePromptFile() {
	if s.promptDir != "" {
		os.RemoveAll(s.promptDir)
	}
}

var noConversation = regexp.MustCompile(`(?i)no conversation found`)

func (s *claudeSession) read() {
	s.proc.lines(s.onLine)
	<-s.proc.done
	s.mu.Lock()
	wasDead := s.isDead
	busy := s.turns.busy()
	s.isDead = true
	if s.resumeID != "" && s.cliSessionID == "" && noConversation.MatchString(s.proc.stderr.String()) {
		s.resumeMissing = true
	}
	for id, ch := range s.controls {
		delete(s.controls, id)
		ch <- claudeControlReply{err: errors.New(s.name() + " exited")}
	}
	owner := s.turns.owner()
	s.mu.Unlock()
	s.removePromptFile()
	if !wasDead || busy {
		s.note("Claude Code process exited", map[string]any{"nativeEvent": "process-exit", "nativeTurnId": owner, "processId": s.proc.pid})
	}
	s.proto.mu.Lock()
	delete(s.proto.live, s)
	s.proto.mu.Unlock()
	s.push(rawEvent{Event: Event{Type: EventDone}, err: coded(CodeExit, s.proc.exitText(s.name())), dead: true})
}

// emit tags output with the prompt it answers; output of a turn the CLI ran by
// itself comes wrapped as background. Callers hold s.mu.
func (s *claudeSession) emit(event rawEvent) {
	if (event.Type == EventText || event.Type == EventThought || event.Type == EventTool) && event.turn == "" {
		owner := s.turns.owner()
		if owner == "" {
			s.push(rawEvent{Event: Event{Type: EventBackground, Background: &BackgroundOutput{Of: string(event.Type), Text: event.Text, Tool: event.Tool}}})
			return
		}
		event.turn = owner
	}
	s.push(event)
}

func (s *claudeSession) onLine(raw []byte) {
	var line claudeLine
	if json.Unmarshal(raw, &line) != nil {
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if due := s.turns.observe(&line); due != "" {
		s.note("Claude Code discarded a queued prompt", map[string]any{"nativeEvent": "command-lifecycle", "nativeTurnId": due, "disposition": "discarded"})
		s.emit(rawEvent{Event: Event{Type: EventDone}, turn: due, reason: "interrupted"})
	}
	// A lifecycle start, replay or request naming this exact prompt is a
	// receipt even if the upstream call fails before the first output. A
	// queued prompt, a steer or the CLI's own background turn is not.
	if id := s.turns.current; id != "" && s.sent[id] {
		if msg := s.turns.messages[id]; msg != nil && msg.started {
			delete(s.sent, id)
			s.emit(rawEvent{Event: Event{Type: EventAccepted, Meta: map[string]any{"requestId": id}}, turn: id})
		}
	}
	switch line.Type {
	case "system":
		switch {
		case line.Subtype == "init":
			if s.resumeID != "" && line.SessionID != s.resumeID {
				s.emit(rawEvent{Event: Event{Type: EventDone}, err: coded(CodeError, "Claude resumed another conversation"), dead: true})
				s.isDead = true
				go s.proc.stop(false)
				return
			}
			if line.SessionID != "" && line.SessionID != s.cliSessionID {
				s.cliSessionID = line.SessionID
				s.emit(rawEvent{Event: Event{Type: EventSession, NativeID: line.SessionID}})
			}
			if line.Model != "" {
				s.model = line.Model
			}
			s.initSeen = true
			if len(line.SlashCommands) > 0 {
				s.slashCommands = slices.Clone(line.SlashCommands)
			}
			if len(line.Skills) > 0 {
				s.skills = slices.Clone(line.Skills)
			}
		case line.Subtype == "compact_boundary":
			s.compactions++
			s.emit(rawEvent{Event: Event{Type: EventCompaction, Compaction: "completed"}})
		case line.Subtype == "status" && line.Status == "compacting":
			s.emit(rawEvent{Event: Event{Type: EventCompaction, Compaction: "started"}})
		case line.Subtype == "api_retry" || line.Subtype == "model_refusal_fallback":
			s.emit(rawEvent{Event: Event{Type: EventRetry}})
		default:
			if s.tasks.observe(&line) {
				s.emit(rawEvent{Event: Event{Type: EventTasks, Tasks: s.tasks.view()}})
			}
		}
	case "stream_event":
		var piece struct {
			Type  string `json:"type"`
			Block struct {
				Type  string          `json:"type"`
				ID    string          `json:"id"`
				Name  string          `json:"name"`
				Input json.RawMessage `json:"input"`
			} `json:"content_block"`
			Delta struct {
				Type string `json:"type"`
				Text string `json:"text"`
			} `json:"delta"`
			Message struct {
				ID string `json:"id"`
			} `json:"message"`
		}
		if json.Unmarshal(line.Event, &piece) != nil {
			return
		}
		if piece.Type == "content_block_delta" && piece.Delta.Type == "text_delta" {
			s.partial[s.partialMessageID] = true
			s.emit(rawEvent{Event: Event{Type: EventText, Text: piece.Delta.Text}})
		} else if piece.Type == "message_start" {
			s.partialMessageID = piece.Message.ID
		} else if piece.Type == "content_block_start" && piece.Block.Type == "tool_use" && piece.Block.ID != "" && piece.Block.Name != "" {
			block := piece.Block
			s.tasks.noteCall(block.ID, block.Name, block.Input)
			if hostRecordsTool(block.Name) {
				return
			}
			if s.partialTools == nil {
				s.partialTools = map[string]bool{}
			}
			s.partialTools[block.ID] = true
			s.emit(rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{
				ID: block.ID, Name: block.Name, Title: block.Name, Status: "running", Input: block.Input,
			}}})
		}
	case "user":
		if line.Message != nil {
			var results []map[string]json.RawMessage
			for _, block := range line.Message.Content {
				if decode[string](block["type"]) == "tool_result" {
					results = append(results, block)
				}
			}
			var details map[string]json.RawMessage
			if len(results) == 1 {
				details = line.ToolUseResult
			}
			for _, block := range results {
				s.toolReceipt(block, details)
			}
		}
		if line.UUID != "" && s.sent[line.UUID] {
			delete(s.sent, line.UUID)
			s.emit(rawEvent{Event: Event{Type: EventAccepted, Meta: map[string]any{"requestId": line.UUID}}})
		}
	case "assistant":
		if line.Message == nil {
			return
		}
		// What it read plus what it wrote is what the context holds now; a
		// subagent's usage is its own.
		if u := line.Message.Usage; u != nil && line.ParentToolUseID == nil {
			if used := u.InputTokens + u.CacheCreationInputTokens + u.CacheReadInputTokens + u.OutputTokens; used > 0 {
				s.emit(rawEvent{Event: Event{Type: EventContext, Context: &ContextUsage{Used: used}}})
			}
		}
		// A failed API call comes back as a synthetic message whose text is the
		// error: it is the turn's failure, not its answer.
		if apiError := decode[string](line.Error); apiError != "" {
			s.apiError = apiError
			return
		}
		partial := s.partial[line.Message.ID]
		delete(s.partial, line.Message.ID)
		round := s.assistantRound(&line)
		for _, block := range line.Message.Content {
			switch decode[string](block["type"]) {
			case "text":
				if !partial {
					s.emit(rawEvent{Event: Event{Type: EventText, Text: decode[string](block["text"])}})
				}
			case "thinking":
				s.emit(rawEvent{Event: Event{Type: EventThought, Text: decode[string](block["thinking"])}})
			case "tool_use":
				id, name := decode[string](block["id"]), decode[string](block["name"])
				s.tasks.noteCall(id, name, block["input"])
				if hostRecordsTool(name) {
					continue
				}
				s.noteToolCall(round, id, name, block["input"])
				status := "running"
				if s.partialTools[id] {
					status = "updated"
					delete(s.partialTools, id)
				}
				s.emit(rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{ID: id, Name: name, Title: name, Status: status, Input: block["input"]}}})
			}
		}
	case "control_cancel_request":
		s.emit(rawEvent{Event: Event{Type: EventWithdraw, CommandID: line.RequestID}})
	case "control_request":
		s.onControlRequest(&line)
	case "control_response":
		var response struct {
			Subtype   string          `json:"subtype"`
			RequestID string          `json:"request_id"`
			Response  json.RawMessage `json:"response"`
			Error     string          `json:"error"`
		}
		_ = json.Unmarshal(line.Response, &response)
		if s.interruptPending != "" && response.RequestID == s.interruptPending && response.Subtype == "success" {
			s.interruptAck = true
		}
		if ch := s.controls[response.RequestID]; ch != nil {
			delete(s.controls, response.RequestID)
			if response.Subtype == "success" {
				ch <- claudeControlReply{response: response.Response}
			} else {
				ch <- claudeControlReply{err: errors.New(firstNonEmpty(response.Error, "the control request failed"))}
			}
		}
	case "result":
		// A resume of a conversation the CLI no longer has ends at once, before init
		// and with no turn; the CLI exits next.
		if s.resumeID != "" && s.cliSessionID == "" && line.IsError && (line.NumTurns == nil || *line.NumTurns == 0) {
			// stdout and stderr are independent. The "no conversation" result
			// sometimes has no text, so allow the short-lived CLI to flush stderr.
			if len(line.Result) == 0 || decode[string](line.Result) == "" {
				select {
				case <-s.proc.stderrDone:
				case <-time.After(200 * time.Millisecond):
				}
			}
			if !noConversation.MatchString(decode[string](line.Result)) && !noConversation.MatchString(s.proc.stderr.String()) {
				s.isDead = true
				s.emit(rawEvent{Event: Event{Type: EventDone}, err: coded(CodeError, firstNonEmpty(decode[string](line.Result), "Claude Code could not resume the saved conversation")), dead: true})
				return
			}
			s.resumeMissing = true
			s.isDead = true
			s.emit(rawEvent{Event: Event{Type: EventDone}, err: coded(CodeExit, s.name()+" no longer has this conversation"), dead: true})
			return
		}
		size := 0
		if usage, ok := line.ModelUsage[s.model]; ok {
			size = usage.ContextWindow
		} else {
			for _, usage := range line.ModelUsage {
				size = max(size, usage.ContextWindow)
			}
		}
		if size > 0 {
			s.emit(rawEvent{Event: Event{Type: EventContext, Context: &ContextUsage{Size: size}}})
		}
		s.settle(&line)
	}
}

func (s *claudeSession) onControlRequest(line *claudeLine) {
	var request struct {
		Subtype  string                     `json:"subtype"`
		ToolName string                     `json:"tool_name"`
		Input    map[string]json.RawMessage `json:"input"`
	}
	if json.Unmarshal(line.Request, &request) != nil {
		return
	}
	requestID := line.RequestID
	input := request.Input
	if input == nil {
		input = map[string]json.RawMessage{}
	}
	respond := func(response any) error {
		raw, _ := json.Marshal(map[string]any{"type": "control_response",
			"response": map[string]any{"subtype": "success", "request_id": requestID, "response": response}})
		return s.proc.write(raw)
	}
	if request.Subtype == "elicitation" || request.Subtype == "mcp_elicitation" {
		form := decode[formPrompt](line.Request)
		form.RequestID = requestID
		handleForm(s.emit, "", form, func(reply any) { _ = respond(reply) })
		return
	}
	if request.Subtype != "can_use_tool" {
		raw, _ := json.Marshal(map[string]any{"type": "control_response", "response": map[string]any{"subtype": "error", "request_id": requestID, "error": "unsupported control request"}})
		_ = s.proc.write(raw)
		return
	}
	tool := firstNonEmpty(request.ToolName, "tool")
	if tool == "AskUserQuestion" {
		var questions []map[string]json.RawMessage
		if json.Unmarshal(input["questions"], &questions) == nil && questions != nil {
			list := nativeQuestions(questions, true, false)
			if len(list) == 0 {
				_ = respond(map[string]any{"behavior": "deny", "message": "Unsupported question"})
				return
			}
			s.emit(rawEvent{Event: Event{Type: EventRequest}, request: &pendingRequest{
				Request: Request{ID: requestID, Kind: RequestQuestion, Questions: list},
				reply: func(answer *Answer) error {
					if answer == nil {
						return respond(map[string]any{"behavior": "deny", "message": "Question cancelled"})
					}
					updated := map[string]any{}
					for key, value := range input {
						updated[key] = value
					}
					joined := map[string]string{}
					for id, values := range answer.Answers {
						joined[id] = strings.Join(values, ", ")
					}
					updated["answers"] = joined
					return respond(map[string]any{"behavior": "allow", "updatedInput": updated})
				},
			}})
			return
		}
	}
	if tool == "AskUserQuestion" {
		_ = respond(map[string]any{"behavior": "deny", "message": "Invalid question"})
		return
	}
	action := "Run " + tool
	detail, _ := json.Marshal(input)
	if tool == "ExitPlanMode" {
		action = "Review Claude Code plan and allow implementation"
		if plan := decode[string](input["plan"]); plan != "" {
			detail = []byte(plan)
		}
		if len(detail) > 32768 {
			_ = respond(map[string]any{"behavior": "deny", "message": "Submit a shorter plan for review. The owner must be able to read the entire plan."})
			return
		}
	} else if len(detail) > 4000 {
		detail = detail[:4000]
	}
	s.emit(rawEvent{Event: Event{Type: EventRequest}, request: &pendingRequest{
		Request: Request{ID: requestID, Kind: RequestPermission, Action: action, Detail: string(detail), Explicit: tool == "ExitPlanMode",
			Changes: !claudeReadTools[tool], Own: strings.HasPrefix(tool, "mcp__godbot__"),
			Options: []Option{{ID: "allow", Kind: "allow_once", Name: "Allow"}, {ID: "deny", Kind: "reject_once", Name: "Deny"}}},
		reply: func(answer *Answer) error {
			if answer != nil && answer.Decision == "allow" {
				return respond(map[string]any{"behavior": "allow", "updatedInput": input})
			}
			return respond(map[string]any{"behavior": "deny", "message": "The user denied this action."})
		},
	}})
}

var claudeInterruptedResults = map[string]bool{"interrupted": true, "aborted": true, "canceled": true, "cancelled": true}

var claudeErrorCodes = map[string]string{"authentication_failed": CodeSignIn, "billing_error": CodeQuota, "rate_limit": CodeQuota}

// settle reads a `result`: it ends the prompt its turn answered. One for a turn
// the CLI started by itself ends nothing; one that leaves a queued steer waiting
// only counts usage.
func (s *claudeSession) settle(line *claudeLine) {
	hasOrigin := len(line.Origin) > 0 && string(line.Origin) != "null"
	turn, finished, ok := s.turns.settle(hasOrigin)
	usage := line.Usage.usage()
	if !ok {
		// A stop asked for while the CLI ran a turn of its own stopped that turn.
		s.interruptPending, s.interruptAck = "", false
		s.emit(rawEvent{Event: Event{Type: EventBackground, Background: &BackgroundOutput{Of: "result", Usage: usage}}})
		return
	}
	result := decode[string](line.Result)
	interrupted := claudeInterruptedResults[line.Subtype] || claudeInterruptedResults[decode[string](line.StopReason)] ||
		claudeInterruptedResults[result] || (s.interruptPending != "" && s.interruptAck)
	s.interruptPending, s.interruptAck = "", false
	failed := !interrupted && line.IsError
	detail := s.toolTurnResult(turn, finished, line)
	apiError := s.apiError
	s.apiError = ""
	turnError := func() error {
		message := firstNonEmpty(result, "the agent failed")
		if code := claudeErrorCodes[apiError]; code != "" {
			return coded(code, message)
		}
		if SignInText.MatchString(message) {
			return coded(CodeSignIn, message)
		}
		return coded(CodeError, message)
	}
	// An interrupted prompt ends here even if a steer still waits behind it.
	if interrupted && !slices.Contains(finished, turn) {
		finished = append(finished, turn)
	}
	if !slices.Contains(finished, turn) {
		if failed {
			s.emit(rawEvent{Event: Event{Type: EventDone}, turn: turn, err: turnError()})
		} else if usage != nil {
			s.emit(rawEvent{Event: Event{Type: EventUsage, Usage: usage}, turn: turn})
		}
	}
	for _, id := range finished {
		switch {
		case id != turn:
			s.emit(rawEvent{Event: Event{Type: EventDone}, turn: id, reason: "completed"})
		case interrupted:
			s.emit(rawEvent{Event: Event{Type: EventDone, Usage: usage}, turn: id, reason: "interrupted"})
		case failed:
			s.emit(rawEvent{Event: Event{Type: EventDone}, turn: id, err: turnError()})
		case detail != "":
			s.emit(rawEvent{Event: Event{Type: EventDone, Usage: usage, Detail: detail}, turn: id, reason: "interrupted"})
		default:
			s.emit(rawEvent{Event: Event{Type: EventDone, Usage: usage}, turn: id, reason: "completed"})
		}
	}
}

func (s *claudeSession) nativeID() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.cliSessionID
}

func (s *claudeSession) liveSlashItems() ([]SlashItem, bool) {
	s.mu.Lock()
	seenInit := s.initSeen
	cmds := slices.Clone(s.slashCommands)
	skills := slices.Clone(s.skills)
	s.mu.Unlock()
	if !seenInit || (len(cmds) == 0 && len(skills) == 0) {
		return nil, false
	}
	route := s.proto.engine.Def.Route()
	skillSet := map[string]bool{}
	for _, sk := range skills {
		clean := strings.TrimPrefix(strings.TrimSpace(sk), "/")
		if clean != "" {
			skillSet[strings.ToLower(clean)] = true
		}
	}
	seen := map[string]bool{}
	var out []SlashItem
	add := func(raw string, isSkill bool) {
		clean := strings.TrimPrefix(strings.TrimSpace(raw), "/")
		if IsTUICommand(KindClaude, route, clean) {
			return
		}
		key := strings.ToLower(clean)
		if seen[key] {
			return
		}
		seen[key] = true
		kind := "command"
		if isSkill || skillSet[key] {
			kind = "skill"
		}
		out = append(out, SlashItem{Name: clean, Kind: kind, AcceptsAttachments: kind == "skill"})
	}
	for _, sk := range skills {
		add(sk, true)
	}
	for _, cmd := range cmds {
		add(cmd, false)
	}
	return out, true
}

func (s *claudeSession) dead() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.isDead || s.proc.exited()
}

func (s *claudeSession) canSteer() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.turns.busy()
}

func claudeContent(input []Input) []map[string]any {
	var out []map[string]any
	for _, block := range input {
		switch {
		case block.Type == "image":
			out = append(out, map[string]any{"type": "image", "source": map[string]any{"type": "base64",
				"media_type": firstNonEmpty(block.MediaType, "image/png"), "data": block.Data}})
		case block.Text != "":
			out = append(out, map[string]any{"type": "text", "text": block.Text})
		}
	}
	if len(out) == 0 {
		out = []map[string]any{{"type": "text", "text": ""}}
	}
	return out
}

func (s *claudeSession) write(input []Input, steer bool, expected string, bind func(string)) error {
	id := uuid.NewString()
	s.mu.Lock()
	if steer && (!s.turns.busy() || (expected != "" && s.turns.latest != expected)) {
		s.mu.Unlock()
		return ErrSteerRefused
	}
	turn := s.turns.write(id, steer)
	s.sent[id] = true
	s.mu.Unlock()
	// Nothing answers this prompt before it is written: the Session learns its id
	// first, outside this session's lock.
	if bind != nil {
		bind(turn)
	}
	raw, _ := json.Marshal(map[string]any{"type": "user", "uuid": id, "message": map[string]any{"role": "user", "content": claudeContent(input)}})
	if err := s.proc.write(raw); err != nil {
		s.mu.Lock()
		s.isDead = true
		s.turns.remove(id)
		s.mu.Unlock()
		return coded(CodeExit, fmt.Sprintf("%s stopped reading input: %v", s.name(), err))
	}
	return nil
}

func (s *claudeSession) prompt(ctx context.Context, input []Input, effort string, bind func(string)) error {
	s.mu.Lock()
	fast, ultracode := s.fast, s.ultracode
	s.mu.Unlock()
	if err := s.applyModelSettings(ctx, effort, fast, ultracode); err != nil {
		return err
	}
	return s.write(input, false, "", bind)
}

func (s *claudeSession) configureTurn(ctx context.Context, effort string, options map[string]any) error {
	return s.applyModelSettings(ctx, effort, options[SpeedOption], options[claudeUltracodeOption])
}

func (s *claudeSession) lifecycleSettingsChanged(effort string, options map[string]any) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	// Clearing the live effort overlay can leave Claude on the model's built-in
	// effort. A resumed process reads the user's current native defaults again.
	return s.thinking != options[claudeThinkingOption] || s.effort != "" && effort == ""
}

func (s *claudeSession) applyModelSettings(ctx context.Context, effort string, fast, ultracode any) error {
	s.mu.Lock()
	settings := map[string]any{}
	if effort != s.effort || s.flagsDirty && effort != "" {
		settings["effortLevel"] = nil
		if effort != "" {
			settings["effortLevel"] = effort
		}
	}
	if fast != s.fast || s.flagsDirty && fast != nil {
		settings["fastMode"] = fast
	}
	if ultracode != s.ultracode || s.flagsDirty && ultracode != nil {
		settings["ultracode"] = ultracode
	}
	thinking, checkThinking := s.thinking.(bool)
	checkThinking = checkThinking && !s.thinkingVerified
	if len(settings) == 0 && !checkThinking {
		s.mu.Unlock()
		return nil
	}
	s.effort, s.fast, s.ultracode, s.flagsDirty = effort, fast, ultracode, true
	s.mu.Unlock()
	if len(settings) > 0 {
		if _, err := s.control(ctx, map[string]any{"subtype": "apply_flag_settings", "settings": settings}); err != nil {
			return coded(CodeModel, fmt.Sprintf("Claude Code could not apply its model settings: %v", err))
		}
	}
	applied, err := s.readSettings(ctx)
	if err != nil {
		return coded(CodeModel, fmt.Sprintf("Claude Code could not confirm its model settings: %v", err))
	}
	if effort != "" && applied.Applied.Effort != effort {
		return coded(CodeModel, "Claude Code did not apply the selected thinking level")
	}
	if selected, ok := fast.(bool); ok && applied.Effective.FastMode != selected {
		return coded(CodeModel, "Claude Code did not apply the selected speed")
	}
	if selected, ok := ultracode.(bool); ok && (applied.Applied.UltracodeRequested != selected || applied.Applied.Ultracode != selected) {
		return coded(CodeModel, "Claude Code did not apply the selected Ultracode setting")
	}
	if checkThinking && (applied.Effective.AlwaysThinkingEnabled == nil || *applied.Effective.AlwaysThinkingEnabled != thinking) {
		return coded(CodeModel, "Claude Code did not apply the selected thinking setting")
	}
	s.mu.Lock()
	s.flagsDirty = false
	s.thinkingVerified = s.thinkingVerified || checkThinking
	s.mu.Unlock()
	return nil
}

// retune switches the live session's model (set_model), keeping its conversation.
func (s *claudeSession) retune(ctx context.Context, model string) error {
	request := map[string]any{"subtype": "set_model"}
	if model != "" && model != "default" {
		request["model"] = model
	}
	_, err := s.control(ctx, request)
	if err == nil {
		s.mu.Lock()
		s.flagsDirty = true
		s.mu.Unlock()
	}
	return err
}

func (s *claudeSession) steer(_ context.Context, input []Input, expected string) error {
	return s.write(input, true, expected, nil)
}

func (s *claudeSession) cancel(context.Context) error {
	id := uuid.NewString()
	s.mu.Lock()
	s.note("Godbot requested a Claude Code interrupt", map[string]any{"nativeEvent": "interrupt-request", "nativeTurnId": s.turns.owner()})
	s.interruptPending, s.interruptAck = id, false
	s.mu.Unlock()
	raw, _ := json.Marshal(map[string]any{"type": "control_request", "request_id": id, "request": map[string]any{"subtype": "interrupt"}})
	return s.proc.write(raw)
}

// control sends one of Godbot's own control requests and waits for its answer.
func (s *claudeSession) control(ctx context.Context, request map[string]any) (json.RawMessage, error) {
	id := uuid.NewString()
	ch := make(chan claudeControlReply, 1)
	s.mu.Lock()
	if s.isDead {
		s.mu.Unlock()
		return nil, errors.New(s.name() + " has exited")
	}
	s.controls[id] = ch
	s.mu.Unlock()
	raw, _ := json.Marshal(map[string]any{"type": "control_request", "request_id": id, "request": request})
	if err := s.proc.write(raw); err != nil {
		s.mu.Lock()
		delete(s.controls, id)
		s.mu.Unlock()
		return nil, err
	}
	timer := time.NewTimer(15 * time.Second)
	defer timer.Stop()
	select {
	case reply := <-ch:
		return reply.response, reply.err
	case <-ctx.Done():
	case <-timer.C:
	}
	s.mu.Lock()
	delete(s.controls, id)
	s.mu.Unlock()
	return nil, errors.New(s.name() + " did not answer its control request")
}

// backgroundTasks lists the tasks that keep the process in use.
func (s *claudeSession) backgroundTasks() []BackgroundTask {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.isDead {
		return nil
	}
	return s.tasks.view()
}

// taskOutput reads the end of a shell's or Monitor's output (at most its last
// 8 KiB) through the CLI's own control request; no model turn.
func (s *claudeSession) taskOutput(ctx context.Context, taskID string) (TaskOutput, error) {
	raw, err := s.control(ctx, map[string]any{"subtype": "get_task_output", "task_id": taskID})
	if err != nil {
		return TaskOutput{}, err
	}
	var reply struct {
		Output     string `json:"output"`
		TotalBytes *int   `json:"total_bytes"`
		Truncated  bool   `json:"truncated"`
	}
	_ = json.Unmarshal(raw, &reply)
	out := TaskOutput{Output: plainTaskOutput(reply.Output), ShownBytes: len(reply.Output), Truncated: reply.Truncated}
	out.TotalBytes = out.ShownBytes
	if reply.TotalBytes != nil {
		out.TotalBytes = *reply.TotalBytes
	}
	return out, nil
}

func (s *claudeSession) stopTask(ctx context.Context, taskID string) error {
	_, err := s.control(ctx, map[string]any{"subtype": "stop_task", "task_id": taskID})
	return err
}

func (s *claudeSession) remember() { s.proc.remember() }

func (s *claudeSession) release(_ context.Context, force bool) error {
	s.mu.Lock()
	s.isDead = true
	s.mu.Unlock()
	err := s.proc.stop(force)
	s.removePromptFile()
	s.proto.mu.Lock()
	delete(s.proto.live, s)
	s.proto.mu.Unlock()
	return err
}

// resumeLost reports that the conversation the session tried to resume is gone.
func (s *claudeSession) resumeLost() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.resumeMissing
}

// unread reports that the process died before it reported its session: it never
// read what was written to it.
func (s *claudeSession) unread() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.isDead && s.cliSessionID == ""
}

var promptFileSupport sync.Map // [bin, args] -> bool

// takesPromptFile asks a Claude Code once, from its help, whether it takes
// --append-system-prompt-file: the instructions then stay off the command line,
// out of ps and clear of the argument length limit.
func takesPromptFile(ctx context.Context, bin string, args, env []string) bool {
	key := strings.Join(append([]string{bin}, args...), "\x00")
	if known, ok := promptFileSupport.Load(key); ok {
		return known.(bool)
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, bin, append(slices.Clone(args), "--help")...)
	cmd.Env = env
	out, _ := cmd.Output()
	known := regexp.MustCompile(`--append-system-prompt(?:-file|\[-file\])`).Match(out)
	promptFileSupport.Store(key, known)
	return known
}
