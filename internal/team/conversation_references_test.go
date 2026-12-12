package team

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"testing"
	"unicode/utf8"
)

type referenceWriter struct {
	recordingWriter
	snapshot string
	labels   string
}

func (w *referenceWriter) Write(ctx context.Context, c Caller, endpoint string, body map[string]any) (Reply, bool) {
	w.snapshot = ConversationContext(ctx).ConversationContext
	w.labels = ConversationContext(ctx).Text
	return w.recordingWriter.Write(ctx, c, endpoint, body)
}

func TestReferenceOwnershipAndVisibility(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
		('bots','a',0,'{"id":"a","name":"Reader","sessionId":"now","openParts":[{"sessionId":"parallel"}],"segments":[{"sessionId":"past","manual":true}]}'),
		('bots','b',1,'{"id":"b","name":"Editor","sessionId":"latest","segments":[{"sessionId":"old"},{"sessionId":"old2","manual":true}]}'),
		('bots','c',2,'{"id":"c","name":"Secret","private":true}'),
		('bots','d',3,'{"id":"d","name":"Sandbox","accountProfileId":"account"}'),
		('bots','e',4,'{"id":"e","name":"Former sandbox"}'),
		('rooms','room',0,'{"id":"room","sessionId":"group","sessions":{"b":"member"}}')`,
		`INSERT INTO team_fields(name,value) VALUES ('exchangeTurns','{"old2":[7]}'),('localAgents','{"sandboxHistory":{"e":true}}')`,
		`INSERT INTO session_events(session_id,seq,type,time,line) VALUES
		('old',1,'user/message',1,'{"type":"user/message","seq":1,"time":1,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"Alpha 计划"},{"type":"text","text":"nested-label-secret","conversationContext":"nested-secret"}]}}'),
		('old2',1,'turn/start',2,'{"type":"turn/start","seq":1,"data":{"turn":6}}'),
		('old2',2,'assistant/message',3,'{"type":"assistant/message","seq":2,"data":{"message":{"content":[{"type":"text","text":"public result"},{"type":"reasoning","text":"reasoning-secret"},{"type":"tool-call","text":"tool-secret"}]}}}'),
		('old2',3,'user/message',4,'{"type":"user/message","seq":3,"data":{"source":{"kind":"runtime-context"},"content":[{"type":"text","text":"runtime-secret"}]}}'),
		('old2',4,'turn/start',5,'{"type":"turn/start","seq":4,"data":{"turn":7}}'),
		('old2',5,'assistant/message',6,'{"type":"assistant/message","seq":5,"data":{"message":{"content":[{"type":"text","text":"delegated-secret"}]}}}'),
		('latest',1,'user/message',7,'{"type":"user/message","seq":1,"time":7,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"another-secret"}]}}')`)
	writer := &referenceWriter{}
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: writer})
	ref := object{"botId": "b", "conversationId": "old"}
	body := object{"sessionId": "parallel", "query": "EDItor 计划", "conversationRefs": []object{ref}}
	for _, endpoint := range []string{"conversation-references", "send-with-references"} {
		fault(t, call(t, s, RemotePeer, endpoint, body), "bot/forbidden")
		fault(t, call(t, s, PhoneOwner, endpoint, body), "bot/forbidden")
		if WorkbenchCapability(endpoint) != "" {
			t.Fatal("limited workbench was granted access")
		}
	}
	for _, id := range []string{"past", "member", "group", "absent"} {
		fault(t, call(t, s, BrowserOwner, "conversation-references", object{"sessionId": id}), "bot/not-found")
	}
	for _, bad := range []object{
		{"botId": "b", "conversationId": "old2"}, {"botId": "b", "conversationId": "member"},
		{"botId": "missing", "conversationId": "latest"}, {"botId": "a", "conversationId": "past"},
		{"botId": "c", "conversationId": "c"}, {"botId": "d", "conversationId": "d"}, {"botId": "e", "conversationId": "e"},
	} {
		fault(t, call(t, s, BrowserOwner, "send-with-references", object{"sessionId": "now", "conversationRefs": []object{ref, bad}}), "bot/not-found")
	}
	for _, bad := range []any{nil, []object{}, []object{ref, ref}, []object{ref, ref, ref, ref}, []object{{"botId": "b", "conversationId": "old", "text": "spoof"}}} {
		fault(t, call(t, s, BrowserOwner, "send-with-references", object{"sessionId": "now", "conversationRefs": bad}), "bot/invalid")
	}
	if len(writer.bodies) != 0 {
		t.Fatal("a rejected request reached send")
	}
	page := obj(value(t, call(t, s, BrowserOwner, "conversation-references", body)))
	items := page["items"].([]referenceChoice)
	if len(items) != 1 || items[0].ConversationID != "old" || items[0].Title != "Alpha 计划" || items[0].UpdatedAt != 1 {
		t.Fatalf("incorrect page: %+v", page)
	}
	payload, _ := json.Marshal(body)
	value(t, s.Call(WithPhoneDevice(t.Context(), "paired"), PhoneOwner, Request{Endpoint: "send-with-references", Payload: payload}))
	if len(writer.bodies) != 1 || writer.labels != "↳ Editor · Alpha 计划" || writer.bodies[0]["conversationRefs"] != nil ||
		!strings.Contains(writer.snapshot, "public result") || strings.Contains(writer.snapshot, "secret") {
		t.Fatalf("incorrect send: %+v %s", writer.bodies, writer.snapshot)
	}
	seed(t, home, `UPDATE entities SET data=json_set(data,'$.private',json('true')) WHERE id='b'`)
	fault(t, call(t, s, BrowserOwner, "send-with-references", body), "bot/not-found")
	value(t, call(t, s, BrowserOwner, "send", body))
	if writer.snapshot != "" {
		t.Fatal("ordinary send expanded an unverified reference")
	}
}

func TestReferencePageAndExcerptLimits(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','reader',0,'{"id":"reader"}')`)
	for i := 0; i < 27; i++ {
		id := fmt.Sprintf("plan-%02d", i)
		seed(t, home, fmt.Sprintf(`INSERT INTO entities(kind,id,position,data) VALUES ('bots','%s',%d,'{"id":"%s","name":"Planner"}')`, id, i+1, id))
		for j := 1; j <= 18; j++ {
			text := fmt.Sprintf("Project %d", j)
			if i == 26 && j == 18 {
				text = strings.Repeat("文", 5000) + "finish"
			}
			at := i/3 + 1
			line, _ := json.Marshal(object{"seq": j, "time": at, "type": "user/message", "data": object{"source": object{"kind": "user"}, "content": []object{{"type": "text", "text": text}}}})
			if _, err := home.Main.ExecContext(t.Context(), `INSERT INTO session_events(session_id,seq,type,time,line) VALUES (?,?,'user/message',?,?)`, id, j, at, string(line)); err != nil {
				t.Fatal(err)
			}
		}
	}
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &referenceWriter{}})
	s.loadConversationHistory()
	query := object{"sessionId": "reader", "query": "PLANNER project"}
	seen := map[string]bool{}
	for page, want := range []int{12, 12, 3} {
		result := obj(value(t, call(t, s, BrowserOwner, "conversation-references", query)))
		items := result["items"].([]referenceChoice)
		if len(items) != want || result["more"] != (page < 2) {
			t.Fatalf("wrong page %+v", result)
		}
		for _, row := range items {
			if seen[row.ConversationID] || (len(seen) == 0 && row.UpdatedAt != 9) {
				t.Fatalf("unstable order: %+v", row)
			}
			seen[row.ConversationID] = true
		}
		last := items[len(items)-1]
		query["before"] = object{"updatedAt": last.UpdatedAt, "conversationId": last.ConversationID}
	}
	fault(t, call(t, s, BrowserOwner, "conversation-references", object{"sessionId": "reader", "query": strings.Repeat("字", 129)}), "bot/invalid")
	fault(t, call(t, s, BrowserOwner, "conversation-references", object{"sessionId": "reader", "before": object{}}), "bot/invalid")
	value(t, s.repo.read(t.Context(), func(v *readView) Reply {
		lines := v.referenceLines([]string{"plan-01"})
		if len(lines) != 12 || lines[0].Text != "Project 7" || lines[11].Text != "Project 18" {
			t.Fatalf("bad tail: %v", lines)
		}
		long := v.referenceLines([]string{"plan-26"})
		if len(long) != 1 || utf8.RuneCountInString(long[0].Text) != 4000 || !strings.HasSuffix(long[0].Text, "finish") {
			t.Fatal("long excerpt did not preserve the latest Unicode text")
		}
		return Success(true)
	}))
}
