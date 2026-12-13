package team

import (
	"slices"
	"testing"
)

func TestBoardBatchedCountsPreserveVisibilityAndDiscussionOrder(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','lead',0,'{"id":"lead","name":"Lead"}'),
			('bots','outside',1,'{"id":"outside","name":"Outside"}'),
			('bots','private',2,'{"id":"private","private":true}'),
			('rooms','group',0,'{"id":"group","members":["lead"]}')`,
		`INSERT INTO board_cards(number,kind,source_id,meta,summary) VALUES
			(1,'draft','parent','{}','{"title":"Parent","room":"group","phase":"todo"}'),
			(2,'draft','done','{"parent":"GB-1"}','{"title":"Done","room":"group","phase":"done"}'),
			(3,'draft','active','{"parent":"GB-1"}','{"title":"Active","phase":"doing"}'),
			(4,'draft','hidden','{"parent":"GB-1"}','{"title":"Hidden","owner":"private","phase":"done"}')`,
		`INSERT INTO board_comments(id,number,root_id,parent_id,data) VALUES
			('root',1,'root',NULL,'{"body":"Root","botId":"lead"}'),
			('hidden',1,'root','root','{"body":"Hidden","botId":"outside"}'),
			('removed',1,'root','root','{"body":"Removed","deleted":true}'),
			('reply',1,'root','root','{"body":"Reply","deleted":"true"}'),
			('malformed',1,'root','root','no'),
			('other',2,'other',NULL,'{"body":"Other card"}')`,
		`INSERT INTO board_comment_files(id,comment_id,name,mime,bytes) VALUES
			('f2','root','2','text/plain',x'6f6b'),('retired','root','3','text/plain',x'6f6b'),
			('f1','root','1','text/plain',x'6f6b'),('hidden-file','hidden','4','text/plain',x'6f6b')`,
		`INSERT INTO board_retired_artifacts(id) VALUES ('retired')`,
		`INSERT INTO board_comment_runs(id,number,comment_id,bot_id,state,created) VALUES
			('r2',1,'root','outside','done',2),('r1',1,'root','lead','done',1)`)
	s := NewService(NewRepository(home, root), Config{})
	view := obj(value(t, call(t, s, BrowserOwner, "board-view", object{"phase": "todo"})))
	cards := objects(objects(view["columns"])[0]["items"])
	if len(cards) != 1 || number(cards[0]["comments"]) != 2 ||
		number(obj(cards[0]["children"])["total"]) != 2 || number(obj(cards[0]["children"])["done"]) != 1 {
		t.Fatalf("incorrect visible comment and subtask counts: %#v", cards)
	}
	discussion := obj(value(t, call(t, s, BrowserOwner, "board-discussion", object{"id": "GB-1", "thread": "root"})))
	parent := obj(discussion["root"])
	entries := objects(discussion["entries"])
	files := objects(parent["attachments"])
	runs := objects(parent["runs"])
	if len(entries) != 3 || entries[0]["id"] != "hidden" || entries[0]["deleted"] != true ||
		len(objects(entries[0]["attachments"])) != 0 || entries[1]["id"] != "removed" || entries[1]["deleted"] != true ||
		entries[2]["id"] != "reply" || entries[2]["deleted"] != false || number(parent["replyCount"]) != 3 {
		t.Fatalf("incorrect discussion redaction or reply count: %#v", discussion)
	}
	if len(files) != 2 || files[0]["id"] != "f2" || files[1]["id"] != "f1" || files[0]["comment_id"] != nil ||
		len(runs) != 2 || runs[0]["id"] != "r2" || runs[0]["state"] != "unavailable" || runs[1]["id"] != "r1" || runs[1]["state"] != "done" {
		t.Fatalf("incorrect discussion details: %#v", parent)
	}
}

func TestStateBatchedRoomPartsKeepDocumentOrder(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
		('rooms','second',0,'{"id":"second","sessions":{"one":"s1","two":"s2"},"parts":[{"sessionId":"room2"}]}'),
		('rooms','first',1,'{"id":"first","members":["a","z"],"sessions":{"z":"z-now","a":"a-now"},
			"segments":{"z":[{"sessionId":"z1"},{"sessionId":"z2"}],"a":[{"sessionId":"a1"}]},
			"parts":[{"sessionId":"room1"}]}'),
		('rooms','empty',2,'{"id":"empty"}')`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context()})
	state := obj(value(t, call(t, s, BrowserOwner, "state", object{})))
	rooms := objects(state["rooms"])
	if len(rooms) != 3 || rooms[0]["id"] != "second" || rooms[1]["id"] != "first" ||
		!slices.Equal(stringsOf(rooms[0]["parts"]), []string{"s1", "s2", "room2"}) ||
		!slices.Equal(stringsOf(rooms[1]["parts"]), []string{"z-now", "a-now", "z1", "z2", "a1", "room1"}) ||
		string(encodeJSJSON(rooms[2]["parts"])) != "[]" {
		t.Fatalf("incorrect batched room projection: %#v", rooms)
	}
}
