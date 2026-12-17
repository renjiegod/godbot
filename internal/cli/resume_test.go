package cli

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestDoNotReplaceValidNativeSessions(t *testing.T) {
	for route, file := range map[string]string{codexRoute: "fake-codex.mjs", OpenCodeRoute: "fake-acp.mjs", antigravityRoute: "fake-acp.mjs"} {
		for _, id := range []string{"temporarily-busy", "wrong-thread"} {
			t.Run(route+"/"+id, func(t *testing.T) {
				target := filepath.Join(t.TempDir(), "record")
				l := fakeLaunch(t, file, "--record", target, "--prompt-log="+target)
				s, err := Open(t.Context(), definition(t, route), l, OpenOptions{Cwd: t.TempDir(), ResumeID: id}, nil)
				if err == nil {
					s.ForceClose(t.Context())
					t.Fatal("saved binding replaced")
				}
				body, _ := os.ReadFile(target)
				if strings.Contains(string(body), "thread/start") {
					t.Fatal("new conversation created")
				}
			})
		}
	}
	s, r := open(t, claudeRoute, fakeLaunch(t, "fake-claude-flaky.mjs", filepath.Join(t.TempDir(), "count")), OpenOptions{ResumeID: "temporarily-busy"})
	start(t, s, "t", "resume")
	r.wait(t, "failed resume", is(EventDone, "t"))
	if s.native.(*claudeSession).resumeLost() {
		t.Fatal("busy conversation marked missing")
	}
}

func TestResumeClassification(t *testing.T) {
	for _, tc := range []struct {
		text    string
		missing bool
	}{
		{"session not found", true}, {"thread missing", true}, {"no rollout found for thread abc", true},
		{"unknown session option", false}, {"unknown thread: gone", true}, {"directory not found", false}, {"unknown model", false}, {"authentication required", false}, {"temporarily busy", false},
	} {
		rpc := &RPCError{Code: -32603, Message: tc.text}
		mustEqual(t, "replacement allowed: "+tc.text, nativeSessionGone(rpc), tc.missing)
		mustEqual(t, "lost response", nativeSessionGone(deliveryUnknown{rpc}), false)
	}
	if nativeSessionGone(errors.New("unknown session")) {
		t.Fatal("plain transport error treated as native refusal")
	}
}

func TestACPDegradedDirectChatAndRequiredTools(t *testing.T) {
	path := filepath.Join(t.TempDir(), "prompts")
	l := fakeLaunch(t, "fake-acp.mjs", "--reject-mcp", "--prompt-log="+path)
	h := newRunner(t, map[string]Launch{OpenCodeRoute: l}, nil)
	turn := Turn{Route: OpenCodeRoute, TurnID: "chat", SessionID: "a", Cwd: t.TempDir(), Messages: []llm.Message{msg("m", llm.RoleUser, "hello")}, MCP: &MCP{URL: "http://127.0.0.1:1", Token: "fixture", StdioCommand: []string{"test-bridge"}}}
	mustEqual(t, "direct", h.run(turn).Status, "completed")
	if _, ok := h.recorder("a").find(func(e Event) bool {
		return e.Type == EventTool && e.Tool.Name == "Godbot" && strings.Contains(e.Tool.Title, "unavailable")
	}); !ok {
		t.Fatal("no tool warning")
	}
	turn.TurnID = "task"
	turn.RequireTeamTools = true
	turn.Messages = append(turn.Messages, msg("m2", llm.RoleUser, "must not be sent"))
	if err := h.Start(context.Background(), turn); err == nil {
		t.Fatal("task ran without team tools")
	}
	b, err := os.ReadFile(path)
	must(t, err)
	mustEqual(t, "only direct message sent", strings.Count(string(b), "\n"), 1)
}
