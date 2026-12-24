package cli

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func namedContext(id, name, value string) llm.Message {
	m := msg(id, llm.RoleUser, value)
	m.Source = []byte(fmt.Sprintf(`{"kind":"runtime-context","name":%q,"form":"snapshot"}`, name))
	return m
}

func TestContextReplayAndDeltaByName(t *testing.T) {
	messages := []llm.Message{
		namedContext("1", "", "legacy1"), namedContext("2", "godbot-bot-skills", "removed"),
		namedContext("3", "godbot-memory", "old-value"), namedContext("4", "", "legacy2"),
		namedContext("5", "godbot-bot-skills", ""), namedContext("6", "godbot-memory", "current"),
		namedContext("7", "godbot-new-conversation", "fresh"), msg("8", llm.RoleUser, "question"),
	}
	for _, blocks := range [][]Input{renderReplay(t.Context(), messages, "", nil), renderDelta(t.Context(), messages, nil)} {
		got := blocks[0].Text
		if !strings.HasPrefix(got, "legacy2\ncurrent\nfresh") || !strings.HasSuffix(got, "question") || strings.Contains(got, "old-value") || strings.Contains(got, "removed") {
			t.Fatal(got)
		}
	}
}

func TestMemoryNativeReplay(t *testing.T) {
	for _, route := range []string{codexRoute, claudeRoute} {
		for _, lost := range []bool{false, true} {
			t.Run(fmt.Sprintf("%s/resume-missing=%v", route, lost), func(t *testing.T) {
				state := filepath.Join(t.TempDir(), "record")
				launch := fakeLaunch(t, "fake-codex.mjs", "--record", state)
				if route == claudeRoute {
					launch = fakeLaunch(t, "fake-claude-flaky.mjs", state, "", "gone-1")
				}
				h := newRunner(t, map[string]Launch{route: launch}, func(c *RunnerConfig) {
					c.Context = func(string, string, Kind, []llm.Message) (TurnContext, error) {
						return TurnContext{Key: "snapshot", Data: "current-memory", DisableNativeMemory: true}, nil
					}
				})
				turn := Turn{SessionID: "bot", TurnID: "t1", Route: route, Cwd: t.TempDir(), Preset: ReadOnly, Messages: []llm.Message{
					namedContext("s", "godbot-bot-skills", "skills"), namedContext("m", "godbot-memory", "obsolete"),
					namedContext("n", "godbot-new-conversation", "notice"), msg("u", llm.RoleUser, "question"),
				}}
				if lost {
					native := "missing"
					if route == claudeRoute {
						native = "gone-1"
					}
					turn.Record = Record{NativeID: native, Handed: "n", ContextKey: "snapshot"}
				}
				mustEqual(t, "turn", h.run(turn).Status, "completed")
				var got string
				if route == codexRoute {
					raw, err := os.ReadFile(state)
					must(t, err)
					for _, k := range []string{"features.memories", "memories.use_memories", "memories.generate_memories"} {
						if !strings.Contains(string(raw), `"`+k+`":false`) {
							t.Fatal("missing Codex override", k)
						}
					}
					for _, row := range strings.Split(string(raw), "\n") {
						if strings.Contains(row, "turn/start") {
							got = row
						}
					}
				} else {
					all := prompts(t, state)
					got = all[len(all)-1]
				}
				for _, k := range []string{"skills", "current-memory", "notice", "question"} {
					if strings.Count(got, k) != 1 {
						t.Fatalf("expected %q once in %q", k, got)
					}
				}
				if strings.Contains(got, "obsolete") {
					t.Fatal("stale snapshot replayed")
				}
			})
		}
	}
}

func TestMemoryReceiptAndRevocation(t *testing.T) {
	state := filepath.Join(t.TempDir(), "runs")
	data := TurnContext{Key: "before", Data: "test-note-123"}
	h := newRunner(t, map[string]Launch{claudeRoute: fakeLaunch(t, "fake-claude-flaky.mjs", state)}, func(c *RunnerConfig) {
		c.Context = func(string, string, Kind, []llm.Message) (TurnContext, error) { return data, nil }
	})
	turn := Turn{SessionID: "bot", Route: claudeRoute, Cwd: t.TempDir(), Preset: WorkspaceWrite}
	for i := 1; i <= 4; i++ {
		turn.TurnID = fmt.Sprint(i)
		turn.Messages = append(turn.Messages, msg(turn.TurnID, llm.RoleUser, "turn "+turn.TurnID))
		if i == 3 {
			data = TurnContext{Key: "after", Data: "updated-note"}
		}
		if i == 4 {
			data = TurnContext{Key: "removed"}
		}
		mustEqual(t, "status", h.run(turn).Status, "completed")
	}
	p := prompts(t, state)
	if len(p) != 4 || !strings.Contains(p[0], "test-note-123") || p[1] != "turn 2" || !strings.Contains(p[2], "updated-note") || strings.Contains(strings.Join(p[1:], " "), "test-note-123") || strings.Contains(p[3], "updated-note") {
		t.Fatalf("unexpected memory lifecycle %q", p)
	}
}

func TestMemoryStrictACPCurrentInput(t *testing.T) {
	h := newRunner(t, map[string]Launch{acpRoute: fakeLaunch(t, "fake-acp.mjs", "--agy-modes")}, func(c *RunnerConfig) {
		c.Context = func(string, string, Kind, []llm.Message) (TurnContext, error) {
			return TurnContext{Key: "policy", Data: "memory-marker"}, nil
		}
	})
	turn := Turn{SessionID: "bot", TurnID: "turn", Route: acpRoute, Model: "default", Cwd: t.TempDir(), MCP: newTeamServer(t).mcp(), Preset: ReadOnly,
		ACPProfileKey: "generation", Messages: []llm.Message{msg("old", llm.RoleUser, "old-private")},
		ACPInput: []llm.Message{msg("new", llm.RoleUser, "current")}, BeforeACPPrompt: func(context.Context, Record) error { return nil }}
	mustEqual(t, "status", h.run(turn).Status, "completed")
	got := turnText(h.recorder("bot"), "turn")
	if !strings.Contains(got, "current") || !strings.Contains(got, "memory-marker") || strings.Contains(got, "old-private") {
		t.Fatal(got)
	}
}

func TestChangingMemoryBoundaryDoesNotRepeatCommands(t *testing.T) {
	state := filepath.Join(t.TempDir(), "record")
	data := TurnContext{Policy: "private", Key: "one", Data: "note-one", Inventory: map[[32]byte]struct{}{{1}: {}}}
	h := newRunner(t, map[string]Launch{claudeRoute: fakeLaunch(t, "fake-claude-flaky.mjs", state)}, func(c *RunnerConfig) {
		c.Context = func(string, string, Kind, []llm.Message) (TurnContext, error) { return data, nil }
	})
	turn := Turn{SessionID: "owner", Route: claudeRoute, Cwd: t.TempDir(), Preset: ReadOnly}
	send := func(id, text string) string {
		turn.claimed = []llm.Message{msg(id, llm.RoleUser, text)}
		turn.Messages = append(turn.Messages, turn.claimed...)
		turn.TurnID = id
		mustEqual(t, "status", h.run(turn).Status, "completed")
		all := prompts(t, state)
		return all[len(all)-1]
	}
	send("u1", "previous-private-request")
	data.Key, data.Data = "two", "note-two"
	data.Inventory = map[[32]byte]struct{}{{1}: {}, {2}: {}}
	if text := send("u2", "delegate-once"); !strings.Contains(text, "note-two") || strings.Contains(text, "conversation so far") {
		t.Fatal("addition rebuilt the thread", text)
	}
	data = TurnContext{Policy: "shared", Key: "shared", Restricted: true}
	if text := send("u3", "receipt"); strings.Contains(text, "delegate-once") || strings.Contains(text, "previous-private-request") || !strings.Contains(text, "receipt") {
		t.Fatal("repeated a command", text)
	}
	rec := h.lastRecord("owner")
	if rec.ContextStart != "u3" {
		t.Fatal(rec.ContextStart)
	}
	if got := replayWindow(turn.Messages, rec.ContextStart, turn.claimed); len(got) != 1 || got[0].ID != "u3" {
		t.Fatal("restart dropped boundary")
	}
	if got := replayWindow(turn.Messages, "compacted-marker", turn.claimed); len(got) != 1 || got[0].ID != "u3" {
		t.Fatal("missing marker broadened access")
	}
}

func TestOwnerReplyReplayBoundary(t *testing.T) {
	receipt := msg("r", llm.RoleUser, "raw-receipt")
	receipt.Source = []byte(`{"kind":"bot","role":"reply","replyTo":"job"}`)
	question := msg("q", llm.RoleAssistant, "long-prelude"+strings.Repeat("色", replayTextCap))
	question.Source = []byte(`{"kind":"model"}`)
	question.Content = append(question.Content,
		llm.Block{Type: llm.BlockReasoning, Text: "internal"},
		llm.ToolCall("c", "message_bot", "do-not-repeat"),
		llm.Block{Type: llm.BlockFile}, llm.Block{Type: llm.BlockImage},
		llm.Block{Type: llm.BlockText, Text: "继续吗？", ConversationContext: "model-only"})
	answer := msg("a", llm.RoleUser, "继续")
	answer.Source = []byte(`{"kind":"user","ownerInput":true}`)
	snapshot := namedContext("s", "godbot-profile", "profile")
	prev := Record{ContextKey: "shared", ContextStart: receipt.ID, Handed: receipt.ID}
	turn := Turn{context: TurnContext{Key: "private", SharedKey: "shared"}, claimed: []llm.Message{snapshot, answer},
		Messages: []llm.Message{msg("u", llm.RoleUser, "delegate-once"), receipt,
			msg("p", llm.RoleAssistant, "progress"), msg("t", llm.RoleTool, "tool-output"), question, snapshot, answer}}
	start := turn.replayStart(prev)
	mustEqual(t, "persistent boundary", start, question.ID)
	window := replayWindow(turn.Messages, start, turn.claimed)
	got := renderReplay(t.Context(), window, "", func(context.Context, llm.Block) Input {
		t.Fatal("resolved a previous attachment")
		return Input{}
	})
	mustEqual(t, "text only", len(got), 1)
	want := "profile\n\nThe conversation so far (oldest first):\n\nYou: …" + strings.Repeat("色", replayTextCap-6) + "\n继续吗？\n\nUser: 继续"
	mustEqual(t, "only the visible answer tail and the new input", got[0].Text, want)

	// Missing or unrelated inputs must not make a previous reply eligible.
	for _, tc := range []struct {
		name   string
		change func(*Turn, *Record)
	}{
		{"changed policy", func(_ *Turn, r *Record) { r.ContextKey = "other" }},
		{"missing marker", func(_ *Turn, r *Record) { r.ContextStart = "compacted" }},
		{"unrelated delivery", func(_ *Turn, r *Record) { r.Handed = "earlier" }},
		{"strict ACP", func(t *Turn, _ *Record) { t.ACPProfileKey = "strict" }},
		{"non-owner", func(t *Turn, _ *Record) { t.claimed[1].Source = []byte(`{"kind":"user"}`) }},
		{"hidden request", func(t *Turn, _ *Record) { t.Messages[1].Source = []byte(`{"kind":"bot","role":"request"}`) }},
		{"nested work", func(t *Turn, _ *Record) {
			t.Messages[1].Source = []byte(`{"kind":"bot","role":"reply","work":"parent"}`)
		}},
		{"schedule", func(t *Turn, _ *Record) { t.Messages[1].Source = []byte(`{"kind":"schedule"}`) }},
		{"intervening input", func(t *Turn, _ *Record) { t.Messages[3] = msg("other", llm.RoleUser, "[Reply from Worker]") }},
		{"non-model output", func(t *Turn, _ *Record) { t.Messages[4].Source = []byte(`{"kind":"phone-result"}`) }},
	} {
		t.Run(tc.name, func(t *testing.T) {
			next, record := turn, prev
			next.claimed = slices.Clone(turn.claimed)
			next.Messages = slices.Clone(turn.Messages)
			tc.change(&next, &record)
			mustEqual(t, "new input only", next.replayStart(record), answer.ID)
		})
	}
}
