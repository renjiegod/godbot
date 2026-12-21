package agent

import (
	"context"
	"sync/atomic"
	"testing"

	"github.com/renjiegod/godbot/internal/turns"
)

// Exercise both checks with a CLI binding. The native usage can remain high
// even after a successful compaction, or be missing after a host restart.
func TestNativeContextStaysInPlace(t *testing.T) {
	for _, tc := range []struct {
		name  string
		state LocalContext
	}{
		{"million-token window", LocalContext{Used: 420_813, Size: 1_000_000}},
		{"past hard line", LocalContext{Used: 460_000, Size: 475_000}},
		{"after native compaction", LocalContext{Used: 460_000, Size: 475_000, Compactions: 1}},
		{"usage unavailable", LocalContext{}},
	} {
		t.Run(tc.name, func(t *testing.T) {
			var asks atomic.Int32
			h := newHarness(t, withConfig(func(cfg *Config) {
				cfg.LocalContext = func(string) (LocalContext, bool) { return tc.state, true }
				cfg.LocalAsk = func(context.Context, string, string, string) (string, error) {
					asks.Add(1)
					return `{"action":"switch","reason":"done"}`, nil
				}
			}))
			part := h.bot("ada")
			h.longTurn(part, "First task", 185_000)
			h.longTurn(part, "And the next one", 185_000)
			if got := asks.Load(); got != 0 {
				t.Fatalf("host asked the CLI for a decision or summary %d times", got)
			}
			if len(h.segments("ada")) != 0 || len(h.model.auxRequests()) != 0 || len(h.model.requestsOf(part)) != 2 {
				t.Fatal("expected both requests in the original part with no host maintenance")
			}
			if tc.state.Compactions > 0 && !hasText(h.diag.texts("context"), "The agent CLI condensed") {
				t.Fatal("native compaction was not recorded")
			}
		})
	}
}

func TestRoutedAgentKeepsOverflowForItsOwnRecovery(t *testing.T) {
	h := newHarness(t, withConfig(func(cfg *Config) {
		cfg.AgentOwnsContext = func(string) bool { return true }
		cfg.LocalContext = func(string) (LocalContext, bool) { return LocalContext{Used: 475_000, Size: 475_000}, true }
	}))
	part := h.bot("ada")
	h.longTurn(part, "One routed request", 185_000)
	h.x.cust.nativeOverflow(t.Context(), &turns.Step{SessionID: part, Turn: 1})
	h.settle()
	if len(h.segments("ada")) != 0 || len(h.model.auxRequests()) != 0 {
		t.Fatal("host took over a routed Agent's context")
	}
}

func TestNativeIdleSkipsHistoryScan(t *testing.T) {
	var history countingHistory
	h := newHarness(t, withConfig(func(cfg *Config) {
		history.Log = cfg.Log
		cfg.Log = &history
		cfg.LocalContext = func(string) (LocalContext, bool) { return LocalContext{Compactions: 1}, true }
	}))
	h.x.cust.idle(t.Context(), h.bot("ada"))
	if got := history.fullReads.Load(); got != 0 {
		t.Fatalf("unexpected full history reads for native compaction: %d", got)
	}
}
