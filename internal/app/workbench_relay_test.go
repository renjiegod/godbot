package app

import (
	"bufio"
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"image"
	"image/png"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/publishedimage"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func testRelayEndpoint(t *testing.T) string {
	t.Helper()
	binary := os.Getenv("GODBOT_RELAY_BIN")
	if binary == "" {
		t.Skip("set GODBOT_RELAY_BIN to test the two hosts with the relay executable")
	}
	bin, err := filepath.Abs(binary)
	if err != nil {
		t.Fatal(err)
	}
	proc := exec.CommandContext(t.Context(), bin)
	proc.Dir = t.TempDir()
	proc.Env = []string{"GODBOT_RELAY_HOST=127.0.0.1", "GODBOT_RELAY_PORT=0", "GODBOT_RELAY_DATA=" + filepath.Join(proc.Dir, "relay.json")}
	stdout, err := proc.StdoutPipe()
	if err != nil {
		t.Fatal(err)
	}
	if err := proc.Start(); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = proc.Process.Kill(); _ = proc.Wait() })
	line, err := bufio.NewReader(stdout).ReadString('\n')
	if err != nil {
		t.Fatal(err)
	}
	endpoint := strings.TrimSpace(strings.TrimPrefix(line, "godbot-relay listening on "))
	if !strings.HasPrefix(endpoint, "ws://127.0.0.1:") {
		t.Fatal("relay did not bind loopback")
	}
	return endpoint
}

// The actual relay and two owner HTTP sessions exercise the UI's exact requests,
// including the room's canonical session and replay of writes after a lost reply.
func TestWorkbenchRelayChatsAndBoard(t *testing.T) {
	endpoint := testRelayEndpoint(t)
	a := newG2Host(t)
	b := newG2Host(t, lead, seedBot{id: "second", name: "Second", model: lead.model})
	cfg := serveConfig{listen: "127.0.0.1:0", noOpen: true, writable: true, phoneRelay: endpoint}
	a.startWithConfig(cfg)
	b.startWithConfig(cfg)
	b.call("phone-set", map[string]any{"on": true}, nil)
	var invite struct{ Pairing struct{ URI string } }
	b.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
	const route = "/api/godbot/rpc/workbench"
	paired := a.post(route, map[string]string{"action": "pair", "offer": invite.Pairing.URI})
	if !paired.OK {
		t.Fatalf("pair failed: %+v", paired.Error)
	}
	var peer struct{ ID string }
	if err := json.Unmarshal(paired.Value, &peer); err != nil {
		t.Fatal(err)
	}
	remote := func(ep string, fields map[string]any) json.RawMessage {
		t.Helper()
		resp := a.post(route, map[string]any{"action": "call", "id": peer.ID, "endpoint": ep, "payload": fields})
		if !resp.OK {
			t.Fatalf("%s: %+v", ep, resp.Error)
		}
		return resp.Value
	}
	var room struct{ ID string }
	b.call("create-room", map[string]any{"name": "Remote group", "members": []string{lead.id, "second"}}, &room)
	chat := func(id, text string) {
		t.Helper()
		r := map[string]any{"sessionId": id, "text": text, "requestId": "req-" + id}
		remote("send", r)
		remote("send", r)
	}
	chat(b.part(lead.id), "remote-only private greeting")
	b.answer(lead.id, fakemessages.DefaultReply)
	if count := strings.Count(string(remote("chat", map[string]any{"botId": lead.id})), "remote-only private greeting"); count != 1 {
		t.Fatalf("remote conversation contains %d copies", count)
	}
	var staged struct{ ID string }
	// A maximum-sized chat file crosses the relay's single-frame limit.
	pairedFile := base64.StdEncoding.EncodeToString(make([]byte, 1_450_000))
	if err := json.Unmarshal(remote("stage-file", map[string]any{"name": "paired-notes.bin", "data": pairedFile}), &staged); err != nil || staged.ID == "" {
		t.Fatalf("paired staging returned %+v, %v", staged, err)
	}
	sendFile := map[string]any{"sessionId": b.part(lead.id), "requestId": "paired-file", "files": []string{staged.ID}}
	remote("send", sendFile)
	remote("send", sendFile)
	b.model.Wait(t, "the paired attachment reaches the target model", func(calls []fakemessages.Call) bool {
		return len(fakemessages.Matching(calls, inputHas("paired-notes.bin"))) == 1
	})
	fullTimeline := remote("chat", map[string]any{"botId": lead.id, "timeline": true, "full": true})
	if !strings.Contains(string(fullTimeline), `"files":[`) || strings.Count(string(fullTimeline), "paired-notes.bin") != 1 {
		t.Fatalf("paired timeline lost or duplicated the attachment: %s", fullTimeline)
	}
	// A 2 MiB chat file exceeds the single-shot 1.45 MB limit and uploads in chunks across the relay.
	largePaired := bytes.Repeat([]byte("chunked-relay-data"), 120_000)
	var started struct {
		UploadID   string `json:"uploadId"`
		ChunkBytes int    `json:"chunkBytes"`
	}
	if err := json.Unmarshal(remote("stage-file-upload", map[string]any{"op": "start", "name": "paired-large.bin", "size": len(largePaired)}), &started); err != nil || started.UploadID == "" || started.ChunkBytes <= 0 {
		t.Fatalf("paired chunk start returned %+v, %v", started, err)
	}
	for offset := 0; offset < len(largePaired); offset += started.ChunkBytes {
		end := min(len(largePaired), offset+started.ChunkBytes)
		remote("stage-file-upload", map[string]any{
			"op": "chunk", "uploadId": started.UploadID, "offset": offset,
			"data": base64.StdEncoding.EncodeToString(largePaired[offset:end]),
		})
	}
	var largeStaged struct{ ID string }
	if err := json.Unmarshal(remote("stage-file-upload", map[string]any{"op": "finish", "uploadId": started.UploadID}), &largeStaged); err != nil || largeStaged.ID == "" {
		t.Fatalf("paired chunk finish returned %+v, %v", largeStaged, err)
	}
	remote("send", map[string]any{"sessionId": b.part(lead.id), "requestId": "paired-large-file", "files": []string{largeStaged.ID}})
	b.model.Wait(t, "the chunked paired attachment reaches the target model", func(calls []fakemessages.Call) bool {
		return len(fakemessages.Matching(calls, inputHas("paired-large.bin"))) == 1
	})
	chat(room.ID, "@Second remote-only group greeting")
	until(t, "the remote group answer", func() bool { return hasRow(b.groupRows(room.ID), "second", fakemessages.DefaultReply) })
	if count := strings.Count(string(remote("room-chat", map[string]any{"roomId": room.ID})), "remote-only group greeting"); count != 1 {
		t.Fatalf("remote room contains %d copies", count)
	}
	create := map[string]any{"op": "create", "title": "Remote board fixture", "requestId": "create-remote-fixture"}
	remote("board-action", create)
	remote("board-action", create)
	var board struct {
		Columns []struct{ Items []struct{ ID, Title string } }
	}
	if err := json.Unmarshal(remote("board-view", nil), &board); err != nil {
		t.Fatal(err)
	}
	ids := []string{}
	for _, col := range board.Columns {
		for _, item := range col.Items {
			if item.Title == "Remote board fixture" {
				ids = append(ids, item.ID)
			}
		}
	}
	if len(ids) != 1 {
		t.Fatalf("created %d cards", len(ids))
	}
	comment := map[string]any{"op": "post", "id": ids[0], "body": "Single remote comment", "requestId": "remote-comment-fixture"}
	remote("board-comment", comment)
	remote("board-comment", comment)
	if count := strings.Count(string(remote("board-discussion", map[string]any{"id": ids[0]})), "Single remote comment"); count != 1 {
		t.Fatalf("remote thread contains %d copies", count)
	}
	a.assertNoLocalWorkbenchWrites(t)
}

func TestWorkbenchRelayPublishedChatImage(t *testing.T) {
	endpoint := testRelayEndpoint(t)
	controller, target := newG2Host(t), newG2Host(t)
	var original bytes.Buffer
	// Exercise an image larger than a single relay frame without random fixtures.
	encoder := png.Encoder{CompressionLevel: png.NoCompression}
	if err := encoder.Encode(&original, image.NewRGBA(image.Rect(0, 0, 640, 500))); err != nil {
		t.Fatal(err)
	}
	sources := t.TempDir()
	publish := func(home, name string) (string, string) {
		t.Helper()
		source := filepath.Join(sources, name)
		if err := os.WriteFile(source, original.Bytes(), 0o600); err != nil {
			t.Fatal(err)
		}
		url, err := publishedimage.Publish(home, source)
		if err != nil {
			t.Fatal(err)
		}
		return url, source
	}
	imagePath, source := publish(target.home, "target-image.png")
	controllerPath, _ := publish(controller.home, "controller-image.png")
	if err := os.Remove(source); err != nil {
		t.Fatal(err)
	}
	message := "![An image from the target](" + imagePath + ")\n\n[Plan](./plan.md)\n\n![Preview](./preview.png)"
	target.model.Respond(func(context.Context, fakemessages.Call) any { return message })
	cfg := serveConfig{listen: "127.0.0.1:0", noOpen: true, writable: true, phoneRelay: endpoint}
	controller.startWithConfig(cfg)
	target.startWithConfig(cfg)
	plan := []byte("# Target plan\n\nOnly on the target.\n")
	for _, host := range []*g2Host{target, controller} {
		folder := t.TempDir()
		host.call("update-bot", map[string]any{"id": lead.id, "workDir": folder}, nil)
		for name, body := range map[string][]byte{"plan.md": plan, "preview.png": original.Bytes(), "unlinked.md": plan} {
			if host == controller {
				body = []byte("Controller copy")
			}
			if err := os.WriteFile(filepath.Join(folder, name), body, 0o600); err != nil {
				t.Fatal(err)
			}
		}
	}
	target.call("phone-set", map[string]any{"on": true}, nil)
	var invite struct{ Pairing struct{ URI string } }
	target.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
	var peer struct{ ID string }
	if result := controller.rpc("workbench", map[string]string{"action": "pair", "offer": invite.Pairing.URI}, &peer); !result.OK || peer.ID == "" {
		t.Fatalf("workbench pairing failed: %+v", result.Error)
	}
	remote := func(ep string, payload map[string]any, out any) reply {
		t.Helper()
		return controller.rpc("workbench", map[string]any{"action": "call", "id": peer.ID, "endpoint": ep, "payload": payload}, out)
	}
	var state struct{ Capabilities []string }
	if resp := remote("state", map[string]any{"liveStatus": true, "display": true, "controls": true}, &state); !resp.OK ||
		!slices.Contains(state.Capabilities, "workbench-markdown-images-v1") || !slices.Contains(state.Capabilities, "workbench-chat-file-v1") {
		t.Fatalf("paired file or image capability missing: %+v, %+v", state, resp.Error)
	}

	part := target.part(lead.id)
	target.call("send", map[string]string{"sessionId": part, "text": "Show the fixture image."}, nil)
	target.answer(lead.id, message)
	target.idle(part)
	var opened bool
	target.call("bot-new-part", map[string]string{"botId": lead.id}, &opened)
	if !opened {
		t.Fatal("the host refused to open another conversation")
	}
	until(t, "the image conversation to become historical", func() bool { return target.part(lead.id) != part })
	var timeline struct {
		Items []struct {
			Kind, Text string
			Seq        int64
		}
	}
	if resp := remote("chat", map[string]any{"botId": lead.id, "partId": part, "timeline": true, "full": true}, &timeline); !resp.OK {
		t.Fatalf("paired historical chat failed: %+v", resp.Error)
	}
	var seq int64
	for _, item := range timeline.Items {
		if item.Kind == "bot" && item.Text == message {
			seq = item.Seq
		}
	}
	if seq == 0 {
		t.Fatalf("historical paired chat lost the file references: %+v", timeline.Items)
	}

	for _, test := range []struct {
		endpoint, path, mime string
		want                 []byte
	}{
		{"markdown-image", imagePath, "image/png", original.Bytes()},
		{"workbench-chat-file", "./plan.md", "text/markdown", plan},
		{"workbench-chat-file", "./preview.png", "image/png", original.Bytes()},
	} {
		var downloaded bytes.Buffer
		var version string
		for downloaded.Len() < len(test.want) {
			offset := downloaded.Len()
			params := map[string]any{"sessionId": part, "path": test.path, "offset": offset}
			if test.endpoint == "workbench-chat-file" {
				params["seq"] = seq
			}
			if version != "" {
				params["version"] = version
			}
			var chunk struct {
				MIME, Version    string
				Bytes            []byte
				Size, NextOffset int
				Done             bool
			}
			if resp := remote(test.endpoint, params, &chunk); !resp.OK {
				t.Fatalf("paired %s offset %d: %+v", test.path, offset, resp.Error)
			}
			if chunk.MIME != test.mime || chunk.Size != len(test.want) || chunk.Version == "" || (version != "" && chunk.Version != version) || len(chunk.Bytes) == 0 {
				t.Fatalf("wrong paired %s chunk metadata at byte %d", test.path, offset)
			}
			version = chunk.Version
			_, _ = downloaded.Write(chunk.Bytes)
			if chunk.NextOffset != downloaded.Len() || chunk.Done != (downloaded.Len() == len(test.want)) {
				t.Fatalf("wrong paired %s chunk range %d–%d (done %v)", test.path, offset, chunk.NextOffset, chunk.Done)
			}
		}
		if !bytes.Equal(downloaded.Bytes(), test.want) {
			t.Fatalf("paired %s did not match the target's bytes", test.path)
		}
	}
	for _, request := range []map[string]any{
		{"sessionId": part, "seq": seq, "path": "./unlinked.md", "offset": 0},
		{"sessionId": target.part(lead.id), "seq": seq, "path": "./plan.md", "offset": 0},
	} {
		if resp := remote("workbench-chat-file", request, nil); resp.OK {
			t.Fatalf("target exposed a file outside the selected message: %+v", request)
		}
	}
	if resp := remote("markdown-image", map[string]any{"sessionId": part, "path": controllerPath, "offset": 0}, nil); resp.OK || resp.Error == nil || resp.Error.Code != "bot/not-found" {
		t.Fatalf("target exposed an image published only on the controller: %+v", resp.Error)
	}
}

func (h *g2Host) assertNoLocalWorkbenchWrites(t *testing.T) {
	t.Helper()
	for _, ep := range []string{"chat", "board-view"} {
		var answer json.RawMessage
		h.call(ep, map[string]any{"botId": lead.id}, &answer)
		if strings.Contains(string(answer), "remote-only") || strings.Contains(string(answer), "Remote board fixture") {
			t.Fatal("remote write appeared on the local host")
		}
	}
}

func TestWorkbenchRelayTerminalUsesExistingPairing(t *testing.T) {
	endpoint := testRelayEndpoint(t)
	t.Setenv("SHELL", "/bin/sh")
	t.Setenv("HOME", t.TempDir())
	controller, target := newG2Host(t), newG2Host(t)
	cfg := serveConfig{listen: "127.0.0.1:0", noOpen: true, writable: true, phoneRelay: endpoint}
	controller.startWithConfig(cfg)
	target.startWithConfig(cfg)
	target.call("phone-set", map[string]any{"on": true}, nil)
	var invite struct{ Pairing struct{ URI string } }
	target.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
	var peer struct{ ID string }
	if result := controller.rpc("workbench", map[string]string{"action": "pair", "offer": invite.Pairing.URI}, &peer); !result.OK || peer.ID == "" {
		t.Fatalf("workbench pairing failed: %+v", result.Error)
	}
	admin := func(action, id string, out any) {
		t.Helper()
		resp := target.post("/api/godbot/machineHost", map[string]any{"request": map[string]string{"action": "workbench-" + action, "id": id}})
		if !resp.OK {
			t.Fatalf("local %s: %+v", action, resp.Error)
		}
		if out != nil {
			if err := json.Unmarshal(resp.Value, out); err != nil {
				t.Fatal(err)
			}
		}
	}
	machine := func(method string, params map[string]any, out any, wantErr string) reply {
		t.Helper()
		resp := controller.rpc("workbench", map[string]any{"action": "machine", "id": peer.ID, "method": method, "payload": params, "viewId": "terminal-smoke-view"}, out)
		if wantErr == "" && !resp.OK || wantErr != "" && (resp.Error == nil || resp.Error.Code != wantErr) {
			t.Fatalf("%s wanted %q, got %+v", method, wantErr, resp.Error)
		}
		return resp
	}
	var capabilities struct{ Enabled, Terminal, Desktop bool }
	machine("computer.hello", nil, &capabilities, "")
	if capabilities.Enabled || capabilities.Terminal || capabilities.Desktop {
		t.Fatalf("remote control was enabled without owner opt-in: %+v", capabilities)
	}
	open := map[string]any{"mode": "terminal", "requestId": "approved-pty-fixture"}
	machine("session.open", open, nil, "REMOTE_ACCESS_DISABLED")
	admin("enable", "", nil)
	machine("computer.hello", nil, &capabilities, "")
	if !capabilities.Enabled || !capabilities.Terminal {
		t.Fatalf("wrong remote capability response: %+v", capabilities)
	}
	if !capabilities.Desktop {
		machine("session.open", map[string]any{"mode": "desktop", "requestId": "desktop-fixture"}, nil, "DESKTOP_UNAVAILABLE")
	}
	var pending, duplicate struct{ SessionID, State, DeviceID string }
	machine("session.open", open, &pending, "")
	machine("session.open", open, &duplicate, "")
	if pending.State != "pending" || pending.SessionID == "" || duplicate != pending {
		t.Fatalf("terminal must await approval exactly once: %+v and %+v", pending, duplicate)
	}
	session := map[string]any{"sessionId": pending.SessionID, "cols": 80, "rows": 25}
	machine("terminal.open", session, nil, "SESSION_CLOSED")
	machine("approve", session, nil, "bot/forbidden")
	var requests []struct{ SessionID, State, DeviceID string }
	admin("sessions", "", &requests)
	if len(requests) != 1 || requests[0].SessionID != pending.SessionID || requests[0].DeviceID == "" {
		t.Fatalf("the local owner did not see the pending request: %+v", requests)
	}
	admin("approve", pending.SessionID, nil)
	if otherView := controller.rpc("workbench", map[string]any{
		"action": "machine", "id": peer.ID, "method": "terminal.open", "payload": session, "viewId": "different-browser-view",
	}, nil); otherView.Error == nil || otherView.Error.Code != "SESSION_NOT_FOUND" {
		t.Fatalf("another browser tab could use the terminal session: %+v", otherView)
	}
	machine("terminal.open", session, nil, "")
	encoded := base64.StdEncoding.EncodeToString([]byte("printf '%s%s\\n' WORKBENCH-PTY- PROOF\r"))
	machine("terminal.write", map[string]any{"sessionId": pending.SessionID, "seq": 1, "data": encoded}, nil, "")
	cursor := 0
	var output strings.Builder
	for deadline := time.Now().Add(3 * time.Second); time.Now().Before(deadline); {
		var data struct {
			Cursor int
			Data   string
		}
		machine("terminal.read", map[string]any{"sessionId": pending.SessionID, "cursor": cursor, "waitMs": 200}, &data, "")
		cursor = data.Cursor
		decoded, err := base64.StdEncoding.DecodeString(data.Data)
		if err != nil {
			t.Fatal(err)
		}
		output.Write(decoded)
		if strings.Contains(output.String(), "WORKBENCH-PTY-PROOF") {
			break
		}
	}
	if !strings.Contains(output.String(), "WORKBENCH-PTY-PROOF") {
		t.Fatalf("terminal did not return remote command output: %q", output.String())
	}
	for _, host := range []*g2Host{controller, target} {
		for _, file := range []string{"computer-controller.json", filepath.Join("computer-host", "identity.json")} {
			if _, err := os.Stat(filepath.Join(host.home, file)); !errors.Is(err, os.ErrNotExist) {
				t.Fatalf("workbench control created a separate Computer Host pairing or identity at %s: %v", file, err)
			}
		}
	}
	target.call("phone-remove", map[string]string{"id": requests[0].DeviceID}, nil)
	admin("sessions", "", &requests)
	if len(requests) != 0 {
		t.Fatalf("revocation left live terminal sessions: %+v", requests)
	}
	if result := controller.rpc("workbench", map[string]any{"action": "machine", "id": peer.ID, "method": "session.renew", "payload": session, "viewId": "terminal-smoke-view"}, nil); result.OK {
		t.Fatal("the revoked workbench renewed its session")
	}
	target.stop()
	target.startWithConfig(cfg)
	var local struct{ Supported, Enabled, Terminal, Desktop bool }
	admin("status", "", &local)
	if !local.Supported || !local.Enabled || !local.Terminal {
		t.Fatalf("the target did not restore its enabled terminal setting: %+v", local)
	}
	admin("disable", "", &local)
	if !local.Supported || local.Enabled || local.Terminal {
		t.Fatalf("the owner could not disable terminal access: %+v", local)
	}
}

func TestWorkbenchRelaySecretCards(t *testing.T) {
	endpoint := testRelayEndpoint(t)
	controller := newG2Host(t)
	target := newG2Host(t, lead, seedBot{id: "second", name: "Second", model: lead.model})
	target.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		text := call.LastUserInput()
		switch {
		case strings.Contains(text, "ask-fill"):
			return []map[string]any{fakemessages.ToolUse("", "request_secret", map[string]any{"name": "RELAY_SECRET", "purpose": "Deploy from remote", "prompt": true})}
		case strings.Contains(text, "ask-allow"):
			return []map[string]any{fakemessages.ToolUse("", "request_secret", map[string]any{"name": "RELAY_SECRET", "purpose": "Reuse from remote", "prompt": true})}
		case strings.Contains(text, "ask-cancel"):
			return []map[string]any{fakemessages.ToolUse("", "request_secret", map[string]any{"name": "CANCEL_SECRET", "purpose": "Required remote key", "prompt": true})}
		case strings.Contains(text, "The user saved RELAY_SECRET"):
			return "Saved key received"
		case strings.Contains(text, "The user let you use RELAY_SECRET"):
			return "Allowed key received"
		case strings.Contains(text, "The user canceled your request for CANCEL_SECRET"):
			return "Canceled key acknowledged"
		default:
			return fakemessages.DefaultReply
		}
	})
	cfg := serveConfig{listen: "127.0.0.1:0", noOpen: true, writable: true, phoneRelay: endpoint}
	controller.startWithConfig(cfg)
	target.startWithConfig(cfg)
	target.call("phone-set", map[string]any{"on": true}, nil)
	var invite struct{ Pairing struct{ URI string } }
	target.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
	var peer struct{ ID string }
	if result := controller.rpc("workbench", map[string]string{"action": "pair", "offer": invite.Pairing.URI}, &peer); !result.OK || peer.ID == "" {
		t.Fatalf("workbench pairing failed: %+v", result.Error)
	}
	remote := func(ep string, payload map[string]any, out any) reply {
		t.Helper()
		return controller.rpc("workbench", map[string]any{"action": "call", "id": peer.ID, "endpoint": ep, "payload": payload}, out)
	}
	type secretCard struct {
		ID, Name, Purpose, Kind, Status, SessionID string
		SavedScope                                 any
	}
	readState := func() (caps []string, reqs map[string][]secretCard, rawSecrets json.RawMessage) {
		t.Helper()
		var state struct {
			Capabilities   []string                `json:"capabilities"`
			SecretRequests map[string][]secretCard `json:"secretRequests"`
			Secrets        json.RawMessage         `json:"secrets"`
		}
		if resp := remote("state", map[string]any{"liveStatus": true, "display": true, "controls": true}, &state); !resp.OK {
			t.Fatalf("remote state failed: %+v", resp.Error)
		}
		return state.Capabilities, state.SecretRequests, state.Secrets
	}
	caps, _, rawSecrets := readState()
	if !slices.Contains(caps, "workbench-secrets-v1") || len(rawSecrets) != 0 {
		t.Fatalf("unexpected remote secret capability or secrets leak: caps=%+v secrets=%s", caps, rawSecrets)
	}

	// Lead asks for RELAY_SECRET; controller answers with secret-set.
	if resp := remote("send", map[string]any{"sessionId": target.part(lead.id), "text": "ask-fill", "requestId": "req-fill-1"}, nil); !resp.OK {
		t.Fatalf("remote send failed: %+v", resp.Error)
	}
	var fillCard secretCard
	until(t, "pending fill card visible over relay", func() bool {
		_, reqs, _ := readState()
		if len(reqs[lead.id]) == 1 && reqs[lead.id][0].Name == "RELAY_SECRET" {
			fillCard = reqs[lead.id][0]
			return true
		}
		return false
	})
	if fillCard.Kind != "fill" || fillCard.Status != "pending" {
		t.Fatalf("unexpected fill card: %+v", fillCard)
	}
	if resp := remote("secret-set", map[string]any{"requestId": fillCard.ID, "value": "relay-secret-fixture-1234", "scope": "bot"}, nil); !resp.OK {
		t.Fatalf("remote secret-set failed: %+v", resp.Error)
	}
	target.answer(lead.id, "Saved key received")
	target.idle(target.part(lead.id))

	// Second asks for RELAY_SECRET; controller sees kind=allow + savedScope=[lead] and approves.
	if resp := remote("send", map[string]any{"sessionId": target.part("second"), "text": "ask-allow", "requestId": "req-allow-1"}, nil); !resp.OK {
		t.Fatalf("remote send failed: %+v", resp.Error)
	}
	var allowCard secretCard
	until(t, "pending allow card visible over relay", func() bool {
		_, reqs, _ := readState()
		if len(reqs["second"]) == 1 && reqs["second"][0].Name == "RELAY_SECRET" {
			allowCard = reqs["second"][0]
			return true
		}
		return false
	})
	if allowCard.Kind != "allow" {
		t.Fatalf("expected allow card, got %+v", allowCard)
	}
	if scope, ok := allowCard.SavedScope.([]any); !ok || len(scope) != 1 || scope[0] != lead.id {
		t.Fatalf("unexpected savedScope on allow card: %#v", allowCard.SavedScope)
	}
	if resp := remote("secret-allow", map[string]any{"requestId": allowCard.ID}, nil); !resp.OK {
		t.Fatalf("remote secret-allow failed: %+v", resp.Error)
	}
	target.answer("second", "Allowed key received")
	target.idle(target.part("second"))

	// Second asks for CANCEL_SECRET; controller cancels.
	if resp := remote("send", map[string]any{"sessionId": target.part("second"), "text": "ask-cancel", "requestId": "req-cancel-1"}, nil); !resp.OK {
		t.Fatalf("remote send failed: %+v", resp.Error)
	}
	var cancelCard secretCard
	until(t, "pending cancel card visible over relay", func() bool {
		_, reqs, _ := readState()
		if len(reqs["second"]) == 1 && reqs["second"][0].Name == "CANCEL_SECRET" {
			cancelCard = reqs["second"][0]
			return true
		}
		return false
	})
	if resp := remote("secret-cancel", map[string]any{"requestId": cancelCard.ID}, nil); !resp.OK {
		t.Fatalf("remote secret-cancel failed: %+v", resp.Error)
	}
	target.answer("second", "Canceled key acknowledged")
	target.idle(target.part("second"))
	_, reqs, _ := readState()
	if len(reqs) != 0 {
		t.Fatalf("settled secret requests remained visible: %+v", reqs)
	}
}
