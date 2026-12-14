package team

import (
	"bytes"
	"encoding/json"
	"fmt"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/pkg/linkproto"
)

type workbenchTimelineWriter struct {
	recordingWriter
	attempt *LiveAttempt
}

func (w *workbenchTimelineWriter) LiveAttempt(part string) (LiveAttempt, bool) {
	if part == "part" && w.attempt != nil {
		return *w.attempt, true
	}
	return LiveAttempt{}, false
}
func (w *workbenchTimelineWriter) TurnRunning(part string, turn int64) bool {
	return w.attempt != nil && part == "part" && turn == w.attempt.Turn
}
func (w *workbenchTimelineWriter) WorkbenchDelegated(part string) map[string]any {
	if w.attempt == nil || part != "part" {
		return nil
	}
	return object{"turn": w.attempt.Turn, "since": 1, "count": 58, "lastActivityAt": 9700, "canInspect": true, "tool": "Shell", "progress": object{"at": 9700, "text": "Checking build secret-needle", "blocked": false}}
}
func (*workbenchTimelineWriter) WorkbenchTextRedactor() func(string) string {
	return func(text string) string { return strings.ReplaceAll(text, "secret-needle", "[hidden]") }
}

func workbenchTestEvent(t *testing.T, home *store.Home, seq int, kind string, data object) {
	t.Helper()
	line, err := json.Marshal(object{"seq": seq, "time": seq + 1, "type": kind, "data": data, "surfaceOp": "append"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := home.Main.ExecContext(t.Context(), "INSERT INTO session_events(session_id,seq,type,time,line) VALUES('part',?,?,?,?)", seq, kind, seq+1, string(line)); err != nil {
		t.Fatal(err)
	}
}

func workbenchRead(t *testing.T, s *Service, endpoint string, body object) object {
	t.Helper()
	payload, err := json.Marshal(body)
	if err != nil {
		t.Fatal(err)
	}
	return obj(value(t, ServeWorkbench(t.Context(), s.Call, Request{Endpoint: endpoint, Payload: payload})))
}

func TestWorkbenchTimelineMatchesVisibleDirectDelegation(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}'), ('rooms','room',1,'{"id":"room","members":["bot"],"sessions":{"bot":"internal-room-member"}}')`,
		`INSERT INTO team_fields(name,value) VALUES ('exchangeTurns','{"part":[1,2]}')`)
	workbenchTestEvent(t, home, 0, "turn/start", object{"turn": 1})
	workbenchTestEvent(t, home, 1, "user/message", object{"source": object{"kind": "bot", "role": "request", "exchangeId": "board-comment/2"}, "content": []object{{"type": "text", "text": "hidden board prompt"}}})
	workbenchTestEvent(t, home, 2, "assistant/message", object{"turn": 1, "message": object{"content": []object{{"type": "text", "text": "hidden board output"}}}})
	workbenchTestEvent(t, home, 3, "turn/end", object{"turn": 1})
	workbenchTestEvent(t, home, 4, "user/message", object{"source": object{"kind": "bot", "role": "request", "senderSessionId": "sender"}, "content": []object{{"type": "text", "text": "private request body"}}})
	workbenchTestEvent(t, home, 5, "turn/start", object{"turn": 2})
	workbenchTestEvent(t, home, 6, "assistant/message", object{"turn": 2, "step": 1, "message": object{"content": []object{{"type": "text", "text": "First visible progress"}}}})
	_, err := home.History.ExecContext(t.Context(), `INSERT INTO execution_turns(part,turn,started_at) VALUES ('part',2,'2026-01-01T00:00:00Z')`)
	if err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 58; i++ {
		id := fmt.Sprintf("tool-%d", i)
		receipt, _ := json.Marshal(object{"type": "tool", "id": id, "name": "Shell", "status": "completed", "exitCode": 0, "durationMs": 500, "input": "private shell args", "output": "private shell results", "locations": []any{"/private/path"}})
		_, err = home.History.ExecContext(t.Context(), "INSERT INTO execution_events(seq,part,turn,identity,data) VALUES(?,'part',2,?,?)", i+1, "tool:"+id, string(receipt))
		if err != nil {
			t.Fatal(err)
		}
		workbenchTestEvent(t, home, 7+i, "tool/call", object{"turn": 2, "callId": id, "name": "Shell", "arguments": "private shell args"})
	}
	workbenchTestEvent(t, home, 65, "tool/call", object{"turn": 2, "callId": "secret-request", "name": "mcp__godbot__request_secret", "arguments": "secret card"})
	writer := &workbenchTimelineWriter{attempt: &LiveAttempt{Turn: 2, Step: 2, Time: 100, Content: []map[string]any{{"type": "reasoning", "text": "private reasoning"}, {"type": "text", "text": "Streaming secret-needle"}}}}
	s := NewService(NewRepository(home, root), Config{Writer: writer})
	page := workbenchRead(t, s, "chat", object{"botId": "bot", "timeline": true})
	rows := objects(page["items"])
	var tools int
	for _, row := range rows {
		if row["kind"] == "tool" {
			tools++
		}
	}
	if tools != 58 || page["cursor"] != nil || page["timeline"] != true || rows[len(rows)-1]["text"] != "Streaming [hidden]" || rows[len(rows)-1]["live"] != true || number(obj(page["delegated"])["count"]) != 58 {
		t.Fatalf("timeline tools=%d tail=%v delegated=%v cursor=%v", tools, rows[len(rows)-1], page["delegated"], page["cursor"])
	}
	data, _ := json.Marshal(page)
	for _, absent := range []string{"hidden board", "private request", "private reasoning", "private shell", "private/path", "secret-needle", "request_secret"} {
		if bytes.Contains(data, []byte(absent)) {
			t.Fatalf("projected private data: %s", absent)
		}
	}
	execution := func(extra object) object {
		req := object{"botId": "bot", "sessionId": "part", "turn": 2}
		for k, v := range extra {
			req[k] = v
		}
		return workbenchRead(t, s, "workbench-execution", req)
	}
	list := execution(nil)
	if got := len(objects(list["events"])); got != 58 || list["running"] != true {
		t.Fatalf("tools %d running %v", got, list["running"])
	}
	summary := first(objects(execution(object{"toolId": "tool-57"})["events"]))
	if summary["summaryOnly"] != true || number(summary["durationMs"]) != 500 || summary["input"] != nil || summary["output"] != nil || summary["locations"] != nil {
		t.Fatalf("summary=%v", summary)
	}
	if len(objects(execution(object{"turn": 1})["events"])) != 0 {
		t.Fatal("hidden board tools visible")
	}
	for _, input := range []string{`{"botId":"bot","sessionId":"internal-room-member","turn":2}`, `{"botId":"other","sessionId":"part","turn":2}`, `{"botId":"bot","sessionId":"part","turn":2,"toolId":"secret-request"}`} {
		fault(t, ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "workbench-execution", Payload: json.RawMessage(input)}), "bot/refused")
	}
	readOnly := NewService(NewRepository(home, root), Config{})
	raw, _ := json.Marshal(workbenchRead(t, readOnly, "chat", object{"botId": "bot", "timeline": true}))
	if bytes.Contains(raw, []byte("visible progress")) || bytes.Contains(raw, []byte("delegatedTools")) {
		t.Fatal("read-only exposed delegated content")
	}
	writer.attempt = nil
	workbenchTestEvent(t, home, 66, "assistant/message", object{"turn": 2, "step": 2, "message": object{"content": []object{{"type": "text", "text": "Streaming done"}}}})
	workbenchTestEvent(t, home, 67, "turn/end", object{"turn": 2})
	final := workbenchRead(t, s, "chat", object{"botId": "bot", "timeline": true})
	raw, _ = json.Marshal(final)
	if bytes.Count(raw, []byte("Streaming done")) != 1 || bytes.Contains(raw, []byte(`"live":true`)) || final["delegated"] != nil {
		t.Fatal("settled page retained live activity or duplicated reply")
	}
}

func TestWorkbenchFullExecutionUsesSameVisibleToolWithRedactedDetail(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`,
		`INSERT INTO team_fields(name,value) VALUES ('exchangeTurns','{"part":[2]}')`)
	workbenchTestEvent(t, home, 0, "user/message", object{"source": object{"kind": "user"}, "content": []object{{"type": "text", "text": "Go ahead"}}})
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	workbenchTestEvent(t, home, 2, "tool/call", object{"turn": 1, "callId": "shell", "name": "Shell"})
	workbenchTestEvent(t, home, 3, "tool/call", object{"turn": 1, "callId": "secret", "name": "mcp__godbot__request_secret"})
	workbenchTestEvent(t, home, 4, "turn/end", object{"turn": 1})
	workbenchTestEvent(t, home, 5, "user/message", object{"source": object{"kind": "bot", "role": "request", "exchangeId": "board-comment/7"}})
	workbenchTestEvent(t, home, 6, "turn/start", object{"turn": 2})
	workbenchTestEvent(t, home, 7, "tool/call", object{"turn": 2, "callId": "hidden", "name": "Shell"})
	if _, err := home.History.ExecContext(t.Context(), `INSERT INTO execution_turns(part,turn,started_at) VALUES ('part',1,'2026-01-01T00:00:00Z');
		INSERT INTO execution_events(seq,part,turn,identity,data) VALUES
			(1,'part',1,'tool:shell','{"type":"tool","id":"shell","name":"Shell","status":"completed","cwd":"/project","text":"Run a check","input":{"command":"check secret-needle","password":"plain-sensitive-value"},"output":[{"type":"text","text":"Complete secret-needle"},{"type":"base64","data":"raw-image-data"}],"changes":[{"path":"example.txt","diff":"+example"}],"exitCode":0}'),
			(2,'part',1,'tool:secret','{"type":"tool","id":"secret","name":"mcp__godbot__request_secret","input":{"value":"credential question"},"output":"credential answer"}')`); err != nil {
		t.Fatal(err)
	}
	s := NewService(NewRepository(home, root), Config{Writer: &workbenchTimelineWriter{}})
	body := object{"botId": "bot", "sessionId": "part", "turn": 1, "full": true}
	preview := workbenchRead(t, s, "workbench-execution", body)
	rows := objects(preview["events"])
	if len(rows) != 1 || rows[0]["text"] != "Run a check" || rows[0]["input"] != nil || rows[0]["output"] != nil || rows[0]["summaryOnly"] != nil {
		t.Fatalf("full preview: %v", preview)
	}
	body["toolId"] = "shell"
	row := first(objects(workbenchRead(t, s, "workbench-execution", body)["events"]))
	if row["cwd"] != "/project" || obj(row["input"])["command"] != "check [hidden]" || obj(row["input"])["password"] != "[hidden]" ||
		str(first(objects(row["changes"]))["diff"]) != "+example" || row["summaryOnly"] != nil {
		t.Fatalf("full detail: %v", row)
	}
	encoded, _ := json.Marshal(row)
	if bytes.Contains(encoded, []byte("secret-needle")) || bytes.Contains(encoded, []byte("raw-image-data")) || !bytes.Contains(encoded, []byte("Complete [hidden]")) {
		t.Fatalf("detail redaction: %s", encoded)
	}
	readonly := NewService(NewRepository(home, root), Config{})
	limited := first(objects(workbenchRead(t, readonly, "workbench-execution", body)["events"]))
	if limited["summaryOnly"] != true || limited["cwd"] != nil || limited["input"] != nil {
		t.Fatalf("read-only request exposed full receipt: %v", limited)
	}
	for _, input := range []string{
		`{"botId":"bot","sessionId":"part","turn":1,"toolId":"secret","full":true}`,
		`{"botId":"bot","sessionId":"part","turn":2,"toolId":"hidden","full":true}`,
		`{"botId":"other","sessionId":"part","turn":1,"toolId":"shell","full":true}`,
	} {
		fault(t, ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "workbench-execution", Payload: json.RawMessage(input)}), "bot/refused")
	}
}

func TestWorkbenchFullChatKeepsCardAndSendReceipt(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`)
	digest := strings.Repeat("a", 64)
	workbenchTestEvent(t, home, 0, "user/message", object{"source": object{"kind": "user", "rpcId": "gb428-request"},
		"content": []object{{"type": "image", "attachment": object{"attachmentId": digest, "mediaType": "image/png",
			"name": "/host/path/example.png", "data": "unrelated-image-data"}}}})
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	workbenchTestEvent(t, home, 2, "tool/call", object{"turn": 1, "callId": "view", "name": "mcp__godbot__show_view"})
	workbenchTestEvent(t, home, 3, "tool/result", object{"turn": 1, "message": object{"toolCallId": "view", "content": []object{{"type": "text",
		"text": `{"kind":"godbot-component-v1","title":"View secret-needle","view":{"type":"table"}}`}}}})
	s := NewService(NewRepository(home, root), Config{Writer: &workbenchTimelineWriter{}})
	page := workbenchRead(t, s, "chat", object{"botId": "bot", "timeline": true, "full": true})
	rows := objects(page["items"])
	if len(rows) != 2 || rows[0]["requestId"] != "gb428-request" || rows[1]["kind"] != "view" || rows[1]["title"] != "View [hidden]" {
		t.Fatalf("full timeline: %v", page)
	}
	refs := objects(rows[0]["imageRefs"])
	if number(rows[0]["images"]) != 1 || len(refs) != 1 || len(refs[0]) != 2 ||
		refs[0]["sessionId"] != "part" || refs[0]["attachmentId"] != digest || rows[0]["filePart"] != "part" {
		t.Fatalf("expected only the scoped image reference: %v", rows[0])
	}
}

func TestWorkbenchTimelineBeforeRowSurvivesSettlement(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`)
	workbenchTestEvent(t, home, 0, "user/message", object{"source": object{"kind": "user"}, "content": []object{{"type": "text", "text": "Opening"}}})
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	text := strings.Repeat("大", workbenchPageBytes/3+4096)
	content := []map[string]any{{"type": "text", "text": text}}
	writer := &workbenchTimelineWriter{attempt: &LiveAttempt{Turn: 1, Step: 1, Content: content}}
	s := NewService(NewRepository(home, root), Config{Writer: writer})
	read := func(cursor object) object {
		body := object{"botId": "bot", "timeline": true}
		if cursor != nil {
			body["cursor"] = cursor
		}
		page := workbenchRead(t, s, "chat", body)
		wire, _ := json.Marshal(page)
		if len(wire) >= linkproto.MaxSecureMessageBytes {
			t.Fatalf("wire bytes %d", len(wire))
		}
		return page
	}
	latest := read(nil)
	if latest["cursor"] == nil {
		t.Fatal("large streamed message needs a continuation")
	}
	// The same step becomes durable, and a second message arrives, before
	// loading the preceding part of the original message.
	writer.attempt = nil
	workbenchTestEvent(t, home, 2, "assistant/message", object{"turn": 1, "step": 1, "message": object{"content": content}})
	workbenchTestEvent(t, home, 3, "assistant/message", object{"turn": 1, "step": 2, "message": object{"content": []object{{"type": "text", "text": "Later"}}}})
	rows := objects(latest["items"])
	cursor := obj(latest["cursor"])
	for pages := 0; cursor != nil; pages++ {
		if pages > 6 {
			t.Fatal("cursor did not advance")
		}
		older := read(cursor)
		rows = append(objects(older["items"]), rows...)
		cursor = obj(older["cursor"])
	}
	var combined strings.Builder
	for _, row := range rows {
		if row["kind"] == "bot" {
			combined.WriteString(str(row["text"]))
		}
	}
	if combined.String() != text || rows[0]["kind"] != "user" {
		t.Fatalf("reassembled bytes %d, want %d", combined.Len(), len(text))
	}
}

func TestWorkbenchTimelineScopesGroupAndBackgroundHistory(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','bot',0,'{"id":"bot","sessionId":"current","openParts":[{"sessionId":"background"}]}'),
			('rooms','group',0,'{"id":"group","sessionId":"room-part","members":["bot"],"sessions":{"bot":"member-private"}}')`,
		`INSERT INTO session_events(session_id,seq,type,time,line) VALUES
			('current',0,'user/message',3,'{"seq":0,"type":"user/message","time":3,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"Current only"}]}}'),
			('background',0,'user/message',1,'{"seq":0,"type":"user/message","time":1,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"Background only"}]}}'),
			('room-part',0,'user/message',2,'{"seq":0,"type":"user/message","time":2,"data":{"source":{"kind":"bot","role":"post","senderSessionId":"bot","work":{"sessionId":"member-private","turn":1,"tools":2}},"content":[{"type":"text","text":"Member update"}]}}')`)
	s := NewService(NewRepository(home, root), Config{Writer: &recordingWriter{}})
	back := workbenchRead(t, s, "chat", object{"botId": "bot", "partId": "background", "timeline": true})
	if items := objects(back["items"]); back["sessionId"] != "background" || len(items) != 1 || items[0]["text"] != "Background only" {
		t.Fatalf("background page=%v", back)
	}
	group := workbenchRead(t, s, "room-chat", object{"roomId": "group", "timeline": true})
	if items := objects(group["items"]); len(items) != 1 || items[0]["text"] != "Member update" || items[0]["botId"] != "bot" || items[0]["work"] != nil {
		t.Fatalf("group page=%v", group)
	}
	fault(t, ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "room-chat", Payload: []byte(`{"roomId":"group","partId":"member-private","timeline":true}`)}), "bot/not-found")
}

func TestWorkbenchTimelinePinsTheViewedHeadAcrossPartChanges(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','release',0,'{"id":"release","sessionId":"new","openParts":[{"sessionId":"viewed","segments":[{"sessionId":"older"}]}]}'),
			('rooms','group',0,'{"id":"group","sessionId":"new","parts":[{"sessionId":"older"},{"sessionId":"viewed"}]}')`,
		`INSERT INTO session_events(session_id,seq,type,time,line) VALUES
			('older',0,'user/message',1,'{"seq":0,"type":"user/message","time":1,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"Earlier"}]}}'),
			('viewed',0,'user/message',2,'{"seq":0,"type":"user/message","time":2,"data":{"source":{"kind":"user"},"content":[{"type":"image","attachment":{"attachmentId":"private-image","name":"private-name"}}]}}'),
			('new',0,'user/message',3,'{"seq":0,"type":"user/message","time":3,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"Different conversation"}]}}')`)
	s := NewService(NewRepository(home, root), Config{Writer: &recordingWriter{}})
	for _, tc := range []struct{ endpoint, key, id string }{{"chat", "botId", "release"}, {"room-chat", "roomId", "group"}} {
		fields := object{tc.key: tc.id, "timeline": true, "threadHead": "viewed"}
		if tc.endpoint == "room-chat" {
			fields["partId"] = "viewed"
		}
		head := workbenchRead(t, s, tc.endpoint, fields)
		items := objects(head["items"])
		image := items[len(items)-1]
		if head["sessionId"] != "viewed" || head["threadHead"] != "viewed" || image["kind"] != "user" || number(image["images"]) != 1 || image["imageRefs"] != nil {
			t.Fatalf("%s served wrong head or image projection: %v", tc.endpoint, head)
		}
		if head["cursor"] == nil {
			t.Fatalf("%s lost the earlier part", tc.endpoint)
		}
		fields["cursor"] = head["cursor"]
		earlier := workbenchRead(t, s, tc.endpoint, fields)
		if previous := objects(earlier["items"]); earlier["sessionId"] != "viewed" || len(previous) != 1 || previous[0]["text"] != "Earlier" {
			t.Fatalf("%s earlier page: %v", tc.endpoint, earlier)
		}
	}
}
