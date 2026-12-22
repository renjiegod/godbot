package team

import (
	"strings"
	"testing"
)

func TestDebugToolReceiptIsBoundedToVisibleFacts(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`)
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	workbenchTestEvent(t, home, 2, "tool/call", object{"turn": 1, "callId": "cmd", "name": "Shell"})
	if _, err := home.History.ExecContext(t.Context(), `INSERT INTO execution_turns(part,turn,started_at) VALUES ('part',1,'2026-01-01T00:00:00Z');
		INSERT INTO execution_events(seq,part,turn,identity,data) VALUES
			(1,'part',1,'tool:cmd','{"type":"tool","id":"cmd","name":"Shell","status":"failed","durationMs":142,"exitCode":17,"text":"forbidden-preview","cwd":"/forbidden-path","input":"forbidden-input","output":"forbidden-output"}')`); err != nil {
		t.Fatal(err)
	}
	s := NewService(NewRepository(home, root), Config{})
	page, err := s.DebugSession(t.Context(), DebugQuery{Digest: DebugDigest("part"), Limit: 1})
	if err != nil || page == nil || len(page.Items) != 1 || strings.Contains(jsonText(page), "forbidden") {
		t.Fatal(err, page)
	}
	row := page.Items[0]
	if row.Name != "Shell" || row.Status != "failed" || row.DurationMS != 142 || row.ExitCode == nil || *row.ExitCode != 17 {
		t.Fatal(row)
	}
}

func TestDebugGroupPaginationWithinOneEvent(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('rooms','r',0,'{"id":"r","sessionId":"part"}')`)
	workbenchTestEvent(t, home, 1, "user/message", object{"source": object{"kind": "user"}, "content": []object{{"type": "text", "text": "question"}}})
	workbenchTestEvent(t, home, 2, "tool/result", object{"message": object{"content": []object{{
		"type": "text", "text": `{"replies":[{"text":"one","name":"A"},{"text":"two","name":"B"}]}`,
	}}}})
	s := NewService(NewRepository(home, root), Config{})
	q := DebugQuery{Digest: DebugDigest("part"), Limit: 1}
	for i, want := range []string{"two", "one", "question"} {
		page, err := s.DebugSession(t.Context(), q)
		if err != nil || page == nil || len(page.Items) != 1 || page.Items[0].Text != want || (i < 2) != (page.Before != "") {
			t.Fatal(i, err, page)
		}
		if i == 0 && (page.Items[0].Name != "B" || page.Status != "idle") {
			t.Fatal(page)
		}
		q.Before = page.Before
	}
}

func TestDebugCopiedIDFollowsAutomaticSplitsAndStopsAtManualBoundary(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
 ('bots','a',0,'{"id":"a","name":"Test","sessionId":"new","segments":[{"sessionId":"original"},{"sessionId":"next","manual":true}]}'),
 ('bots','b',1,'{"id":"b","name":"Private","private":true}'),
 ('bots','c',2,'{"id":"c","name":"Sandbox","accountProfileId":"other"}'),
 ('bots','d',3,'{"id":"d","name":"Sandbox history"}'),
 ('rooms','room',0,'{"id":"room","sessionId":"group","sessions":{"a":"member"}}')`,
		`INSERT INTO team_fields(name,value) VALUES ('exchangeTurns','{"next":[7]}'),('localAgents','{"sandboxHistory":{"d":true}}')`,
		`INSERT INTO session_events(session_id,seq,type,time,line) VALUES
 ('original',1,'user/message',1,'{"type":"user/message","seq":1,"time":1,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"earlier"},{"type":"text","text":"forbidden-reference","conversationContext":"forbidden-context"}]}}'),
 ('next',1,'turn/start',2,'{"type":"turn/start","seq":1,"data":{"turn":6}}'),
 ('next',2,'assistant/message',3,'{"type":"assistant/message","seq":2,"data":{"message":{"content":[{"type":"text","text":"visible result"},{"type":"reasoning","text":"forbidden-reasoning"},{"type":"tool-call","text":"forbidden-argument"}]}}}'),
 ('next',3,'user/message',4,'{"type":"user/message","seq":3,"data":{"source":{"kind":"runtime-context"},"content":[{"type":"text","text":"forbidden-runtime"}]}}'),
 ('next',4,'turn/start',5,'{"type":"turn/start","seq":4,"data":{"turn":7}}'),
 ('next',5,'assistant/message',6,'{"type":"assistant/message","seq":5,"data":{"message":{"content":[{"type":"text","text":"forbidden-hidden"}]}}}'),
 ('new',1,'user/message',7,'{"type":"user/message","seq":1,"time":7,"data":{"source":{"kind":"user"},"content":[{"type":"text","text":"forbidden-manual"}]}}')`)
	s := NewService(NewRepository(home, root), Config{})
	query := func(id, before string) *DebugSession {
		got, err := s.DebugSession(t.Context(), DebugQuery{Digest: DebugDigest(id), Limit: 30, Before: before})
		if err != nil {
			t.Fatal(err)
		}
		return got
	}
	for _, id := range []string{"b", "c", "d", "member", "orig", "a"} {
		if query(id, "") != nil {
			t.Fatal("unexpected match", id)
		}
	}
	if row := query("group", ""); row == nil || row.RoomID != "room" {
		t.Fatal("missing group session")
	}
	page := query("original", "")
	if page == nil || page.PartID != "next" || page.Before == "" || len(page.Items) != 1 || page.Items[0].Text != "visible result" || strings.Contains(jsonText(page), "forbidden") {
		t.Fatalf("bad page %+v", page)
	}
	prior := query("original", page.Before)
	if prior == nil || prior.PartID != "original" || prior.Before != "" || len(prior.Items) != 1 || prior.Items[0].Text != "earlier" || strings.Contains(jsonText(prior), "forbidden") {
		t.Fatal(prior)
	}
}
