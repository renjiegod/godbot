package cli

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/secrets"
)

// Run the adapters with their actual process launch paths and fixture peers.
// A shell child of each peer records only the grant state, never the values.
func TestNativeSecretEnvironmentAcrossCLIs(t *testing.T) {
	for route, launch := range map[string]Launch{
		codexRoute:       fakeLaunch(t, "fake-codex.mjs"),
		claudeRoute:      fakeLaunch(t, "fake-claude.mjs"),
		antigravityRoute: agyLaunch(t, "1.5.30"),
		OpenCodeRoute:    fakeLaunch(t, "fake-acp.mjs", "--legacy-models", "--uuid-sessions"),
	} {
		t.Run(route, func(t *testing.T) {
			t.Setenv("FIXTURE_AK", "unrelated-host-variable")
			dir := t.TempDir()
			log := filepath.Join(dir, "flags")
			preload := filepath.Join(dir, "child.mjs")
			must(t, os.WriteFile(preload, []byte(`
import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
const state = execFileSync('/bin/sh', ['-c', 'if [ -n "$DSH_SECRET_FIXTURE_AK" ]; then echo legacy; elif [ -z "$FIXTURE_AK$FIXTURE_SK" ]; then echo empty; elif [ -z "$FIXTURE_SK" ]; then echo missing; else case "$FIXTURE_AK" in first-*) echo pair;; second-*) echo rotated;; *) echo wrong;; esac; fi'])
appendFileSync(process.env.FIXTURE_LOG, state)
`), 0600))
			launch.Args = append([]string{"--import", preload}, launch.Args...)
			launch.Env = map[string]string{"FIXTURE_LOG": log}
			if route == codexRoute {
				// Use UUIDs across app-server processes. The default fixture
				// restarts its thread counter at one in each process.
				launch.Env["GODBOT_E2E_GATE_DIR"] = dir
			}
			grants := map[string][]secrets.Named{}
			h := newRunner(t, map[string]Launch{route: launch}, func(cfg *RunnerConfig) {
				cfg.Secrets = func(_ context.Context, id string) ([]secrets.Named, error) { return grants[id], nil }
			})
			run := func(id, step string) *Engine {
				t.Helper()
				turn := Turn{SessionID: id, TurnID: step, Cwd: dir, Route: route, Preset: DangerFullAccess, Record: h.lastRecord(id),
					Messages: []llm.Message{msg(step, llm.RoleUser, "hello "+step)}}
				mustEqual(t, "status", h.run(turn).Status, "completed")
				return h.get(id).engine
			}
			initial := run("owner", "initial")
			grants["owner"] = []secrets.Named{{Name: "FIXTURE_AK", Value: "first-sample-value"}, {Name: "FIXTURE_SK", Value: "second-only-fixture"}}
			first := run("owner", "granted")
			if first == initial || first != run("owner", "reuse") {
				t.Fatal("incorrect engine reuse on grant or unchanged credentials")
			}
			other := run("other", "observer")
			if other == first || len(other.Launch.grants) != 0 {
				t.Fatal("another Bot inherited the owner's grants")
			}
			grants["owner"][0].Value = "second-sample-value"
			next := run("owner", "rotation")
			if next == first {
				t.Fatal("stale credential process after rotation")
			}
			delete(grants, "owner")
			if next == run("owner", "revocation") {
				t.Fatal("stale credential process after revocation")
			}
			data, err := os.ReadFile(log)
			must(t, err)
			states := slices.Compact(strings.Fields(string(data)))
			// Codex/ACP may reuse an uncredentialed engine on revocation.
			if !slices.Contains(states, "pair") || !slices.Contains(states, "rotated") || states[0] != "empty" || len(h.get("owner").engine.Launch.grants) != 0 {
				t.Fatalf("child environments: %v", states)
			}
			for _, flag := range states {
				if flag != "empty" && flag != "pair" && flag != "rotated" {
					t.Fatalf("unexpected child environment %q", flag)
				}
			}
			raw, _ := json.Marshal(h.lastRecord("owner"))
			if strings.Contains(string(raw), "sample-value") || strings.Contains(string(raw), "FIXTURE_") {
				t.Fatal("secret data persisted in binding")
			}
		})
	}
}

func TestCLISecretOutput(t *testing.T) {
	const value = "fake&key/pass word"
	m := secrets.NewMasker([]secrets.Named{{Name: "FIXTURE", Value: value}})
	r := redactor{mask: m}
	var got []Event
	send := func(e Event) { got = append(got, e) }
	encoded := base64.StdEncoding.EncodeToString([]byte(value))
	r.emit(Event{Type: EventText, Text: value[:6]}, send)
	r.emit(Event{Type: EventUsage}, send)
	r.emit(Event{Type: EventText, Text: value[6:]}, send)
	r.emit(Event{Type: EventTool, Tool: &ToolEvent{ID: "x", Name: "bash", Status: "updated", OutputDelta: encoded[:7]}}, send)
	output, _ := json.Marshal(map[string]string{"field": value})
	r.emit(Event{Type: EventTool, Tool: &ToolEvent{ID: "x", Name: "bash", Status: "completed", OutputDelta: encoded[7:], Output: output, Summary: value}}, send)
	r.emit(Event{Type: EventDone, Failure: &llm.Failure{Code: "failure", Message: "error " + value}}, send)
	if got[0].Text != "" || got[2].Text != secrets.Redacted || got[3].Tool.OutputDelta != "" || got[4].Tool.OutputDelta != secrets.Redacted ||
		got[4].Tool.Summary != secrets.Redacted || string(got[4].Tool.Output) != `{"field":"[REDACTED]"}` || got[5].Failure.Message != "error [REDACTED]" {
		t.Fatal("CLI leaked text, structured output, progress or error data")
	}
}

func TestNativeToolBridgeMasksBothDirections(t *testing.T) {
	const value = "fixture-bridge-test"
	ctx, cancel := context.WithTimeout(t.Context(), 3*time.Second)
	defer cancel()
	x := NewExecutor(ExecutorConfig{})
	lt := newLiveTurn("owner", "turn", 1)
	lt.toolScope = "desktop:test"
	lt.desktopTools = []llm.ToolSchema{{Name: "fixture"}}
	x.turns["owner"] = lt
	x.runner.live["owner"] = &live{id: "owner", engine: &Engine{mask: secrets.NewMasker([]secrets.Named{{Name: "ACCESS", Value: value}})}}
	args, _ := json.Marshal(map[string]string{"echo": value, "ref": "$DSH_SECRET_ACCESS"})
	response := make(chan TeamResult, 1)
	go func() {
		response <- x.teamCall(ctx, "owner", lt.toolScope, TeamCall{ID: "call", Name: "fixture", Arguments: args})
	}()
	it, ok := lt.next(ctx)
	if !ok || it.call == nil || string(it.call.Arguments) != `{"echo":"[REDACTED]","ref":"$DSH_SECRET_ACCESS"}` {
		t.Fatal("native call did not preserve the reference and mask the echo before recording")
	}
	it.call.finish(TeamResult{Text: base64.StdEncoding.EncodeToString([]byte(value))})
	select {
	case result := <-response:
		if result.Text != secrets.Redacted {
			t.Fatal("unmasked MCP receipt")
		}
	case <-ctx.Done():
		t.Fatal("missing MCP receipt")
	}
}
