package team

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestInboxHeadVisibilityAndAuthority(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
		('bots','target',0,'{"id":"target","name":"Bea","sessionId":"current","segments":[{"sessionId":"part"}]}'),
		('botInbox','uncertain',0,'{"id":"uncertain","conversation":"part","sequence":1,"state":"blocked","reason":"ENGINE_RECEIPT_UNKNOWN",
		  "attempt":{"token":"original","sessionId":"part","failureCode":"SERVER","failureStatus":503,"native":{"cwd":"private-dir"}},
		  "args":{"role":"reply","toId":"target","fromId":"sender","text":"private-text"}}')`,
		`WITH RECURSIVE items(n) AS (SELECT 2 UNION ALL SELECT n+1 FROM items WHERE n<25)
		INSERT INTO entities(kind,id,position,data)
		SELECT 'botInbox','q'||n,n,json_object('id','q'||n,'conversation','part','sequence',n,'state','queued',
		  'args',json_object('toId','target','fromId','sender','role','request','text','q'||n)) FROM items`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: nativeWriter{}})
	body := object{"botId": "target", "sessionId": "current"}
	for _, caller := range []Caller{BrowserOwner, PhoneOwner} {
		state := obj(value(t, call(t, s, caller, "state", object{})))
		block := obj(obj(state["inboxBlocks"])["current"])
		if block["id"] != "uncertain" || block["attemptToken"] != "original" || number(block["waiting"]) != 24 || number(block["failureStatus"]) != 503 {
			t.Fatalf("block: %+v", block)
		}
		raw, _ := json.Marshal(block)
		if strings.Contains(string(raw), "private-") {
			t.Fatal("state leaks message or native binding")
		}
		list := objects(value(t, call(t, s, caller, "bot-deliveries", body)))
		if len(list) != 20 || list[0]["id"] != "uncertain" || list[19]["id"] != "q25" {
			t.Fatalf("head missing: %+v", list)
		}
	}
	if obj(value(t, call(t, s, RemotePeer, "state", object{})))["inboxBlocks"] != nil {
		t.Fatal("a remote peer got action selectors")
	}
	if list := objects(value(t, call(t, s, RemotePeer, "bot-deliveries", body))); list[0]["id"] == "uncertain" {
		t.Fatal("a private reply was exposed")
	}
	fault(t, call(t, s, RemotePeer, "bot-delivery-stop", body), "bot/refused")
	readOnly := NewService(NewRepository(home, root), Config{Context: t.Context()})
	fault(t, call(t, readOnly, PhoneOwner, "bot-delivery-stop", body), "bot/read-only")
}
