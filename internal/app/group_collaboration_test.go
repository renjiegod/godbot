package app

import (
	"context"
	"strings"
	"sync"
	"testing"

	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func TestGroupDeferredImagePreservesBothMentions(t *testing.T) {
	b := seedBot{id: "bot-builder", name: "Builder", model: lead.model}
	c := seedBot{id: "bot-reviewer", name: "Reviewer", model: lead.model}
	h := newG2Host(t, lead, b, c)
	h.start()
	release := make(chan struct{})
	open := sync.OnceFunc(func() { close(release) })
	defer open()
	h.model.Respond(func(ctx context.Context, call fakemessages.Call) any {
		s := call.LastUserInput()
		if strings.Contains(s, "route-followup") {
			return "route-second-reply"
		}
		if strings.Contains(s, "route-screenshot") {
			return "route-image-reply"
		}
		if strings.Contains(s, "route-hold") {
			select {
			case <-release:
				return "route-first-reply"
			case <-ctx.Done():
				return "cancelled"
			}
		}
		return fakemessages.DefaultReply
	})
	var room struct{ ID string }
	h.call("create-room", map[string]any{"name": "route", "members": []string{lead.id, b.id, c.id}}, &room)
	h.call("send", map[string]any{"sessionId": room.ID, "text": "@Lead route-hold"}, nil)
	h.model.Wait(t, "admin call", func(c []fakemessages.Call) bool { return len(fakemessages.Matching(c, inputHas("route-hold"))) > 0 })
	var staged struct{ ID string }
	h.call("stage-image", map[string]any{"mediaType": "image/png", "data": pixelPNG}, &staged)
	h.call("send", map[string]any{"sessionId": room.ID, "text": "@Builder route-screenshot", "images": []string{staged.ID}}, nil)
	h.call("send", map[string]any{"sessionId": room.ID, "text": "@Reviewer route-followup"}, nil)
	until(t, "3 group relay records", func() bool {
		count := 0
		for _, e := range h.events(room.ID) {
			if e.Type == session.TypeToolResult && strings.Contains(string(e.Data), "group_relay") {
				count++
			}
		}
		return count >= 3
	})
	open()
	until(t, "followup", func() bool { return hasRow(h.groupRows(room.ID), c.id, "route-second-reply") })
	until(t, "settled", func() bool {
		var entries []any
		h.call("room-progress", map[string]any{"roomId": room.ID}, &entries)
		return len(entries) == 0
	})

	rows := h.groupRows(room.ID)
	if !hasRow(rows, b.id, "route-image-reply") || !hasRow(rows, c.id, "route-second-reply") {
		t.Fatalf("lost addressed message: %+v", rows)
	}
	var count int
	for _, call := range h.model.Calls() {
		if strings.Contains(call.LastUserInput(), "route-followup") && strings.Contains(call.LastUserInput(), `"type":"image"`) {
			t.Fatal("Reviewer received another call's media")
		}
		if strings.Contains(call.LastUserInput(), "route-screenshot") && !strings.Contains(call.LastUserInput(), "route-followup") && strings.Contains(call.LastUserInput(), `"type":"image"`) {
			count++
		}
	}
	if count != 1 {
		t.Fatalf("image deliveries to Builder = %d", count)
	}
	h.restart()
	var history struct{ Messages []map[string]any }
	h.call("group-search", map[string]any{"roomId": room.ID, "discussion": true}, &history)
	for _, test := range []struct{ id, text string }{{b.id, "@Builder route-screenshot"}, {c.id, "@Reviewer route-followup"}} {
		found := false
		for _, m := range history.Messages {
			if m["text"] == test.text {
				if status, ok := m["delivery"].(map[string]any); ok && status[test.id] == "posted" {
					found = true
				}
			}
		}
		if !found {
			t.Fatalf("history %v", history.Messages)
		}
	}
	if r := h.try("send", map[string]any{"sessionId": room.ID, "text": "@Missing hello"}); r.OK {
		t.Fatal("unknown mention went to admin")
	}
}

func TestGroupPrivateReportRoundTrip(t *testing.T) {
	worker := seedBot{id: "bot-worker", name: "Worker", model: lead.model}
	h := newG2Host(t, lead, worker)
	h.start()
	var room struct{ ID string }
	h.call("create-room", map[string]any{"name": "Studio", "members": []string{lead.id, worker.id}}, &room)
	var once sync.Once
	h.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		s := call.LastUserInput()
		if strings.Contains(s, "replies to your post") && strings.Contains(s, "report-result") {
			return "back-in-origin"
		}
		if strings.Contains(s, "review-marker") {
			return "report-result"
		}
		var reply any = "queued"
		if strings.Contains(s, "please-ask") {
			once.Do(func() {
				reply = []map[string]any{fakemessages.ToolUse("", "post_to_group", map[string]any{"group": "Studio", "message": "@Lead review-marker", "recipients": []string{"Worker"}, "report_back": true})}
			})
		}
		return reply
	})
	h.call("send", map[string]any{"sessionId": lead.id, "text": "please-ask"}, nil)
	h.answer(lead.id, "back-in-origin")
	h.idle(h.part(lead.id))
	if len(calls(h.model, inputHas("replies to your post"))) != 1 {
		t.Fatal("report missing or repeated")
	}
	if !hasRow(h.groupRows(room.ID), worker.id, "report-result") {
		t.Fatal("missing actual member reply")
	}
}

func TestGroupGoalRunsThroughMemberAndAdmin(t *testing.T) {
	worker := seedBot{id: "bot-worker", name: "Worker", model: lead.model}
	h := newG2Host(t, lead, worker)
	h.start()
	var room struct{ ID string }
	h.call("create-room", map[string]any{"name": "Studio", "members": []string{lead.id, worker.id}}, &room)
	var draft, workerCall, review, finish sync.Once
	h.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		s := call.LastUserInput()
		var reply any = "noted"
		invoke := func(name string, args map[string]any) { reply = []map[string]any{fakemessages.ToolUse("", name, args)} }
		switch {
		case strings.Contains(s, "Review the reports."):
			review.Do(func() { invoke("group_goal", map[string]any{"action": "pass", "evidence": "checks passed"}) })
		case strings.Contains(s, "Work on your pending stage task"):
			workerCall.Do(func() { invoke("group_task", map[string]any{"action": "complete", "result": "checked 42"}) })
		case strings.Contains(s, "align on the objective"):
			draft.Do(func() {
				invoke("group_goal", map[string]any{"action": "start", "objective": "Build", "acceptance": "verified", "stages": []any{map[string]any{"title": "Check", "acceptance": "confirmed", "tasks": []any{map[string]any{"bot": "Worker", "task": "test stage"}}}}})
			})
		case strings.Contains(s, "checks passed") && strings.Contains(s, "tool_result"):
			finish.Do(func() {
				invoke("group_goal", map[string]any{"action": "complete", "summary": "ready", "evidence": "verified 42"})
			})
		}
		return reply
	})
	h.call("goal-draft", map[string]any{"roomId": room.ID, "text": "Check goal"}, nil)
	defer func() {
		if t.Failed() {
			for _, c := range h.model.Calls() {
				t.Logf("%.340s", c.LastUserInput())
			}
		}
	}()
	until(t, "worker execution and admin review", func() bool { return groupGoalRoom(t, h, room.ID, "state", nil).Goal.Status == "complete" })
}
