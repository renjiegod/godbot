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
