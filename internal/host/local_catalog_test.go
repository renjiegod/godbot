package host

import (
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
)

func TestAntigravityUnavailableCatalogStopsBinding(t *testing.T) {
	ctx := t.Context()
	r, _ := openConnectorRuntime(t)
	const route = "local-antigravity"
	if err := r.change(ctx, func(st *teamState) error {
		for _, id := range []string{"effort", "options"} {
			bot := object{"id": id, "name": id, "model": route + "/neon", "sessionId": id}
			if id == "effort" {
				bot["effort"] = "high"
			} else {
				bot["modelOptions"] = object{"detail": "expanded"}
			}
			st.objectField("bots")[id] = bot
			st.touchEntity("bots", id)
		}
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	// The shared probe has already exhausted the model service retries.
	probe := &modelProbe{done: make(chan struct{}), err: cli.ErrModelCatalogUnavailable}
	close(probe.done)
	r.local.mu.Lock()
	r.local.probes[route] = probe
	r.local.mu.Unlock()
	for _, id := range []string{"effort", "options"} {
		b, ok := r.local.bind(ctx, id)
		if !ok || b.Refuse == nil || b.Refuse.Code != llm.CodeTransport {
			t.Fatalf("binding with %s after catalog failure: ok=%v failure=%v", id, ok, b.Refuse)
		}
	}
}

func TestRetiredCLICannotRunOrBeSelected(t *testing.T) {
	ctx := t.Context()
	r, _ := openConnectorRuntime(t)
	const route = "local-gemini-cli"
	const ref = route + "/default"
	if _, err := r.resolveModel(ctx, ref); err == nil {
		t.Fatal("retired CLI selectable for a new or updated Bot")
	}
	if err := r.change(ctx, func(st *teamState) error {
		if _, ok := canRouteAgent(st, ref); ok {
			t.Fatal("retired CLI eligible for auto routing")
		}
		st.objectField("bots")["old"] = object{"id": "old", "name": "Old", "model": ref, "sessionId": "original",
			"modelOptions": object{"old": "value"}}
		st.touchEntity("bots", "old")
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	b, ok := r.local.bind(ctx, "original")
	if !ok || b.Route != route || b.Refuse == nil || b.Refuse.Code != cli.CodeMissing {
		t.Fatalf("legacy binding should stop before probing or dispatch: %+v", b)
	}
	if _, err := r.updateBot(ctx, object{"id": "old", "model": "local-antigravity/default", "changeEngine": true}); err != nil {
		t.Fatalf("could not switch away from retired CLI: %v", err)
	}
}
