package turns

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
)

// nativeExec is the harness's executor with a CLI that takes a request into its
// live native turn (a Codex steer).
type nativeExec struct {
	*fakeExec
	mu      sync.Mutex
	send    func(text string) (bool, error)
	read    func(json.RawMessage, string) (NativeDelivery, bool)
	sent    []string
	refusal error
}

func (n *nativeExec) NativeInboxRoute(provider string) bool { return provider == "native" }

func (n *nativeExec) InboxTarget(string) (NativeTarget, bool) {
	return NativeTarget{Binding: json.RawMessage(`{"route":"native","cliSessionId":"thread-1","cwd":"/work","turnId":"native-1"}`),
		Send: func(_ context.Context, text string) (bool, error) {
			n.mu.Lock()
			n.sent = append(n.sent, text)
			send := n.send
			n.mu.Unlock()
			return send(text)
		}}, true
}

func (n *nativeExec) InboxBusy(string) bool { return false }

func (n *nativeExec) InboxReady(string, bool) func(context.Context) error {
	n.mu.Lock()
	defer n.mu.Unlock()
	if n.refusal == nil {
		return nil
	}
	refusal := n.refusal
	return func(context.Context) error { return refusal }
}

func (n *nativeExec) ReadInboxDelivery(_ context.Context, _ string, binding json.RawMessage, marker string) (NativeDelivery, bool) {
	if n.read != nil {
		return n.read(binding, marker)
	}
	return NativeDelivery{}, false
}

func (n *nativeExec) AllowInboxSteer(string, Origin, Origin) bool { return true }

func (n *nativeExec) texts() []string {
	n.mu.Lock()
	defer n.mu.Unlock()
	return append([]string(nil), n.sent...)
}

// nativePair is inboxPair with B's CLI taking native steers.
func nativePair(t *testing.T, send func(string) (bool, error)) (*harness, *nativeExec, string) {
	h, _, team := newInboxHarness(t)
	native := &nativeExec{fakeExec: h.exec, send: send}
	h.executor = native
	h.restartWith(team)
	h.bot("A", "Ann")
	b := h.bot("B", "Bea")
	h.start()
	h.pump()
	return h, native, b
}

func steerRequest(h *harness, id string) Delivery {
	d := request(h, id, "A", "B", "confirm the checklist")
	d.Steer = true
	d.Initiator = &Origin{Kind: "handoff", RootKind: "person", Unattended: true, DelegatedBy: "A"}
	return d
}

// A request steers the live native turn of a busy CLI recipient and is accepted
// when the CLI takes it; its input carries the marker the CLI's history keeps.
func TestNativeSteerAccepted(t *testing.T) {
	h, native, b := nativePair(t, func(string) (bool, error) { return false, nil })
	entered, release := make(chan struct{}, 1), make(chan struct{})
	h.exec.script(b, hold(entered, release))
	h.prompt(b, "busy")
	h.wait(entered)
	h.enqueue(steerRequest(h, "r1"), EnqueueOptions{})
	h.pump()
	h.waitFor("the steer is accepted", func() bool { return h.rowOf("r1").State == RowAccepted })
	row := h.rowOf("r1")
	if row.Attempt == nil || !row.Attempt.Steered || row.Attempt.Turn == nil || *row.Attempt.Turn != 1 ||
		!strings.Contains(string(row.Attempt.Native), "thread-1") {
		t.Fatalf("attempt %+v", row.Attempt)
	}
	sent := native.texts()
	if len(sent) != 1 || !strings.Contains(sent[0], "confirm the checklist") || !strings.HasSuffix(sent[0], "\n\n"+InboxMarker("r1")) {
		t.Fatalf("sent %q", sent)
	}
	close(release)
	h.settle()
	h.pump()
	if got := h.rowOf("r1").State; got != RowReplied {
		t.Fatalf("the steered turn's end left the row %s", got)
	}
}

// A steer the CLI refuses outright goes back to the queue and is read in a turn of
// its own; one whose answer was lost is checked instead of sent again.
func TestNativeSteerRefusedOrUnknown(t *testing.T) {
	for _, tc := range []struct {
		name    string
		unknown bool
		want    string
	}{{"refused", false, RowQueued}, {"unknown", true, RowBlocked}} {
		t.Run(tc.name, func(t *testing.T) {
			h, native, b := nativePair(t, func(string) (bool, error) { return tc.unknown, errors.New("no live turn") })
			entered, release := make(chan struct{}, 1), make(chan struct{})
			h.exec.script(b, hold(entered, release))
			h.prompt(b, "busy")
			h.wait(entered)
			h.enqueue(steerRequest(h, "r1"), EnqueueOptions{})
			h.pump()
			h.waitFor("the steer is answered", func() bool { return len(native.texts()) == 1 && h.rowOf("r1").State != RowSending })
			row := h.rowOf("r1")
			if row.State != tc.want || (!tc.unknown && row.Args.Steer) {
				t.Fatalf("row %+v", row)
			}
			if tc.unknown && (row.Reason != "ENGINE_RECEIPT_UNKNOWN" || row.Check == 0) {
				t.Fatalf("row %+v", row)
			}
			close(release)
			h.settle()
			h.pump()
			h.settle()
			if !tc.unknown {
				if texts := relayTexts(h.turn(b, 2)); len(texts) != 1 || !strings.HasSuffix(texts[0], "confirm the checklist") {
					t.Fatalf("turn 2 read %v", texts)
				}
			}
		})
	}
}

func TestNativeSteerUnknownUsesReceiptAfterHostTurnEnds(t *testing.T) {
	const nativeReply = "answer after the native marker"
	const hostReply = "answer to the original prompt"
	for _, tc := range []struct {
		name, reply    string
		pending        bool
		receiptMissing bool
	}{
		{name: "completed", reply: nativeReply},
		{name: "inProgress", pending: true, reply: nativeReply},
		{name: "receipt unavailable after acceptance", pending: true, receiptMissing: true, reply: hostReply},
	} {
		t.Run(tc.name, func(t *testing.T) {
			h, native, b := nativePair(t, func(string) (bool, error) { return true, errors.New("lost steer acknowledgement") })
			var pending atomic.Bool
			pending.Store(tc.pending)
			native.read = func(json.RawMessage, string) (NativeDelivery, bool) {
				if pending.Load() {
					return NativeDelivery{TurnID: "native-1", Status: "inProgress"}, true
				}
				if tc.receiptMissing {
					return NativeDelivery{}, false
				}
				return NativeDelivery{TurnID: "native-1", Status: "completed", Text: nativeReply}, true
			}
			entered, release := make(chan struct{}, 1), make(chan struct{})
			h.exec.script(b, streamThen(func(ctx context.Context, _ *Step) {
				entered <- struct{}{}
				select {
				case <-release:
				case <-ctx.Done():
				}
			}, hostReply))
			h.prompt(b, "busy")
			h.wait(entered)
			h.enqueue(steerRequest(h, "r1"), EnqueueOptions{})
			h.pump()
			h.waitFor("lost steer acknowledgement", func() bool {
				return h.rowOf("r1").Reason == "ENGINE_RECEIPT_UNKNOWN"
			})
			close(release)
			h.settle()
			if end := lastEnd(t, h.events(b)); end.Kind != EndCompleted {
				t.Fatalf("host turn ended with %+v", end)
			}

			h.later(inboxCheck)
			a := h.e.chatOf("A")
			if tc.pending {
				h.waitFor("in-progress native receipt", func() bool {
					h.pump()
					return h.rowOf("r1").State == RowAccepted || h.rowOf("r1").State == RowReplied
				})
				row := h.rowOf("r1")
				if row.State != RowAccepted || row.Check <= h.clock.millis() || len(relays(h.events(a), "reply")) != 0 {
					t.Fatalf("expected pending native receipt, got state=%s check=%d", row.State, row.Check)
				}
				pending.Store(false)
				h.later(inboxCheck)
			}
			h.waitFor("completed native receipt", func() bool {
				h.pump()
				return h.rowOf("r1").State == RowReplied
			})
			h.pump()
			h.settle()
			replies := relays(h.events(a), "reply")
			if len(replies) != 1 || replies[0].source.ReplyTo != "r1" || replies[0].text != "[Reply from Bea]\n"+tc.reply {
				t.Fatalf("requester received %+v, want one reply with %q", replies, tc.reply)
			}
		})
	}
}

// A route check that fails before the offer blocks the row without staging it, so
// its sender reads it as blocked, and the check runs again on the retry.
func TestNativeReadinessBlocksBeforeStaging(t *testing.T) {
	h, native, b := nativePair(t, func(string) (bool, error) { return false, nil })
	native.mu.Lock()
	native.refusal = &llm.Failure{Code: "UNSUPPORTED_REASONING_EFFORT", Message: "effort high is not offered"}
	native.mu.Unlock()
	h.enqueue(request(h, "r1", "A", "B", "count the crates"), EnqueueOptions{})
	h.pump()
	h.waitFor("the check ran", func() bool {
		h.pump()
		return h.rowOf("r1").State == RowBlocked
	})
	if row := h.rowOf("r1"); row.Reason != "UNSUPPORTED_REASONING_EFFORT" || row.Attempt != nil || row.RetryAt == 0 {
		t.Fatalf("row %+v", row)
	}
	if events := h.events(b); len(turnsOf(events)) != 0 {
		t.Fatalf("the blocked row reached the recipient: %d turns", len(turnsOf(events)))
	}
	native.mu.Lock()
	native.refusal = nil
	native.mu.Unlock()
	h.later(inboxRetryMin)
	deadline := time.Now().Add(5 * time.Second)
	for h.rowOf("r1").State != RowReplied && time.Now().Before(deadline) {
		h.pump()
		time.Sleep(time.Millisecond)
	}
	if got := h.rowOf("r1"); got.State != RowReplied {
		t.Fatalf("after the fix the row is %+v", got)
	}
}

func TestNativeInboxRestartAfterOwnerSteer(t *testing.T) {
	for _, tc := range []struct {
		name, receipt string
		steer         bool
		pending       bool
		lostReceipt   bool
	}{
		{name: "interrupted predecessor", receipt: "interrupted", steer: true},
		{name: "completed predecessor", receipt: "completed", steer: true},
		{name: "running predecessor", receipt: "interrupted", steer: true, pending: true},
		{name: "lost acceptance receipt", receipt: "interrupted", steer: true, lostReceipt: true},
		{name: "completed latest attempt", receipt: "completed"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			h, store, team := newInboxHarness(t)
			reads := make(chan string, 4)
			var predecessorRead atomic.Bool
			h.executor = &nativeExec{fakeExec: h.exec, read: func(raw json.RawMessage, marker string) (NativeDelivery, bool) {
				var binding struct{ TurnID string }
				if err := json.Unmarshal(raw, &binding); err != nil {
					t.Errorf("read native binding: %v", err)
					return NativeDelivery{}, false
				}
				select {
				case reads <- binding.TurnID:
				default:
					t.Error("unexpected repeated native receipt lookup")
				}
				switch {
				case binding.TurnID == "native-1" && marker == "r1":
					return NativeDelivery{TurnID: binding.TurnID, Status: "interrupted"}, true
				case binding.TurnID == "native-2" && strings.HasPrefix(marker, "resume/r1/"):
					if tc.pending && !predecessorRead.Swap(true) {
						return NativeDelivery{TurnID: binding.TurnID, Status: "inProgress"}, true
					}
					return NativeDelivery{TurnID: binding.TurnID, Status: tc.receipt, Text: "answer from native history"}, true
				default:
					t.Errorf("unexpected native receipt lookup: turn=%q marker=%q", binding.TurnID, marker)
					return NativeDelivery{}, false
				}
			}}
			h.restartWith(team)
			t.Cleanup(func() { h.stopHost(false) })
			a := h.bot("A", "Ann")
			b := h.bot("B", "Bea", func(bot *Bot) { bot.Model = "native/m" })
			entered := make(chan struct{}, 1)
			nativeStep := func(turnID, answer string) stepFunc {
				return func(ctx context.Context, step *Step) (StepEnd, error) {
					if err := step.AppendInput(ctx); err != nil {
						return 0, err
					}
					stream, err := step.External(ctx, llm.Request{Provider: "native", Model: "m", Messages: modelInput(ctx, step)},
						func(ctx context.Context, _ llm.Request) (llm.Stream, error) {
							delivery := InboxDeliveryOf(ctx)
							if delivery == nil {
								return nil, errors.New("native step did not receive a Bot inbox delivery")
							}
							if err := delivery.Starting(json.RawMessage(`{"route":"native","cliSessionId":"thread-1","cwd":"/work"}`)); err != nil {
								return nil, err
							}
							delivery.Accepted(mustJSON(map[string]string{"turnId": turnID}))
							return &fakeStream{ctx: ctx}, nil
						})
					if err != nil {
						return 0, err
					}
					defer stream.Close()
					if answer != "" {
						_, err := step.Append(ctx, header(step), assistant(step, llm.Text(answer)))
						return StepCompleted, err
					}
					entered <- struct{}{}
					<-ctx.Done()
					return 0, context.Cause(ctx)
				}
			}
			waitAccepted := func(turn int64) {
				h.waitFor("native delivery acceptance", func() bool {
					h.pump()
					row := h.rowOf("r1")
					return row.State == RowAccepted && row.Attempt != nil && row.Attempt.Turn != nil && *row.Attempt.Turn == turn
				})
				h.wait(entered)
			}
			boot := func() {
				h.restartWith(team)
				h.start()
				h.timers.fire(h.e.cfg.ResumeDelay)
			}

			h.exec.script(b, nativeStep("native-1", ""), nativeStep("native-2", ""))
			h.start()
			h.enqueue(request(h, "r1", "A", "B", "count the crates"), EnqueueOptions{OpenWork: &Work{From: "A", To: "B"}})
			waitAccepted(1)
			h.stopHost(false)
			boot()
			waitAccepted(2)
			if tc.steer {
				h.exec.script(b, hold(entered, nil))
				h.steer(b, "owner follow-up")
				h.wait(entered)
			}
			approval := Approval{Tool: "shell", Reason: "inspect the checklist"}
			if tc.pending {
				h.e.NoteApproval(b, &approval)
			}
			h.stopHost(false)
			if tc.lostReceipt {
				row := h.rowOf("r1")
				row.State, row.AcceptedAt = RowSending, 0
				store.put(FieldInbox, row.ID, row)
			}
			h.exec.script(b, nativeStep("native-4", "answer after restart"))
			boot()
			if tc.pending {
				h.waitFor("native receipt retry", func() bool {
					h.pump()
					row := h.rowOf("r1")
					return row.State == RowAccepted && row.Check > h.clock.millis()
				})
				_ = h.e.Recover(t.Context())
				if saved := h.loadJournal().Turns[b]; saved.Approval == nil || *saved.Approval != approval || len(turnsOf(h.events(b))) != 3 {
					t.Fatalf("recovery should retain turn 3 and its approval while the CLI is running: %+v", saved)
				}
				h.later(inboxCheck)
			}
			h.waitFor("native receipt reconciliation", func() bool {
				h.pump()
				row := h.rowOf("r1")
				return row.State == RowReplied || row.State == RowBlocked && row.Reason == "REPLY_UNKNOWN" && row.Check == 0
			})
			row := h.rowOf("r1")
			if row.State != RowReplied {
				t.Fatalf("native request did not finish: state=%s reason=%s", row.State, row.Reason)
			}
			if tc.pending && (row.Resume == nil || row.Resume.Approval == nil || *row.Resume.Approval != approval) {
				t.Fatalf("resumed request lost its turn 3 approval: %+v", row.Resume)
			}
			h.pump()
			h.settle()
			h.stopHost(false)
			boot()
			h.pump()
			h.settle()

			wants := "answer from native history"
			deliveries := relays(h.events(b), "request")
			if tc.steer {
				wants = "answer after restart"
				if len(deliveries) != 3 || deliveries[2].source.RestartOfTurn == nil || *deliveries[2].source.RestartOfTurn != 3 {
					t.Fatalf("request did not resume from the owner-steered turn: %+v", deliveries)
				}
			} else if len(deliveries) != 2 {
				t.Fatalf("completed native request was replayed: %+v", deliveries)
			}
			if replies := relays(h.events(a), "reply"); len(replies) != 1 || replies[0].source.ReplyTo != "r1" || !strings.Contains(replies[0].text, wants) {
				t.Fatalf("requester received %+v, want one reply containing %q", replies, wants)
			}
			wantReads := 2
			if tc.pending {
				wantReads++
			}
			if len(reads) != wantReads || <-reads != "native-1" || <-reads != "native-2" || tc.pending && <-reads != "native-2" {
				t.Fatal("the two restarts did not reconcile their native receipts")
			}
		})
	}
}
