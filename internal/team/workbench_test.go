package team

import (
	"context"
	"encoding/json"
	"reflect"
	"testing"
)

func TestWorkbenchStateProjectsOnlyScopedDisplayAndLiveStatus(t *testing.T) {
	var state object
	if err := json.Unmarshal([]byte(`{
		"revision": 7, "mainBotId": "bot", "readOnly": null,
		"sections": [
			{"id":"sec-a","name":"  开发   团队  ","color":"blue","collapsed":true,"description":"private instructions"},
			{"id":"sec-b","name":"Ops","color":"url(https://example.com)"},
			{"id":"/private/section","name":"Invalid"}
		],
		"bots": [
			{"id":"bot","name":"Main","sessionId":"current","sectionId":"sec-a","pinned":true,"createdAt":10,
			 "avatar":{"shape":"godbot","imageRef":"image reference"},"color":"#aabbcc","role":"free text",
			 "workDir":"/private/path","conversations":[{"head":"background","background":true,"parts":["background"]},{"head":"old","parts":["old"]}]},
			{"id":"idle","name":"Waiting","sessionId":"idle","sectionId":"/private/section","hidden":true,
			 "avatar":{"shape":"https://example.com"},"color":"url(https://example.com)"}
		],
		"rooms": [{"id":"room","name":"Group","sessionId":"group","createdAt":3,"lastAt":15,
			"sectionId":"sec-b","members":["bot","unknown","idle"],"sessions":{"bot":"group-member"}}],
		"partActivity": {"current":20,"background":30,"old":40},
		"partsRunning": {"current":true,"background":true,"old":true,"secret-native":true},
		"activity": {"bot":"searching","idle":"alert","unknown":"working"},
		"work": {
			"turns": {"current":110,"old":111,"secret-native":112},
			"background": {"background":[{"command":"private command"},{"title":"private title"}],"old":[{}]},
			"rooms": {
				"room":[{"botId":"bot","since":199,"sessionId":"group-member","turn":1,"tool":"private tool"},{"botId":"unknown","since":200}],
				"private-room":[{"botId":"bot","since":201}]
			},
			"approvals": [{"id":"private approval"}]
		},
		"secrets": ["private secret"]
	}`), &state); err != nil {
		t.Fatal(err)
	}
	// The running host constructs these two lists with concrete Go types before
	// HTTP and link responses serialize them. Exercise that same boundary here.
	work := obj(state["work"])
	rooms := map[string][]map[string]any{}
	for id, members := range obj(work["rooms"]) {
		for _, member := range objects(members) {
			rooms[id] = append(rooms[id], member)
		}
	}
	work["rooms"] = rooms
	obj(work["background"])["background"] = []struct{ title string }{{"private command"}, {"private title"}}
	for _, tc := range []struct {
		name, request, want string
		liveStatus          bool
	}{
		{
			name:    "legacy shape",
			request: `{"liveStatus":"yes","since":7,"avatars":"raw"}`,
			want: `{
				"revision":7,"mainBotId":"bot","readOnly":null,
				"bots":[{"id":"bot","name":"Main","sessionId":"current","conversations":[{"head":"background","background":true,"parts":["background"]},{"head":"old","parts":["old"]}]},
				        {"id":"idle","name":"Waiting","sessionId":"idle"}],
				"rooms":[{"id":"room","name":"Group","sessionId":"group"}]
			}`,
		},
		{
			name:       "scoped display and activity",
			request:    `{"liveStatus":true,"since":7,"avatars":"raw"}`,
			liveStatus: true,
			want: `{
				"revision":7,"mainBotId":"bot","readOnly":null,
				"sections":[{"id":"sec-a","name":"开发 团队","collapsed":true,"color":"blue"},{"id":"sec-b","name":"Ops"}],
				"bots":[{"id":"bot","name":"Main","sessionId":"current","conversations":[{"head":"background","background":true,"parts":["background"]},{"head":"old","parts":["old"]}],
				         "sectionId":"sec-a","pinned":true,"sortAt":40,"avatar":{"shape":"godbot"},"color":"#aabbcc"},
				        {"id":"idle","name":"Waiting","sessionId":"idle","sortAt":0,"hidden":true}],
				"rooms":[{"id":"room","name":"Group","sessionId":"group","sectionId":"sec-b","sortAt":15,"members":["bot","idle"]}],
				"partsRunning":{"current":true,"background":true},
				"activity":{"bot":"searching"},
				"work":{"turns":{"current":110},"background":{"background":2},"rooms":{"room":[{"botId":"bot","since":199}]}}
			}`,
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			call := func(ctx context.Context, caller Caller, req Request) Reply {
				if caller != PhoneOwner || req.Endpoint != "state" || string(req.Payload) != `{"avatars":"ref"}` {
					t.Fatalf("unexpected underlying state request from %d: %+v", caller, req)
				}
				if got := ctx.Value(workbenchStateContextKey{}) == true; got != tc.liveStatus {
					t.Fatalf("workbench context = %t, want %t", got, tc.liveStatus)
				}
				return Success(state)
			}
			got, err := json.Marshal(value(t, ServeWorkbench(t.Context(), call, Request{Endpoint: "state", Payload: json.RawMessage(tc.request)})))
			if err != nil {
				t.Fatal(err)
			}
			var gotObject, wantObject object
			if err := json.Unmarshal(got, &gotObject); err != nil {
				t.Fatal(err)
			}
			if err := json.Unmarshal([]byte(tc.want), &wantObject); err != nil {
				t.Fatal(err)
			}
			if !reflect.DeepEqual(gotObject, wantObject) {
				t.Fatalf("state = %s, want %s", got, tc.want)
			}
		})
	}
}

func TestWorkbenchRosterSortUsesCachedActivityWithoutChangingOrdinaryState(t *testing.T) {
	home, root := storeFixture(t)
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
		('bots','bot',0,'{"id":"bot","name":"Main","sessionId":"current","createdAt":10}')`)
	s := NewService(NewRepository(home, root), Config{Context: t.Context()})
	s.history = &historyView{fields: object{"partActivity": object{"current": 50}}}
	before := obj(value(t, call(t, s, PhoneOwner, "state", object{})))
	remote := obj(value(t, ServeWorkbench(t.Context(), s.Call, Request{
		Endpoint: "state", Payload: json.RawMessage(`{"liveStatus":true}`),
	})))
	if sortAt := number(first(objects(remote["bots"]))["sortAt"]); sortAt != 50 {
		t.Fatalf("sortAt = %d, want 50 from cached activity", sortAt)
	}
	after := obj(value(t, call(t, s, PhoneOwner, "state", object{})))
	if len(obj(after["partActivity"])) != 0 || before["liveKey"] != after["liveKey"] {
		t.Fatal("a workbench read changed the ordinary team state or its live cursor")
	}
}
