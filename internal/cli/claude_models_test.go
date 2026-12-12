package cli

import (
	"slices"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestClaudeListModels(t *testing.T) {
	engine, err := NewEngine(definition(t, claudeRoute), fakeLaunch(t, "fake-claude.mjs", "--catalog-default"))
	must(t, err)
	models, err := engine.ListModels(t.Context(), t.TempDir())
	must(t, err)
	if len(models) != 3 || models[0].ID != "default" || models[1].ID != "sonnet" || models[2].ID != "unreasoned" {
		t.Fatalf("Claude model choices = %+v", models)
	}
	for _, model := range models[:2] {
		if model.DefaultEffort != "high" || len(model.Efforts) != 3 || model.Efforts[2].ID != "max" {
			t.Fatalf("Claude %s efforts = %+v (default %q)", model.ID, model.Efforts, model.DefaultEffort)
		}
		var options []string
		for _, option := range model.Options {
			options = append(options, option.ID)
		}
		if !slices.Equal(options, []string{SpeedOption, claudeThinkingOption, claudeUltracodeOption}) {
			t.Fatalf("Claude %s options = %v", model.ID, options)
		}
	}
	if basic := models[2]; len(basic.Efforts) != 0 || len(basic.Options) != 0 {
		t.Fatalf("non-reasoning model acquired options: %+v", basic)
	}
	mustEqual(t, "live sessions", engine.Sessions(), 0)
}

func TestRunnerAppliesClaudeModelOptions(t *testing.T) {
	h := newRunner(t, map[string]Launch{claudeRoute: fakeLaunch(t, "fake-claude.mjs")}, nil)
	turn := Turn{SessionID: "claude", TurnID: "t1", Route: claudeRoute, Model: "sonnet", Effort: "max", Cwd: t.TempDir(),
		Options:  map[string]any{SpeedOption: true, claudeUltracodeOption: true, claudeThinkingOption: false},
		Messages: []llm.Message{msg("m1", llm.RoleUser, "first")}}
	h.run(turn)
	s := h.session("claude")
	cs, _ := nativeOf[*claudeSession](s)
	settings, err := cs.readSettings(t.Context())
	must(t, err)
	if settings.Applied.Effort != "max" || !settings.Effective.FastMode || !settings.Applied.UltracodeRequested ||
		settings.Effective.AlwaysThinkingEnabled == nil || *settings.Effective.AlwaysThinkingEnabled {
		t.Fatalf("Claude settings after selecting options = %+v", settings)
	}

	turn.TurnID, turn.Effort, turn.Options = "t2", "", map[string]any{claudeThinkingOption: false}
	turn.Messages = append(turn.Messages, msg("a1", llm.RoleAssistant, "ok"), msg("m2", llm.RoleUser, "second"))
	h.run(turn)
	after := h.session("claude")
	if after == s || after.NativeID() == "" || after.NativeID() != s.NativeID() {
		t.Fatal("clearing effort must reopen the same native conversation with its native settings")
	}
	cs, _ = nativeOf[*claudeSession](after)
	settings, err = cs.readSettings(t.Context())
	must(t, err)
	if settings.Applied.Effort != "high" || settings.Effective.FastMode || settings.Applied.UltracodeRequested ||
		settings.Effective.AlwaysThinkingEnabled == nil || *settings.Effective.AlwaysThinkingEnabled {
		t.Fatalf("Claude settings after clearing options = %+v", settings)
	}

	turn.TurnID, turn.Options = "t3", nil
	turn.Messages = append(turn.Messages, msg("a2", llm.RoleAssistant, "ok"), msg("m3", llm.RoleUser, "third"))
	h.run(turn)
	s = h.session("claude")
	if s == after || s.NativeID() == "" || s.NativeID() != after.NativeID() {
		t.Fatal("clearing thinking must reopen the same native conversation")
	}

	turn.TurnID, turn.Model, turn.Effort = "t4", "unreasoned", "max"
	turn.Messages = append(turn.Messages, msg("a3", llm.RoleAssistant, "ok"), msg("m4", llm.RoleUser, "fourth"))
	if failure := Classify(h.Start(t.Context(), turn), ""); failure == nil || failure.Code != CodeModel {
		t.Fatalf("incompatible Claude effort was not refused: %v", failure)
	}
	mustEqual(t, "last input delivered to the CLI", h.lastRecord("claude").Handed, "m3")
}
