package cli

import (
	"errors"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestCursorReadsAndAppliesNativeModelControls(t *testing.T) {
	cwd, profile := t.TempDir(), t.TempDir()
	log := filepath.Join(profile, "prompts.jsonl")
	launch := fakeLaunch(t, "fake-acp.mjs", "--cursor-catalog", "--prompt-log="+log)
	launch.Env = map[string]string{"CURSOR_CONFIG_DIR": profile, "CURSOR_DATA_DIR": filepath.Join(profile, "data")}
	e, err := NewEngine(definition(t, CursorRoute), launch)
	must(t, err)
	models, err := e.ListModels(t.Context(), cwd)
	must(t, err)
	if _, err := os.Stat(log); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("the catalog sent a prompt: %v", err)
	}
	if _, err := os.Stat(filepath.Join(profile, "acp-sessions")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("the catalog opened a session in the regular Cursor profile: %v", err)
	}
	const modelID = "fixture/team/alternate:fast"
	index := slices.IndexFunc(models, func(model Model) bool { return model.ID == modelID })
	if index < 0 {
		t.Fatalf("missing Cursor model: %+v", models)
	}
	model := models[index]
	picks := NativeOptions(model.Options, map[string]any{"fast": "true"})
	if model.DefaultEffort != "medium" || picks["fast"] != "true" {
		t.Fatalf("Cursor controls = %+v; native fast setting = %+v", model, picks)
	}
	h := newRunner(t, map[string]Launch{CursorRoute: launch}, nil)
	turn := Turn{
		SessionID: "cursor", TurnID: "first", Route: CursorRoute, Cwd: cwd, Model: modelID,
		Effort: "research_mode", Options: picks, Preset: WorkspaceWrite,
		Messages: []llm.Message{msg("user", llm.RoleUser, "show-state")},
	}
	mustEqual(t, "completed turn", h.run(turn).Status, "completed")
	if got := turnText(h.recorder("cursor"), "first"); !strings.Contains(got, "effort: research_mode; model: fixture/team/alternate:fast; fast: true") {
		t.Fatalf("native Cursor settings = %q", got)
	}
	turn.SessionID, turn.TurnID, turn.Model = "cursor-legacy", "legacy", modelID+"[fast=true,effort=research_mode]"
	turn.Effort, turn.Options = "", nil
	mustEqual(t, "completed legacy turn", h.run(turn).Status, "completed")
	if got := turnText(h.recorder("cursor-legacy"), "legacy"); !strings.Contains(got, "effort: research_mode; model: fixture/team/alternate:fast; fast: true") {
		t.Fatalf("native Cursor legacy settings = %q", got)
	}
}
