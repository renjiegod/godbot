package app

import (
	"context"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

// Start a real team and delay the recipient. A reference must use the
// send-time excerpt even if its source gets another reply before dispatch.
func TestConversationReferenceQueuedSnapshot(t *testing.T) {
	source := seedBot{id: "bot-planner", name: "Planner", model: lead.model}
	h := newG2Host(t, lead, source)
	gate := make(chan struct{})
	h.model.Respond(func(ctx context.Context, c fakemessages.Call) any {
		input := c.LastUserInput()
		switch {
		case strings.Contains(input, "newer question"):
			return "future reply"
		case strings.Contains(input, "review this"):
			if strings.Contains(input, "code-7284") && !strings.Contains(input, "future reply") && !strings.Contains(input, "newer question") {
				return "used frozen context"
			}
			return "wrong snapshot"
		case strings.Contains(input, "project idea"):
			return "code-7284"
		case strings.Contains(input, "wait here"):
			select {
			case <-gate:
			case <-ctx.Done():
				return nil
			}
		}
		return "ready"
	})
	h.start()
	part, other := h.part(lead.id), h.part(source.id)
	h.call("send", map[string]any{"sessionId": other, "text": "project idea"}, nil)
	h.answer(source.id, "code-7284")
	h.call("send", map[string]any{"sessionId": part, "text": "wait here"}, nil)
	h.model.Wait(t, "recipient busy", func(c []fakemessages.Call) bool { return len(c) == 2 })
	body := map[string]any{"sessionId": part, "mode": "queue", "requestId": "reference-test", "text": "review this",
		"conversationRefs": []any{map[string]any{"botId": source.id, "conversationId": other}}}
	h.call("send-with-references", body, nil)
	h.call("send-with-references", body, nil)
	var state struct {
		Queue struct {
			NextTurn []struct {
				ID            string
				HasReferences bool
			}
		}
	}
	result := h.rpc("session/state", map[string]any{"request": map[string]any{"sessionId": part}}, &state)
	if !result.OK || len(state.Queue.NextTurn) != 1 || !state.Queue.NextTurn[0].HasReferences || strings.Contains(string(result.Value), "code-7284") {
		t.Fatalf("unexpected queued snapshot: %s", result.Value)
	}
	if edit := h.try("chat-queue-update", map[string]any{"sessionId": part, "itemId": state.Queue.NextTurn[0].ID, "action": map[string]any{"kind": "edit", "content": []any{map[string]any{"type": "text", "text": "rewrite"}}}}); edit.OK || edit.Error.Code != "session/attachment-invalid" {
		t.Fatalf("an edit detached the reference or returned wrong error: %+v", edit.Error)
	}
	h.call("send", map[string]any{"sessionId": other, "text": "newer question"}, nil)
	h.answer(source.id, "future reply")
	close(gate)
	h.answer(lead.id, "used frozen context")
	found := 0
	for _, row := range h.chat(lead.id, nil) {
		if strings.Contains(row.Text, "code-7284") {
			t.Fatal("context leaked into chat")
		}
		if row.Kind == "user" && row.Text == "review this\n↳ Planner · project idea" {
			found++
		}
	}
	if found != 1 {
		t.Fatalf("expected one visible reference, got %d", found)
	}
}
