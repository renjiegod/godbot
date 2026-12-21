package team

import (
	"encoding/json"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/turns"
)

func TestOnlyToolsDelegateGroupWork(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B", "C")
	h.r.Relay("g", []Post{{Text: "brief"}})
	first := h.delivered(1)[0]
	src := turns.Source{Role: "room", ExchangeID: first.ExchangeID, RoomID: "g", GroupParent: 1}
	h.r.RoomStepText(first.SessionID, src, "Plan: @BotC and @all", true)
	if _, err := h.r.DelegateRoom(first.SessionID, src, "B", "Review the mention @BotC"); err != nil {
		t.Fatal(err)
	}
	next := h.delivered(2)[1]
	if next.To != "B" || next.AskedBy != "A" {
		t.Fatalf("wrong target %+v", next)
	}
	if _, err := h.r.DelegateRoom(next.SessionID, turns.Source{}, "A", "cycle"); err == nil {
		t.Fatal("cycle accepted")
	}
	h.answer(first.ExchangeID, "@BotC will not be called")
	h.answer(next.ExchangeID, "result @BotC")
	result := h.delivered(3)[2]
	if result.To != "A" || result.AskedBy != "" {
		t.Fatalf("wrong return %+v", result)
	}
	h.answer(result.ExchangeID, "@all complete")
	h.idle()
	if len(h.engine.deliveries()) != 3 {
		t.Fatal(h.engine.deliveries())
	}
}

func TestGroupSelectedIDsSurviveReplayAndRemoval(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B", "C")
	for _, r := range []*turns.GroupRoute{{Reason: "silent", IDs: []string{}}, {Reason: "manual", IDs: []string{"gone"}}} {
		h.r.Relay("g", []Post{{Text: "@BotC", Route: r}})
		h.idle()
	}
	if len(h.engine.deliveries()) != 0 {
		t.Fatal("empty/removed recipients must not fall through to mentions or admin")
	}
	h.r.Relay("g", []Post{{Text: "@BotC", Route: &turns.GroupRoute{Reason: "manual", IDs: []string{"A", "B"}}}})
	for _, d := range h.delivered(2) {
		if d.To == "C" {
			t.Fatal("text overrode confirmed ids")
		}
		h.answer(d.ExchangeID, "ok")
	}
	h.idle()
	h.r.LateRoomReply(sessionOf("g", "B"), turns.Source{RoomID: "g"}, "@BotC late", true, 1)
	h.waitFor("late post", func() bool { h.engine.mu.Lock(); defer h.engine.mu.Unlock(); return len(h.engine.followups) == 1 })
	h.engine.mu.Lock()
	posts := postsOf(h.engine.followups)
	h.engine.mu.Unlock()
	h.r.Relay("g", posts)
	h.idle()
	if len(h.engine.deliveries()) != 2 {
		t.Fatal("late text started another call")
	}
}

func TestRecordOnlyMediaDoesNotTravelOnNextCall(t *testing.T) {
	h := newRoundsHarness(t, "smart", "A", "B")
	h.r.Relay("g", []Post{{Text: "note", Route: &turns.GroupRoute{IDs: []string{}, Reason: "manual"}, Images: []json.RawMessage{json.RawMessage(`{"id":"private-note"}`)}}})
	h.idle()
	h.r.Relay("g", []Post{{Text: "@BotA hello"}})
	d := h.delivered(1)[0]
	if len(d.Images) != 0 || len(d.Files) != 0 {
		t.Fatal("an unrelated turn received the note attachment")
	}
	h.answer(d.ExchangeID, "ok")
	h.idle()
}

func TestGroupDelegationReturnsFromLeaves(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B", "C")
	h.r.Relay("g", []Post{{Text: "coordinate"}})
	a := h.delivered(1)[0]
	if _, err := h.r.DelegateRoom(a.SessionID, turns.Source{GroupParent: 1}, "B", "implement"); err != nil {
		t.Fatal(err)
	}
	b := h.delivered(2)[1]
	if _, err := h.r.DelegateRoom(b.SessionID, turns.Source{GroupParent: 1, AskedBy: "A"}, "C", "verify"); err != nil {
		t.Fatal(err)
	}
	c := h.delivered(3)[2]
	if _, err := h.r.DelegateRoom(c.SessionID, turns.Source{GroupParent: 1, AskedBy: "B"}, "A", "cycle"); err == nil {
		t.Fatal("accepted C -> A while A -> B -> C is outstanding")
	}
	h.answer(a.ExchangeID, "coordinating")
	h.answer(b.ExchangeID, "testing")
	h.answer(c.ExchangeID, "tests passed")
	review := h.delivered(4)[3]
	if review.To != "B" {
		t.Fatal("A was called before B could review C")
	}
	h.answer(review.ExchangeID, "ready to ship")
	final := h.delivered(5)[4]
	if final.To != "A" || !strings.Contains(final.Text, "ready to ship") {
		t.Fatalf("missing final result: %+v", final)
	}
	h.answer(final.ExchangeID, "accepted")
	h.idle()
	if len(h.engine.deliveries()) != 5 {
		t.Fatal(h.engine.deliveries())
	}
}

func TestGroupLateDelegationReturnsQueueMessage(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B", "C")
	h.r.Relay("g", []Post{{Text: "question"}})
	a := h.delivered(1)[0]
	h.answer(a.ExchangeID, "answer")
	h.idle()
	post, err := h.r.DelegateRoom(a.SessionID, turns.Source{GroupParent: 1}, "B", "verify @BotC")
	if err != nil || post == nil || post.SessionID == "" {
		t.Fatalf("missing followup: %+v %v", post, err)
	}
	var source turns.Source
	if err := json.Unmarshal(post.Message.Source, &source); err != nil || source.GroupRoute == nil || len(source.GroupRoute.IDs) != 1 || source.GroupRoute.IDs[0] != "B" || source.GroupRoute.Reason != "delegate" {
		t.Fatalf("wrong destination: %+v %v", source, err)
	}
}
