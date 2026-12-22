package team

import (
	"encoding/json"
	"reflect"
	"testing"

	"github.com/renjiegod/godbot/internal/session"
)

func TestMessageFeedItemsMatchFrozenShape(t *testing.T) {
	for _, fixture := range []struct {
		name, kind, data, want string
		hidden                 bool
	}{
		{"two text blocks, no reasoning or inline tools", session.TypeAssistantMessage,
			`{"turn":1,"step":3,"message":{"content":[{"type":"reasoning","text":"private reasoning"},{"type":"text","text":" hello "},{"type":"text","text":"   "},{"type":"tool-call","name":"exec_command"},{"type":"text","text":"second"}]}}`,
			`[{"kind":"bot","seq":7,"time":125,"turn":1,"text":" hello "},{"kind":"bot","seq":7,"time":125,"turn":1,"text":"second"}]`, false},
		{"hidden assistant", session.TypeAssistantMessage,
			`{"turn":1,"message":{"content":[{"type":"text","text":"private work result"}]}}`, `null`, true},
		{"image references and real IM label", session.TypeUserMessage,
			`{"source":{"kind":"user","rpcId":"im:telegram:9","via":"wrong"},"content":[{"type":"text","text":"hello"},{"type":"image","attachment":{"attachmentId":"i1","mediaType":"image/png","name":"first.png"}}]}`,
			`[{"kind":"user","seq":7,"time":125,"text":"hello","images":1,"imageRefs":[{"attachmentId":"i1","mime":"image/png","name":"first.png"}],"via":"telegram"}]`, false},
		{"delegation row contains only public metadata", session.TypeUserMessage,
			`{"source":{"kind":"bot","role":"request","senderSessionId":"lead","senderName":"Lead","workItemId":"GB-1"},"content":[{"type":"text","text":"private request"}]}`,
			`[{"kind":"event","role":"request","seq":7,"time":125,"name":"Lead","botId":"lead","roomId":null,"workItemId":"GB-1"}]`, true},
		{"handoff stays invisible", session.TypeUserMessage,
			`{"source":{"kind":"bot","role":"request","handoff":true},"content":[{"type":"text","text":"internal handoff"}]}`, `null`, false},
		{"scheduled reminder projects as schedule event", session.TypeUserMessage,
			`{"source":{"kind":"schedule","workItemId":"GB-2"},"content":[{"type":"text","text":"[SCHEDULE REMINDER]\nThis is a scheduled message from the user\nschedule_id_json: \"s1\"\nreminder_prompt_json: \"Check release\""}]}`,
			`[{"kind":"event","role":"schedule","seq":7,"time":125,"text":"Check release","workItemId":"GB-2"}]`, false},
		{"scheduled reminder batch joins prompts", session.TypeUserMessage,
			`{"source":{"kind":"schedule"},"content":[{"type":"text","text":"[SCHEDULE REMINDER BATCH]\nThis is a scheduled message from the user\nreminders_json: [{\"reminder_prompt\":\"Morning check\"},{\"reminder_prompt\":\"Evening check\"}]"}]}`,
			`[{"kind":"event","role":"schedule","seq":7,"time":125,"text":"Morning check · Evening check"}]`, false},
		{"schedule change notice stays invisible", session.TypeUserMessage,
			`{"source":{"kind":"schedule"},"content":[{"type":"text","text":"[SCHEDULE CHANGE]\nA scheduled task involving this session was changed outside this session.\nchange: created"}]}`,
			`null`, false},
		{"question answer", session.TypeUserMessage,
			`{"source":{"kind":"user-question-reply"},"content":[{"type":"text","text":"{\"kind\":\"answer_to_pending_question\",\"questions\":[{\"id\":\"q1\",\"question\":\"Continue?\"}],\"answers\":[{\"id\":\"q1\",\"selected\":[\"Yes\"]}]}"}]}`,
			`[{"kind":"answer","seq":7,"time":125,"questions":[{"id":"q1","question":"Continue?"}],"answers":[{"id":"q1","selected":["Yes"]}]}]`, false},
		{"view answer from WORKSPACE-CAPABILITIES golden", session.TypeUserMessage,
			`{"source":{"kind":"user-question-reply"},"content":[{"type":"text","text":"{\"kind\":\"answer_to_pending_view\",\"views\":[{\"id\":\"v1\",\"title\":\"发布验收\",\"view\":{\"type\":\"stack\",\"children\":[{\"type\":\"confirm\",\"id\":\"finish-review\"}]}}],\"answers\":[{\"id\":\"v1\",\"action\":\"finish-review\",\"values\":{\"confirmed\":true}}]}"}]}`,
			`[{"kind":"answer","seq":7,"time":125,"text":"[Answer to view card] 发布验收\nAnswer: confirmed","views":[{"id":"v1","title":"发布验收","view":{"type":"stack","children":[{"type":"confirm","id":"finish-review"}]}}],"answers":[{"id":"v1","action":"finish-review","values":{"confirmed":true}}]}]`, false},
		{"no raw tool result", session.TypeToolResult, `{"turn":1,"message":{"content":[{"type":"text","text":"private execution output"}]}}`, `null`, false},
	} {
		t.Run(fixture.name, func(t *testing.T) {
			event := session.Event{Type: fixture.kind, Seq: 7, Time: 125, Data: json.RawMessage(fixture.data)}
			encoded, err := json.Marshal(MessageFeedItems(event, fixture.hidden))
			if err != nil {
				t.Fatal(err)
			}
			var got, want any
			if json.Unmarshal(encoded, &got) != nil || json.Unmarshal([]byte(fixture.want), &want) != nil || !reflect.DeepEqual(got, want) {
				t.Fatalf("payload\n got %s\nwant %s", encoded, fixture.want)
			}
		})
	}
}

func TestRoomInputFiltersScheduleChangeNotice(t *testing.T) {
	reminder := roomInput(object{
		"seq":  int64(10),
		"time": int64(200),
		"data": object{
			"source":  object{"kind": "schedule", "workItemId": "GB-3"},
			"content": []any{object{"type": "text", "text": "[SCHEDULE REMINDER]\nreminder_prompt_json: \"Daily sync\""}},
		},
	}, "room-part")
	want := object{"id": "10", "time": int64(200), "kind": "event", "event": "schedule", "text": "Daily sync", "workItemId": "GB-3"}
	if !reflect.DeepEqual(reminder, want) {
		t.Fatalf("reminder\n got %#v\nwant %#v", reminder, want)
	}
	change := roomInput(object{
		"seq":  int64(11),
		"time": int64(201),
		"data": object{
			"source":  object{"kind": "schedule"},
			"content": []any{object{"type": "text", "text": "[SCHEDULE CHANGE]\nA scheduled task involving this session was changed outside this session."}},
		},
	}, "room-part")
	if change != nil {
		t.Fatalf("schedule change notice should stay invisible, got %#v", change)
	}
}
