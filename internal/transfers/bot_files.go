package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

var (
	// ErrBotFilePending means the download can be checked again later.
	ErrBotFilePending = errors.New("The Bot attachment is still being received.")
	// ErrBotFileRejected means repeating the same transfer cannot complete it.
	ErrBotFileRejected = errors.New("The Bot attachment was rejected.")
)

// Match the relay's default retention for files that were never sent.
const botStagingLifetime = 7 * 24 * time.Hour

func rejectedBotFile(err error) bool {
	var relay relayError
	if errors.As(err, &relay) {
		return int(relay) < 500 && int(relay) != http.StatusRequestTimeout && int(relay) != http.StatusTooManyRequests
	}
	return errors.Is(err, errCorrupt) || errors.Is(err, errDeviceUnavailable) || errors.Is(err, errMissing)
}

func botFileError(err error) error {
	if rejectedBotFile(err) {
		return fmt.Errorf("%w %s", ErrBotFileRejected, userError(err))
	}
	return err
}

func (s *Service) botProfile(expected relayaccount.Session) (*profile, error) {
	p, err := s.profile()
	if errors.Is(err, errNotSignedIn) {
		return nil, fmt.Errorf("%w %s", ErrBotFileRejected, userError(err))
	}
	if err == nil && !sameSession(p.session, expected) {
		return nil, fmt.Errorf("%w The signed-in account changed.", ErrBotFileRejected)
	}
	return p, err
}

func (p *profile) botFileContext(ctx context.Context) (context.Context, func()) {
	ctx, cancel := context.WithCancel(ctx)
	stop := context.AfterFunc(p.ctx, cancel)
	// AfterFunc schedules cancellation even when the profile already closed.
	if p.ctx.Err() != nil {
		cancel()
	}
	return ctx, func() {
		stop()
		cancel()
	}
}

// StageBotFile durably snapshots a single-recipient upload under its stable
// transfer ID. The caller can stage a whole message before starting any upload.
func (s *Service) StageBotFile(ctx context.Context, expected relayaccount.Session, id, target, name string, size int64, src io.Reader) error {
	parsed, err := uuid.Parse(id)
	if err != nil || parsed.Version() != 4 || parsed.String() != id || !validID(target) || size < 0 {
		return fmt.Errorf("%w Invalid attachment ID, device or size.", ErrBotFileRejected)
	}
	p, err := s.botProfile(expected)
	if err != nil {
		return err
	}
	ctx, done := p.botFileContext(ctx)
	defer done()
	state, err := p.directory(ctx)
	if err != nil {
		return botFileError(err)
	}
	dir := filepath.Dir(p.uploadDir(id))
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	stageDir, err := os.MkdirTemp(dir, ".bot-staging-*")
	if err != nil {
		return err
	}
	defer os.RemoveAll(stageDir)
	snapshot, err := os.OpenFile(filepath.Join(stageDir, "content"), os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0o600)
	if err != nil {
		return err
	}
	hash := sha256.New()
	in := contextReader{ctx, src}
	_, err = io.CopyN(io.MultiWriter(snapshot, hash), in, size)
	if err == nil {
		var extra [1]byte
		if _, extraErr := io.ReadFull(in, extra[:]); !errors.Is(extraErr, io.EOF) {
			err = extraErr
			if extraErr == nil {
				err = io.ErrUnexpectedEOF
			}
		}
	}
	if errors.Is(err, io.EOF) || errors.Is(err, io.ErrUnexpectedEOF) {
		err = fmt.Errorf("%w The attachment size changed while staging.", ErrBotFileRejected)
	}
	if err := errors.Join(err, snapshot.Sync(), snapshot.Close()); err != nil {
		return err
	}
	job := uploadJob{uploadView: uploadView{
		uploadRequest: uploadRequest{Kind: "file", Name: filename(name), MIME: "application/octet-stream", Size: size, Targets: []string{target}},
		ID:            id, NextChunk: chunks(size), Status: "staging",
	}, BotSHA256: hex.EncodeToString(hash.Sum(nil)), BotStagedAt: time.Now().UnixMilli()}
	p.mu.Lock()
	defer p.mu.Unlock()
	if err := ctx.Err(); err != nil {
		return err
	}
	if err := p.requireUploadTargets(state, job.Targets); err != nil {
		return botFileError(err)
	}
	saved, err := p.loadUpload(id)
	if err == nil {
		if !botUploadTarget(saved, target) || saved.Name != job.Name || saved.Size != job.Size || saved.BotSHA256 != job.BotSHA256 {
			return fmt.Errorf("%w This attachment ID already names a different file.", ErrBotFileRejected)
		}
		return nil
	}
	if !errors.Is(err, errMissing) {
		return err
	}
	if err := saveJSON(filepath.Join(stageDir, "job.json"), job); err != nil {
		return err
	}
	if err := os.Rename(stageDir, p.uploadDir(id)); err != nil {
		return err
	}
	return syncDir(dir)
}

func botUploadTarget(job uploadJob, target string) bool {
	return job.BotSHA256 != "" && len(job.Targets) == 1 && job.Targets[0] == target
}

// DiscardStagedBotFiles removes unsent files after the caller has established
// that the owning message was never admitted. Started jobs keep their recovery
// state even if the caller no longer has an outbox record for them.
func (s *Service) DiscardStagedBotFiles(expected relayaccount.Session, target string, ids []string) error {
	p, err := s.botProfile(expected)
	if err != nil {
		return err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	if err := p.ctx.Err(); err != nil {
		return err
	}
	var cleanupErr error
	for _, id := range ids {
		job, err := p.loadUpload(id)
		if errors.Is(err, errMissing) {
			continue
		}
		if err == nil && job.Status == "staging" && botUploadTarget(job, target) {
			err = os.RemoveAll(p.uploadDir(job.ID))
		}
		cleanupErr = errors.Join(cleanupErr, err)
	}
	return cleanupErr
}

// botUpload is called with p.mu held.
func (p *profile) botUpload(id, target string) (uploadJob, error) {
	if err := p.ctx.Err(); err != nil {
		return uploadJob{}, err
	}
	job, err := p.loadUpload(id)
	if err != nil {
		return uploadJob{}, botFileError(err)
	}
	if !botUploadTarget(job, target) || job.Status == "committed" && job.BotExpiresAt <= time.Now().UnixMilli() {
		return uploadJob{}, fmt.Errorf("%w Wrong destination or expired attachment.", ErrBotFileRejected)
	}
	if job.BotRejected {
		return uploadJob{}, fmt.Errorf("%w %s", ErrBotFileRejected, job.Error)
	}
	return job, nil
}

// StartBotFile starts or resumes a durably staged upload in the background.
func (s *Service) StartBotFile(expected relayaccount.Session, id, target string) error {
	p, err := s.botProfile(expected)
	if err != nil {
		return err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	job, err := p.botUpload(id, target)
	if err != nil {
		return err
	}
	return p.startUploadJob(&job, false)
}

// BotFileReady reports whether the relay committed the specified upload.
func (s *Service) BotFileReady(expected relayaccount.Session, id, target string) (bool, error) {
	p, err := s.botProfile(expected)
	if err != nil {
		return false, err
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	job, err := p.botUpload(id, target)
	return job.Status == "committed", err
}

// OpenBotFile admits a file from the authenticated sending device to this login
// device only, applying the caller's byte budget before it starts a download.
// A successful call returns a verified file owned by the caller.
func (s *Service) OpenBotFile(ctx context.Context, expected relayaccount.Session, id, sender string, maxBytes int64) (*os.File, string, int64, error) {
	p, err := s.botProfile(expected)
	if err != nil {
		return nil, "", 0, err
	}
	ctx, done := p.botFileContext(ctx)
	defer done()
	if !validID(sender) || sender == p.session.DeviceID {
		return nil, "", 0, fmt.Errorf("%w Invalid sending device.", ErrBotFileRejected)
	}
	item, meta, key, err := p.item(ctx, id)
	if err != nil {
		return nil, "", 0, botFileError(err)
	}
	if item.SenderID != sender || len(item.Targets) != 1 || item.Targets[0] != p.session.DeviceID || meta.Kind != "file" {
		return nil, "", 0, fmt.Errorf("%w Wrong sender, destination or content type.", ErrBotFileRejected)
	}
	if item.Size > maxBytes {
		return nil, "", 0, fmt.Errorf("%w The attachment exceeds the message size limit.", ErrBotFileRejected)
	}
	p.mu.Lock()
	cached := p.cached(item, meta)
	if cached.Rejected {
		p.mu.Unlock()
		return nil, "", 0, fmt.Errorf("%w %s", ErrBotFileRejected, cached.Error)
	}
	if !cached.Complete || item.ReceivedBy[p.session.DeviceID] == 0 {
		p.launchReceive(item, meta, key)
	}
	p.mu.Unlock()
	if !cached.Complete {
		return nil, "", 0, ErrBotFilePending
	}
	file, err := os.Open(filepath.Join(p.inboxDir(id), "content"))
	if err != nil {
		return nil, "", 0, err
	}
	if err = verifyContent(ctx, file, item.Size, meta.SHA256); err == nil {
		_, err = file.Seek(0, io.SeekStart)
	}
	if err != nil {
		_ = file.Close()
		return nil, "", 0, botFileError(err)
	}
	return file, filename(meta.Name), item.Size, nil
}
