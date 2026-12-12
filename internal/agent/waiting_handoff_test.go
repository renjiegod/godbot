package agent

import (
	"slices"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestHardRolloverLimitsNoteWhenUserWaits(t *testing.T) {
	h := newHarness(t)
	part := h.bot("ada")
	const budget = 30 * time.Second
	blocked := make(chan struct{})
	defer close(blocked)
	heldNote := aux(fullNote("held"))
	heldNote.hold = blocked
	h.model.say(steward("switch"), heldNote, reply{text: "Previous task done.", usage: usage(185_000)})
	h.prompt(part, big("Older task", 80_000))
	h.waitFor("the background note to start", func() bool { return len(h.model.auxRequests()) == 2 })
	if got := h.timers.fire(budget); got != 0 {
		t.Fatalf("a background note had the waiting-user budget: %d timers fired", got)
	}
	requests := []string{"first-request", "second-request"}
	for _, requestID := range requests {
		err := h.e.Prompt(t.Context(), turns.PromptRequest{RequestID: requestID, SessionID: part, Mode: turns.ModeQueue,
			Content: []llm.Block{llm.Text(requestID)}})
		if err != nil {
			t.Fatal(err)
		}
		h.waitFor(requestID+" to be saved for the move", func() bool { return h.e.PartInputWaiting(part, requestID) })
		if err := h.e.WaitIdle(t.Context(), part); err != nil {
			t.Fatal(err)
		}
	}
	h.clock.advance(budget)
	if got := h.timers.fire(budget); got != 1 {
		t.Fatalf("waiting-user timers = %d, want 1", got)
	}
	fresh := h.moved("ada", part)
	var received []string
	for _, message := range userMessages(h.events(fresh)) {
		if source := decodeSource(message); source.RPCID != "" {
			received = append(received, source.RPCID)
		}
	}
	if !slices.Equal(received, requests) {
		t.Fatalf("fresh part received %v, want %v", received, requests)
	}
	var finished bool
	h.diag.mu.Lock()
	for _, note := range h.diag.entries {
		if note.Text == "The conversation moved on to a fresh part" {
			finished = note.Fields["note"] == "failed" && note.Fields["noteBudgetExpired"] == true && note.Fields["noteMs"] == budget.Milliseconds()
		}
	}
	h.diag.mu.Unlock()
	if !finished {
		t.Fatal("the move did not report the note budget and fallback")
	}
}
