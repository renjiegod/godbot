package cli

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
)

func TestPhoneDecisionRejectsUnsafeBinding(t *testing.T) {
	for _, b := range []Binding{
		{Route: "local-dsh"},
		{Route: codexRoute, Refuse: &llm.Failure{}},
		{Route: codexRoute, Sandbox: &sandbox.Target{}},
		{Route: claudeRoute, StrictACP: true},
		{Route: codexRoute, Record: Record{SandboxBinding: &sandbox.Binding{}}},
	} {
		x := NewExecutor(ExecutorConfig{
			Bind:   func(context.Context, string) (Binding, bool) { return b, true },
			Runner: RunnerConfig{LaunchFor: func(string, *Account) Launch { t.Fatal("attempted unsafe launch"); return Launch{} }},
		})
		if _, err := x.PhoneDecision(t.Context(), "s", "system", "screen"); !errors.Is(err, errPhoneDecision) {
			t.Fatal(b.Route, err)
		}
		x.Close(t.Context(), false)
	}
}

// Exercise the real app-server handshake and stream-json transport. The
// marker records receipt of the synthetic screen, not just the final answer.
func TestPhoneDecisionIsolatedDispatch(t *testing.T) {
	bin := nodePath(t)
	script, err := filepath.Abs(filepath.Join("testdata", "phone-decision.mjs"))
	must(t, err)
	for _, mode := range []string{"codex", "claude", "claude-permission", "claude-mcp", "web", "shell", "network", "legacy", "live", "mcp", "more", "unexpected-tool", "account"} {
		t.Run(mode, func(t *testing.T) {
			marker := filepath.Join(t.TempDir(), "screen")
			route := codexRoute
			if strings.HasPrefix(mode, "claude") {
				route = claudeRoute
			}
			b := Binding{Route: route, Model: "selected", Preset: DangerFullAccess, Cwd: t.TempDir(), Record: Record{NativeID: "prior"}}
			x := NewExecutor(ExecutorConfig{
				Bind: func(context.Context, string) (Binding, bool) { return b, true },
				Runner: RunnerConfig{
					Instructions: func(string) string { return "native chat" },
					LaunchFor: func(string, *Account) Launch {
						launch := Launch{Command: bin, Args: []string{script, mode, marker}}
						if mode == "account" {
							launch.Account = &Account{ID: "other"}
						}
						return launch
					},
				},
			})
			defer x.Close(t.Context(), false)
			ctx, cancel := context.WithTimeout(t.Context(), 10*time.Second)
			defer cancel()
			out, err := x.PhoneDecision(ctx, "s", "isolated", "screen")
			received := mode == "codex" || mode == "claude" || mode == "unexpected-tool"
			if _, e := os.Stat(marker); received != (e == nil) {
				t.Fatal("wrong input delivery", mode, e)
			}
			if mode == "codex" || mode == "claude" {
				if err != nil || out != "decision" {
					t.Fatalf("decision %q error %v", out, err)
				}
			} else if out != "" || !errors.Is(err, errPhoneDecision) {
				t.Fatalf("did not fail closed %q %v", out, err)
			}
		})
	}
}
