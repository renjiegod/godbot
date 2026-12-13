package team

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"reflect"
	"strings"
	"testing"
)

func TestWorkbenchDisplayProjectsCurrentLabelsAndAppearance(t *testing.T) {
	state := object{
		"bots": []object{{"id": "b", "role": " Release   lead ", "engine": "local-codex-cli",
			"appliedModel": "p/current", "model": "p/next", "effort": "high",
			"avatar": object{"imageRef": "1234567812345678", "image": "private"}, "workDir": "/private"}},
		"rooms":  []object{{"id": "g", "preview": "current message"}},
		"prefs":  object{"theme": "moonlight", "layout": "conversation", "width": 85, "enterToSend": false, "credentials": "private"},
		"models": []object{{"ref": "p/current", "name": "Current", "secret": "private"}, {"ref": "p/next", "name": "Next"}},
	}
	reply := ServeWorkbench(context.Background(), func(ctx context.Context, caller Caller, req Request) Reply {
		return Success(state)
	}, Request{Endpoint: "state", Payload: json.RawMessage(`{"liveStatus":true,"display":true}`)})
	if !reply.OK || reply.Value == nil {
		t.Fatalf("state: %+v", reply)
	}
	view := obj(*reply.Value)
	bot := objects(view["bots"])[0]
	if bot["role"] != "Release lead" || bot["engine"] != "local-codex-cli" || bot["modelName"] != "Current" || bot["effortName"] != "high" ||
		obj(bot["avatar"])["imageRef"] != "1234567812345678" || objects(view["rooms"])[0]["preview"] != "current message" {
		t.Fatalf("display: %+v", view)
	}
	if prefs := obj(view["prefs"]); !reflect.DeepEqual(prefs, object{"theme": "moonlight", "layout": "conversation", "width": int64(85), "enterToSend": false}) {
		t.Fatalf("preferences: %+v", prefs)
	}
	if data := string(encodeJSJSON(view)); strings.Contains(data, "private") || strings.Contains(data, "p/current") {
		t.Fatalf("configuration in display response: %s", data)
	}
}

func TestWorkbenchAvatarFetchesOnlyReferencedInlineRaster(t *testing.T) {
	expected := "data:image/png;base64," + base64.StdEncoding.EncodeToString([]byte("\x89PNG\r\n\x1a\n"))
	for _, test := range []struct{ name, image, ref, want string }{
		{"raster", expected, avatarRef(expected), expected},
		{"changed", expected, "1111111111111111", ""},
		{"external", "https://example.org/avatar.png", avatarRef("https://example.org/avatar.png"), ""},
		{"svg", "data:image/svg+xml;base64,PHN2Zy8+", avatarRef("data:image/svg+xml;base64,PHN2Zy8+"), ""},
	} {
		t.Run(test.name, func(t *testing.T) {
			reply := ServeWorkbench(context.Background(), func(_ context.Context, caller Caller, req Request) Reply {
				if caller != PhoneOwner || req.Endpoint != "avatar" || string(req.Payload) != `{"botId":"selected"}` {
					t.Fatalf("unexpected request: %s %s", req.Endpoint, req.Payload)
				}
				return Success(object{"botId": "selected", "ref": avatarRef(test.image), "image": test.image})
			}, Request{Endpoint: "workbench-avatar", Payload: encodeJSJSON(object{"botId": "selected", "ref": test.ref, "file": "/private"})})
			if !reply.OK || reply.Value == nil || str(obj(*reply.Value)["image"]) != test.want {
				t.Fatalf("avatar: %+v", reply)
			}
		})
	}
}
