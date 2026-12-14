package team

import (
	"context"
	"encoding/json"
	"slices"
	"testing"
)

func TestWorkbenchScopedBotControls(t *testing.T) {
	state := workbenchSessionFixture(t)
	state["workbenchNativeTerminal"] = true
	state["workbenchBrowser"] = true
	state["nativeTerminals"] = map[string]bool{"part": true, "old": true, "room-part": true, "other-part": false, "hidden": true}
	call := func(context.Context, Caller, Request) Reply { return Success(state) }
	read := func(controls bool) object {
		fields, _ := json.Marshal(object{"liveStatus": true, "display": true, "controls": controls})
		return obj(value(t, ServeWorkbench(t.Context(), call, Request{Endpoint: "state", Payload: fields})))
	}
	check := func(view object, want bool) {
		t.Helper()
		for _, name := range []string{"workbench-native-terminal-v1", "workbench-browser-v1"} {
			if slices.Contains(stringsOf(view["capabilities"]), name) != want {
				t.Fatalf("incorrect %s negotiation: %+v", name, view["capabilities"])
			}
		}
		native := obj(view["nativeTerminals"])
		if want && (len(native) != 1 || !yes(native["part"])) || !want && native != nil {
			t.Fatalf("unexpected terminal status: %+v", native)
		}
	}
	check(read(true), true)
	check(read(false), false)
	state["readOnly"] = ReadOnlyReason
	check(read(true), false)
	delete(state, "readOnly")
	delete(state, "workbenchNativeTerminal")
	delete(state, "workbenchBrowser")
	check(read(true), false)
	for _, method := range []string{"native.open", "browser.call", "terminalOpen", "terminal.history", "dispatch"} {
		fault(t, ServeWorkbench(t.Context(), call, Request{Endpoint: method}), "bot/forbidden")
	}
}
