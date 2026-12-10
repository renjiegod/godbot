package cli

import (
	"errors"
	"os"
	"path/filepath"
	"slices"
	"testing"
)

func TestGeminiListModels(t *testing.T) {
	type choice struct{ id, name string }
	for _, tt := range []struct {
		name string
		flag string
		want []choice
	}{
		{
			name: "config options",
			flag: "--thought-levels",
			want: []choice{{"fake-large", "Fake Large"}, {"fake-small", "Fake Small"}},
		},
		{
			name: "legacy models",
			flag: "--legacy-models",
			want: []choice{{"legacy-std", "Legacy Standard"}, {"legacy-fast", "Legacy Fast"}},
		},
	} {
		t.Run(tt.name, func(t *testing.T) {
			dir := t.TempDir()
			promptLog := filepath.Join(dir, "prompts.jsonl")
			launch := fakeLaunch(t, "fake-acp.mjs", tt.flag, "--prompt-log="+promptLog)
			engine, err := NewEngine(definition(t, "local-gemini-cli"), launch)
			must(t, err)
			models, err := engine.ListModels(t.Context(), dir)
			must(t, err)
			var choices []choice
			for _, model := range models {
				choices = append(choices, choice{model.ID, model.Name})
			}
			if !slices.Equal(choices, tt.want) {
				t.Fatalf("Gemini model choices = %+v, want %+v", choices, tt.want)
			}
			if _, err := os.Stat(promptLog); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("Gemini catalog probe wrote a prompt log or could not check it: %v", err)
			}
		})
	}
}
