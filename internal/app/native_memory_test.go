package app

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
)

func TestNativeMemoryConsentBeforeFirstGreeting(t *testing.T) {
	def, _ := cli.Lookup("local-antigravity", nil)
	h := newG2Host(t, seedBot{id: "lead", name: "Lead", main: true})
	_, prompts := setupFreshConversationCLI(t, h, def)
	h.startChild()
	var agents struct {
		Detected []struct {
			Route                string
			RequiresNativeMemory bool
		}
	}
	h.call("local-agents", nil, &agents)
	found := false
	for _, agent := range agents.Detected {
		if agent.Route == def.Route() {
			found = agent.RequiresNativeMemory
		}
	}
	if !found {
		t.Fatal("missing native memory requirement in agent picker")
	}
	model := def.Route() + "/default"
	create := map[string]any{"name": "First greeting", "model": model}
	refuse := func(endpoint string, body map[string]any) {
		t.Helper()
		before := len(h.state().Bots)
		if r := h.try(endpoint, body); r.OK || r.Error.Code != "bot/refused" {
			t.Fatalf("unexpected %s response: %+v", endpoint, r)
		}
		if len(h.state().Bots) != before {
			t.Fatal("refused creation left a Bot in the roster")
		}
	}
	refuse("create-bot", create)
	create["memoryMode"] = "godbot"
	refuse("create-bot", create)
	if len(prompts()) != 0 {
		t.Fatal("sent a greeting before consent")
	}
	greet := func(endpoint string, body map[string]any, want int) string {
		t.Helper()
		body["memoryMode"] = "auto"
		var bot struct{ ID, MemoryMode string }
		h.call(endpoint, body, &bot)
		part := h.part(bot.ID)
		until(t, "first greeting", func() bool { return len(endKinds(h.events(part))) > 0 })
		h.idle(part)
		if bot.MemoryMode != "auto" || endKinds(h.events(part))[0] != "completed" || len(prompts()) != want {
			t.Fatalf("unexpected %s greeting: %+v, ends %v, %d prompts", endpoint, bot, endKinds(h.events(part)), len(prompts()))
		}
		return bot.ID
	}
	id := greet("create-bot", create, 1)
	refuse("duplicate-bot", map[string]any{"id": id})
	refuse("duplicate-bot", map[string]any{"id": id, "model": "local-goose/default", "memoryMode": "auto"})
	greet("duplicate-bot", map[string]any{"id": id, "model": model}, 2)
}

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
