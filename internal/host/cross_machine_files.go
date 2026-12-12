package host

//lint:file-ignore ST1005 errors are sentences shown to the Bot

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"syscall"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/transfers"
	"github.com/renjiegod/godbot/internal/turns"
)

const (
	maxRemoteFiles     = 8
	maxRemoteFileBytes = 256 << 20
)

var (
	errRemoteFileAccount = errors.New("Bot attachments require compatible workbenches signed into the same relay account.")
	errRemoteFileRefs    = errors.New("These attachments do not belong to this remote Bot message.")
	errRemoteFileSize    = errors.New("A Bot message supports up to 8 files and 256 MiB total.")
)

func remoteFileID(messageID, direction, sender, target string, index int) string {
	key := strings.Join([]string{"godbot-bot-file-v1", messageID, direction, sender, target, strconv.Itoa(index)}, "\x00")
	digest := sha256.Sum256([]byte(key))
	var id uuid.UUID
	copy(id[:], digest[:])
	// The relay accepts canonical version 4 IDs. The namespaced digest keeps
	// the same per-file ID after a retry, without depending on a filename.
	id[6] = id[6]&0x0f | 0x40
	id[8] = id[8]&0x3f | 0x80
	return id.String()
}

func (r *Runtime) remoteFilePeer(peer string) (relayaccount.Session, string, error) {
	if r.fileTransfers != nil {
		current := r.relayAccount.Session()
		device, ok := strings.CutPrefix(peer, "account:"+current.Realm()+":")
		if id, err := uuid.Parse(device); current.Token != "" && ok && err == nil && id.String() == device && device != current.DeviceID {
			return current, device, nil
		}
	}
	return relayaccount.Session{}, "", errRemoteFileAccount
}

func (r *Runtime) fileAccountCurrent(expected relayaccount.Session) bool {
	return r.fileTransfers != nil && expected.Token != "" && r.relayAccount.Session().Token == expected.Token
}

func remoteFileFault(err error) error {
	switch {
	case errors.Is(err, transfers.ErrBotFilePending):
		return &link.CallError{Code: "BOT_FILES_PENDING", Message: "Bot attachments are still transferring."}
	case errors.Is(err, errRemoteFileAccount), errors.Is(err, errRemoteFileRefs),
		errors.Is(err, errRemoteFileSize), errors.Is(err, transfers.ErrBotFileRejected):
		return &link.CallError{Code: "BOT_FILES_REJECTED", Message: err.Error()}
	default:
		return &link.CallError{Code: "HOST_ERROR", Message: "The workbench could not process the Bot attachments."}
	}
}

func (r *Runtime) receiveRemoteBot(ctx context.Context, peer, action string, req turns.RemoteBotRequest, native bool) (turns.RemoteBotReceipt, error) {
	if action == "deliver" {
		if len(req.AttachmentIDs) != 0 || req.AcceptsReplyFiles {
			return turns.RemoteBotReceipt{}, remoteFileFault(errRemoteFileRefs)
		}
		return r.engine.ReceiveRemoteBot(ctx, peer, req)
	}
	current, sender, err := r.remoteFilePeer(peer)
	if err != nil {
		return turns.RemoteBotReceipt{}, remoteFileFault(err)
	}
	if receipt, known, err := r.engine.KnownRemoteBotRequest(peer, req); known || err != nil {
		return receipt, err
	}
	if !native {
		return turns.RemoteBotReceipt{}, remoteFileFault(errRemoteFileAccount)
	}
	files, err := r.importRemoteBotFiles(ctx, current, sender, req.ID, "request", req.AttachmentIDs)
	if err != nil {
		return turns.RemoteBotReceipt{}, remoteFileFault(err)
	}
	if !r.fileAccountCurrent(current) {
		return turns.RemoteBotReceipt{}, remoteFileFault(errRemoteFileAccount)
	}
	return r.engine.ReceiveRemoteBotFiles(ctx, peer, req, files)
}

func (r *Runtime) importRemoteBotFiles(ctx context.Context, current relayaccount.Session, sender, messageID, direction string, ids []string) ([]session.FileRef, error) {
	if len(ids) > maxRemoteFiles {
		return nil, errRemoteFileSize
	}
	var files []session.FileRef
	var total int64
	for i, id := range ids {
		if id != remoteFileID(messageID, direction, sender, current.DeviceID, i) {
			return nil, errRemoteFileRefs
		}
	}
	for _, id := range ids {
		f, name, size, err := r.fileTransfers.OpenBotFile(ctx, current, id, sender, maxRemoteFileBytes-total)
		if err != nil {
			return nil, err
		}
		if size < 0 || size > maxRemoteFileBytes-total {
			f.Close()
			return nil, errRemoteFileSize
		}
		total += size
		ref, err := r.files.SaveFileStream(ctx, f, name, size)
		f.Close()
		if err != nil {
			return nil, err
		}
		files = append(files, ref)
	}
	return files, nil
}

type botWorkspaceFile struct {
	file *os.File
	name string
	size int64
}

func (r *Runtime) stageRemoteBotFiles(ctx context.Context, current relayaccount.Session, target, sessionID, messageID, direction string, paths []string) ([]string, error) {
	if len(paths) == 0 || len(paths) > maxRemoteFiles {
		return nil, errRemoteFileSize
	}
	if !r.fileAccountCurrent(current) {
		return nil, errRemoteFileAccount
	}
	cwd := r.cwdFor(sessionID)
	root, err := os.OpenRoot(cwd)
	if err != nil {
		return nil, errors.New("Could not open this Bot's workspace.")
	}
	defer root.Close()
	files := make([]botWorkspaceFile, 0, len(paths))
	defer func() {
		for _, f := range files {
			f.file.Close()
		}
	}()
	var total int64
	for i, path := range paths {
		if filepath.IsAbs(path) {
			path, err = filepath.Rel(cwd, path)
		}
		if err != nil || !filepath.IsLocal(path) {
			return nil, fmt.Errorf("Attachment %d must be inside this Bot's workspace.", i+1)
		}
		f, err := root.OpenFile(path, os.O_RDONLY|syscall.O_NONBLOCK, 0)
		if err != nil {
			return nil, fmt.Errorf("Could not open attachment %d in this Bot's workspace.", i+1)
		}
		info, err := f.Stat()
		if err != nil || !info.Mode().IsRegular() {
			f.Close()
			return nil, fmt.Errorf("Attachment %d must be a regular workspace file.", i+1)
		}
		if info.Size() < 0 || info.Size() > maxRemoteFileBytes-total {
			f.Close()
			return nil, errRemoteFileSize
		}
		total += info.Size()
		files = append(files, botWorkspaceFile{file: f, name: filepath.Base(path), size: info.Size()})
	}
	ids := make([]string, 0, len(files))
	for i, file := range files {
		id := remoteFileID(messageID, direction, current.DeviceID, target, i)
		if err := r.fileTransfers.StageBotFile(ctx, current, id, target, file.name, file.size, file.file); err != nil {
			if direction == "request" {
				r.discardRemoteFiles(current, target, ids)
			}
			return nil, fmt.Errorf("Could not stage attachment %d. Check the file and relay account and try again.", i+1)
		}
		ids = append(ids, id)
	}
	return ids, nil
}

func (r *Runtime) discardRemoteFiles(current relayaccount.Session, target string, ids []string) {
	if len(ids) > 0 && r.fileTransfers.DiscardStagedBotFiles(current, target, ids) != nil {
		r.warn("godbot: could not discard unstarted Bot attachments")
	}
}

func (r *Runtime) startRemoteUploads(current relayaccount.Session, target string, ids []string) error {
	for _, id := range ids {
		if err := r.fileTransfers.StartBotFile(current, id, target); err != nil {
			return err
		}
	}
	for _, id := range ids {
		ready, err := r.fileTransfers.BotFileReady(current, id, target)
		if err != nil {
			return err
		}
		if !ready {
			return transfers.ErrBotFilePending
		}
	}
	return nil
}

func (r *Runtime) prepareRemoteBotReceipt(peer, action string, reply turns.RemoteBotReceipt) error {
	if len(reply.AttachmentIDs) == 0 {
		return nil
	}
	if action != "deliver-files" && action != "status-files" {
		return errRemoteFileAccount
	}
	current, recipient, err := r.remoteFilePeer(peer)
	if err != nil {
		return err
	}
	return r.startRemoteUploads(current, recipient, reply.AttachmentIDs)
}

func (r *Runtime) attachBotReply(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args struct {
		Attachments []string `json:"attachments"`
	}
	if err := json.Unmarshal(call.Arguments, &args); err != nil {
		return botMessageError(errRemoteFileRefs)
	}
	peer, id, err := r.engine.RemoteBotReplyTarget(call.SessionID, call.Turn)
	if err != nil {
		return botMessageError(err)
	}
	current, target, err := r.remoteFilePeer(peer)
	if err != nil {
		return botMessageError(err)
	}
	ids, err := r.stageRemoteBotFiles(ctx, current, target, call.SessionID, id, "reply", args.Attachments)
	if err != nil {
		return botMessageError(err)
	}
	if err := r.engine.SetRemoteBotReplyAttachments(call.SessionID, call.Turn, id, ids); err != nil {
		return botMessageError(err)
	}
	return agent.TextResult("Files staged. Finish your reply to return them to the requesting Bot."), nil
}
