package team

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"image"
	"image/png"
	"net/url"
	"os"
	"path/filepath"
	"slices"
	"testing"

	"github.com/renjiegod/godbot/internal/publishedimage"
)

func TestWorkbenchMarkdownImageUsesPublishedSnapshots(t *testing.T) {
	home, root := storeFixture(t)
	workspace := t.TempDir()
	bot, _ := json.Marshal(object{"id": "bot", "sessionId": "current", "workDir": workspace,
		"segments": []object{{"sessionId": "historical", "manual": true}}})
	if _, err := home.Main.ExecContext(t.Context(), `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,?)`, string(bot)); err != nil {
		t.Fatal(err)
	}
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES
		('rooms','room',0,'{"id":"room","members":["bot"],"sessionId":"room-part","sessions":{"bot":"room-private"}}')`)

	var imageBytes bytes.Buffer
	if err := png.Encode(&imageBytes, image.NewRGBA(image.Rect(0, 0, 8, 6))); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp("/tmp", "godbot-workbench-image-")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	source := filepath.Join(dir, "published + #.png")
	unpublished := filepath.Join(dir, "unpublished.png")
	for _, name := range []string{source, unpublished, filepath.Join(workspace, "workspace.png")} {
		if err := os.WriteFile(name, imageBytes.Bytes(), 0600); err != nil {
			t.Fatal(err)
		}
	}
	path, err := publishedimage.Publish(root.Name(), source)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Remove(source); err != nil {
		t.Fatal(err)
	}
	encodedPath := (&url.URL{Path: path}).EscapedPath()
	expected := base64.StdEncoding.EncodeToString(imageBytes.Bytes())

	// Images are read-only operations, even on an imported workspace.
	s := NewService(NewRepository(home, root), Config{Context: t.Context()})
	call := func(endpoint string, fields object) Reply {
		t.Helper()
		payload, err := json.Marshal(fields)
		if err != nil {
			t.Fatal(err)
		}
		return ServeWorkbench(t.Context(), s.Call, Request{Endpoint: endpoint, Payload: payload})
	}
	for _, request := range []struct {
		endpoint string
		fields   object
	}{
		{"hello", nil},
		{"state", object{"liveStatus": true, "display": true}},
	} {
		capabilities := stringsOf(obj(value(t, call(request.endpoint, request.fields)))["capabilities"])
		if !slices.Contains(capabilities, workbenchMarkdownImagesCapability) || slices.Contains(capabilities, workbenchSessionCapability) {
			t.Fatalf("%s capabilities: %v", request.endpoint, capabilities)
		}
	}

	loaded := call("markdown-image", object{"sessionId": "historical", "path": encodedPath, "offset": 0})
	got := obj(value(t, loaded))
	if got["mime"] != "image/png" || got["bytes"] != expected || got["done"] != true ||
		number(got["size"]) != int64(imageBytes.Len()) || number(got["nextOffset"]) != int64(imageBytes.Len()) {
		t.Fatalf("incorrect published image reply: %v", got)
	}
	if str(got["version"]) == "" {
		t.Fatal("missing image version")
	}
	for _, tc := range []struct {
		name, part, path, want string
		offset                 int
		version                string
	}{
		{"no session", "", encodedPath, "bot/refused", 0, ""},
		{"private room member", "room-private", encodedPath, "bot/refused", 0, ""},
		{"unpublished temp file", "current", unpublished, "bot/not-found", 0, ""},
		{"workspace file", "current", "workspace.png", "bot/not-found", 0, ""},
		{"traversal", "current", "/tmp/../tmp/" + filepath.Base(dir) + "/published%20+%20%23.png", "bot/not-found", 0, ""},
		{"invalid offset", "historical", encodedPath, "bot/invalid", -1, ""},
		{"changed version", "historical", encodedPath, "bot/not-found", 1, "changed"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			fields := object{"sessionId": tc.part, "path": tc.path, "offset": tc.offset}
			if tc.version != "" {
				fields["version"] = tc.version
			}
			fault(t, call("markdown-image", fields), tc.want)
		})
	}

	for _, path := range []string{encodedPath, "workspace.png"} {
		payload, _ := json.Marshal(object{"sessionId": "current", "path": path})
		got := obj(value(t, s.Call(t.Context(), PhoneOwner, Request{Endpoint: "markdown-image", Payload: payload})))
		if got["mime"] != "image/png" || got["bytes"] != expected || str(got["rev"]) == "" {
			t.Fatalf("incorrect phone image reply: %v", got)
		}
	}
	payload, _ := json.Marshal(object{"sessionId": "current", "path": encodedPath})
	fault(t, s.Call(t.Context(), RemotePeer, Request{Endpoint: "markdown-image", Payload: payload}), "bot/forbidden")
}
