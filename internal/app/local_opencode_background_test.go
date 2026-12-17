package app

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

func TestOpenCodeBackgroundReply(t *testing.T) {
	def, _ := cli.Lookup(cli.OpenCodeRoute, nil)
	bot := seedBot{id: "bot-opencode-background", name: "Fixture OpenCode", model: def.Route() + "/default", main: true}
	other := seedBot{id: "bot-opencode-other", name: "Other OpenCode", model: bot.model}
	h := newG2Host(t, bot, other)
	_, prompts := setupFreshConversationCLI(t, h, def)
	gate := filepath.Join(t.TempDir(), "native-reply")
	h.env = append(h.env, "FAKE_OPENCODE_BACKGROUND="+gate)
	h.startChild()
	if def.Kind == cli.KindACP {
		h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
	}
	part := h.part(bot.id)
	h.call("send", map[string]any{"sessionId": part, "text": "opencode background fixture"}, nil)
	h.answer(bot.id, "OpenCode foreground finished")
	h.idle(part)
	until(t, "OpenCode reports that the background message is still incomplete", func() bool {
		_, err := os.Stat(gate + ".checked")
		return err == nil
	})
	mustEqual(t, "only the foreground turn is recorded", endKinds(h.events(part)), []string{"completed"})
	if err := os.WriteFile(gate+".release", nil, 0o600); err != nil {
		t.Fatal(err)
	}
	h.answer(bot.id, "OpenCode background finished")
	h.idle(part)
	mustEqual(t, "turn outcomes", endKinds(h.events(part)), []string{"completed", "completed"})
	mustEqual(t, "only one native prompt", len(prompts()), 1)

	h.call("send", map[string]any{"sessionId": part, "text": "opencode fixture follow-up"}, nil)
	h.answer(bot.id, "OpenCode follow-up finished")
	h.idle(part)
	mustEqual(t, "turn outcomes after follow-up", endKinds(h.events(part)), []string{"completed", "completed", "completed"})
	mustEqual(t, "native prompt count after follow-up", len(prompts()), 2)

	count := 0
	for _, item := range h.chat(bot.id, nil) {
		if item.Kind == "bot" && item.Text == "OpenCode background finished" {
			count++
		}
		if item.Text == "Unbound session reply" {
			t.Fatal("an unbound native session wrote to the test conversation")
		}
	}
	mustEqual(t, "background reply count", count, 1)
	for _, item := range h.chat(other.id, nil) {
		if item.Kind == "bot" {
			t.Fatalf("another Bot received a reply: %+v", item)
		}
	}
}
