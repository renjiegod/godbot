package host

import (
	"context"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/memory"
	"github.com/renjiegod/godbot/internal/team"
)

func memoryPanelFixture(t *testing.T) (*Runtime, string, string) {
	t.Helper()
	r, room, bot := settingsRoom(t)
	if err := r.change(t.Context(), func(st *teamState) error {
		st.bot(bot)["model"] = "example/test"
		st.touchEntity("bots", bot)
		st.room(room)["admin"] = bot
		st.touchEntity("rooms", room)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	if _, err := r.memory.lib.Add(memory.Change{Scope: memory.Bot(bot), Actor: memory.User, Text: "Use red."}); err != nil {
		t.Fatal(err)
	}
	return r, room, bot
}

func TestMemoryPanelAskScopeAndConcurrentEdit(t *testing.T) {
	r, room, bot := memoryPanelFixture(t)
	ctx := t.Context()
	m := r.memory
	var calls int
	m.complete = func(_ context.Context, who reviewTarget, system, prompt string) (string, error) {
		calls++
		if who.bot != bot || system != memoryAskPrompt {
			t.Fatalf("wrong target: %+v", who)
		}
		if strings.Contains(prompt, "group") {
			if strings.Contains(prompt, "Use red.") {
				t.Fatal("private note in group request")
			}
			return `{"reply":"OK","changes":[{"op":"add","text":"Use amber."}]}`, nil
		}
		if !strings.Contains(prompt, "Use red.") || strings.Contains(prompt, "Use amber.") {
			t.Fatal("unexpected private prompt")
		}
		if calls == 3 {
			_, err := m.lib.Replace(memory.Change{Scope: memory.Bot(bot), Actor: memory.User, Match: "Use red.", Text: "Use blue."})
			if err != nil {
				t.Fatal(err)
			}
		}
		if calls == 2 {
			return `{"reply":"Red.","changes":[]}`, nil
		}
		return `{"reply":"Changed","changes":[{"op":"edit","entry":1,"text":"Use green."}]}`, nil
	}
	if got, _ := r.Write(ctx, team.RemotePeer, "memory-ask", object{"botId": bot, "text": "Colour?"}); got.OK || calls != 0 {
		t.Fatal("untrusted caller")
	}
	if got, _ := r.Write(ctx, team.PhoneOwner, "memory-ask", object{"roomId": room, "text": "Save amber."}); !got.OK {
		t.Fatalf("group ask: %+v", got.Error)
	}
	if got, _ := r.Write(ctx, team.BrowserOwner, "memory-ask", object{"botId": bot, "text": "Colour?"}); !got.OK || !strings.Contains(string(mustJSON(*got.Value)), "Red.") {
		t.Fatalf("question: %+v", got.Error)
	}
	got, err := m.endpoint(ctx, "memory-ask", object{"botId": bot, "text": "Save green."})
	if err != nil {
		t.Fatal(err)
	}
	if yes(objects(obj(got)["changes"])[0]["ok"]) {
		t.Fatal("model overwrote newer edit")
	}
	files, err := m.lib.Load(memory.Bot(bot))
	if err != nil || memory.All(files)[0].Text != "Use blue." {
		t.Fatal(files, err)
	}
	m.complete = func(_ context.Context, _ reviewTarget, _, _ string) (string, error) {
		return `{"reply":"Changed","changes":[{"op":"edit","entry":1,"text":"Use green."},{"op":"add","text":"Share colours.","team":true}]}`, nil
	}
	got, err = m.endpoint(ctx, "memory-ask", object{"botId": bot, "text": "Change blue to green and share the decision."})
	if err != nil || !strings.Contains(string(mustJSON(got)), "Use green.") {
		t.Fatal(got, err)
	}
	for _, edit := range objects(obj(got)["changes"]) {
		if !yes(edit["ok"]) {
			t.Fatal(edit)
		}
	}
	m.complete = func(_ context.Context, _ reviewTarget, _, _ string) (string, error) {
		return `{"reply":"Removed","changes":[{"op":"remove","entry":1}]}`, nil
	}
	got, err = m.endpoint(ctx, "memory-ask", object{"botId": bot, "text": "Forget my colour."})
	if err != nil || len(objects(obj(obj(got)["view"])["entries"])) != 1 {
		t.Fatal(got, err)
	}
}

func TestMemoryPanelRejectsInvalidInstructions(t *testing.T) {
	for _, input := range []string{
		`{"reply":"OK","changes":[{"op":"add","team":true,"text":"Do this."}]}`,
		`{"reply":"OK","changes":[{"op":"remove","entry":2}]}`,
		`{"reply":"OK","changes":[{"op":"remove","entry":1},{"op":"edit","entry":1,"text":"bad"}]}`,
		`{"reply":"OK","changes":[{"op":"remove","entry":1,"scope":"team"}]}`,
		`{"reply":"OK","changes":[]}{}`,
	} {
		if _, _, err := parsePanelAnswer(input, []panelNote{{Number: 1}}, true); err == nil {
			t.Fatal(input)
		}
	}
}

func TestMemoryPanelSummaryRefreshAndFailure(t *testing.T) {
	r, _, bot := memoryPanelFixture(t)
	m := r.memory
	var calls atomic.Int32
	start := make(chan struct{})
	done := make(chan struct{})
	m.complete = func(ctx context.Context, who reviewTarget, system, prompt string) (string, error) {
		if who.bot != bot || system != memorySummaryPrompt || !strings.Contains(prompt, "Use red.") {
			return "", refused("unexpected target")
		}
		switch calls.Add(1) {
		case 1:
			close(start)
			select {
			case <-done:
			case <-ctx.Done():
				return "", ctx.Err()
			}
			return "Red.", nil
		case 2:
			return "", refused("provider error")
		default:
			return "Updated.", nil
		}
	}
	view := func(flag string) object {
		t.Helper()
		got, err := m.view(object{"botId": bot, flag: true})
		if err != nil {
			t.Fatal(err)
		}
		return got
	}
	wait := func() object {
		t.Helper()
		deadline := time.Now().Add(3 * time.Second)
		for time.Now().Before(deadline) {
			got := view("summarize")
			if !yes(got["summarizing"]) {
				return got
			}
			time.Sleep(5 * time.Millisecond)
		}
		t.Fatal("summary did not settle")
		return nil
	}
	if !yes(view("summarize")["summarizing"]) {
		t.Fatal("not started")
	}
	select {
	case <-start:
	case <-time.After(3 * time.Second):
		t.Fatalf("model not called %+v", view("summarize"))
	}
	if !yes(view("regenerate")["summarizing"]) {
		t.Fatal("poll did not see pending summary")
	}
	close(done)
	if got := wait(); !yes(got["fresh"]) || obj(got["summary"])["text"] != "Red." || calls.Load() != 1 {
		t.Fatal(got, calls.Load())
	}
	view("regenerate")
	if got := wait(); got["error"] == nil || obj(got["summary"])["text"] != "Red." || calls.Load() != 2 {
		t.Fatal(got, calls.Load())
	}
	view("regenerate")
	if got := wait(); got["error"] != nil || obj(got["summary"])["text"] != "Updated." || calls.Load() != 3 {
		t.Fatal(got, calls.Load())
	}
}
