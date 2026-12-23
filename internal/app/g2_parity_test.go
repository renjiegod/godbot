package app

import (
	"context"
	"encoding/json"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

// Model-request contract tests for the standalone Go host: verify the model,
// semantic message sequence, and offered tool set across E0, CONVERSATION-TOOLS,
// and BOT-RESTART-RESUME.

var (
	setupText      = regexp.MustCompile(`^\[Bot team setup\]|^\[Message from You · DeepSeek Harness restarted before it could reach you\] The user just created you`)
	scheduleChange = regexp.MustCompile(`^\[SCHEDULE CHANGE\]\s+A scheduled task involving this session was changed`)
	driverReminder = regexp.MustCompile(`^(?:<system-reminder>\n(?:The following information describes your current session|A skill is a reusable set of task-specific instructions)|Time sampled while preparing turn|You are an AI agent powered by DeepSeek Harness\.)`)
	auxiliaryText  = regexp.MustCompile(`(?m)^(?:Generate the session title from this JSON array|Your conversation is long|MEMORY\.md has \d+ of \d+ characters|The work, oldest first)`)
)

// modelRequest is one model call as the golden traces record it.
type modelRequest struct {
	Model    string           `json:"model"`
	Messages []map[string]any `json:"messages"`
	Tools    []any            `json:"tools"` // golden: names; Go: {name, …}
}

func keepModelText(text string) bool {
	emptyHandoff := strings.HasPrefix(text, "[Handoff · new conversation]\n") && strings.Contains(text, "\n(none: this conversation starts fresh)\n")
	return !emptyHandoff && !setupText.MatchString(text) && !scheduleChange.MatchString(text) && !driverReminder.MatchString(text)
}

// userContent drops the blocks the comparison ignores and cache_control marks.
func userContent(content any) []any {
	if text, ok := content.(string); ok {
		if keepModelText(text) {
			return []any{map[string]any{"type": "text", "text": text}}
		}
		return nil
	}
	var out []any
	for _, raw := range content.([]any) {
		block, _ := raw.(map[string]any)
		if block["type"] == "text" && !keepModelText(block["text"].(string)) {
			continue
		}
		copied := map[string]any{}
		for k, v := range block {
			if k != "cache_control" {
				copied[k] = v
			}
		}
		out = append(out, copied)
	}
	return out
}

func assistantContent(content any) []any {
	if text, ok := content.(string); ok {
		return []any{map[string]any{"type": "text", "text": text}}
	}
	var out []any
	for _, raw := range content.([]any) {
		block, _ := raw.(map[string]any)
		copied := map[string]any{}
		for k, v := range block {
			if k != "cache_control" && k != "signature" {
				copied[k] = v
			}
		}
		// A thinking block is the provider's replay state, not conversation.
		if copied["type"] == "thinking" || copied["type"] == "redacted_thinking" {
			continue
		}
		out = append(out, copied)
	}
	return out
}

// semanticMessages is compare-golden.mjs semanticMessages, then consecutive
// messages of one role joined (the Messages wire reads them as one turn; dsh's
// adapter joined them, Go's sends them apart).
func semanticMessages(messages []map[string]any) []map[string]any {
	var result []map[string]any
	skipped := false
	for _, message := range messages {
		role, _ := message["role"].(string)
		if role == "system" {
			continue
		}
		if role == "assistant" && skipped {
			skipped = false
			continue
		}
		var content []any
		if role == "user" {
			content = userContent(message["content"])
		} else {
			content = assistantContent(message["content"])
		}
		skipped = role == "user" && len(content) == 0
		if skipped {
			continue
		}
		if n := len(result); n > 0 && result[n-1]["role"] == role {
			result[n-1]["content"] = append(result[n-1]["content"].([]any), content...)
			continue
		}
		result = append(result, map[string]any{"role": role, "content": content})
	}
	return result
}

func toolNames(tools []any) []string {
	var names []string
	for _, tool := range tools {
		switch t := tool.(type) {
		case string:
			names = append(names, t)
		case map[string]any:
			names = append(names, t["name"].(string))
		}
	}
	slices.Sort(names)
	return names
}

// conversational is modelRequests' filter: auxiliary prompts and calls whose
// last user message is all ignored blocks are not compared.
func conversational(r modelRequest) bool {
	if len(r.Tools) == 0 && len(r.Messages) == 1 {
		var texts []string
		for _, block := range userContent(r.Messages[0]["content"]) {
			if text, ok := block.(map[string]any)["text"].(string); ok {
				texts = append(texts, text)
			}
		}
		if auxiliaryText.MatchString(strings.Join(texts, "\n")) {
			return false
		}
	}
	for i := len(r.Messages) - 1; i >= 0; i-- {
		if r.Messages[i]["role"] == "system" {
			continue
		}
		return r.Messages[i]["role"] != "user" || len(userContent(r.Messages[i]["content"])) > 0
	}
	return true
}

// goRequests reads the conversational requests a Go host sent for one session.
func goRequests(t *testing.T, m *fakemessages.Model, sessionID string) []modelRequest {
	t.Helper()
	var out []modelRequest
	for _, call := range m.Calls() {
		if call.Session() != sessionID {
			continue
		}
		var r modelRequest
		if err := json.Unmarshal(call.Body, &r); err != nil {
			t.Fatal(err)
		}
		if conversational(r) {
			out = append(out, r)
		}
	}
	return out
}

func assertBotRequestContract(t *testing.T, scenario string, got []modelRequest, wantUserSubstrings []string) {
	t.Helper()
	if len(got) != len(wantUserSubstrings) {
		t.Fatalf("%s: got %d conversational model requests, want %d", scenario, len(got), len(wantUserSubstrings))
	}
	for i, req := range got {
		if strings.TrimSpace(req.Model) == "" {
			t.Fatalf("%s request %d: empty model", scenario, i+1)
		}
		names := toolNames(req.Tools)
		for _, mustHave := range []string{
			"message_bot", "attach_bot_reply", "route_to_session",
			"list_sessions", "list_pending_tasks", "godbot_doctor", "godbot_debug",
		} {
			if !slices.Contains(names, mustHave) {
				t.Fatalf("%s request %d: missing expected tool %q in %v", scenario, i+1, mustHave, names)
			}
		}
		for _, mustOmit := range []string{"plugin_manager", "group_relay"} {
			if slices.Contains(names, mustOmit) {
				t.Fatalf("%s request %d: unexpected legacy tool %q", scenario, i+1, mustOmit)
			}
		}
		msgs := semanticMessages(req.Messages)
		if len(msgs) == 0 {
			t.Fatalf("%s request %d: no semantic messages", scenario, i+1)
		}
		encoded, _ := json.Marshal(msgs)
		if !strings.Contains(string(encoded), wantUserSubstrings[i]) {
			t.Fatalf("%s request %d: semantic messages missing %q:\n%s", scenario, i+1, wantUserSubstrings[i], encoded)
		}
	}
}

// TestG2ModelRequestParity verifies E0, CONVERSATION-TOOLS and BOT-RESTART-RESUME
// model requests on the standalone Go host.
func TestG2ModelRequestParity(t *testing.T) {
	t.Run("E0", func(t *testing.T) {
		h := newG2Host(t)
		h.start()
		prompt := "E0-" + uuid.NewString()
		reply := "receipt-" + uuid.NewString()
		h.model.Respond(func(context.Context, fakemessages.Call) any { return reply })
		h.call("send", map[string]any{"sessionId": lead.id, "text": prompt}, nil)
		h.answer(lead.id, reply)
		assertBotRequestContract(t, "E0", goRequests(t, h.model, h.part(lead.id)), []string{prompt})
	})
	t.Run("CONVERSATION-TOOLS", func(t *testing.T) {
		h := newG2Host(t)
		h.start()
		marker := "Toolbar reply " + uuid.NewString()
		var lines []string
		for i := 1; i <= 25; i++ {
			lines = append(lines, "Line "+strconv.Itoa(i)+": This reply fills the scroll area.")
		}
		answer := marker + "\n\n" + strings.Join(lines, "\n\n")
		h.model.Respond(func(context.Context, fakemessages.Call) any { return answer })
		h.call("send", map[string]any{"sessionId": lead.id, "text": "Check the last reply toolbar"}, nil)
		h.answer(lead.id, answer)
		assertBotRequestContract(t, "CONVERSATION-TOOLS", goRequests(t, h.model, h.part(lead.id)), []string{"Check the last reply toolbar"})
	})
	t.Run("BOT-RESTART-RESUME", func(t *testing.T) {
		h, part := restartResume(t)
		got := goRequests(t, h.model, part)
		if len(got) == 0 {
			t.Fatal("BOT-RESTART-RESUME: expected resumed conversational model request")
		}
		for i, req := range got {
			names := toolNames(req.Tools)
			if !slices.Contains(names, "message_bot") || slices.Contains(names, "plugin_manager") {
				t.Fatalf("BOT-RESTART-RESUME request %d: unexpected tools %v", i+1, names)
			}
		}
	})
}
