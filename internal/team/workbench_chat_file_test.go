package team

import (
	"bytes"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"image"
	"image/png"
	"net/url"
	"os"
	"path/filepath"
	"slices"
	"testing"
)

func TestWorkbenchChatFileRequiresVisibleMessage(t *testing.T) {
	home, root := storeFixture(t)
	dir, err := filepath.EvalSymlinks(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	workspace := filepath.Join(dir, "project")
	if err := os.Mkdir(workspace, 0700); err != nil {
		t.Fatal(err)
	}
	bot, _ := json.Marshal(object{"id": "bot", "sessionId": "current", "workDir": workspace,
		"segments": []object{{"sessionId": "part", "manual": true}}})
	if _, err := home.Main.ExecContext(t.Context(), `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,?)`, string(bot)); err != nil {
		t.Fatal(err)
	}
	seed(t, home, `INSERT INTO team_fields(name,value) VALUES ('exchangeTurns','{"part":[2]}')`)

	write := func(name string, data []byte) {
		t.Helper()
		if err := os.WriteFile(filepath.Join(workspace, name), data, 0600); err != nil {
			t.Fatal(err)
		}
	}
	var picture bytes.Buffer
	if err := png.Encode(&picture, image.NewRGBA(image.Rect(0, 0, 4, 4))); err != nil {
		t.Fatal(err)
	}
	const imageName = "架构 图.png"
	// Keep the absolute URL outside the reserved /tmp/ publication namespace
	// on Linux as well. ResolvePath mirrors this test workspace on disk.
	const alias = "/chat-project"
	imagePath := (&url.URL{Path: filepath.Join(alias, imageName)}).EscapedPath()
	write(imageName, picture.Bytes())
	write("plan.md", []byte("plan"))
	write("report.txt", []byte("report"))
	write("other.txt", []byte("not shared"))
	write(".env", []byte("private"))
	write("../outside.txt", []byte("outside"))
	if err := os.Symlink("../outside.txt", filepath.Join(workspace, "escape.txt")); err != nil {
		t.Fatal(err)
	}
	attachment := func(kind, name, mime string, data []byte) object {
		t.Helper()
		id := fmt.Sprintf("%x", sha256.Sum256(data))
		folder := "files/" + kind + "/" + id[:2]
		if err := root.MkdirAll(folder, 0700); err != nil {
			t.Fatal(err)
		}
		if err := root.WriteFile(folder+"/"+id, data, 0600); err != nil {
			t.Fatal(err)
		}
		return object{"attachmentId": id, "name": name, "mediaType": mime, "bytes": len(data)}
	}
	file := attachment("file-objects", "note.txt", "text/plain", []byte("notes"))
	photo := attachment("objects", "photo.png", "image/png", picture.Bytes())
	workbenchTestEvent(t, home, 0, "user/message", object{"source": object{"kind": "user"}, "content": []object{
		{"type": "text", "text": "[not a grant](./other.txt)"}, {"type": "file", "attachment": file}, {"type": "image", "attachment": photo}}})
	workbenchTestEvent(t, home, 1, "turn/start", object{"turn": 1})
	workbenchTestEvent(t, home, 2, "deliverables/presented", object{"turn": 1, "files": []object{{"path": "report.txt"}}})
	reply := func(seq, turn int, text string) {
		t.Helper()
		workbenchTestEvent(t, home, seq, "assistant/message", object{"turn": turn, "message": object{"content": []object{{"type": "text", "text": text}}}})
	}
	reply(3, 1, "[plan](./plan.md) ![图]("+imagePath+") [hidden](./.env) [outside](../outside.txt) [symlink](./escape.txt)\n\n```md\n[example](./other.txt)\n```")
	workbenchTestEvent(t, home, 4, "turn/end", object{"turn": 1})
	workbenchTestEvent(t, home, 5, "turn/start", object{"turn": 2})
	reply(6, 2, "[hidden](./other.txt)")
	workbenchTestEvent(t, home, 7, "turn/end", object{"turn": 2})

	const endpoint = "workbench-chat-file"
	s := NewService(NewRepository(home, root), Config{Context: t.Context(), Writer: &workbenchControlsWriter{},
		ResolvePath: func(path string) string {
			if path == filepath.Join(alias, imageName) {
				return filepath.Join(workspace, imageName)
			}
			return path
		}})
	readonly := NewService(NewRepository(home, root), Config{Context: t.Context()})
	for _, action := range []string{"hello", "state"} {
		fields := object{"liveStatus": true, "display": true, "controls": true}
		for host, writable := range map[*Service]bool{s: true, readonly: false} {
			caps := stringsOf(workbenchRead(t, host, action, fields)["capabilities"])
			if slices.Contains(caps, "workbench-chat-file-v1") != writable {
				t.Fatalf("%s writable=%v: unexpected capabilities %v", action, writable, caps)
			}
		}
	}
	call := func(host *Service, fields object) Reply {
		t.Helper()
		req := object{"sessionId": "part", "seq": 3, "offset": 0}
		for key, v := range fields {
			req[key] = v
		}
		payload, err := json.Marshal(req)
		if err != nil {
			t.Fatal(err)
		}
		return ServeWorkbench(t.Context(), host.Call, Request{Endpoint: endpoint, Payload: payload})
	}
	fault(t, call(readonly, object{"path": "./plan.md"}), "bot/read-only")
	timeline := workbenchRead(t, s, "chat", object{"botId": "bot", "partId": "part", "timeline": true, "full": true})
	rows := objects(timeline["items"])
	if len(rows) != 2 || rows[1]["filePart"] != "part" || number(rows[1]["seq"]) != 3 ||
		number(first(objects(rows[1]["files"]))["presentedSeq"]) != 2 {
		t.Fatalf("historical file source missing: %+v", rows)
	}
	for _, tc := range []struct {
		name   string
		fields object
		data   []byte
	}{
		{"plan.md", object{"path": "./plan.md"}, []byte("plan")},
		{imageName, object{"path": imagePath}, picture.Bytes()},
		{"note.txt", object{"seq": 0, "attachmentId": file["attachmentId"]}, []byte("notes")},
		{"photo.png", object{"seq": 0, "attachmentId": photo["attachmentId"]}, picture.Bytes()},
		{"report.txt", object{"presentedSeq": 2, "index": 0}, []byte("report")},
	} {
		t.Run(tc.name, func(t *testing.T) {
			row := obj(value(t, call(s, tc.fields)))
			if row["name"] != tc.name || str(row["version"]) == "" || row["bytes"] != base64.StdEncoding.EncodeToString(tc.data) ||
				number(row["nextOffset"]) != int64(len(tc.data)) || number(row["size"]) != int64(len(tc.data)) || row["done"] != true {
				t.Fatalf("unexpected chunk: %v", row)
			}
		})
	}
	for name, fields := range map[string]object{
		"hidden file":           {"path": "./.env"},
		"hidden turn":           {"seq": 6, "path": "./other.txt"},
		"user authored link":    {"seq": 0, "path": "./other.txt"},
		"code fence":            {"path": "./other.txt"},
		"unlinked file":         {"path": "./report.txt"},
		"traversal":             {"path": "../outside.txt"},
		"symlink":               {"path": "./escape.txt"},
		"cross part":            {"sessionId": "current", "path": "./plan.md"},
		"cross part attachment": {"seq": 0, "sessionId": "current", "attachmentId": file["attachmentId"]},
		"wrong message":         {"attachmentId": photo["attachmentId"]},
		"wrong deliverable":     {"presentedSeq": 2, "index": 1},
		"wrong turn":            {"seq": 6, "presentedSeq": 2, "index": 0},
	} {
		t.Run(name, func(t *testing.T) {
			fault(t, call(s, fields), "bot/not-found")
		})
	}
	fault(t, call(s, object{"sessionId": "unlisted", "path": "./plan.md"}), "bot/refused")
	fault(t, call(s, object{"offset": -1, "path": "./plan.md"}), "bot/invalid")

	write("plan.md", bytes.Repeat([]byte("a"), chunkSize+1))
	first := obj(value(t, call(s, object{"path": "./plan.md"})))
	if first["done"] != false || number(first["nextOffset"]) != chunkSize {
		t.Fatal("expected a partial file")
	}
	next := object{"path": "./plan.md", "offset": first["nextOffset"], "version": first["version"]}
	last := obj(value(t, call(s, next)))
	if last["done"] != true || last["bytes"] != "YQ==" {
		t.Fatalf("unexpected final chunk: %v", last)
	}
	write("plan.md", bytes.Repeat([]byte("b"), chunkSize+2))
	fault(t, call(s, next), "bot/not-found")
}

func TestWorkbenchChatFileGroupBuiltInWorkspace(t *testing.T) {
	home, root := storeFixture(t)
	if err := root.MkdirAll("workspace", 0700); err != nil {
		t.Fatal(err)
	}
	if err := root.WriteFile("workspace/doc.md", []byte("from room"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := root.WriteFile("private.txt", []byte("private"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink("../private.txt", filepath.Join(root.Name(), "workspace", "link")); err != nil {
		t.Fatal(err)
	}
	room, _ := json.Marshal(object{"id": "room", "sessionId": "part", "members": []string{"bot"},
		"sessions": object{"bot": "private"}, "workDir": filepath.Join(root.Name(), "workspace")})
	if _, err := home.Main.ExecContext(t.Context(), "INSERT INTO entities(kind,id,position,data) VALUES('rooms','room',0,?)", string(room)); err != nil {
		t.Fatal(err)
	}
	seed(t, home, `INSERT INTO entities(kind,id,position,data) VALUES ('bots','bot',0,'{"id":"bot","sessionId":"bot"}')`)
	workbenchTestEvent(t, home, 1, "user/message", object{
		"source":  object{"kind": "bot", "role": "post", "senderSessionId": "bot"},
		"content": []object{{"type": "text", "text": "[Read][ref] [Link](./link) [Outside](%2e%2e/private.txt)\n\n[ref]: doc.md#section"}},
	})
	s := NewService(NewRepository(home, root), Config{Writer: &workbenchControlsWriter{}})
	page := workbenchRead(t, s, "room-chat", object{"roomId": "room", "partId": "part", "timeline": true, "full": true})
	row := first(objects(page["items"]))
	if row["filePart"] != "part" || number(row["seq"]) != 1 {
		t.Fatalf("missing group file source: %v", row)
	}
	const endpoint = "workbench-chat-file"
	request := func(part, path string) Reply {
		payload, _ := json.Marshal(object{"sessionId": part, "seq": 1, "path": path, "offset": 0})
		return ServeWorkbench(t.Context(), s.Call, Request{Endpoint: endpoint, Payload: payload})
	}
	got := obj(value(t, request("part", "doc.md#section")))
	if got["bytes"] != base64.StdEncoding.EncodeToString([]byte("from room")) {
		t.Fatal("did not read the linked group file")
	}
	fault(t, request("private", "doc.md#section"), "bot/refused")
	fault(t, request("part", "./link"), "bot/not-found")
	fault(t, request("part", "%2e%2e/private.txt"), "bot/not-found")
}
