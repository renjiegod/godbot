package team

import (
	"context"
	"strings"
	"testing"
)

type botDetailsWriter struct{ workbenchControlsWriter }

func (w *botDetailsWriter) Write(ctx context.Context, caller Caller, endpoint string, p map[string]any) (Reply, bool) {
	if endpoint != "update-bot" && endpoint != "duplicate-bot" && endpoint != "set-main" {
		return Reply{}, false
	}
	if caller != PhoneOwner || !WorkbenchBotManager(ctx) {
		return Failure("bot/forbidden", "invalid caller"), true
	}
	w.bodies = append(w.bodies, p)
	return Success(object{"id": "copy", "secrets": "private-data", "bots": []object{{"name": "another"}}}), true
}

func TestWorkbenchBotDetailAuthorization(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
 ('bots','chosen',0,'{"id":"chosen","name":"Chosen","instructions":"use team-test-key","workDir":"/tmp/test","sectionId":"abc","private":true,"unrelated":"private-data"}'),
 ('bots','elsewhere',1,'{"id":"elsewhere","name":"Other","instructions":"private-data"}')`)
	writer := &botDetailsWriter{}
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: writer})
	ctx := WithWorkbenchBotManagement(t.Context())
	request := func(id, op string, p object) Request {
		return Request{Endpoint: "workbench-bot-details", Payload: encodeJSJSON(object{"botId": id, "op": op, "params": p})}
	}
	read := request("chosen", "view", nil)
	fault(t, ServeWorkbench(t.Context(), s.Call, read), "bot/forbidden")
	fault(t, s.Call(ctx, PhoneOwner, read), "bot/forbidden")
	fault(t, s.Call(ctx, BrowserOwner, read), "bot/forbidden")
	fault(t, serveWorkbench(ctx, s.Call, read, true), "bot/forbidden")
	ro := NewService(NewRepository(home, root), Config{Context: t.Context()})
	fault(t, ServeWorkbench(ctx, ro.Call, read), "bot/read-only")
	control := Request{Endpoint: "state", Payload: encodeJSJSON(object{"liveStatus": true, "display": true, "controls": true})}
	for _, tc := range []struct {
		ctx     context.Context
		allowed bool
	}{{ctx, true}, {t.Context(), false}} {
		state := obj(value(t, ServeWorkbench(tc.ctx, s.Call, control)))
		if state["botManagement"] != tc.allowed || workbenchEntity(state, "bots", "chosen")["instructions"] != nil {
			t.Fatal("management data leaked into roster or permission missing")
		}
	}
	do := func(id, op string, p object) Reply { return ServeWorkbench(ctx, s.Call, request(id, op, p)) }
	view := obj(value(t, do("chosen", "view", nil)))
	bot := obj(view["bot"])
	if bot["instructions"] != "use [hidden]" || bot["workDir"] != "/tmp/test" || bot["private"] != true || bot["webSearchMode"] != "auto" || view["permissions"] == nil || view["agentRoutingAvailable"] != true || strings.Contains(string(encodeJSJSON(view)), "private-data") {
		t.Fatalf("unexpected details: %s", encodeJSJSON(view))
	}
	fault(t, do("absent", "view", nil), "bot/not-found")
	for _, tc := range []struct {
		op string
		p  object
	}{
		{"phone-remove", nil}, {"workbench-bot-details", nil}, {"host-restart", nil}, {"provider-key", nil}, {"local-agent-login-start", nil},
		{"update-bot", object{"id": "elsewhere", "name": "wrong"}},
		{"update-bot", object{"id": "chosen", "instructions": "replace hidden value"}},
		{"update-bot", object{"id": "chosen", "browserGrants": true}}, {"delete-bot", object{"id": "elsewhere"}},
		{"bot-skill-set", object{"botId": "elsewhere"}}, {"bot-capability", object{"name": "oops"}},
		{"connector-set", object{"id": "mail", "offFor": []string{"elsewhere"}}},
		{"section-save", object{"id": "other", "description": "oops"}}, {"memory-view", object{"sectionId": "other", "scope": "section"}},
		{"memory-view", object{"roomId": "room"}}, {"memory-forget", object{"botId": "elsewhere"}},
		{"board-view", object{"owner": "elsewhere", "workHistory": true}},
		{"side-close", object{"chatId": "wrong"}}, {"connector.tools", object{"botId": "chosen", "sessionId": "elsewhere"}},
	} {
		if got := do("chosen", tc.op, tc.p); got.OK {
			t.Fatalf("admitted invalid op %s", tc.op)
		}
	}
	if len(writer.bodies) != 0 {
		t.Fatal("forbidden operation reached writer")
	}
	if saved := value(t, do("chosen", "update-bot", object{"id": "chosen", "name": "New name", "webSearchMode": "off", "permission": "workspace-write"})); saved != true || len(writer.bodies) != 1 || writer.bodies[0]["name"] != "New name" {
		t.Fatal("write failed or returned a private receipt")
	}
	if copy := obj(value(t, do("chosen", "duplicate-bot", object{"id": "chosen"}))); len(copy) != 1 || copy["id"] != "copy" {
		t.Fatal("unfiltered duplicate receipt")
	}
}

func TestWorkbenchBotDetailProjection(t *testing.T) {
	view := workbenchBotDetailView(object{
		"bots":     []object{{"id": "a", "name": "A", "sectionId": "s", "token": "hidden", "capabilities": []string{"one"}}},
		"sections": []object{{"id": "s", "description": "current"}, {"id": "other", "description": "hidden"}},
		"connectors": object{"connectors": []object{{"id": "repo", "name": "Repo", "state": "ready", "offFor": []string{"a", "hidden"}, "account": "hidden"}},
			"mail": object{"accounts": []object{{"address": "hidden"}}}},
		"models":       []object{{"ref": "local-x/test", "agentRoutingEligible": true}},
		"capabilities": []object{{"name": "one", "command": "hidden", "headers": "hidden"}},
		"sideChats":    object{"a": []object{{"id": "kept"}}, "b": []object{{"id": "hidden"}}},
		"computer":     object{"bots": object{"b": "hidden"}},
	}, "a", func(v string) string { return v })
	if strings.Contains(string(encodeJSJSON(view)), "hidden") || obj(view["section"])["description"] != "current" || len(objects(obj(view["connectors"])["connectors"])) != 2 || len(stringsOf(view["routingModels"])) != 1 {
		t.Fatalf("unexpected view: %s", encodeJSJSON(view))
	}
	agents := workbenchAgentChoices(object{"detected": []object{{"name": "visible", "command": "hidden", "args": "hidden", "signIn": "hidden"}}})
	if strings.Contains(string(encodeJSJSON(agents)), "hidden") {
		t.Fatal("leaked CLI configuration")
	}
}
