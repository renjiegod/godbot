package cli

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestACPListModels(t *testing.T) {
	type choice struct{ id, name string }
	for _, tt := range []struct {
		name  string
		route string
		flag  string
		want  []choice
	}{
		{
			name:  "Gemini config options",
			route: "local-gemini-cli",
			flag:  "--thought-levels",
			want:  []choice{{"default", "CLI default"}, {"fake-large", "Fake Large"}, {"fake-small", "Fake Small"}},
		},
		{
			name:  "Gemini legacy models",
			route: "local-gemini-cli",
			flag:  "--legacy-models",
			want:  []choice{{"legacy-std", "Legacy Standard"}, {"legacy-fast", "Legacy Fast"}},
		},
		{
			name:  "Antigravity models",
			route: "local-antigravity",
			flag:  "--legacy-models",
			want:  []choice{{"legacy-std", "Legacy Standard"}, {"legacy-fast", "Legacy Fast"}},
		},
		{
			name:  "Cursor models",
			route: "local-cursor-cli",
			flag:  "--legacy-models",
			want:  []choice{{"legacy-std", "Legacy Standard"}, {"legacy-fast", "Legacy Fast"}},
		},
	} {
		t.Run(tt.name, func(t *testing.T) {
			dir := t.TempDir()
			promptLog := filepath.Join(dir, "prompts.jsonl")
			launch := fakeLaunch(t, "fake-acp.mjs", tt.flag, "--prompt-log="+promptLog)
			engine, err := NewEngine(definition(t, tt.route), launch)
			must(t, err)
			models, err := engine.ListModels(t.Context(), dir)
			must(t, err)
			var choices []choice
			for _, model := range models {
				choices = append(choices, choice{model.ID, model.Name})
			}
			if !slices.Equal(choices, tt.want) {
				t.Fatalf("model choices = %+v, want %+v", choices, tt.want)
			}
			if _, err := os.Stat(promptLog); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("catalog probe wrote a prompt log or could not check it: %v", err)
			}
		})
	}
}

func TestACPDiscoveredModelSettingsAppliedBeforePrompt(t *testing.T) {
	route := "local-devin-cli"
	dir := t.TempDir()
	log := filepath.Join(dir, "prompts.jsonl")
	launch := fakeLaunch(t, "fake-acp.mjs", "--opencode-efforts", "--model-controls", "--prompt-log="+log)
	engine, err := NewEngine(definition(t, route), launch)
	must(t, err)
	models, err := engine.ListModels(t.Context(), dir)
	must(t, err)
	model := models[0]
	if model.ID != "default" || model.DefaultEffort != "low" ||
		!slices.ContainsFunc(model.Efforts, func(effort Effort) bool { return effort.ID == "high" }) ||
		len(model.Options) != 2 || model.Options[0].ID != "fast" || model.Options[0].DefaultValue != false ||
		model.Options[1].ID != "detail" || model.Options[1].DefaultValue != "expanded" {
		t.Fatalf("default model settings = %+v", model)
	}
	options := NativeOptions(model.Options, map[string]any{"fast": true, "detail": acpEmptyValue})
	h := newRunner(t, map[string]Launch{route: launch}, nil)
	turn := Turn{
		SessionID: "bot", TurnID: "first", Route: route, Cwd: dir, Model: "default", Effort: "high", Options: options,
		Messages: []llm.Message{msg("m1", llm.RoleUser, "show-state")},
	}
	mustEqual(t, "completed turn", h.run(turn).Status, "completed")
	if reply := turnText(h.recorder("bot"), "first"); !strings.Contains(reply, `effort: high; model: fixture/team/default; fast: true; detail: ""`) {
		t.Fatalf("configured turn = %q", reply)
	}

	turn.TurnID = "refused"
	turn.Messages = append(turn.Messages, msg("m2", llm.RoleUser, "show-state after refused mode option"))
	turn.Options = map[string]any{"mode": "bypass"}
	if err := h.Start(t.Context(), turn); err == nil {
		t.Fatal("ACP model settings accepted the protected session mode")
	}
	raw, err := os.ReadFile(log)
	must(t, err)
	if strings.Contains(string(raw), "refused mode option") {
		t.Fatal("a refused option still sent the input to the agent")
	}
}

func TestAntigravityAdvertisedVariantEfforts(t *testing.T) {
	var listed acpSessionInfo
	must(t, json.Unmarshal([]byte(`{
	  "sessionId":"test",
	  "configOptions":[
	    {"id":"model","type":"select","category":"model","currentValue":"example-neon","options":[
	      {"group":"examples","name":"Examples","options":[
	        {"value":"example-neon","name":"Neon"},
	        {"value":"example-carbon","name":"Carbon"},
	        {"value":"example-orchestrator","name":"Orchestrator"}
	      ]}
	    ]},
	    {"id":"reasoning","type":"select","category":"thought_level","currentValue":"xhigh","options":[
	      {"value":"high","name":"High"},{"value":"xhigh","name":"Extra High"}
	    ]}
	  ],
	  "models":{"currentModelId":"example-neon-xhigh","availableModels":[
	    {"modelId":"example-neon-high"},{"modelId":"example-neon-xhigh"},
	    {"modelId":"example-carbon-low"},{"modelId":"example-carbon-high"},{"modelId":"example-carbon-high"},
	    {"modelId":"example-orchestrator"}
	  ]}
	}`), &listed))
	models := acpModels(listed)
	applyACPModelCatalogSettings(listed, models)
	applyAntigravityVariantEfforts(listed, models)
	if len(models) != 3 || models[0].ID != "example-neon" || models[0].DefaultEffort != "xhigh" || len(models[0].Efforts) != 2 ||
		models[1].ID != "example-carbon" || len(models[1].Efforts) != 2 || models[1].Efforts[0].ID != "low" || models[1].Efforts[1].ID != "high" ||
		models[2].ID != "example-orchestrator" || len(models[2].Efforts) != 0 {
		t.Fatalf("model-specific efforts = %+v", models)
	}
}

func TestACPWaitsForKiroModelAndEffortNotification(t *testing.T) {
	route := "local-kiro-cli"
	cwd := t.TempDir()
	launch := fakeLaunch(t, "fake-acp.mjs", "--opencode-efforts", "--model-controls", "--kiro-model-controls")
	engine, err := NewEngine(definition(t, route), launch)
	must(t, err)
	models, err := engine.ListModels(t.Context(), cwd)
	must(t, err)
	if len(models) < 2 || models[0].DefaultEffort != "low" {
		t.Fatalf("Kiro's effortLevel was not listed for its default model: %+v", models)
	}

	h := newRunner(t, map[string]Launch{route: launch}, nil)
	turn := Turn{
		SessionID: "kiro", TurnID: "first", Route: route, Cwd: cwd,
		Model: "fixture/team/alternate:fast", Effort: "research_mode", Options: map[string]any{"fast": true},
		Messages: []llm.Message{msg("m1", llm.RoleUser, "show-state")},
	}
	mustEqual(t, "completed turn", h.run(turn).Status, "completed")
	if reply := turnText(h.recorder("kiro"), "first"); !strings.Contains(reply, "effort: research_mode; model: fixture/team/alternate:fast; fast: true") {
		t.Fatalf("configured turn = %q", reply)
	}
}
