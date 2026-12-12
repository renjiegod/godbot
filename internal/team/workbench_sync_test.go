package team

import (
	"bytes"
	"context"
	"encoding/json"
	"reflect"
	"slices"
	"strings"
	"testing"
)

func TestWorkbenchSyncStateNegotiatesAndHashesOnlyTheProjection(t *testing.T) {
	state := workbenchSessionFixture(t)
	ctx := t.Context()
	call := func(_ context.Context, caller Caller, req Request) Reply {
		if caller != PhoneOwner {
			t.Fatalf("unexpected workbench caller: %v", caller)
		}
		if req.Endpoint == "state" && string(req.Payload) != `{"avatars":"ref"}` {
			t.Fatalf("unexpected payload forwarded to state: %s", req.Payload)
		}
		return Success(state)
	}
	read := func(sync object) Reply {
		input := object{"liveStatus": true, "display": true, "controls": true}
		if sync != nil {
			input["sync"] = sync
		}
		return ServeWorkbench(ctx, call, Request{Endpoint: "state", Payload: encodeJSJSON(input)})
	}
	hello := obj(value(t, ServeWorkbench(ctx, call, Request{Endpoint: "hello"})))
	legacy := obj(value(t, read(nil)))
	for _, view := range []object{hello, legacy} {
		if !slices.Contains(stringsOf(view["capabilities"]), workbenchSyncCapability) || view["sync"] != nil {
			t.Fatalf("bad negotiation: %v", view)
		}
	}
	full := obj(value(t, read(object{})))
	sync := obj(full["sync"])
	if token := str(sync["token"]); !workbenchSyncToken.MatchString(token) {
		t.Fatalf("missing token: %v", full)
	}
	state["secrets"] = []string{"private state that changed"}
	reply := read(sync)
	if !WorkbenchReadUnchanged(reply) || len(obj(value(t, reply))) != 1 {
		t.Fatalf("unprojected change affected the state reply: %+v", reply)
	}
	first(objects(state["bots"]))["name"] = "New visible name"
	next := obj(value(t, read(sync)))
	if first(objects(next["bots"]))["name"] != "New visible name" || obj(next["sync"])["token"] == sync["token"] {
		t.Fatalf("visible change missing: %v", next)
	}
	state["readOnly"] = ReadOnlyReason
	restricted := obj(value(t, read(obj(next["sync"]))))
	if restricted["readOnly"] != ReadOnlyReason || restricted["models"] != nil ||
		!slices.Contains(stringsOf(restricted["capabilities"]), workbenchSyncCapability) {
		t.Fatalf("stale writable snapshot: %v", restricted)
	}
}

func TestWorkbenchSyncChatOnlySendsChangedVisibleRows(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"part"}')`)
	workbenchTestEvent(t, home, 0, "user/message", object{
		"source":  object{"kind": "user", "rpcId": "input-request"},
		"content": []object{{"type": "text", "text": strings.Repeat("stable history ", 20)}},
	})
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	writer := &workbenchTimelineWriter{attempt: &LiveAttempt{
		Turn: 1, Step: 1, Time: 100, Content: []map[string]any{{"type": "text", "text": "First fragment"}},
	}}
	s := NewService(NewRepository(home, root), Config{Writer: writer})
	read := func(sync object) object {
		input := object{"botId": "bot", "threadHead": "part", "timeline": true, "full": true}
		if sync != nil {
			input["sync"] = sync
		}
		return workbenchRead(t, s, "chat", input)
	}
	full := read(object{})
	sync := obj(full["sync"])
	keys := stringsOf(sync["rows"])
	if len(keys) != 2 || objects(full["items"])[0]["requestId"] != "input-request" || full["threadHead"] != "part" {
		t.Fatalf("initial snapshot: %v", full)
	}
	if reply := read(sync); !yes(obj(reply["sync"])["unchanged"]) || reply["items"] != nil {
		t.Fatalf("unchanged snapshot: %v", reply)
	}
	writer.attempt.Content = []map[string]any{{"type": "text", "text": "First fragment and more secret-needle"}}
	delta := read(sync)
	changes := objects(delta["items"])
	deltaSync := obj(delta["sync"])
	if !yes(deltaSync["delta"]) || !reflect.DeepEqual(deltaSync["changed"], []int{1}) ||
		len(changes) != 1 || changes[0]["text"] != "First fragment and more [hidden]" ||
		stringsOf(deltaSync["rows"])[0] != keys[0] || stringsOf(deltaSync["rows"])[1] == keys[1] ||
		delta["sessionId"] != "part" || delta["threadHead"] != "part" {
		t.Fatalf("changed stream: %v", delta)
	}
	for _, bad := range []any{[]string{"not a content key"}, make([]string, workbenchSyncMaxRows+1)} {
		restored := read(object{"token": sync["token"], "rows": bad})
		if yes(obj(restored["sync"])["delta"]) || len(objects(restored["items"])) != 2 {
			t.Fatalf("bad row cache did not restore the full page: %v", restored)
		}
	}
	writableReply := encodeJSJSON(delta)
	if bytes.Contains(writableReply, []byte("secret-needle")) {
		t.Fatal("secret appeared in the delta")
	}
	if legacy := read(nil); legacy["sync"] != nil || len(objects(legacy["items"])) != 2 {
		t.Fatalf("legacy shape changed: %v", legacy)
	}
	input := object{"botId": "bot", "threadHead": "part", "timeline": true, "full": true, "sync": sync, "cursor": object{}}
	if older := workbenchRead(t, s, "chat", input); older["sync"] != nil {
		t.Fatalf("history page opted into tail cache: %v", older)
	}
	payload, _ := json.Marshal(object{"botId": "outside-pairing", "timeline": true, "sync": sync})
	fault(t, ServeWorkbench(t.Context(), s.Call, Request{Endpoint: "chat", Payload: payload}), "bot/not-found")
}

func TestWorkbenchSyncDeltaPreservesRemovalReorderingAndMetadata(t *testing.T) {
	stable := object{"kind": "user", "text": strings.Repeat("stable ", 20)}
	alsoStable := object{"kind": "bot", "text": strings.Repeat("answer ", 20)}
	initial := object{"sessionId": "part", "cursor": object{"beforeSeq": 3}, "items": []object{stable, {"kind": "bot", "live": true}, alsoStable}}
	valueFrom := func(snapshot, request object) object {
		return obj(value(t, workbenchSyncReply(snapshot, request, true)))
	}
	response := valueFrom(initial, object{})
	metadata := obj(response["sync"])
	keys := stringsOf(metadata["rows"])
	current := object{"sessionId": "part", "cursor": object{"beforeSeq": 4}, "items": []object{alsoStable, stable}}
	syncRequest := object{"token": metadata["token"], "rows": []any{keys[0], keys[1], keys[2]}}
	response = valueFrom(current, syncRequest)
	patch := obj(response["sync"])
	if !yes(patch["delta"]) || !reflect.DeepEqual(patch["changed"], []int{}) ||
		!reflect.DeepEqual(stringsOf(patch["rows"]), []string{keys[2], keys[0]}) ||
		len(objects(response["items"])) != 0 || obj(response["cursor"])["beforeSeq"] != 4 {
		t.Fatalf("metadata and row order delta: %v", response)
	}
}
