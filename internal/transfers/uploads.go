package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"unicode"

	"github.com/google/uuid"
)

type uploadRequest struct {
	Kind    string   `json:"kind"`
	Name    string   `json:"name"`
	MIME    string   `json:"mime"`
	Size    int64    `json:"size"`
	Targets []string `json:"targets"`
}

type uploadView struct {
	uploadRequest
	ID        string `json:"id"`
	NextChunk int64  `json:"nextChunk"`
	Status    string `json:"status"`
	Error     string `json:"error,omitempty"`
}

type uploadJob struct {
	uploadView
	Key  []byte   `json:"key,omitempty"`
	Init itemInit `json:"init"`
}

func (p *profile) uploadDir(id string) string  { return filepath.Join(p.dir, "outbox", id) }
func (p *profile) uploadPath(id string) string { return filepath.Join(p.uploadDir(id), "job.json") }

func (p *profile) loadUpload(id string) (uploadJob, error) {
	var job uploadJob
	if !validID(id) {
		return job, errMissing
	}
	if err := readJSON(p.uploadPath(id), &job); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return job, errMissing
		}
		return job, err
	}
	if job.ID != id {
		return job, errCorrupt
	}
	return job, nil
}

func (p *profile) newUpload(ctx context.Context, req uploadRequest) (uploadView, error) {
	if req.Size < 0 || (req.Kind != "file" && req.Kind != "text") || (req.Kind == "text" && req.Size == 0) || len(req.Targets) == 0 {
		return uploadView{}, errors.New("Choose content and one or more verified destination devices.")
	}
	req.Name = filename(req.Name)
	if req.Kind == "text" {
		req.Name, req.MIME = "", "text/plain"
	} else if len(req.MIME) > 256 {
		req.MIME = "application/octet-stream"
	}
	slices.Sort(req.Targets)
	req.Targets = slices.Compact(req.Targets)
	state, err := p.relayState(ctx)
	if err != nil {
		return uploadView{}, err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	for _, id := range req.Targets {
		if !validID(id) || id == p.session.DeviceID || !slices.ContainsFunc(state.Devices, func(d device) bool {
			return d.ID == id && d.publicKeys.fingerprint() != "" && p.identity.Pins[id] == d.publicKeys
		}) {
			return uploadView{}, errUnverified
		}
	}
	job := uploadJob{uploadView: uploadView{uploadRequest: req, ID: uuid.NewString(), Status: "staging"}}
	dir := p.uploadDir(job.ID)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return uploadView{}, err
	}
	path := filepath.Join(dir, "content")
	f, err := os.OpenFile(path, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0o600)
	if err != nil {
		return uploadView{}, err
	}
	if err := errors.Join(f.Sync(), f.Close()); err != nil {
		return uploadView{}, err
	}
	return job.uploadView, saveJSON(p.uploadPath(job.ID), job)
}

func (p *profile) stage(id string, index int64, body io.Reader) (uploadView, error) {
	data, err := io.ReadAll(io.LimitReader(body, chunkSize+1))
	if err != nil {
		return uploadView{}, errors.New("Could not read the staged file chunk.")
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	job, err := p.loadUpload(id)
	if err != nil {
		return uploadView{}, err
	}
	if job.Status != "staging" || index < 0 || index >= chunks(job.Size) || index > job.NextChunk || p.outgoing[id] {
		return job.uploadView, errSequence
	}
	if int64(len(data)) != chunkLength(job.Size, index) {
		return job.uploadView, errors.New("The staged file chunk has the wrong length.")
	}
	f, err := os.OpenFile(filepath.Join(p.uploadDir(id), "content"), os.O_RDWR, 0o600)
	if err != nil {
		return job.uploadView, err
	}
	defer f.Close()
	if index < job.NextChunk {
		previous := make([]byte, len(data))
		if _, err := f.ReadAt(previous, index*chunkSize); err != nil || !bytes.Equal(previous, data) {
			return job.uploadView, errors.New("Select the original file to continue this upload.")
		}
		return job.uploadView, nil
	}
	if _, err := f.WriteAt(data, index*chunkSize); err != nil {
		return job.uploadView, err
	}
	if err := f.Sync(); err != nil {
		return job.uploadView, err
	}
	job.NextChunk++
	return job.uploadView, saveJSON(p.uploadPath(id), job)
}

func (p *profile) startUpload(id string, retry bool) (uploadView, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	job, err := p.loadUpload(id)
	if err != nil {
		return uploadView{}, err
	}
	if p.outgoing[id] {
		return job.uploadView, nil
	}
	if job.Status == "committed" {
		return job.uploadView, nil
	}
	if job.NextChunk != chunks(job.Size) || retry && job.Status == "staging" {
		return job.uploadView, errSequence
	}
	job.Status, job.Error = "uploading", ""
	if err := saveJSON(p.uploadPath(id), job); err != nil {
		return job.uploadView, err
	}
	p.launchUpload(job)
	return job.uploadView, nil
}

// launchUpload is called while the profile lock is held.
func (p *profile) launchUpload(job uploadJob) {
	if p.ctx.Err() != nil || p.outgoing[job.ID] {
		return
	}
	p.outgoing[job.ID] = true
	p.workers.Go(func() {
		err := p.send(&job)
		p.mu.Lock()
		defer p.mu.Unlock()
		delete(p.outgoing, job.ID)
		if err == nil {
			job.Status = "committed"
			_ = saveJSON(p.uploadPath(job.ID), job)
			_ = os.RemoveAll(p.uploadDir(job.ID))
		} else if p.ctx.Err() == nil {
			job.Status, job.Error = "error", userError(err)
			_ = saveJSON(p.uploadPath(job.ID), job)
		}
	})
}

func (p *profile) send(job *uploadJob) error {
	f, err := os.Open(filepath.Join(p.uploadDir(job.ID), "content"))
	if err != nil {
		return err
	}
	defer f.Close()
	if job.Init.ID == "" {
		if err := p.prepare(job, f); err != nil {
			return err
		}
		p.mu.Lock()
		err := saveJSON(p.uploadPath(job.ID), job)
		p.mu.Unlock()
		if err != nil {
			return err
		}
	}
	var item relayItem
	if err := relayJSON(p.ctx, p.session, http.MethodPost, "init", "", job.Init, &item); err != nil {
		return err
	}
	if item.ID != job.ID || item.NextChunk < 0 || item.NextChunk > chunks(job.Size) {
		return errCorrupt
	}
	if item.CommittedAt > 0 {
		return nil
	}
	box, err := aead(job.Key)
	if err != nil {
		return err
	}
	plain := make([]byte, chunkSize)
	sealed := make([]byte, 0, chunkSize+int64(box.Overhead()))
	for index := item.NextChunk; index < chunks(job.Size); index++ {
		part := plain[:chunkLength(job.Size, index)]
		if _, err := f.ReadAt(part, index*chunkSize); err != nil {
			return err
		}
		nonce := chunkNonce(index)
		sealed = box.Seal(sealed[:0], nonce[:], part, chunkAAD(job.ID, index))
		path := job.ID + "/chunks/" + strconv.FormatInt(index, 10)
		resp, err := relayDo(p.ctx, p.session, http.MethodPut, path, "", "application/octet-stream", sealed)
		if err != nil {
			return err
		}
		_, readErr := io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		resp.Body.Close()
		if readErr != nil {
			return readErr
		}
	}
	return relayJSON(p.ctx, p.session, http.MethodPost, job.ID+"/commit", "", nil, &item)
}

func (p *profile) prepare(job *uploadJob, f *os.File) error {
	sum := sha256.New()
	length, err := io.Copy(sum, contextReader{p.ctx, f})
	if err != nil {
		return err
	}
	if length != job.Size {
		return errCorrupt
	}
	key := make([]byte, 32)
	rand.Read(key)
	meta, err := sealMetadata(key, job.ID, metadata{job.Kind, job.Name, job.MIME, hex.EncodeToString(sum.Sum(nil))})
	if err != nil {
		return err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	id := p.session.DeviceID
	envelopes := make(map[string]string, len(job.Targets)+1)
	for _, target := range append(slices.Clone(job.Targets), id) {
		public := p.identity.Pins[target]
		if target == id {
			public = p.public
		}
		if public.fingerprint() == "" {
			return errUnverified
		}
		wrapped, err := wrapKey(key, public, job.ID, target)
		if err != nil {
			return err
		}
		envelopes[target] = wrapped
	}
	message := signingMessage(p.session.AccountID, id, job.ID, job.Size, meta, job.Targets)
	signature := ed25519.Sign(ed25519.NewKeyFromSeed(p.identity.Signing), message)
	job.Key = key
	job.Init = itemInit{job.ID, job.Targets, job.Size, meta, wire.EncodeToString(signature), envelopes}
	return nil
}

func (p *profile) cancelUpload(ctx context.Context, id string) error {
	p.mu.Lock()
	job, err := p.loadUpload(id)
	if err != nil || p.outgoing[id] {
		p.mu.Unlock()
		if err != nil {
			return err
		}
		return errSequence
	}
	p.outgoing[id] = true
	p.mu.Unlock()
	defer func() {
		p.mu.Lock()
		delete(p.outgoing, id)
		p.mu.Unlock()
	}()
	if job.Init.ID != "" {
		err = relayJSON(ctx, p.session, http.MethodDelete, id, "", nil, nil)
		if err != nil && !errors.Is(err, relayError(http.StatusNotFound)) {
			return err
		}
	}
	return os.RemoveAll(p.uploadDir(id))
}

func filename(name string) string {
	name = strings.ReplaceAll(name, "\\", "/")
	name = strings.Map(func(ch rune) rune {
		if unicode.IsControl(ch) {
			return '_'
		}
		return ch
	}, filepath.Base(name))
	if name == "." || name == ".." || name == "/" || strings.TrimSpace(name) == "" {
		return "file"
	}
	// Filenames are display metadata and a download suggestion, not paths.
	characters := []rune(name)
	return string(characters[:min(len(characters), 255)])
}

type contextReader struct {
	ctx context.Context
	io.Reader
}

func (r contextReader) Read(p []byte) (int, error) {
	if err := r.ctx.Err(); err != nil {
		return 0, err
	}
	return r.Reader.Read(p)
}
