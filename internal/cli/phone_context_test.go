package cli

import (
	"encoding/json"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestPhoneOnlyMessagesNeverReachNativeReplayOrSteer(t *testing.T) {
	task := msg("task", llm.RoleUser, "open private app")
	task.Source = json.RawMessage(`{"kind":"user","principal":{"phoneTask":"opaque"}}`)
	receipt := msg("receipt", llm.RoleAssistant, "private app is open")
	receipt.Source = json.RawMessage(`{"kind":"phone-result"}`)
	followup := msg("next", llm.RoleUser, "explain phoneTask and phone-result")
	followup.Source = json.RawMessage(`{"kind":"user","principal":{"phoneTask":""}}`)
	transcript := []llm.Message{task, receipt, followup}
	view := conversationOf(transcript)
	if len(view) != 1 || view[0].ID != followup.ID {
		t.Fatal("phone history escaped into CLI or ordinary input was removed", view)
	}
	x := NewExecutor(ExecutorConfig{})
	defer x.Close(t.Context(), false)
	steer := x.inputOf(t.Context(), "bot", transcript)
	if len(steer) != 1 || steer[0].Text != messageText(followup) {
		t.Fatal("wrong native steer", steer)
	}
}

func TestPhoneDispatchContextRebuiltForResumedAndLiveTurns(t *testing.T) {
	state := filepath.Join(t.TempDir(), "runs")
	h := newRunner(t, map[string]Launch{claudeRoute: fakeLaunch(t, "fake-claude-flaky.mjs", state)}, func(cfg *RunnerConfig) {
		cfg.WorkbenchContext = func(sid string, claimed []llm.Message, tools bool) string {
			return "<context>" + claimed[0].ID + "</context>"
		}
	})
	turn := Turn{SessionID: "bot", Route: claudeRoute, Cwd: t.TempDir(), Preset: WorkspaceWrite, Instructions: "New phone rules",
		Record: Record{NativeID: "prior-session", Handed: "old", PromptHash: "old-rules"}, Messages: []llm.Message{msg("old", llm.RoleUser, "unrelated past input")}}
	for _, id := range []string{"first", "next"} {
		turn.TurnID = id
		turn.claimed = []llm.Message{msg(id, llm.RoleUser, "hello "+id)}
		turn.Messages = append(turn.Messages, turn.claimed...)
		mustEqual(t, "completed", h.run(turn).Status, "completed")
		turn.Record = h.lastRecord("bot")
		mustEqual(t, "native thread", turn.Record.NativeID, "prior-session")
	}
	got := prompts(t, state)
	if len(got) != 2 || !strings.Contains(got[0], "New phone rules") || !strings.Contains(got[0], "<context>first</context>") ||
		strings.Contains(got[0], "unrelated") || strings.Contains(got[1], "first") || !strings.Contains(got[1], "<context>next</context>") ||
		strings.Contains(got[1], "New phone rules") {
		t.Fatal("stale or missing context on native dispatch", got)
	}
}

func TestPhoneContextOnCodexSteer(t *testing.T) {
	h := newRunner(t, map[string]Launch{codexRoute: fakeLaunch(t, "fake-codex.mjs")}, func(cfg *RunnerConfig) {
		cfg.WorkbenchContext = func(sid string, claimed []llm.Message, tools bool) string {
			if len(claimed) == 0 {
				return "first"
			}
			return "context for " + claimed[0].ID
		}
	})
	must(t, h.Start(t.Context(), Turn{SessionID: "bot", TurnID: "turn", Route: codexRoute, Cwd: t.TempDir(), Messages: []llm.Message{msg("old", llm.RoleUser, "hold")}}))
	h.recorder("bot").wait(t, "accepted", is(EventAccepted, "turn"))
	must(t, h.steer(t.Context(), "bot", "turn", []Input{TextInput("revision")}, []llm.Message{msg("web", llm.RoleUser, "revision")}))
	h.recorder("bot").wait(t, "fresh context", func(e Event) bool { return e.Type == EventText && e.Text == "steered: context for web\nrevision" })
	must(t, h.Stop(t.Context(), "bot", turns.Cause{Kind: turns.CauseUser}))
}

func TestStatusEndpointNeverAcquiresPhoneActions(t *testing.T) {
	var scope string
	x := NewExecutor(ExecutorConfig{
		PhoneScope: func(string) string { return scope },
		Tools: fixtureTools{
			agent.ToolFunc{Schema: llm.ToolSchema{Name: "phone_status"}},
			agent.ToolFunc{Schema: llm.ToolSchema{Name: "phone_open"}},
		},
	})
	defer x.Close(t.Context(), false)
	endpoint := func(scope string) string {
		return (Binding{Route: codexRoute, Cwd: t.TempDir(), phoneScope: scope}).teamToolScope()
	}
	old, readonly := endpoint("old"), endpoint(phoneStatusScope)
	for _, grant := range []string{"", "old", "new"} {
		scope = grant
		if tools := x.teamTools("sid", readonly); len(tools) != 1 || tools[0].Name != "phone_status" {
			t.Fatal("status-only endpoint changed with the grant", tools)
		}
		if tools := x.teamTools("sid", ""); len(tools) != 0 {
			t.Fatal("unscoped endpoint saw phone tools")
		}
		tools := x.teamTools("sid", old)
		if grant == "old" && len(tools) != 2 || grant != "old" && len(tools) != 0 {
			t.Fatal("stale endpoint authorization", grant, tools)
		}
	}
}
