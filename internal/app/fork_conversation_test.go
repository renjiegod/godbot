package app

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/session"
)

func TestOwnerConversationFork(t *testing.T) {
	for _, route := range []string{"local-codex-cli", "local-claude-code", "local-antigravity", "local-opencode"} {
		t.Run(route, func(t *testing.T) {
			def, _ := cli.Lookup(route, nil)
			bot := seedBot{id: "bot-fork", name: "CLI", model: route + "/default", main: true}
			h := newG2Host(t, bot)
			_, prompts := setupFreshConversationCLI(t, h, def)
			h.startChild()
			if def.Kind == cli.KindACP {
				h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
			}
			from := h.part(bot.id)
			h.call("send", map[string]any{"sessionId": from, "text": "ORIGINAL-GB679"}, nil)
			until(t, "source turn", func() bool { return len(endKinds(h.events(from))) == 1 })
			h.idle(from)
			var state struct{ SessionForks map[string]string }
			h.call("state", map[string]any{}, &state)
			mustEqual(t, "available engine", state.SessionForks[from], route)
			body := map[string]any{"botId": bot.id, "sessionId": "wrong", "mode": "text"}
			if h.try("bot-fork-part", body).OK {
				t.Fatal("forked a different chat")
			}
			body["sessionId"] = from
			body["mode"] = "native"
			if h.try("bot-fork-part", body).OK {
				t.Fatal("accepted unverified native fork")
			}
			mustEqual(t, "unchanged after rejection", h.part(bot.id), from)
			body["mode"] = "text"
			before := len(h.events(from))
			var result struct{ SessionID, SourceSessionID, Mode string }
			h.call("bot-fork-part", body, &result)
			if result.SessionID == "" || result.SessionID == from || result.SourceSessionID != from || result.Mode != "text" {
				t.Fatal(result)
			}
			mustEqual(t, "new foreground", h.part(bot.id), result.SessionID)
			until(t, "text copy provenance", func() bool {
				var snapshot struct{ ForkModes map[string]string }
				h.call("state", map[string]any{}, &snapshot)
				return snapshot.ForkModes[result.SessionID] == "text"
			})
			if h.try("bot-fork-part", body).OK {
				t.Fatal("stale fork repeated")
			}
			mustEqual(t, "nothing dispatched during copy", len(prompts()), 1)
			mustEqual(t, "fork turn count", len(ofType(h.events(result.SessionID), session.TypeTurnStart)), 1)
			h.call("send", map[string]any{"sessionId": result.SessionID, "text": "NEXT-GB679"}, nil)
			until(t, "fork turn", func() bool { return len(endKinds(h.events(result.SessionID))) == 2 })
			h.idle(result.SessionID)
			got := prompts()
			if len(got) != 2 || strings.Count(got[1], "ORIGINAL-GB679") != 1 || strings.Count(got[1], "NEXT-GB679") != 1 {
				t.Fatalf("missing or repeated text, %d prompts", len(got))
			}
			mustEqual(t, "original unmodified", len(h.events(from)), before)
			h.call("bot-open-part", map[string]any{"botId": bot.id, "sessionId": from}, nil)
			mustEqual(t, "reopen original", h.part(bot.id), from)
		})
	}
}

func TestNativeConversationFork(t *testing.T) {
	for _, route := range []string{"local-codex-cli", "local-antigravity", "local-opencode"} {
		t.Run(route, func(t *testing.T) {
			def, _ := cli.Lookup(route, nil)
			bot := seedBot{id: "bot-fork", name: "CLI", model: route + "/default", main: true}
			h := newG2Host(t, bot)
			args := []string{"--native-forks", "--state-file=" + t.TempDir() + "/state.json"}
			if route == "local-antigravity" {
				args = append(args, "--uuid-sessions")
			}
			_, prompts := setupFreshConversationCLI(t, h, def, args...)
			h.startChild()
			if def.Kind == cli.KindACP {
				h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
			}
			from := h.part(bot.id)
			h.call("send", map[string]any{"sessionId": from, "text": "FIRST-NATIVE"}, nil)
			until(t, "source", func() bool { return len(endKinds(h.events(from))) == 1 })
			h.idle(from)
			body := map[string]string{"botId": bot.id, "sessionId": from, "mode": "native"}
			var result struct{ SessionID string }
			h.call("bot-fork-part", body, &result)
			if result.SessionID == from || result.SessionID == "" {
				t.Fatal("missing fork")
			}
			h.call("send", map[string]any{"sessionId": result.SessionID, "text": "AFTER-NATIVE"}, nil)
			until(t, "fork ended", func() bool { return len(endKinds(h.events(result.SessionID))) == 2 })
			h.idle(result.SessionID)
			mustEqual(t, "native outcome", endKinds(h.events(result.SessionID)), []string{"completed", "completed"})
			got := prompts()
			if len(got) != 2 || strings.Contains(got[1], "FIRST-NATIVE") || strings.Count(got[1], "AFTER-NATIVE") != 1 {
				t.Fatalf("prompt replay on native branch, %d prompts", len(got))
			}
		})
	}
}
