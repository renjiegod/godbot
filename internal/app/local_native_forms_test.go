package app

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

func TestNativeFormAcrossCards(t *testing.T) {
	for _, route := range []string{"local-antigravity", cli.OpenCodeRoute} {
		t.Run(route, func(t *testing.T) {
			def, _ := cli.Lookup(route, nil)
			bot := seedBot{id: "bot-form", name: "Forms", model: route + "/default", main: true, permission: "danger-full-access"}
			h := newG2Host(t, bot)
			_, prompts := setupFreshConversationCLI(t, h, def)
			h.startChild()
			h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
			part := h.part(bot.id)
			h.call("send", map[string]any{"sessionId": part, "text": "ask-native-form"}, nil)
			wait := func(title string) string {
				var id string
				until(t, title, func() bool { c := h.state().Questions[part]; id = c.ID; return c.Question == title && id != "" })
				return id
			}
			first := wait("Select fruit")
			pick := map[string]any{"sessionId": part, "questionId": first, "answer": map[string]any{"selected": []string{"Apple", "Pear"}}}
			h.call("answer-question", pick, nil)
			next := wait("Comments")
			if first == next || h.try("answer-question", pick).OK || h.try("dismiss-question", pick).OK {
				t.Fatal("stale response accepted")
			}
			h.call("answer-question", map[string]any{"sessionId": part, "questionId": next, "answer": map[string]any{"custom": "Good"}}, nil)
			h.answer(bot.id, `form: {"action":"accept","content":{"flavors":["b","a"],"note":"Good"}}`)
			h.idle(part)
			mustEqual(t, "original prompt only", len(prompts()), 1)
		})
	}
}

func TestCodexAsyncNativeCard(t *testing.T) {
	def, _ := cli.Lookup("local-codex-cli", nil)
	bot := seedBot{id: "bot-async", name: "Async", model: def.Route() + "/default", main: true}
	h := newG2Host(t, bot)
	setupFreshConversationCLI(t, h, def)
	h.startChild()
	part := h.part(bot.id)
	h.call("send", map[string]any{"sessionId": part, "text": "native-async-card"}, nil)
	h.answer(bot.id, "Choose")
	h.idle(part)
	card := h.state().Questions[part]
	mustEqual(t, "after native turn", card.Question, "Pick a fruit")
	h.call("dismiss-question", map[string]any{"sessionId": part, "questionId": card.ID}, nil)
}

func TestNativeClaudePlanApproval(t *testing.T) {
	for _, mode := range []string{"allow", "reject", "withdraw", "too-long"} {
		t.Run(mode, func(t *testing.T) {
			def, _ := cli.Lookup("local-claude-code", nil)
			bot := seedBot{id: "bot-plan", name: "Planner", model: def.Route() + "/default", main: true, permission: "workspace-write"}
			h := newG2Host(t, bot)
			setupFreshConversationCLI(t, h, def, "--native-approvals")
			h.startChild()
			part := h.part(bot.id)
			h.call("send", map[string]any{"sessionId": part, "text": "native-claude-plan " + mode}, nil)
			if mode == "allow" || mode == "reject" {
				until(t, "plan card", func() bool { return len(h.state().Work.Approvals) == 1 })
				card := h.state().Work.Approvals[0]
				if card.Tool != "approve_agent_action" || !strings.HasSuffix(card.Detail["text"], "final step") || len(card.Detail["text"]) < 5000 {
					t.Fatalf("incomplete review: type %s, length %d", card.Tool, len(card.Detail["text"]))
				}
				answer := map[string]any{"id": card.ID, "choice": mode}
				h.call("approval-answer", answer, nil)
				if h.try("approval-answer", answer).OK {
					t.Fatal("duplicate approval accepted")
				}
			}
			until(t, "plan end", func() bool { return len(endKinds(h.events(part))) == 1 })
			h.idle(part)
			mustEqual(t, "no leftover card", len(h.state().Work.Approvals), 0)
			if mode == "withdraw" {
				return
			}
			want := "deny"
			if mode == "allow" {
				want = "allow"
			}
			var out struct{ Items []struct{ Text string } }
			h.call("chat", map[string]string{"botId": bot.id}, &out)
			for _, item := range out.Items {
				if strings.Contains(item.Text, "\"behavior\":\""+want+"\"") {
					return
				}
			}
			t.Fatalf("missing decision %s, %d items", want, len(out.Items))
		})
	}
}
