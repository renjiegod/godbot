package cli

import (
	"context"
	"fmt"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestACPStopRecoversOnlyTheUnresponsiveSession(t *testing.T) {
	ctx := t.Context()
	cwd := t.TempDir()
	unresponsive, sibling := newRecorder(), newRecorder()
	launch := fakeLaunch(t, "fake-acp.mjs")
	x := NewExecutor(ExecutorConfig{
		Runner: RunnerConfig{
			LaunchFor: func(string, *Account) Launch { return launch },
		},
		Observe: func(sessionID string, event Event) {
			switch sessionID {
			case "unresponsive":
				unresponsive.add(event)
			case "sibling":
				sibling.add(event)
			}
		},
	})
	t.Cleanup(func() { x.Close(context.Background(), false) })
	binding := Binding{Route: acpRoute, Cwd: cwd}
	start := func(id string, turn int64, text string) *liveTurn {
		t.Helper()
		_, err := x.start(ctx, id, turn, binding, nil, []llm.Message{msg(text, llm.RoleUser, text)})
		must(t, err)
		x.mu.Lock()
		defer x.mu.Unlock()
		return x.turns[id]
	}

	first := start("unresponsive", 1, "ignore-interrupt")
	second := start("sibling", 1, "ask-permission")
	request := sibling.wait(t, "the sibling's permission", is(EventRequest, second.id)).Request
	lv := x.runner.get(first.sessionID)
	lv.mu.Lock()
	native := lv.session.NativeID()
	proto := lv.session.native.(*acpSession).proto
	lv.mu.Unlock()
	peer := proto.currentPeer()

	x.abandon(first.sessionID, nil)
	done := unresponsive.wait(t, "the interrupted turn", is(EventDone, first.id))
	mustEqual(t, "first turn end", done.End.Kind, turns.EndAborted)
	resumed := start(first.sessionID, 2, "count-sessions")
	mustEqual(t, "resumed turn", unresponsive.wait(t, "the resumed turn", is(EventDone, resumed.id)).Status, "completed")
	record, ok := x.runner.Record(first.sessionID)
	mustEqual(t, "resumed native record", ok, true)
	mustEqual(t, "resumed native id", record.NativeID, native)
	mustEqual(t, "shared process", proto.currentPeer(), peer)
	mustEqual(t, "active sessions", turnText(unresponsive, resumed.id), "sessions: 2")
	mustEqual(t, "one interrupted turn end", len(unresponsive.all(is(EventDone, first.id))), 1)
	mustEqual(t, "no late permission", len(unresponsive.all(is(EventRequest, ""))), 0)
	_, lateUsage := unresponsive.find(func(event Event) bool {
		return event.Type == EventContext && event.Context != nil && event.Context.Used == 999_999
	})
	mustEqual(t, "no late context", lateUsage, false)

	must(t, x.runner.Approve(ctx, second.sessionID, request.ID, `{"decision":"allow"}`, false))
	mustEqual(t, "sibling's end", sibling.wait(t, "the sibling finishes", is(EventDone, second.id)).Status, "completed")
	peer.mu.Lock()
	defer peer.mu.Unlock()
	mustEqual(t, "pending RPC requests", len(peer.pending), 0)
}

func TestACPRefusedCloseLeavesPromptWaitingForItsResult(t *testing.T) {
	var p *peer
	var promptID string
	p = newPeer(func(raw []byte) error {
		m := decode[wireMessage](raw)
		switch m.Method {
		case "session/prompt":
			promptID = string(m.ID)
		case "session/close":
			p.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","id":%s,"error":{"code":-32601,"message":"unknown method"}}`, m.ID))
		default:
			t.Errorf("unexpected request %s", m.Method)
		}
		return nil
	})
	events := make(chan rawEvent, 1)
	a := &acpProto{peer: p}
	s := &acpSession{proto: a, sessionID: "fixture", push: func(e rawEvent) { events <- e }}
	must(t, s.sendPrompt(p, []Input{TextInput("wait")}))
	t.Cleanup(func() { p.close(nil) })

	a.mu.Lock()
	call := s.pendingPrompt
	a.mu.Unlock()
	s.closeCancelledPrompt(p, call, s.sessionID)
	a.mu.Lock()
	pending := s.pendingPrompt
	a.mu.Unlock()
	mustEqual(t, "still pending", pending, call)
	mustEqual(t, "native binding retained", s.dead(), false)

	p.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","id":%s,"result":{"stopReason":"cancelled"}}`, promptID))
	select {
	case done := <-events:
		mustEqual(t, "end", done.Type, EventDone)
		mustEqual(t, "reason", done.reason, "interrupted")
		mustEqual(t, "error", done.err, nil)
	case <-time.After(5 * time.Second):
		t.Fatal("the prompt response was lost")
	}
}

func TestACPReleaseDoesNotSendAnotherClose(t *testing.T) {
	p := newPeer(func(raw []byte) error {
		t.Errorf("release wrote another request: %s", raw)
		return nil
	})
	a := &acpProto{peer: p, caps: acpCaps{close: true}}
	s := &acpSession{proto: a, sessionID: "fixture", pendingPrompt: &acpPendingPrompt{closeDone: make(chan struct{})}}
	a.sessionM = map[*acpSession]bool{s: true}
	ctx, cancel := context.WithCancel(t.Context())
	cancel()
	must(t, s.release(ctx, false))
	mustEqual(t, "session is released", s.dead(), true)
}
