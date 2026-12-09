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
		{"config options", "--thought-levels", []string{"fake-large", "fake-small"}},
		{"legacy models", "--legacy-models", []string{"legacy-std", "legacy-fast"}},
	} {
		t.Run(tt.name, func(t *testing.T) {
			engine, err := NewEngine(definition(t, openCodeRoute), fakeLaunch(t, "fake-acp.mjs", tt.flag))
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

func TestOpenCodeModelRefs(t *testing.T) {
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
	models := openCodeModels(listed)
	if len(models) != 2 || models[0].ID != "provider/family/version:free" || models[0].Name != "Provider / Model" || models[1].Name != "provider/other" {
		t.Fatalf("models = %+v", models)
	}
}

func TestOpenCodeReturnToDefaultReplaysChat(t *testing.T) {
	promptLog := filepath.Join(t.TempDir(), "prompts.jsonl")
	h := newRunner(t, map[string]Launch{
		openCodeRoute: fakeLaunch(t, "fake-acp.mjs", "--legacy-models", "--prompt-log="+promptLog),
	}, nil)
	turn := Turn{SessionID: "bot", Route: openCodeRoute, Cwd: t.TempDir(), Model: "legacy-fast", TurnID: "first",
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
