package app

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

// Exercise the two non-Codex protocols on a fixed route. The Web E2E
// NEW-SESSION-HANDOFF covers Codex's structured overflow and a failed retry.
func TestFixedAgentManagesNativeContext(t *testing.T) {
	for _, route := range []string{"local-claude-code", "local-antigravity"} {
		t.Run(route, func(t *testing.T) {
			def, ok := cli.Lookup(route, nil)
			if !ok {
				t.Fatal("missing CLI definition")
			}
			bot := seedBot{id: "bot-context", name: "Context", model: route + "/default", main: true}
			h := newG2Host(t, bot)
			_, prompts := setupFreshConversationCLI(t, h, def)
			h.startChild()
			h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
			part := h.part(bot.id)
			high := "grow:240000" // ACP fixture window: 262,000, initial usage: 14,000.
			if def.Kind == cli.KindClaude {
				high = "grow:490000 COMPACT"
			}
			for i, text := range []string{high, "Same conversation"} {
				if r := h.prompt(part, "queue", text); !r.OK {
					t.Fatalf("send: %+v", r.Error)
				}
				until(t, "the native reply", func() bool { return len(endKinds(h.events(part))) > i })
				h.idle(part)
			}
			mustEqual(t, "conversation", h.part(bot.id), part)
			mustEqual(t, "outcomes", endKinds(h.events(part)), []string{"completed", "completed"})
			mustEqual(t, "only user prompts", len(prompts()), 2)
			if def.Kind != cli.KindClaude {
				return
			}
			// Claude reports a terminal overflow as a failed result with text.
			if r := h.prompt(part, "queue", "GODBOT-NATIVE-OVERFLOW"); !r.OK {
				t.Fatalf("send: %+v", r.Error)
			}
			until(t, "Claude resumes after overflow", func() bool {
				next := h.part(bot.id)
				return next != part && len(endKinds(h.events(next))) > 0
			})
			mustEqual(t, "recovery", endKinds(h.events(h.part(bot.id))), []string{"completed"})
			got := prompts()
			if len(got) != 4 || !strings.Contains(got[3], "[Handoff · part 2]") || !strings.Contains(got[3], "GODBOT-NATIVE-OVERFLOW") {
				t.Fatalf("expected a single handoff carrying the failed request, got %d prompts", len(got))
			}
		})
	}
}
