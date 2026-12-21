package cli

import (
	"context"
	"encoding/json"
	"fmt"
	"maps"
	"os/exec"
	"regexp"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
)

// OpenCodeRoute is the registered route for the OpenCode ACP agent.
const OpenCodeRoute = "local-opencode"

var openCodeMessageID = regexp.MustCompile(`^msg_[a-zA-Z0-9]{1,128}$`)

// openCodeReplies is guarded by acpProto.mu.
type openCodeReplies struct {
	afterPrompt bool
	observed    map[string]bool
	ctx         context.Context
	cancel      context.CancelFunc
}

// OpenCode 2.x has no ACP background completion update. Read the exact
// assistant message instead of closing its Godbot turn between slow deltas.
func (s *acpSession) observeOpenCodeMessage(background bool, id string) bool {
	reply := &s.openCodeReplies
	if reply.observed[id] {
		return true
	}
	if !background || !openCodeMessageID.MatchString(id) {
		return false
	}
	proc := s.proto.proc
	if proc == nil || s.proto.engine.Launch.guest != nil {
		return false
	}
	if reply.ctx == nil {
		reply.ctx, reply.cancel = context.WithCancel(context.Background())
		reply.observed = make(map[string]bool)
	}
	reply.observed[id] = true
	go s.awaitOpenCodeMessage(reply.ctx, proc, s.sessionID, id)
	return true
}

func (s *acpSession) awaitOpenCodeMessage(ctx context.Context, proc *process, sessionID, messageID string) {
	const (
		checkEvery = time.Second
		maxErrors  = 6
	)
	failures := 0
	for {
		check, cancel := context.WithTimeout(ctx, 4*time.Second)
		text, complete, ok := s.readOpenCodeMessage(check, proc, sessionID, messageID)
		cancel()
		if complete {
			if ctx.Err() == nil && strings.TrimSpace(text) != "" {
				s.push(rawEvent{Event: Event{Type: EventBackground, NativeTurnID: messageID,
					Background: &BackgroundOutput{Of: "reply", Text: text}}})
			}
			return
		}
		if ok {
			failures = 0
		} else {
			failures++
		}
		if failures == maxErrors {
			// A later notification can restart a check after a transient
			// native API failure.
			s.proto.mu.Lock()
			delete(s.openCodeReplies.observed, messageID)
			s.proto.mu.Unlock()
			return
		}
		timer := time.NewTimer(checkEvery)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-proc.done:
			timer.Stop()
			return
		case <-timer.C:
		}
	}
}

func (s *acpSession) readOpenCodeMessage(ctx context.Context, proc *process, sessionID, messageID string) (text string, complete, ok bool) {
	cmd := exec.CommandContext(ctx, proc.cmd.Path, "--standalone", "api", "session.message.get",
		"--param", "sessionID="+sessionID, "--param", "messageID="+messageID)
	cmd.Dir, cmd.Env, cmd.WaitDelay = s.cwd, proc.cmd.Env, time.Second
	raw, err := cmd.Output()
	if err != nil {
		return "", false, false
	}
	var reply struct {
		Data struct {
			ID   string `json:"id"`
			Type string `json:"type"`
			Time struct {
				Completed *int64 `json:"completed"`
			} `json:"time"`
			Content []struct {
				Type string `json:"type"`
				Text string `json:"text"`
			} `json:"content"`
		} `json:"data"`
	}
	if json.Unmarshal(raw, &reply) != nil || reply.Data.ID != messageID || reply.Data.Type != "assistant" {
		return "", false, false
	}
	if reply.Data.Time.Completed == nil {
		return "", false, true
	}
	var body strings.Builder
	for _, block := range reply.Data.Content {
		if block.Type == "text" {
			body.WriteString(block.Text)
		}
	}
	return body.String(), true, true
}

// Use a process-scoped configuration instead of modifying the user's
// opencode.json or selecting the unrestricted built-in build agent. The
// legacy config shape is accepted by 1.19 and 2.6. A fresh mode ID lets the
// host verify that the CLI actually read this process's overlay.
func openCodePermissions(prefix string) string {
	agents := map[string]any{}
	for _, preset := range []Preset{ReadOnly, WorkspaceWrite} {
		policy := map[string]any{"*": "ask", "read": map[string]string{"*": "allow", "*.env": "deny", "*.env.*": "deny", "*.env.example": "allow"},
			"glob": "allow", "grep": "allow", "list": "allow", "external_directory": "deny", "edit": "allow", "bash": "ask", "task": "ask"}
		if preset == ReadOnly {
			for _, name := range []string{"edit", "write", "apply_patch", "bash", "shell", "execute", "task", "subagent", "skill"} {
				policy[name] = "deny"
			}
		}
		agents[prefix+string(preset)] = map[string]any{"mode": "primary", "description": "Godbot " + string(preset), "permission": policy}
	}
	raw, _ := json.Marshal(map[string]any{"agent": agents})
	return string(raw)
}

func (a *acpProto) startOpenCode() (*process, error) {
	launch := a.engine.Launch
	launch.Env = maps.Clone(launch.Env)
	if launch.Env == nil {
		launch.Env = map[string]string{}
	}
	launch.Env["OPENCODE_CONFIG_CONTENT"] = openCodePermissions(a.modePrefix)
	e := &Engine{Def: a.engine.Def, Launch: launch}
	return e.startACP(a.cwd)
}

func (s *acpSession) openCodeMode(preset Preset) string {
	if s.proto.engine.Def.Route() != OpenCodeRoute || s.proto.modePrefix == "" || (preset != ReadOnly && preset != WorkspaceWrite) {
		return ""
	}
	mode := s.proto.modePrefix + string(preset)
	if slices.Contains(s.modes, mode) {
		return mode
	}
	return ""
}

// Child updates come either over the negotiated extension or as tagged
// session/update frames on the parent. Their text must never become parent
// output. Save a bounded child receipt plus separate child tool calls.
type acpChild struct {
	id, parent, title, status, text string
	truncated                       bool
}

func (s *acpSession) childEvents(params acpUpdate, childID, parentID, title, status string) []rawEvent {
	if childID == "" || childID == s.sessionID || len(childID) > 256 || !s.isRunning || s.loading {
		return nil
	}
	if s.children == nil {
		s.children = map[string]*acpChild{}
	}
	child := s.children[childID]
	if child == nil {
		if len(s.children) >= 128 {
			return nil
		}
		child = &acpChild{id: childID, status: "running"}
		s.children[childID] = child
	}
	child.title = firstNonEmpty(clipText(title, 200), child.title, "Subagent")
	child.parent = firstNonEmpty(clipText(parentID, 256), child.parent)
	child.status = firstNonEmpty(status, child.status)
	var result []rawEvent
	kind := decode[string](params.Update["sessionUpdate"])
	switch kind {
	case "agent_message_chunk":
		text := acpText(params.Update["content"])
		if len(child.text) < 16384 {
			child.text += clipText(text, 4096)
			if len(text) > 4096 || len(child.text) > 16384 {
				child.truncated = true
			}
		} else {
			child.truncated = true
			return nil
		}
	case "tool_call", "tool_call_update", "tool_call_content_chunk":
		toolID := decode[string](params.Update["toolCallId"])
		if toolID == "" || len(toolID) > 512 {
			return nil
		}
		id := "child/" + childID + "/" + toolID
		call := mergeCall(s.calls[id], params.Update)
		s.calls[id] = call
		if acpHostRecordedTool(call) {
			return nil
		}
		exit := acpExitCode(call)
		name := firstNonEmpty(decode[string](call["name"]), acpToolNames[decode[string](call["kind"])], "Tool")
		result = append(result, rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{ID: id, Name: name, Title: child.title + " · " + describeCall(call),
			Status: acpToolStatus(call, exit), Input: call["rawInput"], Output: call["rawOutput"], Content: call["content"], Locations: call["locations"], ExitCode: exit, Agent: child.snapshot()}}})
		return result
	case "":
	default:
		return nil
	}
	return []rawEvent{child.receipt()}
}

func (c *acpChild) snapshot() *ToolAgent {
	action := "interacted"
	switch c.status {
	case "done", "completed", "idle":
		action = "completed"
	case "cancelled", "interrupted", "stopped", "aborted", "shutdown":
		action = "interrupted"
	}
	return &ToolAgent{Action: action, Truncated: c.truncated, Agents: []ToolParticipant{{ThreadID: c.id, Path: c.title, Status: c.status, Message: c.text}}}
}
func (c *acpChild) receipt() rawEvent {
	status := "running"
	switch c.status {
	case "failed", "error":
		status = "failed"
	case "done", "completed", "idle":
		status = "completed"
	case "cancelled", "interrupted", "stopped", "aborted":
		status = "interrupted"
	case "reported":
		status = "updated"
	}
	return rawEvent{Event: Event{Type: EventTool, Tool: &ToolEvent{ID: "child/" + c.id, Name: "subAgentActivity", Title: c.title, Status: status, Agent: c.snapshot()}}}
}

func (s *acpSession) readChild(method string, p acpUpdate) ([]rawEvent, bool) {
	if s.proto.engine.Def.Route() == antigravityRoute && method == "session/update" {
		return s.antigravityChild(p)
	}
	if s.proto.engine.Def.Route() != OpenCodeRoute {
		return nil, false
	}
	if method == "opencode/session/child_update" {
		if p.RootSessionID != s.sessionID || p.Type != "status" && p.Type != "update" {
			return nil, true
		}
		return s.childEvents(p, p.ChildSessionID, p.ParentSessionID, p.Title, p.Status), true
	}
	if method == "session/update" {
		meta := decode[map[string]json.RawMessage](p.Update["_meta"])
		if raw, ok := meta["opencode/child-session"]; ok {
			child := decode[struct{ ID, ParentID, Title string }](raw)
			return s.childEvents(p, child.ID, child.ParentID, child.Title, "reported"), true
		}
	}
	return nil, false
}

func openCodeRetry(update map[string]json.RawMessage) string {
	meta := decode[map[string]json.RawMessage](update["_meta"])
	raw := meta["opencode/retry"]
	if len(raw) == 0 || string(raw) == "null" {
		return ""
	}
	var info struct {
		Attempt     int
		NextRetryAt string
		Error       struct {
			Status int
			Type   string
		}
	}
	if json.Unmarshal(raw, &info) != nil {
		return ""
	}
	title := fmt.Sprintf("OpenCode retry %d", info.Attempt)
	if info.Error.Status >= 100 && info.Error.Status <= 599 {
		title += fmt.Sprintf(" · HTTP %d", info.Error.Status)
	}
	if next, err := time.Parse(time.RFC3339, info.NextRetryAt); err == nil {
		title += " · " + next.Local().Format("15:04:05 MST")
	}
	return title
}

// 1.19.6 reports only its last model call in session/prompt. Count completed
// messages only when there is exactly one root input in this dispatch window
// and all of the replies name it. V2 already aggregates in the protocol.
func (e *Engine) openCodeTurnUsage(id, cwd string, from int64, reported *llm.Usage) *llm.Usage {
	if from <= 0 || !openCodeSessionID.MatchString(id) {
		return reported
	}
	path, err := e.openCodeDB()
	if err != nil {
		return reported
	}
	ctx, cancel := context.WithTimeout(context.Background(), 220*time.Millisecond)
	defer cancel()
	db, err := openHistoryDB(ctx, path)
	if err != nil {
		return reported
	}
	defer db.Close()
	rows, err := db.QueryContext(ctx, `SELECT s.directory, m.id, length(m.data), substr(m.data,1,1048576)
		FROM message AS m JOIN session AS s ON m.session_id=s.id
		WHERE s.id=? AND s.parent_id IS NULL AND m.time_created>=?
		ORDER BY m.time_created,m.id LIMIT 258`, id, from)
	if err != nil {
		return reported
	}
	defer rows.Close()
	var sum, last llm.Usage
	parent, calls, size := "", 0, 0
	for rows.Next() {
		var dir, mid string
		var raw []byte
		var n int
		if rows.Scan(&dir, &mid, &n, &raw) != nil || n > 1<<20 || len(raw) > 1<<20 {
			return reported
		}
		size += len(raw)
		if size > 4<<20 {
			return reported
		}
		var m struct {
			Role, ParentID string
			Time           struct{ Completed int64 }
			Tokens         *struct {
				Input, Output, Reasoning int
				Cache                    struct{ Read, Write int }
			}
		}
		if json.Unmarshal(raw, &m) != nil {
			return reported
		}
		if m.Role == "user" {
			if parent != "" || mid == "" || !sameNativeWorkspace(dir, cwd) {
				return reported
			}
			parent = mid
			continue
		}
		if parent == "" || m.Role != "assistant" || m.ParentID != parent || m.Time.Completed <= 0 || m.Tokens == nil || calls >= 256 {
			return reported
		}
		u := m.Tokens
		for _, k := range []int{u.Input, u.Output, u.Reasoning, u.Cache.Read, u.Cache.Write} {
			if k < 0 || k > 100000000 {
				return reported
			}
		}
		calls++
		last = llm.Usage{InputTokens: u.Input, OutputTokens: u.Output}
		sum.InputTokens += u.Input
		sum.OutputTokens += u.Output
		if u.Cache.Read > 0 {
			sum.CacheReadTokens = addTokens(sum.CacheReadTokens, &u.Cache.Read)
		}
		if u.Cache.Write > 0 {
			sum.CacheWriteTokens = addTokens(sum.CacheWriteTokens, &u.Cache.Write)
		}
		if u.Reasoning > 0 {
			sum.ReasoningTokens = addTokens(sum.ReasoningTokens, &u.Reasoning)
		}
	}
	if rows.Err() != nil || calls == 0 || reported != nil && (calls == 1 || reported.InputTokens != last.InputTokens || reported.OutputTokens != last.OutputTokens) {
		return reported
	}
	return &sum
}
