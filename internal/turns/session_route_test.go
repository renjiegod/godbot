package turns

import (
	"context"
	"errors"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestRouteSessionConcurrentAdmission(t *testing.T) {
	h, _, team, a, b := inboxPair(t)
	c := h.bot("C", "Chris")
	other, err := team.NewBackgroundConversation(t.Context(), "B", "independent")
	if err != nil {
		t.Fatal(err)
	}
	starts := make(chan struct{}, 2)
	release := make(chan struct{})
	type report struct {
		receipt SessionReceipt
		err     error
	}
	got := make(chan report, 2)
	for _, part := range []string{b, other} {
		h.exec.script(part, streamThen(func(ctx context.Context, step *Step) {
			starts <- struct{}{}
			select {
			case <-release:
			case <-ctx.Done():
				return
			}
			transferred, err := h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: "Godbot-Release", Title: "统一发布"})
			if err == nil {
				replay, err2 := h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: "godbot-release"})
				if err2 != nil || replay != transferred {
					err = errors.New("repeated call was not idempotent")
				}
				if _, err2 = h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: "elsewhere"}); err2 == nil {
					err = errors.New("moved the same work twice")
				}
			}
			got <- report{transferred, err}
		}, "queued only"))
	}
	for _, v := range []struct{ part, from, req string }{{b, "A", "first"}, {other, "C", "second"}} {
		d := request(h, v.req, v.from, "B", "ship "+v.req)
		d.SessionID = v.part
		h.enqueue(d, EnqueueOptions{OpenWork: &Work{From: v.from, To: "B", FromPart: d.FromPart}})
	}
	h.pump()
	h.wait(starts)
	h.wait(starts)
	close(release)
	h.settle()
	one, two := <-got, <-got
	if one.err != nil || two.err != nil || one.receipt.SessionID != two.receipt.SessionID || one.receipt.Status != "transferred" ||
		one.receipt.Position+two.receipt.Position != 3 || len(team.Conversations("B")) != 3 {
		t.Fatalf("routing: %+v %+v, %v %v", one, two, one.err, two.err)
	}
	head := one.receipt.SessionID
	if len(h.rows()) != 2 || len(h.works()) != 2 {
		t.Fatalf("premature replies or duplicate work: %+v", h.rows())
	}
	tasks, err := h.e.PendingTasks(b, "godbot-release")
	if err != nil || len(tasks) != 2 || tasks[0].Sequence != 1 || tasks[1].Sequence != 2 {
		t.Fatalf("order: %v %v", tasks, err)
	}
	if _, err = h.e.PendingTasks(a, "godbot-release"); err == nil {
		t.Fatal("shared a key across Bots")
	}
	entered, done := make(chan struct{}, 1), make(chan struct{})
	h.exec.script(head, streamThen(func(ctx context.Context, step *Step) {
		current, err := h.e.RouteToSession(ctx, head, step.Turn, SessionRouteArgs{Key: "godbot-release"})
		if err != nil || current.Status != "current" {
			t.Errorf("route loop: %+v %v", current, err)
		}
		if _, err = h.e.RouteToSession(ctx, head, step.Turn, SessionRouteArgs{Key: "another"}); err == nil {
			t.Error("allowed forwarding a routed request")
		}
		entered <- struct{}{}
		select {
		case <-done:
		case <-ctx.Done():
		}
	}, "result 1"), streamSay("result 2"))
	h.pump()
	h.wait(entered)
	h.pump()
	if h.rowOf(tasks[1].MessageID).State != RowQueued {
		t.Error("second request did not wait")
	}
	close(done)
	for range 5 {
		h.settle()
		h.pump()
	}
	h.settle()
	for i, task := range tasks {
		r := h.rowOf(task.MessageID)
		if r.State != RowReplied || r.Args.SessionID != head || r.Route == nil {
			t.Fatalf("request: %+v", r)
		}
		reply := h.rowOf("reply/" + r.ID)
		if reply.Args.To != r.Args.From || reply.Args.Text != []string{"result 1", "result 2"}[i] {
			t.Fatalf("reply %+v", reply)
		}
	}
	if len(h.rows()) != 4 || len(relayTexts(h.events(a))) != 1 || len(relayTexts(h.events(c))) != 1 {
		t.Fatalf("duplicate or missing replies: %+v", h.rows())
	}
}

func TestRouteSessionRestartAndFollowUp(t *testing.T) {
	h, _, team, a, b := inboxPair(t)
	var receipt SessionReceipt
	h.exec.script(b, streamThen(func(ctx context.Context, step *Step) {
		var err error
		receipt, err = h.e.RouteToSession(ctx, b, step.Turn, SessionRouteArgs{Key: "release"})
		if err != nil {
			t.Error(err)
		}
	}, "routed"))
	args := MessageBotArgs{To: "Bea", Message: "ship the first revision", RequestID: "ship-33"}
	if _, err := h.messageBot(a, args); err != nil {
		t.Fatal(err)
	}
	h.pump()
	h.settle()
	if len(h.rows()) != 1 || h.rows()[0].State != RowQueued {
		t.Fatalf("route not waiting: %+v", h.rows())
	}
	h.kill()
	h.restartWith(team)
	h.start()
	replay, err := h.messageBot(a, args)
	if err != nil || !strings.Contains(replay, receipt.SessionID) || len(h.rows()) != 1 {
		t.Fatalf("replay: %s %v", replay, err)
	}
	if _, err := h.messageBot(a, MessageBotArgs{To: "Bea", When: "queue", Message: "an independent follow-up", WorkIntent: "delegate"}); err != nil {
		t.Fatal(err)
	}
	if len(h.rows()) != 2 || h.rows()[1].Args.SessionID != receipt.SessionID {
		t.Fatalf("follow-up: %+v", h.rows())
	}
	for range 5 {
		h.pump()
		h.settle()
	}
	h.later(time.Second)
	h.settle()
	if len(relayTexts(h.events(receipt.SessionID))) != 2 || len(h.rows()) != 4 || len(relayTexts(h.events(b))) != 1 {
		t.Fatalf("recovery: %+v", h.rows())
	}
	overview, err := h.e.SessionOverview(b)
	if err != nil || !slices.ContainsFunc(overview, func(s SessionSummary) bool {
		return s.Key == "release" && s.SessionID == receipt.SessionID && s.Pending == 0
	}) {
		t.Fatalf("lost routing key: %+v %v", overview, err)
	}
}

func TestRouteSessionFailureKeepsSource(t *testing.T) {
	h, store, _, _, b := inboxPair(t)
	h.exec.script(b, streamThen(func(ctx context.Context, step *Step) {
		store.failing(FieldInbox)
		_, err := h.e.RouteToSession(ctx, b, step.Turn, SessionRouteArgs{Key: "release"})
		store.healthy()
		if err == nil || h.e.Transferred(b, step.Turn) {
			t.Error("transfer survived failed save")
		}
	}, "source reply"))
	h.enqueue(request(h, "r1", "A", "B", "original"), EnqueueOptions{})
	for range 3 {
		h.pump()
		h.settle()
	}
	if h.rowOf("r1").Route != nil || h.rowOf("reply/r1").Args.Text != "source reply" {
		t.Fatalf("lost source: %+v", h.rows())
	}
}

func TestRouteUserRequestAndScope(t *testing.T) {
	h, _, _, a, b := inboxPair(t)
	for _, part := range []string{a, b} {
		h.exec.script(part, streamThen(func(ctx context.Context, step *Step) {
			if _, err := h.e.RouteToSession(ctx, step.SessionID, step.Turn+1, SessionRouteArgs{Key: "release"}); err == nil {
				t.Error("stale turn allowed")
			}
			if _, err := h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: "\nbad key"}); err == nil {
				t.Error("invalid key allowed")
			}
			if _, err := h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: "release"}); err != nil {
				t.Error(err)
			}
		}, "handoff"))
		if err := h.e.Prompt(t.Context(), PromptRequest{SessionID: part, OwnerInput: true, Content: []llm.Block{llm.Text("release " + part)}}); err != nil {
			t.Fatal(err)
		}
	}
	h.settle()
	rows := h.rows()
	if len(rows) != 2 || rows[0].Conversation == rows[1].Conversation {
		t.Fatalf("wrong scope: %+v", rows)
	}
	h.pump()
	h.settle()
	for _, r := range h.rows() {
		if !r.Route.Direct || r.State != RowReplied || r.Args.Initiator.Kind != "person" {
			t.Fatalf("direct: %+v", r)
		}
	}
}

func TestRouteSessionWaitsForChildReplyButOtherKeyRuns(t *testing.T) {
	h, _, team, _, b := inboxPair(t)
	h.bot("C", "Check")
	route := func(key string) stepFunc {
		return streamThen(func(ctx context.Context, step *Step) {
			if _, err := h.e.RouteToSession(ctx, step.SessionID, step.Turn, SessionRouteArgs{Key: key}); err != nil {
				t.Error(err)
			}
		}, "transferred")
	}
	add := func(id, key string) {
		t.Helper()
		source, err := team.NewBackgroundConversation(t.Context(), "B", "intake")
		if err != nil {
			t.Fatal(err)
		}
		h.exec.script(source, route(key))
		d := request(h, id, "A", "B", id)
		d.SessionID = source
		h.enqueue(d, EnqueueOptions{OpenWork: &Work{From: "A", To: "B", FromPart: d.FromPart}})
	}
	add("one", "publish")
	add("two", "publish")
	// The sequence assigned at admission determines which source won the race.
	h.pump()
	h.settle()
	rows := h.rows()
	var first, second InboxRow
	for _, row := range rows {
		if row.Sequence == 1 {
			first = row
		} else {
			second = row
		}
	}
	if first.Route == nil || second.Route == nil || first.Conversation != second.Conversation {
		t.Fatalf("setup: %+v", rows)
	}
	head := first.Args.SessionID
	h.exec.script(head, streamThen(func(ctx context.Context, step *Step) {
		if err := h.e.OpenWork("child", Work{From: "B", To: "C", Parent: first.ID, FromPart: head}); err != nil {
			t.Error(err)
		}
	}, "waiting on check"), streamSay("check incorporated"), streamSay("second done"))
	h.pump()
	h.settle()
	add("three", "deploy")
	for range 4 {
		h.pump()
		h.settle()
	}
	if h.rowOf("three").State != RowReplied || h.rowOf(second.ID).State != RowQueued || len(relayTexts(h.events(head))) != 1 {
		t.Fatalf("cross-key scheduling: %+v", h.rows())
	}
	// A child's result behind the queued second request has to run first.
	h.e.mu.Lock()
	h.e.closeWork("child", "Check", "verified")
	h.e.mu.Unlock()
	h.enqueue(Delivery{To: "B", From: "C", SessionID: head, Role: "reply", Work: first.ID, ReplyTo: "child", ExchangeID: "child-result", Text: "verified"}, EnqueueOptions{})
	for range 5 {
		h.pump()
		h.settle()
	}
	events := relays(h.events(head), "")
	if len(events) != 3 || events[1].source.ExchangeID != "child-result" || events[2].source.ExchangeID != second.ID || h.rowOf(second.ID).State != RowReplied {
		t.Fatalf("reply starved or reordered: %v %+v", events, h.rows())
	}
	if head == b {
		t.Fatal("intake confused with execution session")
	}
}

func TestRouteSessionOldReceiptOnlyFollowsOriginalSender(t *testing.T) {
	h, _, _, a, b := inboxPair(t)
	c := h.bot("C", "Check")
	h.exec.script(b, streamThen(func(ctx context.Context, step *Step) {
		if _, err := h.e.RouteToSession(ctx, b, step.Turn, SessionRouteArgs{Key: "publish"}); err != nil {
			t.Error(err)
		}
	}, "transferred"))
	h.enqueue(request(h, "move", "A", "B", "test release"), EnqueueOptions{})
	h.pump()
	h.settle()
	head := h.rowOf("move").Args.SessionID
	for _, p := range []struct{ from, dest string }{{a, head}, {c, b}} {
		line, err := h.messageBot(p.from, MessageBotArgs{To: "Bea", Conversation: b, Message: "please add this change"})
		if err != nil || !strings.Contains(line, "Recipient conversation "+p.dest+".") {
			t.Fatalf("receipt %s %v", line, err)
		}
	}
}

func TestRouteSessionRejectsNonOwnerAndRemote(t *testing.T) {
	h, _, team, _, b := inboxPair(t)
	refuseRoute := streamThen(func(ctx context.Context, step *Step) {
		if _, err := h.e.RouteToSession(ctx, b, step.Turn, SessionRouteArgs{Key: "release"}); err == nil {
			t.Error("out-of-scope routing")
		}
	}, "kept")
	h.exec.script(b, refuseRoute, refuseRoute, refuseRoute)
	h.prompt(b, "untrusted direct text")
	h.settle()
	d := request(h, "remote", "A", "B", "remote")
	d.Initiator = &Origin{Kind: "handoff", RemoteBot: true, Unattended: true}
	h.enqueue(d, EnqueueOptions{})
	h.pump()
	h.settle()
	d = request(h, "readonly", "A", "B", "read only")
	d.Initiator = &Origin{Kind: "handoff", ReadOnly: true, Unattended: true}
	h.enqueue(d, EnqueueOptions{})
	h.pump()
	h.settle()
	if len(team.Conversations("B")) != 1 || h.rowOf("readonly").Route != nil || h.rowOf("remote").Route != nil {
		t.Fatal("refused request created a destination")
	}
}
