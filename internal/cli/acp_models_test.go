package cli

import (
	"errors"
	"os"
	"path/filepath"
	"slices"
	"testing"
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
			want:  []choice{{"fake-large", "Fake Large"}, {"fake-small", "Fake Small"}},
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
