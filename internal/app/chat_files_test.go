package app

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func stageChatFile(t *testing.T, h *g2Host, name, content string) string {
	t.Helper()
	var staged struct{ ID string }
	h.call("stage-file", map[string]string{"name": name, "data": base64.StdEncoding.EncodeToString([]byte(content))}, &staged)
	if staged.ID == "" {
		t.Fatal("no staged file ID")
	}
	return staged.ID
}

func TestChatFilesReachTheModelAndRemainAvailable(t *testing.T) {
	h := newG2Host(t)
	h.start()
	part := h.part(lead.id)
	const csv = "item,quantity\nTea,2\n"
	files := []string{stageChatFile(t, h, "orders.csv", csv), stageChatFile(t, h, "empty.txt", "")}
	var image struct{ ID string }
	h.call("stage-image", map[string]string{"mediaType": "image/png", "data": pixelPNG}, &image)
	if r := h.try("send", map[string]any{"sessionId": part, "files": []string{image.ID}}); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("an image stage used as a file answered %+v", r)
	}
	h.call("send", map[string]any{"sessionId": part, "files": files, "images": []string{image.ID}}, nil)

	calls := h.model.Wait(t, "both file handles reach the model", func(calls []fakemessages.Call) bool {
		return slices.ContainsFunc(calls, func(c fakemessages.Call) bool {
			prompt := c.LastUserInput()
			return strings.Contains(prompt, "orders.csv") && strings.Contains(prompt, "empty.txt") && strings.Contains(prompt, `"type":"image"`)
		})
	})
	if prompt := calls[len(calls)-1].LastUserInput(); !strings.Contains(prompt, "verbatim read-only copy") {
		t.Fatalf("the model did not receive a saved file location: %s", prompt)
	}
	h.idle(part)

	type row struct {
		Kind  string
		Files []session.FileRef
	}
	var page struct{ Items []row }
	h.call("chat", map[string]string{"botId": lead.id}, &page)
	at := slices.IndexFunc(page.Items, func(item row) bool { return item.Kind == "user" && len(item.Files) > 0 })
	if at < 0 || len(page.Items[at].Files) != 2 {
		t.Fatalf("the attachments did not persist in the conversation: %+v", page.Items)
	}
	for i, original := range []struct{ name, data string }{{"orders.csv", csv}, {"empty.txt", ""}} {
		file := page.Items[at].Files[i]
		var saved struct {
			Name  string
			Bytes string
		}
		h.call("file-download", map[string]string{"sessionId": part, "attachmentId": file.AttachmentID}, &saved)
		if file.Name != original.name || file.Bytes != int64(len(original.data)) ||
			saved.Name != original.name || saved.Bytes != base64.StdEncoding.EncodeToString([]byte(original.data)) {
			t.Fatalf("persisted attachment differs from %q: %+v %+v", original.name, file, saved)
		}
	}
	if r := h.try("send", map[string]any{"sessionId": part, "files": files}); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("files sent twice answered %+v", r)
	}
}

func TestChatFilesReachNativeCLI(t *testing.T) {
	seen := map[cli.Kind]bool{}
	for _, def := range cli.Builtin() {
		if seen[def.Kind] {
			continue
		}
		seen[def.Kind] = true
		t.Run(def.Route(), func(t *testing.T) {
			bot := seedBot{id: "bot-file", name: "Fixture Agent", model: def.Route() + "/default", main: true}
			h := newG2Host(t, bot)
			_, prompts := setupFreshConversationCLI(t, h, def)
			h.startChild()
			if def.Kind == cli.KindACP {
				h.call("update-bot", map[string]any{"id": bot.id, "memoryMode": "inherit"}, nil)
			}
			part := h.part(bot.id)
			for _, name := range []string{"first.bin", "second.bin"} {
				id := stageChatFile(t, h, name, "\x00\xff")
				h.call("send", map[string]any{"sessionId": part, "files": []string{id}}, nil)
				until(t, "the native CLI receives "+name, func() bool {
					return slices.ContainsFunc(prompts(), func(prompt string) bool {
						return strings.Contains(prompt, name) && strings.Contains(prompt, "verbatim read-only copy")
					})
				})
			}
		})
	}
}

func stageChatFileStream(t *testing.T, h *g2Host, name string, data []byte) reply {
	t.Helper()
	req, err := http.NewRequest(http.MethodPost, h.base+"/api/godbot/stage-file?name="+url.QueryEscape(name), bytes.NewReader(data))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/octet-stream")
	req.Header.Set("Origin", h.base)
	resp, err := h.client.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	var out reply
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		t.Fatalf("stage-file decode: %v", err)
	}
	return out
}

func downloadChunkedChatFile(t *testing.T, h *g2Host, sessionID, attachmentID string) []byte {
	t.Helper()
	var out []byte
	var offset int64
	var version string
	for {
		payload := map[string]any{"sessionId": sessionID, "attachmentId": attachmentID, "offset": offset}
		if version != "" {
			payload["version"] = version
		}
		var part struct {
			Bytes      string
			Version    string
			NextOffset int64
			Done       bool
		}
		h.call("file-download", payload, &part)
		chunk, err := base64.StdEncoding.DecodeString(part.Bytes)
		if err != nil {
			t.Fatal(err)
		}
		out = append(out, chunk...)
		version = part.Version
		offset = part.NextOffset
		if part.Done {
			return out
		}
	}
}

func TestStreamingChatFileExceedsLegacyLimit(t *testing.T) {
	h := newG2Host(t)
	h.start()
	part := h.part(lead.id)

	// 3 MiB exceeds both the 1.45 MB inline limit and the 2 MiB JSON body cap.
	payload := bytes.Repeat([]byte("0123456789abcdef"), 196_608)
	r := stageChatFileStream(t, h, "large-report.bin", payload)
	if !r.OK {
		t.Fatalf("streaming stage-file failed: %+v", r.Error)
	}
	var staged struct {
		ID    string
		Name  string
		Bytes int64
	}
	if err := json.Unmarshal(r.Value, &staged); err != nil || staged.ID == "" || staged.Name != "large-report.bin" || staged.Bytes != int64(len(payload)) {
		t.Fatalf("unexpected staged response: %s (%v)", r.Value, err)
	}
	emptyReply := stageChatFileStream(t, h, "empty-stream.txt", nil)
	if !emptyReply.OK {
		t.Fatalf("empty streaming stage-file failed: %+v", emptyReply.Error)
	}
	var emptyStaged struct{ ID string }
	if err := json.Unmarshal(emptyReply.Value, &emptyStaged); err != nil || emptyStaged.ID == "" {
		t.Fatalf("unexpected empty staged response: %s (%v)", emptyReply.Value, err)
	}

	h.call("send", map[string]any{"sessionId": part, "files": []string{staged.ID, emptyStaged.ID}}, nil)
	calls := h.model.Wait(t, "streamed large file reaches the model", func(calls []fakemessages.Call) bool {
		return slices.ContainsFunc(calls, func(c fakemessages.Call) bool {
			prompt := c.LastUserInput()
			return strings.Contains(prompt, "large-report.bin") && strings.Contains(prompt, "3145728 bytes") && strings.Contains(prompt, "empty-stream.txt")
		})
	})
	if prompt := calls[len(calls)-1].LastUserInput(); !strings.Contains(prompt, "verbatim read-only copy") {
		t.Fatalf("the model did not receive a saved file location: %s", prompt)
	}
	h.idle(part)

	// Consumed staged temp files are removed immediately after send.
	if entries, err := os.ReadDir(filepath.Join(h.home, "files", ".staging")); err == nil && len(entries) != 0 {
		t.Fatalf("staging temp files remained after send: %v", entries)
	}

	type row struct {
		Kind  string
		Files []session.FileRef
	}
	var page struct{ Items []row }
	h.call("chat", map[string]string{"botId": lead.id}, &page)
	at := slices.IndexFunc(page.Items, func(item row) bool { return item.Kind == "user" && len(item.Files) == 2 })
	if at < 0 {
		t.Fatalf("streamed attachments did not persist: %+v", page.Items)
	}
	got := downloadChunkedChatFile(t, h, part, page.Items[at].Files[0].AttachmentID)
	if !bytes.Equal(got, payload) {
		t.Fatalf("downloaded streamed attachment differs: got %d bytes, want %d", len(got), len(payload))
	}
	if r := h.try("send", map[string]any{"sessionId": part, "files": []string{staged.ID}}); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("reused streamed attachment answered %+v", r)
	}
}

func TestChunkedChatFileUploadExceedsLegacyLimit(t *testing.T) {
	h := newG2Host(t)
	h.start()
	part := h.part(lead.id)

	// 2.5 MiB uploaded across 5 chunks of 512 KiB, including an idempotent chunk retry.
	payload := make([]byte, 2_621_440)
	for i := range payload {
		payload[i] = byte(i*31 + 7)
	}
	var started struct {
		UploadID   string `json:"uploadId"`
		ChunkBytes int    `json:"chunkBytes"`
	}
	h.call("stage-file-upload", map[string]any{"op": "start", "name": "remote-archive.bin", "size": len(payload)}, &started)
	if started.UploadID == "" || started.ChunkBytes <= 0 {
		t.Fatalf("unexpected start response: %+v", started)
	}
	if r := h.try("stage-file-upload", map[string]any{"op": "finish", "uploadId": started.UploadID}); r.OK || r.Error.Code != "bot/invalid" {
		t.Fatalf("premature finish answered %+v", r)
	}
	for offset := 0; offset < len(payload); offset += started.ChunkBytes {
		end := min(len(payload), offset+started.ChunkBytes)
		chunkB64 := base64.StdEncoding.EncodeToString(payload[offset:end])
		var ack struct{ Offset int }
		h.call("stage-file-upload", map[string]any{"op": "chunk", "uploadId": started.UploadID, "offset": offset, "data": chunkB64}, &ack)
		if ack.Offset != end {
			t.Fatalf("offset = %d, want %d", ack.Offset, end)
		}
		if offset == 0 {
			// Replaying the same chunk at an earlier offset is idempotent; a mismatched replay fails.
			h.call("stage-file-upload", map[string]any{"op": "chunk", "uploadId": started.UploadID, "offset": 0, "data": chunkB64}, &ack)
			if ack.Offset != end {
				t.Fatalf("idempotent replay offset = %d, want %d", ack.Offset, end)
			}
			bad := append([]byte(nil), payload[0:16]...)
			bad[0] ^= 0xff
			if r := h.try("stage-file-upload", map[string]any{"op": "chunk", "uploadId": started.UploadID, "offset": 0, "data": base64.StdEncoding.EncodeToString(bad)}); r.OK || r.Error.Code != "bot/invalid" {
				t.Fatalf("mismatched chunk replay answered %+v", r)
			}
		}
	}
	var finished struct {
		ID    string
		Bytes int64
	}
	h.call("stage-file-upload", map[string]any{"op": "finish", "uploadId": started.UploadID}, &finished)
	if finished.ID == "" || finished.Bytes != int64(len(payload)) {
		t.Fatalf("unexpected finish response: %+v", finished)
	}

	// Abort cleans up an abandoned upload and prevents later chunks.
	var aborted struct{ UploadID string }
	h.call("stage-file-upload", map[string]any{"op": "start", "name": "cancel.bin", "size": 1024}, &aborted)
	h.call("stage-file-upload", map[string]any{"op": "abort", "uploadId": aborted.UploadID}, nil)
	if r := h.try("stage-file-upload", map[string]any{"op": "finish", "uploadId": aborted.UploadID}); r.OK || r.Error.Code != "bot/stale" {
		t.Fatalf("finished aborted upload answered %+v", r)
	}

	h.call("send", map[string]any{"sessionId": part, "files": []string{finished.ID}}, nil)
	h.model.Wait(t, "chunked file reaches the model", func(calls []fakemessages.Call) bool {
		return slices.ContainsFunc(calls, func(c fakemessages.Call) bool {
			prompt := c.LastUserInput()
			return strings.Contains(prompt, "remote-archive.bin") && strings.Contains(prompt, "2621440 bytes")
		})
	})
	h.idle(part)

	type row struct {
		Kind  string
		Files []session.FileRef
	}
	var page struct{ Items []row }
	h.call("chat", map[string]string{"botId": lead.id}, &page)
	at := slices.IndexFunc(page.Items, func(item row) bool { return item.Kind == "user" && len(item.Files) == 1 })
	if at < 0 {
		t.Fatalf("chunked attachment did not persist: %+v", page.Items)
	}
	got := downloadChunkedChatFile(t, h, part, page.Items[at].Files[0].AttachmentID)
	if !bytes.Equal(got, payload) {
		t.Fatalf("downloaded chunked attachment differs: got %d bytes, want %d", len(got), len(payload))
	}
}
