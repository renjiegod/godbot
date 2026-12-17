package app

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

func TestNativeMemoryRefusalNeverReplays(t *testing.T) {
	def, _ := cli.Lookup("local-antigravity", nil)
	bot := seedBot{id: "bot-opt", name: "Local agent", model: def.Route() + "/default", main: true}
	h := newG2Host(t, bot)
	_, prompts := setupFreshConversationCLI(t, h, def)
	h.startChild()
	part := h.part(bot.id)
	send := func(text string, count int) {
		h.call("send", map[string]any{"sessionId": part, "text": text}, nil)
		until(t, "turn end", func() bool { return len(endKinds(h.events(part))) == count })
		h.idle(part)
	}
	send("blocked-first-input", 1)
	if len(prompts()) != 0 || endKinds(h.events(part))[0] == "completed" {
		t.Fatal("default leaked input to adapter")
	}
	h.restart()
	h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
	send("allowed-second-input", 2)
	sent := prompts()
	if len(sent) != 1 || !strings.Contains(sent[0], "allowed-second-input") || strings.Contains(sent[0], "blocked-first-input") {
		t.Fatalf("after opt-in, sent=%d, previous input visible=%t", len(sent), len(sent) > 0 && strings.Contains(sent[0], "blocked-first-input"))
	}
	h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "godbot"}, nil)
	send("blocked-third-input", 3)
	if len(prompts()) != 1 {
		t.Fatal("blocked request reached the previous native session")
	}
	h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
	send("allowed-fourth-input", 4)
	sent = prompts()
	if len(sent) != 2 || !strings.Contains(sent[1], "allowed-fourth-input") || strings.Contains(sent[1], "blocked-") {
		t.Fatal("a blocked turn leaked into a live session")
	}
}
