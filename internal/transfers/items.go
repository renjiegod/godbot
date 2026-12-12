package transfers

import (
	"context"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"io"
	"mime"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"time"
)

type card struct {
	ID          string           `json:"id"`
	SenderID    string           `json:"senderId"`
	Targets     []string         `json:"targets"`
	Size        int64            `json:"size"`
	CommittedAt int64            `json:"committedAt"`
	ExpiresAt   int64            `json:"expiresAt"`
	ReceivedBy  map[string]int64 `json:"receivedBy"`
	Kind        string           `json:"kind,omitempty"`
	Name        string           `json:"name,omitempty"`
	MIME        string           `json:"mime,omitempty"`
	Text        string           `json:"text,omitempty"`
	Error       string           `json:"error,omitempty"`
	Previewable bool             `json:"previewable,omitempty"`
	LocalStatus string           `json:"localStatus,omitempty"`
}

type receiver struct {
	ID        string `json:"id"`
	Size      int64  `json:"size"`
	SHA256    string `json:"sha256"`
	ExpiresAt int64  `json:"expiresAt"`
	Complete  bool   `json:"complete"`
	Error     string `json:"error,omitempty"`
	Rejected  bool   `json:"rejected,omitempty"`
}

type inbox struct {
	Items      []card       `json:"items"`
	NextCursor string       `json:"nextCursor"`
	Uploads    []uploadView `json:"uploads"`
}

func (p *profile) inboxDir(id string) string    { return filepath.Join(p.dir, "inbox", id) }
func (p *profile) receiptPath(id string) string { return filepath.Join(p.inboxDir(id), "receipt.json") }

func (p *profile) list(ctx context.Context, before string) (inbox, error) {
	result := inbox{Items: []card{}, Uploads: []uploadView{}}
	var reply listReply
	query := url.Values{}
	if before != "" {
		query.Set("before", before)
	}
	if err := relayJSON(ctx, p.session, http.MethodGet, "items", query.Encode(), nil, &reply); err != nil {
		return result, err
	}
	if slices.ContainsFunc(reply.Items, func(item relayItem) bool { return p.unknownSender(item.SenderID) }) {
		if _, err := p.directory(ctx); err != nil {
			return result, err
		}
	}
	for _, item := range reply.Items {
		result.Items = append(result.Items, p.itemCard(item))
	}
	if before == "" {
		p.mu.Lock()
		defer p.mu.Unlock()
		entries, _ := os.ReadDir(filepath.Join(p.dir, "outbox"))
		for _, entry := range entries {
			if job, err := p.loadUpload(entry.Name()); err == nil && job.BotSHA256 == "" && job.Status != "committed" {
				result.Uploads = append(result.Uploads, job.uploadView)
			}
		}
	}
	result.NextCursor = reply.NextCursor
	return result, nil
}

func (p *profile) unknownSender(id string) bool {
	p.mu.Lock()
	defer p.mu.Unlock()
	_, known := p.identity.Pins[id]
	return id != p.session.DeviceID && validID(id) && !known
}

func (p *profile) openItem(item relayItem) (metadata, []byte, error) {
	id := p.session.DeviceID
	if !validID(item.ID) || !validID(item.SenderID) || item.Size < 0 || item.CommittedAt <= 0 ||
		item.ExpiresAt <= time.Now().UnixMilli() || (item.SenderID != id && !slices.Contains(item.Targets, id)) {
		return metadata{}, nil, errMissing
	}
	p.mu.Lock()
	public := p.identity.Pins[item.SenderID]
	identity := p.identity
	p.mu.Unlock()
	if item.SenderID == id {
		public = p.public
	}
	if !public.valid() {
		return metadata{}, nil, errDeviceUnavailable
	}
	signing, _ := wire.DecodeString(public.Signing)
	sig, err := wire.DecodeString(item.Signature)
	message := signingMessage(p.session.AccountID, item.SenderID, item.ID, item.Size, item.Meta, item.Targets)
	if err != nil || !ed25519.Verify(signing, message, sig) {
		return metadata{}, nil, errCorrupt
	}
	key, err := unwrapKey(identity, item.Envelope, item.ID, id)
	if err != nil {
		return metadata{}, nil, errCorrupt
	}
	meta, err := openMetadata(key, item.ID, item.Meta)
	if err != nil {
		return metadata{}, nil, errCorrupt
	}
	return meta, key, nil
}

func (p *profile) itemCard(item relayItem) card {
	view := card{ID: item.ID, SenderID: item.SenderID, Targets: item.Targets, Size: item.Size,
		CommittedAt: item.CommittedAt, ExpiresAt: item.ExpiresAt, ReceivedBy: item.ReceivedBy}
	meta, key, err := p.openItem(item)
	if err != nil {
		view.Error = userError(err)
		return view
	}
	view.Kind, view.Name, view.MIME = meta.Kind, meta.Name, meta.MIME
	view.Previewable = previewCandidate(meta)
	p.mu.Lock()
	cached := p.cached(item, meta)
	if cached.Complete {
		view.LocalStatus = "received"
		if item.SenderID != p.session.DeviceID && item.ReceivedBy[p.session.DeviceID] == 0 {
			p.launchReceive(item, meta, key)
		}
	} else if p.incoming[item.ID] {
		view.LocalStatus = "receiving"
	} else if cached.Error != "" {
		view.LocalStatus, view.Error = "error", cached.Error
	} else if meta.Kind == "text" || view.Previewable {
		p.launchReceive(item, meta, key)
		view.LocalStatus = "receiving"
	}
	p.mu.Unlock()
	if cached.Complete && meta.Kind == "text" {
		data, err := os.ReadFile(filepath.Join(p.inboxDir(item.ID), "content"))
		if err == nil {
			view.Text = string(data)
		} else {
			view.LocalStatus, view.Error = "error", userError(err)
		}
	}
	return view
}

func (p *profile) item(ctx context.Context, id string) (relayItem, metadata, []byte, error) {
	var item relayItem
	if !validID(id) {
		return item, metadata{}, nil, errMissing
	}
	if err := relayJSON(ctx, p.session, http.MethodGet, id, "", nil, &item); err != nil {
		return item, metadata{}, nil, err
	}
	if item.ID != id {
		return item, metadata{}, nil, errCorrupt
	}
	if p.unknownSender(item.SenderID) {
		if _, err := p.directory(ctx); err != nil {
			return item, metadata{}, nil, err
		}
	}
	meta, key, err := p.openItem(item)
	return item, meta, key, err
}

func (p *profile) receive(ctx context.Context, id string) error {
	item, meta, key, err := p.item(ctx, id)
	if err != nil {
		return err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	p.launchReceive(item, meta, key)
	return nil
}

func (p *profile) cached(item relayItem, meta metadata) receiver {
	row := receiver{ID: item.ID, Size: item.Size, SHA256: meta.SHA256, ExpiresAt: item.ExpiresAt}
	var saved receiver
	if readJSON(p.receiptPath(item.ID), &saved) == nil && saved.Size == row.Size && saved.SHA256 == row.SHA256 && saved.ExpiresAt == row.ExpiresAt {
		return saved
	}
	return row
}

// launchReceive is called with p.mu held. It shares the same durable receiver
// for text, files and acknowledgments retried after a network failure.
func (p *profile) launchReceive(item relayItem, meta metadata, key []byte) {
	if p.ctx.Err() != nil || p.incoming[item.ID] {
		return
	}
	p.incoming[item.ID] = true
	p.workers.Go(func() {
		defer func() {
			p.mu.Lock()
			delete(p.incoming, item.ID)
			p.mu.Unlock()
		}()
		row := p.cached(item, meta)
		if !row.Complete {
			row.Error, row.Rejected = "", false
			if err := saveJSON(p.receiptPath(item.ID), row); err != nil {
				return
			}
			// A page of history can start many image receipts at once. Leave
			// bandwidth available for text and keep account changes cancellable.
			if previewCandidate(meta) {
				select {
				case p.imageDownloads <- struct{}{}:
					defer func() { <-p.imageDownloads }()
				case <-p.ctx.Done():
					return
				}
			}
			if err := p.download(item, meta, key); err != nil {
				if p.ctx.Err() == nil {
					row.Error = userError(err)
					row.Rejected = rejectedBotFile(err)
					_ = saveJSON(p.receiptPath(item.ID), row)
				}
				return
			}
			row.Complete = true
			if err := saveJSON(p.receiptPath(item.ID), row); err != nil {
				return
			}
		}
		if item.SenderID != p.session.DeviceID && item.ReceivedBy[p.session.DeviceID] == 0 {
			_ = relayJSON(p.ctx, p.session, http.MethodPost, item.ID+"/received", "", nil, nil)
		}
	})
}

func (p *profile) download(item relayItem, meta metadata, key []byte) error {
	dir := p.inboxDir(item.ID)
	partial := filepath.Join(dir, "part")
	content := filepath.Join(dir, "content")
	if err := verifyFile(p.ctx, content, item.Size, meta.SHA256); err == nil {
		return nil
	}
	f, err := os.OpenFile(partial, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return err
	}
	defer f.Close()
	stat, err := f.Stat()
	if err != nil {
		return err
	}
	if stat.Size() > item.Size {
		return errCorrupt
	}
	box, err := aead(key)
	if err != nil {
		return err
	}
	start := stat.Size() / chunkSize
	if stat.Size() == item.Size {
		start = chunks(item.Size)
	} else if err := f.Truncate(start * chunkSize); err != nil {
		return err
	}
	for index := start; index < chunks(item.Size); index++ {
		size := chunkLength(item.Size, index)
		path := item.ID + "/chunks/" + strconv.FormatInt(index, 10)
		resp, err := relayDo(p.ctx, p.session, http.MethodGet, path, "", "", nil)
		if err != nil {
			return err
		}
		sealed, err := io.ReadAll(io.LimitReader(resp.Body, size+int64(box.Overhead())+1))
		resp.Body.Close()
		if err != nil {
			return err
		}
		nonce := chunkNonce(index)
		plain, err := box.Open(sealed[:0], nonce[:], sealed, chunkAAD(item.ID, index))
		if err != nil || int64(len(plain)) != size {
			return errCorrupt
		}
		if _, err := f.WriteAt(plain, index*chunkSize); err != nil {
			return err
		}
		if err := f.Sync(); err != nil {
			return err
		}
	}
	if err := f.Sync(); err != nil {
		return err
	}
	if err := verifyFile(p.ctx, partial, item.Size, meta.SHA256); err != nil {
		if errors.Is(err, errCorrupt) {
			_ = os.Remove(partial)
		}
		return err
	}
	if err := os.Rename(partial, content); err != nil {
		return err
	}
	return syncDir(dir)
}

func verifyFile(ctx context.Context, path string, length int64, digest string) error {
	f, err := os.Open(path)
	if err != nil {
		return err
	}
	defer f.Close()
	return verifyContent(ctx, f, length, digest)
}

func verifyContent(ctx context.Context, f io.Reader, length int64, digest string) error {
	hash := sha256.New()
	n, err := io.Copy(hash, contextReader{ctx, f})
	if err != nil {
		return err
	}
	if n != length || hex.EncodeToString(hash.Sum(nil)) != digest {
		return errCorrupt
	}
	return nil
}

// A name or a declared MIME type can trigger receipt. Only the verified
// content's own signature determines the MIME type of an inline response.
func previewCandidate(meta metadata) bool {
	if meta.Kind != "file" {
		return false
	}
	declared, _, _ := mime.ParseMediaType(meta.MIME)
	if rasterType(declared) {
		return true
	}
	switch strings.ToLower(filepath.Ext(meta.Name)) {
	case ".png", ".apng", ".jpeg", ".jpg", ".jfif", ".gif", ".webp", ".bmp", ".ico", ".avif":
		return true
	}
	return false
}

func rasterType(mediaType string) bool {
	switch mediaType {
	case "image/png", "image/apng", "image/jpeg", "image/gif", "image/webp", "image/bmp", "image/x-icon", "image/vnd.microsoft.icon", "image/avif":
		return true
	}
	return false
}

func inlineType(file *os.File) (string, error) {
	var head [512]byte
	n, err := file.ReadAt(head[:], 0)
	if err != nil && !errors.Is(err, io.EOF) {
		return "", err
	}
	mediaType := http.DetectContentType(head[:n])
	// DetectContentType does not recognize the AV1 image file brands.
	if n >= 16 && string(head[4:8]) == "ftyp" {
		end := min(n, int(binary.BigEndian.Uint32(head[:4])))
		for offset := 8; offset+4 <= end; offset += 4 {
			// Bytes 12–15 encode a minor version, not a brand.
			brand := string(head[offset : offset+4])
			if offset != 12 && (brand == "avif" || brand == "avis") {
				return "image/avif", nil
			}
		}
	}
	if !rasterType(mediaType) {
		return "", errMissing
	}
	return mediaType, nil
}

func (p *profile) serveFile(w http.ResponseWriter, r *http.Request, id string, preview bool) error {
	item, meta, _, err := p.item(r.Context(), id)
	if err != nil {
		return err
	}
	if meta.Kind != "file" || !p.cached(item, meta).Complete {
		return errMissing
	}
	file, err := os.Open(filepath.Join(p.inboxDir(id), "content"))
	if err != nil {
		return err
	}
	defer file.Close()
	name := filename(meta.Name)
	disposition, mediaType := "attachment", "application/octet-stream"
	if preview {
		mediaType, err = inlineType(file)
		if err != nil {
			return err
		}
		disposition = "inline"
		w.Header().Set("Content-Security-Policy", "sandbox; default-src 'none'")
	}
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Content-Disposition", mime.FormatMediaType(disposition, map[string]string{"filename": name}))
	w.Header().Set("Content-Type", mediaType)
	http.ServeContent(w, r, name, time.UnixMilli(item.CommittedAt), file)
	return nil
}

func (p *profile) recover() {
	p.mu.Lock()
	now := time.Now()
	staleBotStage := now.Add(-botStagingLifetime)
	outboxDir := filepath.Join(p.dir, "outbox")
	outbox, _ := os.ReadDir(outboxDir)
	for _, entry := range outbox {
		if strings.HasPrefix(entry.Name(), ".bot-staging-") {
			if info, err := entry.Info(); err == nil && info.ModTime().Before(staleBotStage) {
				_ = os.RemoveAll(filepath.Join(outboxDir, entry.Name()))
			}
			continue
		}
		if job, err := p.loadUpload(entry.Name()); err == nil {
			switch job.Status {
			case "staging":
				if job.BotStagedAt > 0 && job.BotStagedAt < staleBotStage.UnixMilli() {
					_ = os.RemoveAll(p.uploadDir(job.ID))
				}
			case "uploading":
				p.launchUpload(job)
			case "error":
				if job.BotRejected {
					_ = os.Remove(filepath.Join(p.uploadDir(job.ID), "content"))
				}
			case "committed":
				if job.BotSHA256 != "" && job.BotExpiresAt > now.UnixMilli() {
					_ = os.Remove(filepath.Join(p.uploadDir(job.ID), "content"))
				} else {
					_ = os.RemoveAll(p.uploadDir(job.ID))
				}
			}
		}
	}
	var resume []string
	inbox, _ := os.ReadDir(filepath.Join(p.dir, "inbox"))
	for _, entry := range inbox {
		id := entry.Name()
		if !validID(id) || p.incoming[id] {
			continue
		}
		var saved receiver
		if readJSON(p.receiptPath(id), &saved) != nil {
			continue
		}
		if saved.ExpiresAt <= now.UnixMilli() {
			_ = os.RemoveAll(p.inboxDir(id))
		} else if !saved.Complete && saved.Error == "" {
			resume = append(resume, id)
		}
	}
	p.mu.Unlock()
	for _, id := range resume {
		_ = p.receive(p.ctx, id)
	}
}
