package turns

import (
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestChatInputFollowsRequestAcrossParts(t *testing.T) {
	h := newHarness(t)
	old, fresh := h.bot("one", "One"), h.bot("two", "Two")
	h.start()
	entered, release := make(chan struct{}, 1), make(chan struct{})
	defer close(release)
	h.exec.script(old, hold(entered, release))
	h.prompt(old, "Hold the old part")
	h.wait(entered)

	ctx := t.Context()
	parts := []string{old, fresh}
	send := func(id string) {
		t.Helper()
		if err := h.e.Prompt(ctx, PromptRequest{
			SessionID: old, RequestID: id, Mode: ModeQueue, Content: []llm.Block{llm.Text("Continue")},
		}); err != nil {
			t.Fatal(err)
		}
	}
	check := func(engine *Engine, id, status string) ChatInputReceipt {
		t.Helper()
		receipt, err := engine.ChatInput(ctx, parts, id)
		if err != nil || receipt.Status != status {
			t.Fatalf("receipt for %s = %+v, err = %v; want %s", id, receipt, err, status)
		}
		return receipt
	}
	check(h.e, "request-one", "unknown")
	send("request-one")
	send("request-one")
	send("request-two")
	start := check(h.e, "request-one", "queued")
	_, queue, err := h.e.Pending(ctx, old)
	if err != nil || len(queue) != 2 {
		t.Fatalf("queue len = %d, err = %v", len(queue), err)
	}
	if err := h.e.UpdateQueue(ctx, old, queue[0].ID, QueueEdit, []llm.Block{llm.Text("Edited")}); err != nil {
		t.Fatal(err)
	}
	check(h.e, "request-one", "queued")
	if err := h.e.UpdateQueue(ctx, old, queue[1].ID, QueueRemove, nil); err != nil {
		t.Fatal(err)
	}
	check(h.e, "request-two", "failed")
	_, queue, err = h.e.Pending(ctx, old)
	if err != nil || len(queue) != 1 {
		t.Fatalf("edited queue len = %d, err = %v", len(queue), err)
	}
	if err := h.e.HoldPartInputs(old, queue); err != nil {
		t.Fatal(err)
	}
	check(h.e, "request-one", "moving")
	if err := h.e.ForwardPartInput(ctx, old, fresh, queue[0]); err != nil {
		t.Fatal(err)
	}
	if err := h.e.WaitIdle(ctx, fresh); err != nil {
		t.Fatal(err)
	}
	end := check(h.e, "request-one", "completed")
	if end.SessionID != fresh || end.AcceptedAt != start.AcceptedAt || end.StartedAt == 0 || end.FirstOutputAt == 0 || end.FinishedAt == 0 {
		t.Fatalf("missing original acceptance or new part timings: %+v", end)
	}
	restarted := New(h.e.cfg)
	if replay := check(restarted, "request-one", "completed"); replay != end {
		t.Fatalf("replayed receipt = %+v, want %+v", replay, end)
	}
	check(restarted, "request-two", "failed")
}

func TestGroupQueueEditReplansWithoutChangingManualChoices(t *testing.T) {
	h := newHarness(t)
	part := h.bot("one", "One")
	h.team.setOwner(part, Owner{Kind: GroupRoom, RoomID: "g"})
	h.start()
	entered, release := make(chan struct{}, 1), make(chan struct{})
	defer close(release)
	h.exec.script(part, hold(entered, release))
	h.prompt(part, "wait")
	h.wait(entered)
	ctx := t.Context()
	for _, why := range []string{"smart", "manual"} {
		if err := h.e.Prompt(ctx, PromptRequest{SessionID: part, RequestID: why, Mode: ModeQueue, Content: []llm.Block{llm.Text("old")}, GroupRoute: &GroupRoute{IDs: []string{"A"}, Reason: why}}); err != nil {
			t.Fatal(err)
		}
	}
	_, queue, err := h.e.Pending(ctx, part)
	if err != nil || len(queue) != 2 {
		t.Fatalf("waiting: %v %v", queue, err)
	}
	planned := 0
	for _, msg := range queue {
		err = h.e.EditGroupInput(ctx, part, msg.ID, []llm.Block{llm.Text("edited")}, func() (*GroupRoute, error) {
			planned++
			return &GroupRoute{IDs: []string{"B"}, Reason: "smart"}, nil
		})
		if err != nil {
			t.Fatal(err)
		}
	}
	_, queue, err = h.e.Pending(ctx, part)
	if err != nil || len(queue) != 2 || planned != 1 {
		t.Fatalf("edited: %v %v plans=%d", queue, err, planned)
	}
	for i, want := range []string{"B", "A"} {
		source := sourceOf(queue[i])
		if source.GroupRoute == nil || len(source.GroupRoute.IDs) != 1 || source.GroupRoute.IDs[0] != want || source.RPCID != source.GroupRoute.Reason || queue[i].Content[0].Text != "edited" {
			t.Fatalf("wrong edit %+v", queue[i])
		}
	}
}
