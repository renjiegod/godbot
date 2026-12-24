package app

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func TestNativeMemoryOwnerAnswerAfterBotReply(t *testing.T) {
	for _, tc := range []struct {
		answer, want    string
		restart, revoke bool
	}{
		{answer: "a", want: "Teal selected."},
		{answer: "第二个", want: "Gold selected.", restart: true},
		{answer: "after revocation", revoke: true},
	} {
		t.Run(tc.answer, func(t *testing.T) {
			def, _ := cli.Lookup("local-antigravity", nil)
			bot := seedBot{id: "bot-picker", name: "Picker", model: def.Route() + "/default", main: true}
			worker := seedBot{id: "bot-worker", name: "GodBot", model: lead.model}
			h := newG2Host(t, bot, worker)
			trace := filepath.Join(t.TempDir(), "sessions.jsonl")
			_, prompts := setupFreshConversationCLI(t, h, def, "--agy-version=1.5.30", "--agy-trace="+trace)
			// Let the initial turn finish before delivering the reply as its own turn.
			release := make(chan struct{})
			unblock := sync.OnceFunc(func() { close(release) })
			defer unblock()
			h.model.Respond(func(ctx context.Context, call fakemessages.Call) any {
				if strings.Contains(call.LastUserInput(), "hi 0") {
					select {
					case <-release:
						return "fixture-palette-receipt"
					case <-ctx.Done():
					}
				}
				return fakemessages.DefaultReply
			})
			h.startChild()
			h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "auto"}, nil)
			for scope, text := range map[string]string{"own": "private-note", "team": "team-note"} {
				h.call("memory-add", map[string]any{"botId": bot.id, "scope": scope, "text": text}, nil)
			}
			part := h.part(bot.id)
			send := func(text string, count int) {
				t.Helper()
				h.call("send", map[string]any{"sessionId": part, "text": text}, nil)
				until(t, "turn end", func() bool { return len(endKinds(h.events(part))) >= count })
				h.idle(part)
			}
			send("call-tool for a palette", 1)
			unblock()
			h.answer(bot.id, "Choose a) teal or b) gold.")
			h.idle(part)
			if tc.restart {
				h.restart()
			}
			if tc.revoke {
				h.call("memory-forget", map[string]any{"botId": bot.id, "scope": "team", "text": "team-note"}, nil)
			}
			send(tc.answer, 3)
			got := prompts()
			mustEqual(t, "prompts", len(got), 3)
			// Columns are the initial private request, the receipt and the answer.
			for marker, want := range map[string][3]bool{
				"private-note":            {true, false, true},
				"team-note":               {true, true, !tc.revoke},
				"call-tool for a palette": {true, false, false},
				"fixture-palette-receipt": {false, true, false},
			} {
				for i, prompt := range got {
					if strings.Contains(prompt, marker) != want[i] {
						t.Fatalf("wrong visibility for %q on turn %d", marker, i+1)
					}
				}
			}
			want := "The conversation so far (oldest first):\n\n"
			if !tc.revoke {
				want += "You: Choose a) teal or b) gold.\n\n"
			}
			if !strings.HasSuffix(got[2], want+"User: "+tc.answer) {
				t.Fatalf("wrong replay in fresh private session: %q", got[2])
			}
			if tc.want != "" {
				h.answer(bot.id, tc.want)
			}
			send("好", 4)
			got = prompts()
			mustEqual(t, "one prompt per input", len(got), 4)
			data, err := os.ReadFile(trace)
			if err != nil {
				t.Fatal(err)
			}
			sessions := strings.Split(strings.TrimSpace(string(data)), "\n")
			mustEqual(t, "fresh native sessions on both transitions", len(sessions), 3)
			for i, meta := range sessions {
				if strings.Contains(meta, "<delegation>") != (i == 1) || strings.Contains(meta, "private-note") || strings.Contains(meta, "team-note") {
					t.Errorf("wrong instruction scope on session %d, delegated=%t", i+1, strings.Contains(meta, "<delegation>"))
				}
			}
			if got[3] != "好" {
				t.Fatal("ordinary private follow-up unexpectedly replayed history or instructions")
			}
			mustEqual(t, "delegation only, no history lookup", len(ofType(h.events(part), session.TypeToolCall)), 1)
			mustEqual(t, "turns", endKinds(h.events(part)), []string{"completed", "completed", "completed", "completed"})
		})
	}
}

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
