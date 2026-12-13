package cli

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func catalogCalls(t *testing.T, log string) string {
	t.Helper()
	data, err := os.ReadFile(log)
	must(t, err)
	return string(data)
}

func TestAntigravityCatalogRecovery(t *testing.T) {
	for _, resume := range []string{"", "saved"} {
		t.Run(firstNonEmpty(resume, "new"), func(t *testing.T) {
			t.Parallel()
			log := filepath.Join(t.TempDir(), "calls")
			launch := fakeLaunch(t, "antigravity-catalog.mjs", log, "recover")
			s, r := open(t, antigravityRoute, launch, OpenOptions{Model: "neon", Preset: ReadOnly, ResumeID: resume})
			start(t, s, "turn", "one message")
			mustEqual(t, "status", r.wait(t, "one answer", is(EventDone, "turn")).Status, "completed")
			must(t, s.Close(t.Context()))
			calls := catalogCalls(t, log)
			id, method := "new", "session/new"
			if resume != "" {
				id, method = resume, "session/load "+resume
			}
			for call, want := range map[string]int{
				"initialize": 2, method: 2, "session/close " + id: 2,
				"session/set_config_option " + id + " neon": 2, "session/prompt " + id: 1,
			} {
				if strings.Count(calls, call+"\n") != want {
					t.Fatalf("want %s %d times, got:\n%s", call, want, calls)
				}
			}
		})
	}
}

func TestAntigravityCatalogFailure(t *testing.T) {
	for _, tt := range []struct {
		name, route, scenario, code string
		opens                       int
	}{
		{"persistent", antigravityRoute, "offline", llm.CodeTransport, 3},
		{"known catalog", antigravityRoute, "online", CodeModel, 1},
		{"legacy catalog", antigravityRoute, "legacy", CodeModel, 1},
		{"another agent", acpRoute, "offline", CodeModel, 1},
		{"cancel", antigravityRoute, "offline", "", 1},
	} {
		t.Run(tt.name, func(t *testing.T) {
			t.Parallel()
			dir := t.TempDir()
			log := filepath.Join(dir, "calls")
			launch := fakeLaunch(t, "antigravity-catalog.mjs", log, tt.scenario)
			ctx, cancel := context.WithCancel(t.Context())
			defer cancel()
			o := OpenOptions{Cwd: dir, Model: "missing"}
			if tt.name == "cancel" {
				o.OnDiagnostic = func(string, map[string]any) { cancel() }
			}
			s, err := Open(ctx, definition(t, tt.route), launch, o, nil)
			if err == nil {
				_ = s.Close(t.Context())
				t.Fatal("opened without the requested model")
			}
			if tt.name == "cancel" {
				if !errors.Is(err, context.Canceled) {
					t.Fatalf("cancellation: %v", err)
				}
			} else if f := Classify(err, ""); f.Code != tt.code || strings.Contains(f.Message, "Pick another model") != (tt.code == CodeModel) {
				t.Fatalf("failure = %+v, want %s", f, tt.code)
			}
			calls := catalogCalls(t, log)
			if strings.Contains(calls, "session/prompt") || strings.Count(calls, "session/new") != tt.opens {
				t.Fatalf("unexpected requests:\n%s", calls)
			}
		})
	}
}

func TestAntigravityCatalogPickerRecovers(t *testing.T) {
	dir := t.TempDir()
	log := filepath.Join(dir, "calls")
	launch := fakeLaunch(t, "antigravity-catalog.mjs", log, "recover")
	e, err := NewEngine(definition(t, antigravityRoute), launch)
	must(t, err)
	defer e.Close(context.Background())
	models, err := e.ListModels(t.Context(), dir)
	must(t, err)
	if len(models) != 1 || models[0].ID != "neon" || strings.Contains(catalogCalls(t, log), "session/prompt") {
		t.Fatalf("unexpected catalog: %+v", models)
	}
}

// When the failed session is still waiting for session/close another Bot can
// open its own session on the same folder worker.
func TestAntigravityReleaseKeepsNewSibling(t *testing.T) {
	a := newACPProto(&Engine{Def: definition(t, antigravityRoute)}, t.TempDir())
	a.caps.close = true
	old := &acpSession{proto: a, sessionID: "old"}
	a.sessionM[old] = true
	var p *peer
	p = newPeer(func(raw []byte) error {
		request := decode[wireMessage](raw)
		mustEqual(t, "release", request.Method, "session/close")
		sibling := &acpSession{proto: a, sessionID: "sibling"}
		got, err := a.attach(t.Context(), sibling, OpenOptions{})
		must(t, err)
		mustEqual(t, "shared peer", got, p)
		p.handleLine([]byte(`{"jsonrpc":"2.0","id":` + string(request.ID) + `,"result":{}}`))
		return nil
	})
	a.peer = p
	must(t, old.release(t.Context(), false))
	mustEqual(t, "sibling's peer", a.currentPeer(), p)
}
