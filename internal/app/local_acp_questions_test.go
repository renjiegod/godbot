package app

import (
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

func TestAntigravityNativeQuestion(t *testing.T) {
	def, _ := cli.Lookup("local-antigravity", nil)
	bot := seedBot{id: "bot-agy-question", name: "Fixture Antigravity", model: def.Route() + "/default", main: true, permission: "danger-full-access"}
	h := newG2Host(t, bot)
	_, prompts := setupFreshConversationCLI(t, h, def)
	h.startChild()
	if def.Kind == cli.KindACP {
		h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
	}
	part := h.part(bot.id)
	ask := func() string {
		h.call("send", map[string]any{"sessionId": part, "text": "ask-agy-question"}, nil)
		var id string
		until(t, "the native ACP question", func() bool {
			state := h.state()
			card, ok := state.Questions[part]
			if ok {
				mustEqual(t, "native question text", card.Question, "Which result label?")
				mustEqual(t, "approval cards", len(state.Work.Approvals), 0)
				mustEqual(t, "turn waiting for the native answer", state.PartsRunning[part], true)
				id = card.ID
			}
			return ok
		})
		return id
	}
	id := ask()
	answer := func(choice string) map[string]any {
		return map[string]any{"sessionId": part, "questionId": id, "answer": map[string]any{"selected": []string{choice}}}
	}
	if r := h.try("answer-question", answer("Unknown")); r.OK || r.Error.Code != "bot/invalid" {
		t.Fatalf("unknown choice: %+v", r)
	}
	h.call("answer-question", answer("Needs review"), nil)
	h.answer(bot.id, `selected " choice: opaque "`)
	h.idle(part)
	if r := h.try("answer-question", answer("Needs review")); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("a settled question was answered again: %+v", r)
	}
	mustEqual(t, "prompts passed to Antigravity", len(prompts()), 1)

	ask()
	h.call("dismiss-question", map[string]any{"sessionId": part}, nil)
	h.answer(bot.id, "question dismissed")
	h.idle(part)

	id = ask()
	h.call("stop-chat", map[string]any{"botId": bot.id, "sessionId": part}, nil)
	until(t, "the native ACP card closes after Stop", func() bool {
		state := h.state()
		_, open := state.Questions[part]
		return !open && !state.PartsRunning[part]
	})
	if r := h.try("answer-question", answer("Verified")); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("a stopped question was answered: %+v", r)
	}
	mustEqual(t, "prompt outcomes", endKinds(h.events(part)), []string{"completed", "completed", "aborted"})
}
