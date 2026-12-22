package team

import (
	"strings"
	"testing"
)

func TestAssistantPreviewKeepsProseAndOmitsTaskEnvelope(t *testing.T) {
	const marker = "\ue200genui\ue202" + `{"display_automation":{"automation_id":"Automation_example"}}` + "\ue201"
	if got := assistantPreview("Report ready.\n\n" + marker); got != "Report ready." {
		t.Fatalf("unexpected sidebar summary %q", got)
	}
	if got := assistantPreview(marker); got != "⏰ Codex" {
		t.Fatalf("unexpected card-only summary %q", got)
	}
	other := strings.Replace(marker, "display_automation", "unknown", 1)
	if got := assistantPreview(other); got != other {
		t.Fatalf("changed unsupported marker %q", got)
	}
}

func TestAutomationReceiptsOnAssistantMessage(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home,
		`INSERT INTO entities(kind,id,position,data) VALUES
			('bots','coder',0,'{"id":"coder","sessionId":"part"}')`,
		`INSERT INTO session_events(session_id,seq,type,time,line) VALUES
			('part',1,'assistant/message',1,'{"type":"assistant/message","seq":1,"time":1,
				"data":{"turn":1,"message":{"content":[{"type":"text","text":"\ue200genui\ue202{\"display_automation\":{\"automation_id\":\"Automation_abc\"}}\ue201"}]}}}'),
			('part',2,'assistant/message',2,'{"type":"assistant/message","seq":2,"time":2,
				"data":{"turn":2,"message":{"content":[{"type":"text","text":"genui {\"display_automation\":{\"automation_id\":\"Automation_abc\"}}"}]}}}')`)
	if _, err := home.History.Exec(`INSERT INTO execution_events(part,turn,identity,data) VALUES
		('part',1,'tool:a','{"type":"tool","name":"automations.create","status":"completed","output":{"id":"Automation_abc","title":"Review","schedule":"Mon 09:00","prompt":"private"}}'),
		('part',1,'tool:b','{"type":"tool","name":"automations.create","status":"completed","output":{"id":"Automation_ab","title":"other"}}'),
		('part',1,'tool:c','{"type":"tool","name":"automations.update","status":"failed","output":{"id":"Automation_abc","title":"failed"}}'),
		('part',2,'tool:d','{"type":"tool","name":"automations.peek","status":"completed","output":{"id":"Automation_abc","title":"private"}}'),
		('other',2,'tool:e','{"type":"tool","name":"automations.update","status":"completed","output":{"id":"Automation_abc","title":"other"}}')`); err != nil {
		t.Fatal(err)
	}
	s := NewService(NewRepository(home, root), Config{Writer: &recordingWriter{}})
	read := func(caller Caller, inline bool) []object {
		t.Helper()
		body := object{"botId": "coder", "inlineTools": inline}
		return objects(obj(value(t, call(t, s, caller, "chat", body)))["items"])
	}
	for _, owner := range []Caller{BrowserOwner, PhoneOwner} {
		items := read(owner, true)
		if len(items) != 2 || items[1]["automationReceipts"] != nil {
			t.Fatalf("unexpected rows %+v", items)
		}
		refs := objects(items[0]["automationReceipts"])
		if len(refs) != 1 || refs[0]["title"] != "Review" || refs[0]["schedule"] != "Mon 09:00" || len(refs[0]) != 3 {
			t.Fatalf("unexpected receipt %+v", refs)
		}
		mask := func(s string) string { return strings.ReplaceAll(s, "Review", "[redacted]") }
		workbench := workbenchChatRow(items[0], "part", true, mask)
		if objects(workbench["automationReceipts"])[0]["title"] != "[redacted]" ||
			workbenchChatRow(items[0], "part", false, mask)["automationReceipts"] != nil {
			t.Fatalf("workbench visibility %+v", workbench)
		}
	}
	if read(RemotePeer, true)[0]["automationReceipts"] != nil || read(PhoneOwner, false)[0]["automationReceipts"] != nil {
		t.Fatal("non-owner or legacy chat returned automation details")
	}
}
