package cli

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestOpenCodeListModels(t *testing.T) {
	for _, tt := range []struct {
		name, flag string
		want       []string
	}{
		{"config options", "--thought-levels", []string{"default", "fake-large", "fake-small"}},
		{"legacy models", "--legacy-models", []string{"legacy-std", "legacy-fast"}},
	} {
		t.Run(tt.name, func(t *testing.T) {
			engine, err := NewEngine(definition(t, OpenCodeRoute), fakeLaunch(t, "fake-acp.mjs", tt.flag))
			must(t, err)
			models, err := engine.ListModels(context.Background(), t.TempDir())
			must(t, err)
			var ids []string
			for _, model := range models {
				ids = append(ids, model.ID)
			}
			if !slices.Equal(ids, tt.want) {
				t.Fatalf("IDs = %v, want %v", ids, tt.want)
			}
		})
	}
}

func TestACPModelRefs(t *testing.T) {
	var listed acpSessionInfo
	must(t, json.Unmarshal([]byte(`{
		"configOptions": [{"id":"llm","category":"model","options":[
			{"value":"provider/family/version:free","name":"Provider / Model"},
			{"value":"provider/family/version:free"},
			{"value":"default"},
			{"name":"Missing ID"},
			{"value":"provider/other"}
		]}]
	}`), &listed))
	models := acpModels(listed)
	if len(models) != 2 || models[0].ID != "provider/family/version:free" || models[0].Name != "Provider / Model" || models[1].Name != "provider/other" {
		t.Fatalf("models = %+v", models)
	}
}

func TestOpenCodeListModelEfforts(t *testing.T) {
	engine, err := NewEngine(definition(t, OpenCodeRoute), fakeLaunch(t, "fake-acp.mjs", "--opencode-efforts"))
	must(t, err)
	models, err := engine.ListModels(context.Background(), t.TempDir())
	must(t, err)

	want := map[string][]string{
		"default":                     {"low", "high"},
		"fixture/team/default":        {"low", "high"},
		"fixture/team/alternate:fast": {"medium", "research_mode"},
		"fixture/plain":               {},
	}
	if len(models) != len(want) {
		t.Fatalf("model count = %d, want %d", len(models), len(want))
	}
	for _, model := range models {
		var ids []string
		for _, effort := range model.Efforts {
			ids = append(ids, effort.ID)
		}
		if expected, ok := want[model.ID]; !ok || !slices.Equal(ids, expected) {
			t.Errorf("%s efforts = %v, want %v", model.ID, ids, expected)
		}
		delete(want, model.ID)
	}
}

func TestOpenCodeEffortAcrossTurnsAndRestart(t *testing.T) {
	dir := t.TempDir()
	promptLog := filepath.Join(dir, "prompts.jsonl")
	launches := map[string]Launch{
		OpenCodeRoute: fakeLaunch(t, "fake-acp.mjs", "--opencode-efforts",
			"--state-file="+filepath.Join(dir, "sessions.json"), "--prompt-log="+promptLog),
	}
	h := newRunner(t, launches, nil)
	turn := Turn{SessionID: "bot", Route: OpenCodeRoute, Cwd: t.TempDir(), Model: "fixture/team/alternate:fast"}
	run := func(id, effort, expected string) Record {
		t.Helper()
		turn.TurnID, turn.Effort = id, effort
		turn.Messages = append(turn.Messages, msg(id, llm.RoleUser, "show-state "+id))
		mustEqual(t, "status", h.run(turn).Status, "completed")
		reply := turnText(h.recorder(turn.SessionID), id)
		if !strings.Contains(reply, "effort: "+expected+"; model: "+turn.Model) {
			t.Fatalf("%s response = %q, want effort %q and model %q", id, reply, expected, turn.Model)
		}
		record := h.lastRecord(turn.SessionID)
		mustEqual(t, "saved effort", record.Effort, effort)
		return record
	}

	first := run("first", "research_mode", "research_mode")
	second := run("second", "medium", "medium")
	mustEqual(t, "same live session", second.NativeID, first.NativeID)
	h.Shutdown(context.Background(), false)
	h = newRunner(t, launches, nil)
	turn.Record = second
	resumed := run("resumed", "research_mode", "research_mode")
	mustEqual(t, "same resumed session", resumed.NativeID, first.NativeID)

	invalid := turn
	invalid.TurnID, invalid.Effort = "invalid", "high"
	invalid.Messages = append(slices.Clone(turn.Messages), msg("invalid", llm.RoleUser, "do not send unsupported effort"))
	err := h.Start(context.Background(), invalid)
	if err == nil || !strings.Contains(err.Error(), "high") {
		t.Fatalf("unsupported effort error = %v", err)
	}
	mustEqual(t, "record after refusal", h.lastRecord(turn.SessionID).Handed, resumed.Handed)

	h.Shutdown(context.Background(), false)
	h = newRunner(t, launches, nil)
	turn.Record = resumed
	reset := run("reset", "", "medium")
	if reset.NativeID == "" || reset.NativeID == resumed.NativeID {
		t.Fatalf("reset session = %q, prior = %q", reset.NativeID, resumed.NativeID)
	}
	raw, err := os.ReadFile(promptLog)
	must(t, err)
	lines := strings.Split(strings.TrimSpace(string(raw)), "\n")
	if len(lines) != 4 {
		t.Fatalf("expected four dispatched prompts, got %s", raw)
	}
	if !strings.Contains(lines[3], "show-state first") || !strings.Contains(lines[3], "show-state resumed") {
		t.Fatalf("prior turns were not replayed: %s", lines[3])
	}
}

func TestOpenCodeReturnToDefaultReplaysChat(t *testing.T) {
	promptLog := filepath.Join(t.TempDir(), "prompts.jsonl")
	h := newRunner(t, map[string]Launch{
		OpenCodeRoute: fakeLaunch(t, "fake-acp.mjs", "--legacy-models", "--prompt-log="+promptLog),
	}, nil)
	turn := Turn{SessionID: "bot", Route: OpenCodeRoute, Cwd: t.TempDir(), Model: "legacy-fast", TurnID: "first",
		Messages: []llm.Message{msg("m1", llm.RoleUser, "show-state from the first turn")}}
	mustEqual(t, "status", h.run(turn).Status, "completed")
	recorder := h.recorder(turn.SessionID)
	if text := turnText(recorder, turn.TurnID); !strings.Contains(text, "model: legacy-fast") {
		t.Fatalf("selected model response = %q", text)
	}
	previous := h.lastRecord(turn.SessionID)
	turn.Model = "default"
	turn.TurnID = "second"
	turn.Messages = append(turn.Messages, msg("m2", llm.RoleUser, "show-state"))
	mustEqual(t, "status", h.run(turn).Status, "completed")
	if text := turnText(recorder, turn.TurnID); !strings.Contains(text, "model: legacy-std") {
		t.Fatalf("default model response = %q", text)
	}
	current := h.lastRecord(turn.SessionID)
	if current.NativeID == previous.NativeID || current.Handed != "m2" {
		t.Fatalf("fresh session = %+v, previous = %+v", current, previous)
	}
	raw, err := os.ReadFile(promptLog)
	must(t, err)
	lines := strings.Split(strings.TrimSpace(string(raw)), "\n")
	if len(lines) != 2 || !strings.Contains(lines[1], "show-state from the first turn") {
		t.Fatalf("prior turn was not replayed: %s", raw)
	}
}
