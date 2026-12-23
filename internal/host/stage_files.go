package host

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"hash"
	"io"
	"os"
	"regexp"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
)

var _ team.FileStager = (*Runtime)(nil)

var stagedTypes = map[string]bool{"image/jpeg": true, "image/png": true, "image/webp": true, "image/gif": true}

const (
	stagedFor = 30 * time.Minute
	// maxStageFileBytes caps the legacy inline-base64 `stage-file` request body
	// (and inline Remote Agent document attachments) under the 2 MiB JSON limit.
	maxStageFileBytes = 1_450_000
	// maxChatFileBytes caps streaming HTTP and chunked workbench file staging.
	maxChatFileBytes int64 = 256 << 20
	// maxUploadChunkBytes keeps each base64-encoded chunk inside one 1 MiB relay
	// frame and well below the 2 MiB workbench JSON limit.
	maxUploadChunkBytes = 512 << 10
	maxChatAttachments  = 8
	maxStagedEntries    = 64
	maxTotalStagedBytes = 1 << 30
)

type stagedAttachment struct {
	name      string
	mediaType string
	data      []byte
	staged    *session.StagedFile
	at        time.Time
	inUse     int
	removed   bool
}

func (s *stagedAttachment) sizeBytes() int64 {
	if s.staged != nil {
		return s.staged.Size
	}
	return int64(len(s.data))
}

type stagedUpload struct {
	mu        sync.Mutex
	id        string
	name      string
	path      string
	file      *os.File
	hash      hash.Hash
	size      int64
	offset    int64
	updatedAt atomic.Int64
	closed    bool
}

func (u *stagedUpload) abort() {
	u.mu.Lock()
	if u.closed {
		u.mu.Unlock()
		return
	}
	u.closed = true
	file, path := u.file, u.path
	u.file = nil
	u.mu.Unlock()
	if file != nil {
		_ = file.Close()
	}
	session.RemoveStagedFile(path)
}

var base64Shape = regexp.MustCompile(`^[A-Za-z0-9+/]+={0,2}$`)

// stageImage keeps a photo for the next send, one per call (core/channel.js
// stage-image).
func (r *Runtime) stageImage(body map[string]any) team.Reply {
	mediaType := str(body["mediaType"])
	data, _ := body["data"].(string)
	if !stagedTypes[mediaType] || data == "" || !base64Shape.MatchString(data) {
		return team.Failure("bot/invalid", "This is not a photo Godbot can send")
	}
	raw, err := base64.StdEncoding.DecodeString(data)
	if err != nil {
		return team.Failure("bot/invalid", "This is not a photo Godbot can send")
	}
	return r.stageAttachment(&stagedAttachment{mediaType: mediaType, data: raw})
}

func (r *Runtime) stageFile(body object) team.Reply {
	name, raw := str(body["name"]), body["data"]
	data, ok := raw.(string)
	if strings.TrimSpace(name) == "" || !ok || len(data) > base64.StdEncoding.EncodedLen(maxStageFileBytes) {
		return team.Failure("bot/invalid", "This file is too large or could not be read.")
	}
	decoded, err := base64.StdEncoding.DecodeString(data)
	if err != nil || len(decoded) > maxStageFileBytes {
		return team.Failure("bot/invalid", "This file is too large or could not be read.")
	}
	return r.stageAttachment(&stagedAttachment{name: session.FileLeafName(name), data: decoded})
}

func (r *Runtime) stageAttachment(attachment *stagedAttachment) team.Reply {
	now := r.cfg.Now()
	id := r.cfg.NewID()
	attachment.at = now
	r.mu.Lock()
	paths, uploads := r.pruneStagedLocked(now)
	if r.closed {
		r.mu.Unlock()
		cleanupStaged(paths, uploads)
		return team.Failure("bot/unavailable", "Godbot is shutting down.")
	}
	count, total := r.stagedUsageLocked()
	if count >= maxStagedEntries || total+attachment.sizeBytes() > maxTotalStagedBytes {
		r.mu.Unlock()
		cleanupStaged(paths, uploads)
		return team.Failure("bot/refused", "Too many staged files are waiting to be sent. Send or wait a moment and try again.")
	}
	r.staged[id] = attachment
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	return team.Success(map[string]any{"id": id})
}

// StageFileStream streams an owner-uploaded file directly onto disk in
// files/.staging/ without base64 or holding the file in memory.
func (r *Runtime) StageFileStream(ctx context.Context, caller team.Caller, name string, src io.Reader, declaredSize int64) team.Reply {
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Chat attachments require the profile owner.")
	}
	if strings.TrimSpace(name) == "" {
		return team.Failure("bot/invalid", "A file name is required.")
	}
	if declaredSize > maxChatFileBytes {
		return team.Failure("bot/invalid", "Files can be up to 256 MB each.")
	}
	now := r.cfg.Now()
	r.mu.Lock()
	paths, uploads := r.pruneStagedLocked(now)
	closed := r.closed
	count, total := r.stagedUsageLocked()
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	if closed {
		return team.Failure("bot/unavailable", "Godbot is shutting down.")
	}
	if count >= maxStagedEntries || (declaredSize > 0 && total+declaredSize > maxTotalStagedBytes) {
		return team.Failure("bot/refused", "Too many staged files are waiting to be sent. Send or wait a moment and try again.")
	}
	staged, err := r.files.StageFileStream(ctx, src, name, maxChatFileBytes)
	if err != nil {
		if errors.Is(err, session.ErrAttachmentTooLarge) {
			return team.Failure("bot/invalid", "Files can be up to 256 MB each.")
		}
		return team.Failure("bot/invalid", "This file is too large or could not be read.")
	}
	now = r.cfg.Now()
	id := r.cfg.NewID()
	r.mu.Lock()
	paths, uploads = r.pruneStagedLocked(now)
	count, total = r.stagedUsageLocked()
	if r.closed || count >= maxStagedEntries || total+staged.Size > maxTotalStagedBytes {
		closed = r.closed
		r.mu.Unlock()
		session.RemoveStagedFile(staged.Path)
		cleanupStaged(paths, uploads)
		if closed {
			return team.Failure("bot/unavailable", "Godbot is shutting down.")
		}
		return team.Failure("bot/refused", "Too many staged files are waiting to be sent. Send or wait a moment and try again.")
	}
	r.staged[id] = &stagedAttachment{name: staged.Name, staged: &staged, at: now}
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	return team.Success(map[string]any{"id": id, "name": staged.Name, "bytes": staged.Size})
}

func (r *Runtime) stageFileUpload(body object) team.Reply {
	switch str(body["op"]) {
	case "start":
		return r.startStageFileUpload(body)
	case "chunk":
		return r.chunkStageFileUpload(body)
	case "finish":
		return r.finishStageFileUpload(body)
	case "abort":
		return r.abortStageFileUpload(body)
	default:
		return team.Failure("bot/invalid", "Invalid file upload operation.")
	}
}

func (r *Runtime) startStageFileUpload(body object) team.Reply {
	name := str(body["name"])
	size, ok := integer(body["size"])
	if strings.TrimSpace(name) == "" || !ok || size < 0 {
		return team.Failure("bot/invalid", "A file name and non-negative size are required.")
	}
	if size > maxChatFileBytes {
		return team.Failure("bot/invalid", "Files can be up to 256 MB each.")
	}
	now := r.cfg.Now()
	r.mu.Lock()
	paths, uploads := r.pruneStagedLocked(now)
	closed := r.closed
	count, total := r.stagedUsageLocked()
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	if closed {
		return team.Failure("bot/unavailable", "Godbot is shutting down.")
	}
	if count >= maxStagedEntries || total+size > maxTotalStagedBytes {
		return team.Failure("bot/refused", "Too many staged files are waiting to be sent. Send or wait a moment and try again.")
	}
	file, err := r.files.NewUploadTemp()
	if err != nil {
		return team.Failure("bot/internal", "Could not start the file upload.")
	}
	upload := &stagedUpload{
		id:   r.cfg.NewID(),
		name: session.FileLeafName(name),
		path: file.Name(),
		file: file,
		hash: sha256.New(),
		size: size,
	}
	upload.updatedAt.Store(now.UnixNano())
	r.mu.Lock()
	paths, uploads = r.pruneStagedLocked(now)
	count, total = r.stagedUsageLocked()
	if r.closed || count >= maxStagedEntries || total+size > maxTotalStagedBytes {
		closed = r.closed
		r.mu.Unlock()
		upload.abort()
		cleanupStaged(paths, uploads)
		if closed {
			return team.Failure("bot/unavailable", "Godbot is shutting down.")
		}
		return team.Failure("bot/refused", "Too many staged files are waiting to be sent. Send or wait a moment and try again.")
	}
	r.stagedUploads[upload.id] = upload
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	return team.Success(map[string]any{"uploadId": upload.id, "chunkBytes": maxUploadChunkBytes})
}

func (r *Runtime) chunkStageFileUpload(body object) team.Reply {
	uploadID := str(body["uploadId"])
	offset, ok := integer(body["offset"])
	data, isStr := body["data"].(string)
	if uploadID == "" || !ok || offset < 0 || !isStr || len(data) == 0 || len(data) > base64.StdEncoding.EncodedLen(maxUploadChunkBytes) {
		return team.Failure("bot/invalid", "Invalid file upload chunk.")
	}
	chunk, err := base64.StdEncoding.DecodeString(data)
	if err != nil || len(chunk) == 0 || len(chunk) > maxUploadChunkBytes {
		return team.Failure("bot/invalid", "Invalid file upload chunk.")
	}
	now := r.cfg.Now()
	r.mu.Lock()
	paths, uploads := r.pruneStagedLocked(now)
	upload := r.stagedUploads[uploadID]
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	if upload == nil {
		return team.Failure("bot/stale", "This file upload expired. Send it again.")
	}
	upload.mu.Lock()
	defer upload.mu.Unlock()
	if upload.closed || upload.file == nil {
		return team.Failure("bot/stale", "This file upload expired. Send it again.")
	}
	chunkLen := int64(len(chunk))
	if offset < upload.offset {
		if offset+chunkLen > upload.offset {
			return team.Failure("bot/invalid", "Invalid file upload offset.")
		}
		existing := make([]byte, len(chunk))
		if n, err := upload.file.ReadAt(existing, offset); err != nil || n != len(chunk) || !bytes.Equal(existing, chunk) {
			return team.Failure("bot/invalid", "File upload chunk did not match.")
		}
		upload.updatedAt.Store(now.UnixNano())
		return team.Success(map[string]any{"offset": upload.offset})
	}
	if offset != upload.offset || offset+chunkLen > upload.size {
		return team.Failure("bot/invalid", "Invalid file upload offset.")
	}
	if _, err := upload.file.Write(chunk); err != nil {
		return team.Failure("bot/internal", "Could not save the uploaded file chunk.")
	}
	_, _ = upload.hash.Write(chunk)
	upload.offset += chunkLen
	upload.updatedAt.Store(now.UnixNano())
	return team.Success(map[string]any{"offset": upload.offset})
}

func (r *Runtime) finishStageFileUpload(body object) team.Reply {
	uploadID := str(body["uploadId"])
	if uploadID == "" {
		return team.Failure("bot/invalid", "An upload ID is required.")
	}
	now := r.cfg.Now()
	r.mu.Lock()
	paths, uploads := r.pruneStagedLocked(now)
	upload := r.stagedUploads[uploadID]
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
	if upload == nil {
		return team.Failure("bot/stale", "This file upload expired. Send it again.")
	}
	upload.mu.Lock()
	if upload.closed || upload.file == nil {
		upload.mu.Unlock()
		return team.Failure("bot/stale", "This file upload expired. Send it again.")
	}
	if upload.offset != upload.size {
		upload.mu.Unlock()
		return team.Failure("bot/invalid", "The file upload is incomplete.")
	}
	file := upload.file
	upload.file = nil
	upload.closed = true
	sum := hex.EncodeToString(upload.hash.Sum(nil))
	staged := session.StagedFile{Path: upload.path, Name: upload.name, Sum: sum, Size: upload.size}
	upload.mu.Unlock()

	err := file.Chmod(0o400)
	if err == nil {
		err = file.Sync()
	}
	if closeErr := file.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		r.mu.Lock()
		delete(r.stagedUploads, uploadID)
		r.mu.Unlock()
		session.RemoveStagedFile(staged.Path)
		return team.Failure("bot/internal", "Could not finish the file upload.")
	}

	id := r.cfg.NewID()
	r.mu.Lock()
	delete(r.stagedUploads, uploadID)
	if r.closed {
		r.mu.Unlock()
		session.RemoveStagedFile(staged.Path)
		return team.Failure("bot/unavailable", "Godbot is shutting down.")
	}
	r.staged[id] = &stagedAttachment{name: staged.Name, staged: &staged, at: r.cfg.Now()}
	r.mu.Unlock()
	return team.Success(map[string]any{"id": id, "name": staged.Name, "bytes": staged.Size})
}

func (r *Runtime) abortStageFileUpload(body object) team.Reply {
	uploadID := str(body["uploadId"])
	if uploadID == "" {
		return team.Failure("bot/invalid", "An upload ID is required.")
	}
	r.mu.Lock()
	upload := r.stagedUploads[uploadID]
	delete(r.stagedUploads, uploadID)
	r.mu.Unlock()
	if upload != nil {
		upload.abort()
	}
	return team.Success(true)
}

func (r *Runtime) acquireStagedAttachments(imageIDs, fileIDs []string) ([]*stagedAttachment, []*stagedAttachment, error) {
	now := r.cfg.Now()
	r.mu.Lock()
	images := make([]*stagedAttachment, 0, len(imageIDs))
	missingImage := false
	for _, id := range imageIDs {
		entry, ok := r.staged[id]
		if !ok || entry.name != "" {
			missingImage = true
			continue
		}
		images = append(images, entry)
	}
	files := make([]*stagedAttachment, 0, len(fileIDs))
	missingFile := false
	for _, id := range fileIDs {
		entry, ok := r.staged[id]
		if !ok || entry.name == "" || now.Sub(entry.at) > stagedFor {
			missingFile = true
			continue
		}
		files = append(files, entry)
	}
	if missingImage || missingFile {
		r.mu.Unlock()
		if missingImage {
			return nil, nil, refusal{"bot/stale", "A photo did not arrive. Send it again."}
		}
		return nil, nil, refusal{"bot/stale", "A file did not arrive. Send it again."}
	}
	for _, entry := range files {
		entry.inUse++
	}
	r.mu.Unlock()
	return images, files, nil
}

func (r *Runtime) releaseStagedFiles(files []*stagedAttachment) {
	if len(files) == 0 {
		return
	}
	var toRemove []string
	r.mu.Lock()
	for _, entry := range files {
		entry.inUse--
		if entry.inUse == 0 && entry.removed && entry.staged != nil {
			toRemove = append(toRemove, entry.staged.Path)
			entry.staged = nil
		}
	}
	r.mu.Unlock()
	for _, path := range toRemove {
		session.RemoveStagedFile(path)
	}
}

func (r *Runtime) consumeStagedAttachments(imageIDs, fileIDs []string) {
	var toRemove []string
	r.mu.Lock()
	for _, id := range imageIDs {
		delete(r.staged, id)
	}
	for _, id := range fileIDs {
		if entry, ok := r.staged[id]; ok {
			delete(r.staged, id)
			entry.removed = true
			if entry.inUse == 0 && entry.staged != nil {
				toRemove = append(toRemove, entry.staged.Path)
				entry.staged = nil
			}
		}
	}
	r.mu.Unlock()
	for _, path := range toRemove {
		session.RemoveStagedFile(path)
	}
}

func (r *Runtime) closeStagedFiles() {
	var paths []string
	var uploads []*stagedUpload
	r.mu.Lock()
	for id, entry := range r.staged {
		delete(r.staged, id)
		entry.removed = true
		if entry.inUse == 0 && entry.staged != nil {
			paths = append(paths, entry.staged.Path)
			entry.staged = nil
		}
	}
	for id, upload := range r.stagedUploads {
		delete(r.stagedUploads, id)
		uploads = append(uploads, upload)
	}
	r.mu.Unlock()
	cleanupStaged(paths, uploads)
}

func (r *Runtime) pruneStagedLocked(now time.Time) ([]string, []*stagedUpload) {
	var paths []string
	for key, entry := range r.staged {
		if now.Sub(entry.at) > stagedFor && entry.inUse == 0 {
			delete(r.staged, key)
			entry.removed = true
			if entry.staged != nil {
				paths = append(paths, entry.staged.Path)
				entry.staged = nil
			}
		}
	}
	var uploads []*stagedUpload
	for key, upload := range r.stagedUploads {
		if now.Sub(time.Unix(0, upload.updatedAt.Load())) > stagedFor {
			delete(r.stagedUploads, key)
			uploads = append(uploads, upload)
		}
	}
	return paths, uploads
}

func (r *Runtime) stagedUsageLocked() (int, int64) {
	count := len(r.staged) + len(r.stagedUploads)
	var total int64
	for _, entry := range r.staged {
		total += entry.sizeBytes()
	}
	for _, upload := range r.stagedUploads {
		total += upload.size
	}
	return count, total
}

func cleanupStaged(paths []string, uploads []*stagedUpload) {
	for _, path := range paths {
		session.RemoveStagedFile(path)
	}
	for _, upload := range uploads {
		upload.abort()
	}
}
