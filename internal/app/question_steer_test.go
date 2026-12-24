package app

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/host"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

// questionReply is a committed answer to a question card.
type questionReply struct {
	Turn       int64
	Step       int64
	Text       string
	ChatSteer  bool
	QuestionID string
}

func questionRepliesOf(events []session.Event) []questionReply {
	var out []questionReply
	turn, step := int64(0), int64(0)
	for _, e := range events {
		var position struct {
			Turn int64 `json:"turn"`
			Step int64 `json:"step"`
		}
		_ = json.Unmarshal(e.Data, &position)
		switch e.Type {
		case session.TypeTurnStart:
			turn, step = position.Turn, 0
		case session.TypeStepStart:
			step = position.Step
		case session.TypeUserMessage:
			var m struct {
				Content []struct {
					Text string `json:"text"`
				} `json:"content"`
				Source struct {
					Kind       string `json:"kind"`
					ChatSteer  bool   `json:"chatSteer"`
					QuestionID string `json:"questionId"`
				} `json:"source"`
			}
			_ = json.Unmarshal(e.Data, &m)
			if m.Source.Kind != "user-question-reply" {
				continue
			}
			var text strings.Builder
			for _, block := range m.Content {
				text.WriteString(block.Text)
			}
			out = append(out, questionReply{turn, step, text.String(), m.Source.ChatSteer, m.Source.QuestionID})
		}
	}
	return out
}

// codexPrompts lists what the fake Codex received, by method.
func codexPrompts(t *testing.T, h *g2Host, method string) []string {
	t.Helper()
	raw, _ := os.ReadFile(filepath.Join(h.bin, "prompts.jsonl"))
	var out []string
	for _, line := range strings.Split(string(raw), "\n") {
		if strings.Contains(line, `"method":"`+method+`"`) {
			out = append(out, line)
		}
	}
	return out
}

func countContaining(lines []string, parts ...string) int {
	n := 0
	for _, line := range lines {
		all := true
		for _, part := range parts {
			all = all && strings.Contains(line, part)
		}
		if all {
			n++
		}
	}
	return n
}

// startCodexQuestion opens a Codex Bot's turn that shows an ask_user card through
// the team tools and returns the part and the card.
func startCodexQuestion(t *testing.T, prompt string) (*g2Host, string, string) {
	t.Helper()
	def, ok := cli.Lookup("local-codex-cli", nil)
	if !ok {
		t.Fatal("no Codex definition")
	}
	bot := seedBot{id: "codex-question", name: "Codex question fixture", model: def.Route() + "/default", main: true}
	h := newG2Host(t, bot)
	setupFreshConversationCLI(t, h, def)
	h.startChild()
	part := h.part(bot.id)
	h.call("send", map[string]any{"sessionId": part, "text": prompt}, nil)
	var questionID string
	until(t, "the question card", func() bool {
		q, ok := h.state().Questions[part]
		questionID = q.ID
		return ok && q.Question == "Which colour?"
	})
	return h, part, questionID
}

func answerBlue(part, questionID string) map[string]any {
	return map[string]any{"sessionId": part, "questionId": questionID, "answer": map[string]any{"selected": []string{"Blue"}}}
}

// GB-402: a local agent CLI keeps its turn after ask_user. The answer steers the
// running native turn at once, like the chat composer's same-turn input, instead
// of waiting in next-turn until the CLI stops by itself.
func TestQuestionAnswerSteersLiveCodexTurn(t *testing.T) {
	h, part, questionID := startCodexQuestion(t, "GODBOT-ASK-USER-CARD keep-open")
	var state struct {
		CanSendSteer bool
		Turn         int64
	}
	request := map[string]any{"request": map[string]any{"sessionId": part}}
	until(t, "the native turn takes same-turn input", func() bool {
		return h.rpc("session/state", request, &state).OK && state.CanSendSteer && state.Turn > 0
	})
	h.call("answer-question", answerBlue(part, questionID), nil)
	if r := h.try("answer-question", answerBlue(part, questionID)); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("a second answer was accepted: %+v", r)
	}
	until(t, "the answer steers the running Codex turn", func() bool {
		return countContaining(codexPrompts(t, h, "turn/steer"), "answer_to_pending_question", `Blue`) == 1
	})
	if _, ok := h.state().Questions[part]; ok {
		t.Fatal("the answered card stayed")
	}
	step, next := h.queue(part)
	mustEqual(t, "waiting inputs", len(step)+len(next), 0)
	events := h.events(part)
	mustEqual(t, "one host turn", len(ofType(events, session.TypeTurnStart)), 1)
	mustEqual(t, "no turn end", len(turnEnds(events)), 0)
	replies := questionRepliesOf(events)
	if len(replies) != 1 || replies[0].Turn != state.Turn || replies[0].Step < 2 || !replies[0].ChatSteer ||
		replies[0].QuestionID != questionID || !strings.Contains(replies[0].Text, `"selected":["Blue"]`) {
		t.Fatalf("the answer was not read in the running turn: %+v (turn %d)", replies, state.Turn)
	}
	mustEqual(t, "one native turn", len(codexPrompts(t, h, "turn/start")), 1)
}

// The native turn ends just as the answer's steer arrives: the answer is not
// lost, and the CLI receives it once in a turn of its own.
func TestQuestionAnswerRacesNativeTurnEnd(t *testing.T) {
	h, part, questionID := startCodexQuestion(t, "GODBOT-ASK-USER-CARD race-end")
	var state struct{ CanSendSteer bool }
	request := map[string]any{"request": map[string]any{"sessionId": part}}
	until(t, "the native turn takes same-turn input", func() bool {
		return h.rpc("session/state", request, &state).OK && state.CanSendSteer
	})
	h.call("answer-question", answerBlue(part, questionID), nil)
	until(t, "the refused answer starts a native turn", func() bool {
		return countContaining(codexPrompts(t, h, "turn/start"), "answer_to_pending_question") == 1
	})
	h.idle(part)
	mustEqual(t, "steer attempts", countContaining(codexPrompts(t, h, "turn/steer"), "answer_to_pending_question"), 1)
	mustEqual(t, "native turns with the answer", countContaining(codexPrompts(t, h, "turn/start"), "answer_to_pending_question"), 1)
	step, next := h.queue(part)
	mustEqual(t, "waiting inputs", len(step)+len(next), 0)
	mustEqual(t, "committed answers", len(questionRepliesOf(h.events(part))), 1)
}

// The CLI ended its turn after asking: the answer opens the next turn.
func TestQuestionAnswerAfterNativeTurnEnds(t *testing.T) {
	h, part, questionID := startCodexQuestion(t, "GODBOT-ASK-USER-CARD end-after-ask")
	h.idle(part)
	h.call("answer-question", answerBlue(part, questionID), nil)
	until(t, "the answer starts a native turn", func() bool {
		return countContaining(codexPrompts(t, h, "turn/start"), "answer_to_pending_question", "Blue") == 1
	})
	h.idle(part)
	mustEqual(t, "steer attempts", len(codexPrompts(t, h, "turn/steer")), 0)
	replies := questionRepliesOf(h.events(part))
	if len(replies) != 1 || replies[0].Turn != 2 || replies[0].ChatSteer {
		t.Fatalf("the idle answer did not open its own turn: %+v", replies)
	}
}

// A model-loop turn still running a tool next to ask_user reads the answer in its
// next step; the turn does not end with the answer stranded in next-turn.
func TestQuestionAnswerWhileModelTurnRuns(t *testing.T) {
	gate := make(chan struct{})
	h := newG2Host(t)
	h.tools = func(r *host.Runtime) agent.Toolset {
		wait := agent.ToolFunc{Schema: schema("wait"), Run: func(ctx context.Context, _ agent.ToolCall) (agent.ToolResult, error) {
			select {
			case <-gate:
			case <-ctx.Done():
			}
			return agent.TextResult("waited"), nil
		}}
		return host.NewToolset(r.AskUserTool(), wait)
	}
	h.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		input := call.LastUserInput()
		switch {
		case strings.Contains(input, "answer_to_pending_question"):
			return "Thanks for choosing."
		case hasToolResult(call):
			return ""
		case strings.Contains(input, "Ask while waiting"):
			return []map[string]any{
				fakemessages.ToolUse("", "ask_user", map[string]any{"question": "Which colour?", "options": []any{"Red", "Blue"}}),
				fakemessages.ToolUse("", "wait", map[string]any{}),
			}
		}
		return fakemessages.DefaultReply
	})
	h.start()
	part := h.part(lead.id)
	h.call("send", map[string]any{"sessionId": lead.id, "text": "Ask while waiting"}, nil)
	var questionID string
	until(t, "the question card", func() bool {
		q, ok := h.state().Questions[part]
		questionID = q.ID
		return ok
	})
	if !h.state().PartsRunning[part] {
		t.Fatal("the turn ended before the tool finished")
	}
	h.call("answer-question", answerBlue(part, questionID), nil)
	close(gate)
	h.answer(lead.id, "Thanks for choosing.")
	h.idle(part)
	events := h.events(part)
	mustEqual(t, "one turn", len(ofType(events, session.TypeTurnStart)), 1)
	replies := questionRepliesOf(events)
	if len(replies) != 1 || replies[0].Turn != 1 || replies[0].Step != 2 || !replies[0].ChatSteer {
		t.Fatalf("the answer did not join the running turn: %+v", replies)
	}
	mustEqual(t, "model calls with the answer", len(calls(h.model, inputHas("answer_to_pending_question"))), 1)
}
