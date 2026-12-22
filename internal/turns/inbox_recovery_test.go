package turns

import (
	"context"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

// A restart can lose the final state write after the transcript was committed.
// Exercise the same persisted unknown row, including old rows without a timer.
func TestInboxRecoverReceipt(t *testing.T) {
	for _, tc := range []struct {
		name, token, text, code string
		noCheck                 bool
		want                    string
	}{
		{"completed", "tok", "answer", "", true, RowReplied},
		{"partial output then 503", "tok", "partial", "SERVER", false, RowBlocked},
		{"503 without output", "tok", "", "SERVER", false, ""},
		{"wrong attempt", "old", "answer", "", false, ""},
		{"refused before reading", "tok", "", "NO_ADAPTER", false, RowQueued},
	} {
		t.Run(tc.name, func(t *testing.T) {
			h, store, team := newInboxHarness(t)
			h.bot("A", "Ann")
			b := h.bot("B", "Bea")
			turn := int64(1)
			source := Source{Kind: KindBot, Form: "relay", Role: "request", ExchangeID: "r1", InboxAttempt: mustJSON(tc.token)}
			drafts := []session.Draft{
				{Type: session.TypeTurnStart, Data: turnData{Turn: turn}},
				{Type: session.TypeUserMessage, SurfaceOp: session.Append, Data: Message{ID: "m", Role: llm.RoleUser, Content: []llm.Block{llm.Text("first")}, Source: mustJSON(source)}},
			}
			if tc.text != "" {
				drafts = append(drafts, session.Draft{Type: session.TypeAssistantMessage, SurfaceOp: session.Append, Data: map[string]any{"turn": turn, "step": 1, "message": llm.Message{ID: "a", Role: llm.RoleAssistant, Content: []llm.Block{llm.Text(tc.text)}}}})
			}
			end := EndReason{Kind: EndCompleted}
			if tc.code != "" {
				end = EndReason{Kind: EndError, Error: &llm.Failure{Code: tc.code}}
				if tc.code == "SERVER" {
					end.Error.Status = 503
				}
			}
			drafts = append(drafts, session.Draft{Type: session.TypeTurnEnd, Data: turnEndData{Turn: turn, Reason: end}})
			if _, err := h.db.Append(t.Context(), b, drafts...); err != nil {
				t.Fatal(err)
			}
			row := InboxRow{ID: "r1", Conversation: b, Sequence: 1, State: RowBlocked, Reason: "ENGINE_RECEIPT_UNKNOWN",
				Args: request(h, "r1", "A", "B", "first"), Attempt: &InboxAttempt{Token: "tok", Turn: &turn, SessionID: b, Provider: "local-claude-code"}}
			if !tc.noCheck {
				row.Check = h.clock.millis()
			}
			store.put(FieldInbox, row.ID, row)
			h.restartWith(team)
			h.start()
			h.enqueue(request(h, "r2", "A", "B", "second"), EnqueueOptions{})
			h.pump()
			h.settle()
			got := h.rowOf("r1")
			switch tc.want {
			case RowReplied:
				if got.State != RowReplied || h.rowOf("reply/r1").Args.Text != tc.text {
					t.Fatalf("lost reply: %+v", got)
				}
			case RowBlocked:
				if got.AcceptedAt == 0 || got.State != RowBlocked || got.Reason != tc.code || got.RetryAt != 0 || got.Check != 0 {
					t.Fatalf("lost acceptance: %+v", got)
				}
			case RowQueued:
				if got.RetryAt == 0 || got.Reason != tc.code || got.Attempt != nil {
					t.Fatalf("refusal: %+v", got)
				}
				h.later(time.Second)
				h.settle()
			default:
				for range 3 {
					h.later(inboxCheck)
				}
				got = h.rowOf("r1")
				if got.AcceptedAt != 0 || got.RetryAt != 0 || got.Reason != "ENGINE_RECEIPT_UNKNOWN" || got.Attempt == nil ||
					h.rowOf("r2").Attempt != nil || turnCount(h.events(b)) != 1 {
					t.Fatalf("unsafe delivery: %+v", h.rows())
				}
				return
			}
			h.pump()
			h.settle()
			if h.rowOf("r2").AcceptedAt == 0 {
				t.Fatalf("did not resume: %+v", h.rows())
			}
			want := 2
			if tc.want == RowQueued {
				want++
			}
			if got := turnCount(h.events(b)); got != want {
				t.Fatalf("got %d turns, want %d", got, want)
			}
		})
	}
}

func TestInboxAmbiguous503(t *testing.T) {
	h, store, team, a, b := inboxPair(t)
	h.exec.script(b, func(ctx context.Context, step *Step) (StepEnd, error) {
		if err := step.AppendInput(ctx); err != nil {
			return 0, err
		}
		_, err := step.External(ctx, llm.Request{Provider: "local-claude-code", Messages: modelInput(ctx, step)}, func(context.Context, llm.Request) (llm.Stream, error) {
			return nil, &llm.Failure{Code: "LOCAL_AGENT_ERROR", Status: 503, Message: "connection timeout"}
		})
		return 0, err
	})
	h.e.LoadWorks(map[string]Work{"parent": {From: "A", To: "B"}})
	for _, id := range []string{"first", "second", "third", "fourth"} {
		h.enqueue(request(h, id, "A", "B", id), EnqueueOptions{OpenWork: &Work{From: "A", To: "B", Parent: "parent"}})
	}
	h.pump()
	h.settle()
	for range 4 {
		h.later(inboxCheck)
		h.settle()
	}
	row := h.rowOf("first")
	if row.Reason != "ENGINE_RECEIPT_UNKNOWN" || row.AcceptedAt != 0 || row.RetryAt != 0 || turnCount(h.events(b)) != 1 || h.rowOf("second").Attempt != nil {
		t.Fatalf("unexpected retry or bypass: %+v", h.rows())
	}
	lines := h.e.InboxStatusForBot("B", "A")
	if !slices.ContainsFunc(lines, func(line string) bool {
		return strings.Contains(line, "ENGINE_RECEIPT_UNKNOWN") && strings.Contains(line, "503")
	}) {
		t.Fatalf("the head disappeared behind queued requests: %v", lines)
	}
	token := row.Attempt.Token
	stop := func() error { return h.e.StopInboxHead("B", b, "first", token, "browser") }
	for _, bad := range [][4]string{{"A", a, "first", token}, {"B", b, "second", token}, {"B", b, "first", "old"}, {"B", b, "first", ""}} {
		if h.e.StopInboxHead(bad[0], bad[1], bad[2], bad[3], "browser") == nil {
			t.Fatalf("accepted stale selector %v", bad)
		}
	}
	store.failing(FieldWorks)
	if stop() == nil {
		t.Fatal("a failed commit was acknowledged")
	}
	store.healthy()
	h.pump()
	if got := h.rowOf("first"); got.Resolution != nil || got.State != RowBlocked || got.Check == 0 || h.rowOf("second").Attempt != nil ||
		!slices.Equal(h.works()["parent"].Open, []string{"first", "second", "third", "fourth"}) {
		t.Fatalf("stop leaked through rollback: %+v", got)
	}
	if err := stop(); err != nil {
		t.Fatal(err)
	}
	if stop() == nil {
		t.Fatal("stale stop unexpectedly succeeded")
	}
	var saved InboxRow
	if !store.get(FieldInbox, "first", &saved) || saved.State != RowStopped || saved.AcceptedAt != 0 || saved.Check != 0 || saved.RetryAt != 0 ||
		saved.Resolution == nil || saved.Resolution.Actor != "browser" || saved.Resolution.At != h.clock.millis() || saved.Resolution.Action != "stop" ||
		saved.Resolution.Reason != "ENGINE_RECEIPT_UNKNOWN" || saved.Attempt.Token != token || saved.Attempt.FailureStatus != 503 {
		t.Fatalf("missing audit: %+v", saved)
	}
	if !slices.Equal(h.works()["parent"].Open, []string{"second", "third", "fourth"}) {
		t.Fatalf("work tree: %+v", h.works())
	}
	for range 8 {
		h.pump()
		h.settle()
	}
	h.later(inboxCheck)
	h.settle()
	var got []string
	for _, r := range relays(h.events(b), "request") {
		got = append(got, r.source.ExchangeID)
	}
	if !slices.Equal(got, []string{"first", "second", "third", "fourth"}) {
		t.Fatalf("out of order or duplicate: %v", got)
	}
	for _, id := range []string{"second", "third", "fourth"} {
		if h.rowOf(id).AcceptedAt == 0 {
			t.Fatalf("not accepted: %s", id)
		}
	}
	h.models.mu.Lock()
	for _, req := range h.models.requests {
		for _, m := range req.Messages {
			if sourceOf(m).ExchangeID == "first" {
				t.Error("discarded attempt appeared in a later model input")
			}
		}
	}
	h.models.mu.Unlock()
	h.restartWith(team)
	h.start()
	h.pump()
	if got := h.rowOf("first"); got.Resolution == nil || got.State != RowStopped || got.Check != 0 {
		t.Fatalf("stop lost on restart: %+v", got)
	}
}

func TestInboxOnlyCurrentUnconfirmedHead(t *testing.T) {
	h, _, _, _, b := inboxPair(t)
	h.bot("C", "Cy")
	h.enqueue(request(h, "private-head", "C", "B", "private"), EnqueueOptions{})
	h.enqueue(request(h, "tail", "A", "B", "later"), EnqueueOptions{})
	e := h.e
	e.mu.Lock()
	head, tail := e.inbox.rows["private-head"], e.inbox.rows["tail"]
	head.Attempt = &InboxAttempt{Legacy: true, SessionID: b}
	head.State, head.Reason = RowBlocked, "ENGINE_RECEIPT_UNKNOWN"
	e.mu.Unlock()
	if lines := e.InboxStatusForBot("B", "A"); len(lines) != 1 || !strings.Contains(lines[0], "ENGINE_RECEIPT_UNKNOWN") || strings.Contains(lines[0], "private-head") {
		t.Fatalf("wrong visibility: %v", lines)
	}
	e.mu.Lock()
	tail.Attempt = &InboxAttempt{SessionID: b, Token: "next"}
	tail.State, tail.Reason = RowBlocked, "ENGINE_RECEIPT_UNKNOWN"
	e.mu.Unlock()
	if e.StopInboxHead("B", b, "tail", "next", "phone") == nil {
		t.Fatal("stopped a non-head")
	}
	h.team.readOnly = true
	if e.StopInboxHead("B", b, head.ID, "legacy", "browser") == nil {
		t.Fatal("read-only decision")
	}
	h.team.readOnly = false
	if err := e.StopInboxHead("B", b, head.ID, "legacy", "browser"); err != nil {
		t.Fatal(err)
	}
	delivery := &InboxDelivery{ID: tail.ID, e: e, row: tail, attempt: tail.Attempt}
	delivery.Accepted(nil)
	if e.StopInboxHead("B", b, tail.ID, "next", "phone") == nil || h.rowOf(tail.ID).State != RowAccepted {
		t.Fatal("stale decision overrode acceptance")
	}
	h.pump()
	if got := h.rowOf(tail.ID); got.AcceptedAt == 0 || got.Reason != "REPLY_UNKNOWN" || got.RetryAt != 0 {
		t.Fatalf("late acknowledgement did not trigger settlement: %+v", got)
	}
}
