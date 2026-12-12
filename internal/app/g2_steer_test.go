package app

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/host"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

type queuedItem struct {
	ID      string `json:"id"`
	Content []struct {
		Text string `json:"text"`
	} `json:"content"`
}

func (h *g2Host) queue(sessionID string) (nextStep, nextTurn []queuedItem) {
	h.t.Helper()
	var state struct {
		Queue struct {
			NextStep []queuedItem `json:"nextStep"`
			NextTurn []queuedItem `json:"nextTurn"`
		} `json:"queue"`
	}
	if r := h.rpc("session/state", map[string]any{"request": map[string]any{"sessionId": sessionID}}, &state); !r.OK {
		h.t.Fatalf("session/state: %+v", r.Error)
	}
	return state.Queue.NextStep, state.Queue.NextTurn
}

func (h *g2Host) prompt(sessionID, mode, text string) reply {
	h.t.Helper()
	return h.rpc("session/prompt", map[string]any{"request": map[string]any{
		"requestId": uniqueID("prompt"), "sessionId": sessionID, "mode": mode,
		"content": []map[string]any{{"type": "text", "text": text}},
	}}, nil)
}

type turnEnd struct {
	Turn   int64 `json:"turn"`
	Reason struct {
		Kind   string `json:"kind"`
		Reason struct {
			Kind   string `json:"kind"`
			Reason string `json:"reason"`
		} `json:"reason"`
	} `json:"reason"`
}

func turnEnds(events []session.Event) []turnEnd {
	var out []turnEnd
	for _, e := range ofType(events, session.TypeTurnEnd) {
		var end turnEnd
		_ = json.Unmarshal(e.Data, &end)
		out = append(out, end)
	}
	return out
}

// userMessagesOf lists a turn's user messages with the step each was read in.
func userMessagesOf(events []session.Event, turn int64) [][2]any {
	var out [][2]any
	current, step := int64(0), int64(0)
	for _, e := range events {
		var data struct {
			Turn int64 `json:"turn"`
			Step int64 `json:"step"`
		}
		_ = json.Unmarshal(e.Data, &data)
		switch e.Type {
		case session.TypeTurnStart:
			current = data.Turn
		case session.TypeStepStart:
			step = data.Step
		case session.TypeUserMessage:
			if current == turn {
				out = append(out, [2]any{step, userTexts([]session.Event{e})[0]})
			}
		}
	}
	return out
}

// TestG2Steer is G2's steering of a model-routed private chat (the gap
// BOT-USER-FOLLOWUP leaves, SEM-CANCEL-008 in P0): a queued message steered while
// the model writes cuts the call and opens the next turn with it; steering while
// a tool runs does not cut, and the messages join the turn's next step in order;
// steering needs a running turn.
func TestG2Steer(t *testing.T) {
	gate := make(chan struct{})
	h := newG2Host(t)
	h.tools = func(r *host.Runtime) agent.Toolset {
		wait := agent.ToolFunc{Schema: schema("wait"), Run: func(ctx context.Context, _ agent.ToolCall) (agent.ToolResult, error) {
			select {
			case <-gate:
			case <-ctx.Done():
			}
			return agent.TextResult("waited"), nil
		}}
		return host.NewToolset(r.AskUserTool(), wait)
	}
	h.model.Respond(func(ctx context.Context, call fakemessages.Call) any {
		input := call.LastUserInput()
		switch {
		case strings.Contains(input, "FOLLOWUP"):
			return "Followed up."
		case strings.Contains(input, "LONG-TASK"):
			<-ctx.Done()
			return nil
		case hasToolResult(call) || strings.Contains(input, "S2"):
			return "Steered done."
		case strings.Contains(input, "TOOL-TASK"):
			return []map[string]any{fakemessages.ToolUse("", "wait", map[string]any{})}
		}
		return fakemessages.DefaultReply
	})
	h.start()
	part := h.part(lead.id)

	// SEM-CANCEL-008, SEM-TURN-014 A, BOT-USER-FOLLOWUP: a queued follow-up
	// steered while the model writes cuts the call; it opens the next turn.
	h.call("send", map[string]any{"sessionId": lead.id, "text": "LONG-TASK"}, nil)
	h.model.Wait(t, "the long task reaches the model", func(c []fakemessages.Call) bool { return len(c) == 1 })
	h.call("send", map[string]any{"sessionId": lead.id, "text": "FOLLOWUP why so long?"}, nil)
	var item queuedItem
	until(t, "the follow-up waits in the queue", func() bool {
		_, nextTurn := h.queue(part)
		if len(nextTurn) == 1 {
			item = nextTurn[0]
		}
		return item.ID != ""
	})
	if r := h.rpc("session/updateQueue", map[string]any{"request": map[string]any{"sessionId": part, "itemId": item.ID, "action": map[string]any{"kind": "steer"}}}, nil); !r.OK {
		t.Fatalf("updateQueue steer: %+v", r.Error)
	}
	h.answer(lead.id, "Followed up.")
	h.idle(part)
	ends := turnEnds(h.events(part))
	if len(ends) != 2 || ends[0].Reason.Kind != "aborted" || ends[0].Reason.Reason.Reason != "godbot/steer" ||
		ends[1].Turn != ends[0].Turn+1 || ends[1].Reason.Kind != "completed" {
		t.Fatalf("the steered turns ended %+v", ends)
	}
	followed := calls(h.model, inputHas("FOLLOWUP"))
	if len(followed) != 1 || !strings.Contains(string(followed[0].Body), "LONG-TASK") {
		t.Fatalf("the follow-up turn did not carry the conversation: %d calls", len(followed))
	}
	var cut struct {
		Status string `json:"status"`
	}
	for _, row := range h.chat(lead.id, map[string]any{"turnStatuses": true}) {
		if row.Kind == "turn-status" && row.Turn == ends[0].Turn {
			cut.Status = row.Status
		}
	}
	if cut.Status == "" || cut.Status == "completed" {
		t.Fatalf("the cut turn reads back as %q", cut.Status)
	}
	var stopped bool
	h.call("stop-chat", map[string]any{"botId": lead.id}, &stopped)
	if stopped {
		t.Fatal("stop-chat stopped an idle chat")
	}

	// SEM-TURN-003, SEM-CANCEL-009 A: steering while a tool runs does not cut;
	// the messages join the same turn's next step, in order.
	h.call("send", map[string]any{"sessionId": lead.id, "text": "TOOL-TASK"}, nil)
	until(t, "the tool runs", func() bool { return len(ofType(h.events(part), session.TypeToolCall)) == 1 })
	for _, text := range []string{"S1", "S2"} {
		if r := h.prompt(part, "steer", text); !r.OK {
			t.Fatalf("steer %s: %+v", text, r.Error)
		}
	}
	time.Sleep(150 * time.Millisecond)
	if ends := turnEnds(h.events(part)); len(ends) != 2 {
		t.Fatalf("steering cut the tool's turn: %+v", ends)
	}
	close(gate)
	h.answer(lead.id, "Steered done.")
	h.idle(part)
	events := h.events(part)
	ends = turnEnds(events)
	turn := ends[len(ends)-1].Turn
	if len(ends) != 3 || ends[2].Reason.Kind != "completed" {
		t.Fatalf("the tool turn ended %+v", ends)
	}
	mustEqual(t, "the turn's user messages by step", userMessagesOf(events, turn), [][2]any{{1, "TOOL-TASK"}, {2, "S1"}, {2, "S2"}})

	// SEM-TURN-014 B: nothing to steer once the chat is idle.
	r := h.rpc("session/updateQueue", map[string]any{"request": map[string]any{"sessionId": part, "itemId": item.ID, "action": map[string]any{"kind": "steer"}}}, nil)
	if r.OK || !slices.Contains([]string{"session/steer-unavailable", "session/queue-item-not-found"}, r.Error.Code) {
		t.Fatalf("an idle steer answered %+v", r)
	}
}

// The phone's team channel shows and steers the same item as the Web session
// controller. Its request ID follows the row into the delivered transcript.
func TestTeamChatQueueSteer(t *testing.T) {
	h := newG2Host(t)
	h.model.Respond(func(ctx context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), "Hold this turn") && !strings.Contains(call.LastUserInput(), "Deliver this") {
			<-ctx.Done()
			return nil
		}
		return "Received it."
	})
	h.start()
	part := h.part(lead.id)
	var hello struct{ Capabilities []string }
	h.call("hello", nil, &hello)
	if !slices.Contains(hello.Capabilities, "chat-queue") || !slices.Contains(hello.Capabilities, "chat-queue-update") {
		t.Fatalf("the writable host did not advertise the chat queue and its actions: %v", hello.Capabilities)
	}
	args := map[string]any{"botId": lead.id, "includeQueue": true, "includeRequestIds": true}
	var page struct {
		Queue struct {
			SessionID         string
			Running, CanSteer bool
			Items             []struct {
				queuedItem
				Source   struct{ Kind, RPCID string }
				Editable bool
			}
		}
		Items []struct{ RequestID string }
	}
	h.call("send", map[string]any{"sessionId": part, "text": "Hold this turn"}, nil)
	h.model.Wait(t, "turn is processing", func(c []fakemessages.Call) bool { return len(c) == 1 })
	const id = "phone_followup_1"
	h.call("send", map[string]any{"sessionId": part, "text": "Deliver this", "requestId": id}, nil)
	h.call("chat", args, &page)
	_, web := h.queue(part)
	if !page.Queue.Running || !page.Queue.CanSteer || page.Queue.SessionID != part || len(web) != 1 || len(page.Queue.Items) != 1 {
		t.Fatalf("unexpected Web/mobile queue: %+v / %+v", web, page.Queue)
	}
	row := page.Queue.Items[0]
	if row.ID != web[0].ID || row.Source.Kind != "user" || row.Source.RPCID != id || !row.Editable || len(row.Content) != 1 || row.Content[0].Text != "Deliver this" {
		t.Fatalf("wrong queued input: %+v", row)
	}
	const update = "chat-queue-update"
	blocks := func(text string) []map[string]any { return []map[string]any{{"type": "text", "text": text}} }
	queueAction := func(itemID, kind string, content []map[string]any) map[string]any {
		return map[string]any{"sessionId": part, "itemId": itemID, "action": map[string]any{"kind": kind, "content": content}}
	}
	longText := strings.Repeat("Long multiline 漢字 input.\n", 40) + "Full text ends here."
	if r := h.rpc("session/updateQueue", map[string]any{"request": queueAction(row.ID, "edit", blocks(longText))}, nil); !r.OK {
		t.Fatalf("Web edit: %+v", r.Error)
	}
	var editBuffer struct{ Text string }
	h.call(update, queueAction(row.ID, "read", nil), &editBuffer)
	if editBuffer.Text != longText {
		t.Fatalf("editing received a clipped or changed message: %q", editBuffer.Text)
	}
	const updated = "Deliver this after editing."
	h.call(update, queueAction(row.ID, "edit", blocks(updated)), nil)
	h.call("send", map[string]any{"sessionId": part, "text": "Remove this input"}, nil)
	_, web = h.queue(part)
	if len(web) != 2 || web[0].ID != row.ID || web[0].Content[0].Text != updated {
		t.Fatalf("Web queue did not receive the mobile edit: %+v", web)
	}
	remove := queueAction(web[1].ID, "remove", nil)
	h.call(update, remove, nil)
	_, web = h.queue(part)
	if len(web) != 1 || web[0].ID != row.ID {
		t.Fatalf("Web queue did not receive the mobile removal: %+v", web)
	}
	if r := h.try(update, remove); r.OK || r.Error.Code != "session/queue-item-not-found" {
		t.Fatalf("replayed a removed input: %+v", r)
	}
	action := map[string]any{"sessionId": part, "itemId": row.ID}
	h.call("chat-queue-steer", action, nil)
	h.answer(lead.id, "Received it.")
	h.idle(part)
	h.call("chat", args, &page)
	if len(page.Queue.Items) != 0 || page.Queue.CanSteer || !slices.ContainsFunc(page.Items, func(row struct{ RequestID string }) bool { return row.RequestID == id }) {
		t.Fatalf("delivered input did not reconcile: %+v", page)
	}
	if r := h.try("chat-queue-steer", action); r.OK || r.Error.Code != "session/queue-item-not-found" {
		t.Fatalf("replayed a claimed input: %+v", r)
	}
}

func TestChatSendMode(t *testing.T) {
	h := newG2Host(t)
	release := make(chan struct{})
	h.model.Respond(func(ctx context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), "Hold the first step") && !strings.Contains(call.LastUserInput(), "Add this") {
			select {
			case <-release:
			case <-ctx.Done():
				return nil
			}
		}
		return "Done."
	})
	h.start()
	part := h.part(lead.id)
	send := func(id, text, mode string, expectedTurn int64) {
		h.call("send", map[string]any{"sessionId": part, "requestId": id, "text": text,
			"mode": mode, "expectedTurn": expectedTurn}, nil)
	}
	h.call("send", map[string]any{"sessionId": part, "text": "Hold the first step"}, nil)
	h.model.Wait(t, "the first model step is running", func(c []fakemessages.Call) bool {
		return slices.ContainsFunc(c, func(call fakemessages.Call) bool {
			return strings.Contains(call.LastUserInput(), "Hold the first step")
		})
	})
	var page struct {
		Queue struct {
			CanSendSteer bool
			Turn         int64
		}
	}
	h.call("chat", map[string]any{"botId": lead.id, "includeQueue": true}, &page)
	var state struct {
		CanSendSteer bool
		Turn         int64
	}
	if reply := h.rpc("session/state", map[string]any{"request": map[string]any{"sessionId": part}}, &state); !reply.OK {
		t.Fatalf("session state: %+v", reply.Error)
	}
	if !state.CanSendSteer || state.Turn <= 0 || state.Turn != page.Queue.Turn || !page.Queue.CanSendSteer {
		t.Fatalf("Web and phone must offer the same active turn: %+v / %+v", state, page.Queue)
	}
	send("deferred", "Next job", "queue", state.Turn)
	send("late", "Stale steer", "steer", state.Turn+1)
	send("command", "/compact", "steer", state.Turn)
	send("steered", "Add this to the current job", "steer", state.Turn)
	send("steered", "Add this to the current job", "steer", state.Turn)
	step, next := h.queue(part)
	mustEqual(t, "same-turn input count", len(step), 1)
	mustEqual(t, "FIFO input count", len(next), 3)
	if turns := turnEnds(h.events(part)); len(turns) != 0 {
		t.Fatalf("the send interrupted the original turn: %+v", turns)
	}
	close(release)
	until(t, "the original turn and three queued turns end", func() bool {
		return len(turnEnds(h.events(part))) >= 4
	})
	events := chatSendEvents(h.events(part))
	mustEqual(t, "same-turn inputs", userMessagesOf(events, state.Turn), [][2]any{
		{int64(1), "Hold the first step"}, {int64(2), "Add this to the current job"},
	})
	mustEqual(t, "queued input order", userTexts(events), []string{
		"Hold the first step", "Add this to the current job", "Next job", "Stale steer", "/compact",
	})
	mustEqual(t, "turn results", endKinds(events), []string{"completed", "completed", "completed", "completed"})
}

func TestChatSendModeSteersLiveCodexTurn(t *testing.T) {
	def, ok := cli.Lookup("local-codex-cli", nil)
	if !ok {
		t.Fatal("no Codex definition")
	}
	bot := seedBot{id: "codex-chat", name: "Codex fixture", model: def.Route() + "/default", main: true}
	h := newG2Host(t, bot)
	setupFreshConversationCLI(t, h, def)
	h.startChild()
	part := h.part(bot.id)
	h.call("send", map[string]any{"sessionId": part, "text": "hold for new follow-up"}, nil)
	var state struct {
		CanSendSteer bool
		Turn         int64
	}
	request := map[string]any{"request": map[string]any{"sessionId": part}}
	until(t, "native Codex turn can steer", func() bool {
		return h.rpc("session/state", request, &state).OK && state.CanSendSteer && state.Turn > 0
	})
	const content = "take this in the running Codex turn"
	followup := map[string]any{"sessionId": part, "text": content, "requestId": "native-steer",
		"mode": "steer", "expectedTurn": state.Turn}
	h.call("send", followup, nil)
	h.call("send", followup, nil)
	until(t, "native Codex fixture confirms steer", func() bool {
		raw, _ := os.ReadFile(filepath.Join(h.bin, "prompts.jsonl"))
		for _, line := range strings.Split(string(raw), "\n") {
			if strings.Contains(line, `"method":"turn/steer"`) && strings.Contains(line, content) {
				return true
			}
		}
		return false
	})
	events := chatSendEvents(h.events(part))
	mustEqual(t, "one host turn", len(ofType(events, session.TypeTurnStart)), 1)
	mustEqual(t, "no cut or native restart", len(turnEnds(events)), 0)
	mustEqual(t, "same-turn native inputs", userMessagesOf(events, state.Turn), [][2]any{
		{int64(1), "hold for new follow-up"}, {int64(2), content},
	})
}

func chatSendEvents(events []session.Event) []session.Event {
	return slices.DeleteFunc(events, func(event session.Event) bool {
		if event.Type != session.TypeUserMessage {
			return false
		}
		var input struct{ Source struct{ Kind string } }
		_ = json.Unmarshal(event.Data, &input)
		return input.Source.Kind != "user"
	})
}
