package transfers

import (
	"bytes"
	"image"
	"image/png"
	"mime"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

func TestImageTransferPreview(t *testing.T) {
	var original bytes.Buffer
	if err := png.Encode(&original, image.NewRGBA(image.Rect(0, 0, 2, 3))); err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		name, filename, mime string
		data                 []byte
		own, inline          bool
	}{
		{"historical outgoing with no outbox", "照片.PNG", "", original.Bytes(), true, true},
		{"incoming with no extension", "snapshot", "image/png", original.Bytes(), false, true},
		{"mislabelled image", "document.png", "image/png", []byte("<html>Plain file</html>"), false, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			var item relayItem
			var chunk []byte
			var chunksFetched, acknowledgments atomic.Int32
			relay := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				switch r.URL.Path {
				case relayPath + "items":
					writeJSON(w, http.StatusOK, listReply{Items: []relayItem{item}})
				case relayPath + item.ID:
					writeJSON(w, http.StatusOK, item)
				case relayPath + item.ID + "/chunks/0":
					chunksFetched.Add(1)
					_, _ = w.Write(chunk)
				case relayPath + item.ID + "/received":
					acknowledgments.Add(1)
					w.WriteHeader(http.StatusOK)
				default:
					http.NotFound(w, r)
				}
			}))
			defer relay.Close()
			account := uuid.NewString()
			sender, senderKeys := testTransferIdentity(t)
			recipient, recipientKeys := testTransferIdentity(t)
			senderID, recipientID, id := uuid.NewString(), uuid.NewString(), uuid.NewString()
			sender.Pins = map[string]publicKeys{recipientID: recipientKeys}
			recipient.Pins = map[string]publicKeys{senderID: senderKeys}
			session := relayaccount.Session{Server: "ws" + strings.TrimPrefix(relay.URL, "http"), Token: "test-token",
				AccountID: account, DeviceID: senderID}
			p := &profile{ctx: t.Context(), session: session, dir: t.TempDir(), identity: sender, public: senderKeys,
				incoming: make(map[string]bool), imageDownloads: make(chan struct{}, 3)}
			job := uploadJob{uploadView: uploadView{ID: id, uploadRequest: uploadRequest{
				Kind: "file", Name: tc.filename, MIME: tc.mime, Size: int64(len(tc.data)), Targets: []string{recipientID},
			}}}
			file, err := os.CreateTemp(t.TempDir(), "original")
			if err != nil {
				t.Fatal(err)
			}
			defer file.Close()
			if _, err = file.WriteAt(tc.data, 0); err != nil {
				t.Fatal(err)
			}
			if err = p.prepare(&job, file); err != nil {
				t.Fatal(err)
			}
			if !tc.own {
				p.session.DeviceID, p.identity, p.public = recipientID, recipient, recipientKeys
			}
			box, err := aead(job.Key)
			if err != nil {
				t.Fatal(err)
			}
			nonce := chunkNonce(0)
			chunk = box.Seal(nil, nonce[:], tc.data, chunkAAD(id, 0))
			item = relayItem{ID: id, SenderID: senderID, Targets: job.Targets, Size: job.Size, Meta: job.Init.Meta,
				Signature: job.Init.Signature, Envelope: job.Init.Envelopes[p.session.DeviceID],
				CommittedAt: time.Now().UnixMilli(), ExpiresAt: time.Now().Add(time.Hour).UnixMilli()}

			feed, err := p.list(t.Context(), "")
			if err != nil || len(feed.Items) != 1 || !feed.Items[0].Previewable || feed.Items[0].LocalStatus != "receiving" {
				t.Fatalf("image did not start receiving: %+v, %v", feed, err)
			}
			p.workers.Wait()
			if chunksFetched.Load() != 1 || (acknowledgments.Load() == 1) == tc.own {
				t.Fatal("unexpected fetch or acknowledgment count")
			}
			if content, err := os.ReadFile(filepath.Join(p.inboxDir(id), "content")); err != nil || !bytes.Equal(content, tc.data) {
				t.Fatalf("incorrect cached bytes: %v", err)
			}
			s := &Service{ctx: p.ctx, account: func() relayaccount.Session { return p.session }, current: p}
			s.routes()
			get := func(action string) *httptest.ResponseRecorder {
				response := httptest.NewRecorder()
				s.ServeHTTP(response, httptest.NewRequest(http.MethodGet, webPath+"items/"+id+"/"+action, nil))
				return response
			}
			wantStatus := http.StatusNotFound
			if tc.inline {
				wantStatus = http.StatusOK
			}
			preview := get("preview")
			if preview.Code != wantStatus {
				t.Fatalf("preview HTTP %d, want %d", preview.Code, wantStatus)
			}
			if tc.inline && (preview.Header().Get("Content-Type") != "image/png" || preview.Header().Get("X-Content-Type-Options") != "nosniff" ||
				!bytes.Equal(preview.Body.Bytes(), tc.data)) {
				t.Fatal("preview did not retain PNG bytes or MIME")
			}
			download := get("download")
			disposition, params, err := mime.ParseMediaType(download.Header().Get("Content-Disposition"))
			if err != nil || disposition != "attachment" || params["filename"] != tc.filename ||
				!bytes.Equal(download.Body.Bytes(), tc.data) || chunksFetched.Load() != 1 {
				t.Fatal("saving did not reuse the exact original file")
			}
		})
	}
}
