package cli

import (
	"context"
	"encoding/json"
	"fmt"
	"testing"
	"time"
)

func TestACPLoadIsolatesHistoryFromLiveEvents(t *testing.T) {
	e, err := NewEngine(definition(t, acpRoute), Launch{})
	must(t, err)
	a := e.proto.(*acpProto)
	a.caps.load = true
	var otherEvents []rawEvent
	other := &acpSession{proto: a, sessionID: "other", isRunning: true,
		push: func(event rawEvent) { otherEvents = append(otherEvents, event) }}
	a.sessionM[other] = true
	update := func(id, payload string) {
		a.peer.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":%q,"update":%s}}`, id, payload))
	}
	a.peer = newPeer(func(raw []byte) error {
		var req wireMessage
		must(t, json.Unmarshal(raw, &req))
		params := decode[acpUpdate](req.Params)
		mustEqual(t, "session", params.SessionID, "restored")
		result := `{}`
		switch req.Method {
		case "session/load":
			update("restored", `{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"historical reply"}}`)
			update("restored", `{"sessionUpdate":"agent_thought_chunk","content":{"type":"text","text":"historical thought"}}`)
			update("restored", `{"sessionUpdate":"tool_call","toolCallId":"old-tool","title":"historical tool","status":"completed"}`)
			update("restored", `{"sessionUpdate":"usage_update","used":42,"size":100}`)
			update("restored", `{"sessionUpdate":"compaction_update","status":"completed"}`)
			update("other", `{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"another live session"}}`)
			update("restored", `{"sessionUpdate":"available_commands_update","availableCommands":[{"name":"status"}]}`)
			update("restored", `{"sessionUpdate":"current_mode_update","currentModeId":"plan"}`)
			update("restored", `{"sessionUpdate":"config_option_update","configOptions":[{"id":"session-mode","category":"mode","currentValue":"plan","options":[{"value":"plan"}]},{"id":"provider-model","category":"model","currentValue":"fixture-model"}]}`)
		case "session/prompt":
			update("restored", `{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"live reply"}}`)
			result = `{"stopReason":"end_turn"}`
		default:
			t.Fatalf("unexpected request %s", raw)
		}
		a.peer.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","id":%s,"result":%s}`, req.ID, result))
		return nil
	})
	a.peer.onNotify = a.onNotice
	events := make(chan rawEvent, 16)
	n, err := a.open(t.Context(), OpenOptions{ResumeID: "restored", Cwd: t.TempDir()}, func(event rawEvent) { events <- event })
	must(t, err)
	s := n.(*acpSession)
	if len(events) != 0 || len(s.calls) != 0 || s.compactions != 0 {
		t.Fatalf("historical updates entered the live session: %d events, %d calls, %d compactions", len(events), len(s.calls), s.compactions)
	}
	mustEqual(t, "unrelated session event count", len(otherEvents), 1)
	mustEqual(t, "unrelated session event", otherEvents[0].Text, "another live session")
	mustEqual(t, "commands", len(a.commands["restored"]), 1)
	mustEqual(t, "command", a.commands["restored"][0].Name, "status")
	mustEqual(t, "current mode", s.mode, "plan")
	mustEqual(t, "advertised modes", len(s.modes), 1)
	mustEqual(t, "advertised mode", s.modes[0], "plan")
	if model := configOptionOf(s.configOptions, "model"); model == nil || model.ID != "provider-model" || !model.matches("fixture-model") {
		t.Fatalf("load discarded the model option: %+v", model)
	}
	must(t, s.prompt(t.Context(), []Input{TextInput("new prompt")}, "", nil))
	ctx, cancel := context.WithTimeout(t.Context(), time.Second)
	defer cancel()
	for _, want := range []EventType{EventText, EventDone} {
		select {
		case event := <-events:
			mustEqual(t, "live event", event.Type, want)
			if want == EventText {
				mustEqual(t, "live text", event.Text, "live reply")
			}
		case <-ctx.Done():
			t.Fatalf("missing live event %s", want)
		}
	}
}

func TestACPReplacementDiscardsOldSessionConfiguration(t *testing.T) {
	e, err := NewEngine(definition(t, acpRoute), Launch{})
	must(t, err)
	a := e.proto.(*acpProto)
	a.caps.load = true
	a.peer = newPeer(func(raw []byte) error {
		var req wireMessage
		must(t, json.Unmarshal(raw, &req))
		switch req.Method {
		case "session/load":
			a.peer.handleLine([]byte(`{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"lost","update":{"sessionUpdate":"current_mode_update","currentModeId":"stale"}}}`))
			a.peer.handleLine([]byte(`{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"lost","update":{"sessionUpdate":"config_option_update","configOptions":[{"id":"old-model","category":"model"}]}}}`))
			a.peer.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","id":%s,"error":{"code":-32002,"message":"Unknown session"}}`, req.ID))
		case "session/new":
			a.peer.handleLine(fmt.Appendf(nil, `{"jsonrpc":"2.0","id":%s,"result":{"sessionId":"replacement"}}`, req.ID))
		default:
			t.Fatalf("unexpected request %s", raw)
		}
		return nil
	})
	a.peer.onNotify = a.onNotice
	n, err := a.open(t.Context(), OpenOptions{ResumeID: "lost", Cwd: t.TempDir()}, func(rawEvent) {})
	must(t, err)
	s := n.(*acpSession)
	mustEqual(t, "replacement ID", s.nativeID(), "replacement")
	mustEqual(t, "replacement mode", s.mode, "")
	mustEqual(t, "replacement options", len(s.configOptions), 0)
}
