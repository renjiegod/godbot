package turns

import (
	"context"
	"errors"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

type interruptPartTransfer struct {
	Journal
	from string
}

func (j interruptPartTransfer) Save(ctx context.Context, doc Inflight) error {
	if len(doc.PartInputs[j.from]) == 0 {
		return errors.New("the host stopped before clearing the original input")
	}
	return j.Journal.Save(ctx, doc)
}

func TestPartInputTransferRecoversAfterDestinationCommit(t *testing.T) {
	h := newHarness(t)
	from, to := h.bot("old", "Old"), h.bot("new", "New")
	latest := h.bot("latest", "Latest")
	message := Message{ID: "accepted-user-input", Role: llm.RoleUser,
		Content: []llm.Block{llm.Text("Please continue")}, Source: mustJSON(Source{Kind: KindUser})}
	if err := h.e.Queue(t.Context(), from, NextTurn, message); err != nil {
		t.Fatal(err)
	}
	if err := h.e.HoldPartInputs(from, []Message{message}); err != nil {
		t.Fatal(err)
	}
	h.e.cfg.Journal = interruptPartTransfer{Journal: h.journal, from: from}
	if err := h.e.ForwardPartInput(t.Context(), from, to, message); err == nil {
		t.Fatal("expected the interruption after the destination commit")
	}
	h.settle()
	h.kill()
	h.restart()
	h.start()
	held := h.e.HeldPartInputs(from)
	if len(held) != 1 || held[0].ID != message.ID {
		t.Fatalf("durable inputs after restart = %+v", held)
	}
	if err := h.e.ForwardPartInput(t.Context(), from, latest, held[0]); err != nil {
		t.Fatal(err)
	}
	h.settle()
	if destMessages, newMessages := countPartInputs(h.events(to)), countPartInputs(h.events(latest)); destMessages != 1 || newMessages != 0 {
		t.Fatalf("first destination messages = %d, latest destination messages = %d", destMessages, newMessages)
	}
	if remaining := h.e.HeldPartInputs(from); len(remaining) != 0 {
		t.Fatalf("remaining held inputs = %+v", remaining)
	}
}

func TestRestoredPartInputDoesNotRepeatAfterRestart(t *testing.T) {
	h := newHarness(t)
	part := h.bot("same", "Same")
	message := Message{ID: "accepted-user-input", Role: llm.RoleUser,
		Content: []llm.Block{llm.Text("Please continue")}, Source: mustJSON(Source{Kind: KindUser})}
	if err := h.e.HoldPartInputs(part, []Message{message}); err != nil {
		t.Fatal(err)
	}
	h.e.cfg.Journal = interruptPartTransfer{Journal: h.journal, from: part}
	if err := h.e.RestorePartInputs(t.Context(), part); err == nil {
		t.Fatal("expected the interruption after putting the input back")
	}
	// A separate user request can wake the conversation even while the
	// original transfer still awaits confirmation.
	if err := h.e.WakePart(t.Context(), part); err != nil {
		t.Fatal(err)
	}
	h.settle()
	h.kill()
	h.restart()
	h.start()
	if err := h.e.RestorePartInputs(t.Context(), part); err != nil {
		t.Fatal(err)
	}
	if err := h.e.WakePart(t.Context(), part); err != nil {
		t.Fatal(err)
	}
	h.settle()
	if messages, held := countPartInputs(h.events(part)), h.e.HeldPartInputs(part); messages != 1 || len(held) != 0 {
		t.Fatalf("restored messages = %d, remaining held inputs = %+v", messages, held)
	}
}

func countPartInputs(events []session.Event) int {
	var count int
	for _, event := range events {
		if event.Type == session.TypeUserMessage {
			count++
		}
	}
	return count
}
