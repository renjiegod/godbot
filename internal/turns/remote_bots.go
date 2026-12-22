package turns

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"slices"
	"strings"
	"unicode"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/session"
)

// RemoteBotRequest carries an authenticated workbench's bot message. The
// authenticated peer is supplied by the transport and is never a wire field.
type RemoteBotRequest struct {
	ID                string   `json:"id"`
	BotID             string   `json:"botId"`
	FromBotID         string   `json:"fromBotId"`
	FromName          string   `json:"fromName"`
	FromMachine       string   `json:"fromMachine"`
	Message           string   `json:"message"`
	Title             string   `json:"title"`
	Thread            string   `json:"thread"`
	Conversation      string   `json:"conversation"`
	NewConversation   bool     `json:"newConversation"`
	ReplyToUser       bool     `json:"replyToUser"`
	AttachmentIDs     []string `json:"attachmentIds,omitempty"`
	AcceptsReplyFiles bool     `json:"acceptsReplyFiles,omitempty"`
}

type RemoteBotReceipt struct {
	ID            string   `json:"id"`
	State         string   `json:"state"`
	BotName       string   `json:"botName"`
	Conversation  string   `json:"conversation"`
	Reply         string   `json:"reply,omitempty"`
	AttachmentIDs []string `json:"attachmentIds,omitempty"`
}

// remoteInbox stays on the durable inbox row. Retrying reads that same row,
// including the terminal reply, without reading another bot's transcript.
type remoteInbox struct {
	ID                string   `json:"id"`
	Peer              string   `json:"peer,omitempty"`
	FromBotID         string   `json:"fromBotId"`
	Thread            string   `json:"thread,omitempty"`
	ReplyConversation string   `json:"replyConversation,omitempty"`
	Fingerprint       string   `json:"fingerprint"`
	Reply             string   `json:"reply,omitempty"`
	Late              bool     `json:"late,omitempty"`
	AcceptsReplyFiles bool     `json:"acceptsReplyFiles,omitempty"`
	ReplyAttachments  []string `json:"replyAttachments,omitempty"`
}

func remoteDigest(value any) string {
	data, _ := json.Marshal(value)
	digest := sha256.Sum256(data)
	return hex.EncodeToString(digest[:])
}

func remoteExchange(peer, id string) string {
	return "remote-in/" + remoteDigest([]string{peer, id})
}

func remoteLabel(text string) string {
	return headOf(strings.TrimSpace(strings.Map(func(r rune) rune {
		if unicode.IsControl(r) || r == '[' || r == ']' {
			return ' '
		}
		return r
	}, text)), 160)
}

func remoteOrigin(actor string) *Origin {
	return &Origin{Kind: "handoff", Actor: actor, DelegatedBy: actor, RootKind: "handoff", Unattended: true, RemoteBot: true}
}

// ErrRemoteBotUnavailable does not reveal which enrollment owns a delivery.
var ErrRemoteBotUnavailable = errors.New("the remote bot or message is unavailable")

func (e *Engine) remoteReceipt(row *InboxRow) (RemoteBotReceipt, error) {
	bot, ok := e.botOf(row.Args.To)
	if !ok || bot.Private {
		return RemoteBotReceipt{}, ErrRemoteBotUnavailable
	}
	// A previous required save may have failed after the model finished. Only
	// return a terminal result that the host can also serve after restarting.
	if err := e.save(true); err != nil {
		return RemoteBotReceipt{}, err
	}
	receipt := RemoteBotReceipt{ID: row.Remote.ID, State: row.State, BotName: bot.Name, Conversation: row.Conversation}
	if row.State == RowReplied && row.Args.Audience != "user" {
		receipt.Reply = row.Remote.Reply
		receipt.AttachmentIDs = slices.Clone(row.Remote.ReplyAttachments)
	}
	return receipt, nil
}

func (e *Engine) RemoteBotStatus(peer, id string) (RemoteBotReceipt, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	row := e.inbox.rows[remoteExchange(peer, id)]
	if peer == "" || id == "" || row == nil || row.Remote == nil || row.Remote.Peer != peer || row.Args.Role != "request" {
		return RemoteBotReceipt{}, ErrRemoteBotUnavailable
	}
	return e.remoteReceipt(row)
}

// KnownRemoteBotRequest checks a replay before the host tries to fetch its files.
func (e *Engine) KnownRemoteBotRequest(peer string, req RemoteBotRequest) (RemoteBotReceipt, bool, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	if _, err := e.validateRemoteBotRequest(peer, req); err != nil {
		return RemoteBotReceipt{}, false, err
	}
	return e.knownRemoteBotRequest(peer, remoteExchange(peer, req.ID), remoteDigest(req))
}

func (e *Engine) validateRemoteBotRequest(peer string, req RemoteBotRequest) (Bot, error) {
	if !e.inboxOn() || !e.inboxWritable() {
		return Bot{}, ErrInboxReadOnly
	}
	if peer == "" || req.ID == "" || req.BotID == "" || req.FromBotID == "" ||
		strings.TrimSpace(req.Message) == "" || req.Thread == "" || req.NewConversation && req.Conversation != "" {
		return Bot{}, ErrRefused{Text: "invalid cross-machine bot request"}
	}
	bot, ok := e.botOf(req.BotID)
	if !ok || bot.Private {
		return Bot{}, ErrRemoteBotUnavailable
	}
	return bot, nil
}

func (e *Engine) knownRemoteBotRequest(peer, id, digest string) (RemoteBotReceipt, bool, error) {
	row := e.inbox.rows[id]
	if row == nil {
		return RemoteBotReceipt{}, false, nil
	}
	if row.Remote == nil || row.Args.Role != "request" || row.Remote.Peer != peer || row.Remote.Fingerprint != digest {
		return RemoteBotReceipt{}, true, ErrRefused{Text: "this cross-machine message ID already names a different request"}
	}
	receipt, err := e.remoteReceipt(row)
	return receipt, true, err
}

func (e *Engine) ReceiveRemoteBot(ctx context.Context, peer string, req RemoteBotRequest) (RemoteBotReceipt, error) {
	return e.ReceiveRemoteBotFiles(ctx, peer, req, nil)
}

// ReceiveRemoteBotFiles admits a request after its authenticated transfer
// references have been imported as local session attachments by the host.
func (e *Engine) ReceiveRemoteBotFiles(ctx context.Context, peer string, req RemoteBotRequest, files []session.FileRef) (RemoteBotReceipt, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	if err := ctx.Err(); err != nil {
		return RemoteBotReceipt{}, err
	}
	bot, err := e.validateRemoteBotRequest(peer, req)
	if err != nil {
		return RemoteBotReceipt{}, err
	}
	id := remoteExchange(peer, req.ID)
	digest := remoteDigest(req)
	if receipt, found, err := e.knownRemoteBotRequest(peer, id, digest); found {
		return receipt, err
	}
	if len(files) != len(req.AttachmentIDs) {
		return RemoteBotReceipt{}, ErrRefused{Text: "cross-machine bot attachments are incomplete"}
	}
	label := remoteLabel(req.FromName)
	if label == "" {
		label = "Remote bot"
	}
	if machine := remoteLabel(req.FromMachine); machine != "" {
		label += " (" + machine + ")"
	}
	body, ok := e.attachLong(req.Message, "Remote bot message.txt")
	if !ok {
		return RemoteBotReceipt{}, errors.New("the message exceeds this host's inline and attachment capacity")
	}
	part, created, err := e.remotePart(ctx, peer, req, id)
	if err != nil {
		return RemoteBotReceipt{}, err
	}
	if part == "" || e.conversationHead(bot.ID, part) == "" {
		return RemoteBotReceipt{}, errors.New("the remote conversation could not be opened")
	}
	actor := "remote-bot/" + remoteDigest([]string{peer, req.FromBotID})
	delivery := Delivery{From: actor, FromName: label, To: bot.ID, SessionID: part, Text: body.Text, Files: appendRemoteFiles(body.Files, files), Length: body.Length,
		Title: remoteLabel(req.Title), Role: "request", ExchangeID: id, Initiator: remoteOrigin(actor), OpensConversation: created}
	opt := EnqueueOptions{remote: &remoteInbox{ID: req.ID, Peer: peer, FromBotID: req.FromBotID, Thread: req.Thread, Fingerprint: digest, AcceptsReplyFiles: req.AcceptsReplyFiles}}
	if body.Length != 0 {
		opt.FullText = req.Message
	}
	if req.ReplyToUser {
		delivery.Audience = "user"
	} else {
		opt.OpenWork = &Work{From: actor, To: bot.ID}
	}
	e.inboxBoot()
	row, err := e.enqueue(delivery, opt)
	if err != nil {
		return RemoteBotReceipt{}, err
	}
	return e.remoteReceipt(row)
}

func appendRemoteFiles(blockFiles []json.RawMessage, files []session.FileRef) []json.RawMessage {
	for _, file := range files {
		blockFiles = append(blockFiles, mustJSON(file))
	}
	return blockFiles
}

// RemoteBotReplyTarget gives the authenticated peer for the current inbound
// request. A local child turn or an old turn in the same conversation cannot
// use that request as a file destination.
func (e *Engine) RemoteBotReplyTarget(sessionID string, turn int64) (peer, requestID string, err error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	row, err := e.remoteBotReplyRow(sessionID, turn)
	if err != nil {
		return "", "", err
	}
	return row.Remote.Peer, row.Remote.ID, nil
}

func (e *Engine) remoteBotReplyRow(sessionID string, turn int64) (*InboxRow, error) {
	entry := e.live[sessionID]
	origin := e.origin.current(sessionID)
	if entry == nil || !entry.hasTurn || entry.turn != turn || entry.switched || entry.info == nil ||
		entry.info.Role != "request" || !origin.RemoteBot || origin.ReadOnly {
		return nil, ErrRefused{Text: "reply files require an active remote bot request"}
	}
	row := e.inbox.rows[entry.info.ExchangeID]
	if row == nil || row.Remote == nil || row.Remote.Peer == "" || row.Args.Role != "request" ||
		!e.currentRow(row) || !e.rowActive(row, sessionID, turn) || row.State != RowAccepted ||
		row.Args.To != e.selfOf(sessionID) {
		return nil, ErrRefused{Text: "reply files require an active remote bot request"}
	}
	if row.Args.Audience == "user" || !row.Remote.AcceptsReplyFiles {
		return nil, ErrRefused{Text: "the sender of this request cannot receive reply files"}
	}
	return row, nil
}

// SetRemoteBotReplyAttachments records the selected transfer IDs under the
// request before its reply can be returned. A repeated call with the same
// selection is harmless.
func (e *Engine) SetRemoteBotReplyAttachments(sessionID string, turn int64, requestID string, ids []string) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	row, err := e.remoteBotReplyRow(sessionID, turn)
	if err != nil {
		return err
	}
	if row.Remote.ID != requestID || len(ids) == 0 {
		return ErrRefused{Text: "reply files do not belong to this remote bot request"}
	}
	if len(row.Remote.ReplyAttachments) != 0 {
		if slices.Equal(row.Remote.ReplyAttachments, ids) {
			return e.save(true)
		}
		return ErrRefused{Text: "files are already attached to this remote bot reply"}
	}
	row.Remote.ReplyAttachments = slices.Clone(ids)
	e.touch(FieldInbox, row.ID)
	if err := e.save(true); err != nil {
		row.Remote.ReplyAttachments = nil
		return err
	}
	return nil
}

func (e *Engine) remotePart(ctx context.Context, peer string, req RemoteBotRequest, id string) (string, bool, error) {
	if !req.NewConversation {
		named := ""
		if req.Conversation != "" {
			named = e.keyOf(req.BotID, req.Conversation)
		}
		for i := len(e.inbox.order) - 1; i >= 0; i-- {
			row := e.inbox.rows[e.inbox.order[i]]
			if row.Remote == nil || row.Remote.Peer != peer || row.Remote.FromBotID != req.FromBotID || row.Args.To != req.BotID || row.Args.Role != "request" {
				continue
			}
			if named != "" && row.Conversation != named || named == "" && row.Remote.Thread != req.Thread {
				continue
			}
			part, err := e.openConversation(ctx, req.BotID, row.Conversation)
			if err != nil {
				return "", false, err
			}
			if part != "" {
				return part, false, nil
			}
		}
		if named != "" {
			return "", false, ErrRefused{Text: "that conversation does not belong to this remote sender and bot"}
		}
	}
	title := remoteLabel(req.Title)
	if title == "" {
		title = "Message from " + remoteLabel(req.FromName)
	}
	return e.ensureInboxConversation(ctx, req.BotID, id, title)
}

// Reuse a stable part on retry even when a crash or a rejected admission
// separated part creation from the inbox transaction.
func (e *Engine) ensureInboxConversation(ctx context.Context, botID, id, title string) (string, bool, error) {
	if creator, ok := e.cfg.Team.(interface {
		EnsureRemoteConversation(context.Context, string, string, string) (string, error)
	}); ok {
		// If the host stops after it created the part but before it admitted
		// the inbox row, the next delivery reuses this exact same part.
		partID := "session-" + uuid.NewHash(sha256.New(), uuid.NameSpaceOID, []byte(id), 8).String()
		part, err := creator.EnsureRemoteConversation(ctx, botID, partID, title)
		return part, true, err
	}
	if conv, ok := e.cfg.Team.(Conversations); ok {
		part, err := conv.NewBackgroundConversation(ctx, botID, title)
		return part, true, err
	}
	return "", false, ErrRefused{Text: "background bot conversations are unavailable"}
}

func (e *Engine) OpenRemoteBotWork(id, senderBotID, senderSessionID, target string) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	if !e.inboxOn() || !e.inboxWritable() {
		return ErrInboxReadOnly
	}
	if id == "" || target == "" || e.conversationHead(senderBotID, senderSessionID) == "" {
		return errors.New("the sending bot conversation is unavailable")
	}
	if w := e.works[id]; w != nil {
		if w.From != senderBotID || w.To != target || w.FromPart != senderSessionID {
			return errors.New("the work ID belongs to another request")
		}
		return e.save(true)
	}
	if row := e.inbox.rows["remote-reply/"+id]; row != nil {
		if row.Args.To != senderBotID || row.Args.From != target || row.Remote == nil || row.Remote.Thread != senderSessionID {
			return errors.New("the work ID belongs to another reply")
		}
		return e.save(true)
	}
	if e.abandoned[id] != nil {
		return nil
	}
	work := Work{From: senderBotID, To: target, FromPart: senderSessionID}
	if parents := e.worksOf(senderSessionID); len(parents) != 0 {
		work.Parent = parents[0]
	}
	if err := e.watchOpening(id, work); err != nil {
		return err
	}
	e.openWork(id, work)
	if err := e.save(true); err != nil {
		if observer, ok := e.hooks.(WorkObserver); ok {
			observer.WorkDropped(id)
		}
		delete(e.works, id)
		if parent := e.works[work.Parent]; parent != nil {
			parent.Open = slices.DeleteFunc(parent.Open, func(child string) bool { return child == id })
		}
		return err
	}
	return nil
}

func (e *Engine) DropRemoteBotWork(id string) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	e.dropWork(id)
	return e.save(true)
}

// ActiveRemoteBotReply identifies the original outbox work of the reply this
// turn is processing. The host uses that work to look up its delivery scope.
func (e *Engine) ActiveRemoteBotReply(sessionID string, turn int64) (work, target string) {
	e.mu.Lock()
	defer e.mu.Unlock()
	entry := e.live[sessionID]
	origin := e.origin.current(sessionID)
	if entry == nil || !entry.hasTurn || entry.turn != turn || entry.switched || entry.info == nil ||
		!entry.info.relay() || entry.info.Role != "reply" || !origin.RemoteBot || origin.ReadOnly {
		return "", ""
	}
	row := e.inbox.rows[entry.info.ExchangeID]
	if !e.currentRow(row) || row.Remote == nil || row.Remote.Peer != "" || row.Args.Role != "reply" ||
		row.Remote.Late || row.Done || row.State != RowAccepted || !e.rowActive(row, sessionID, turn) ||
		row.Args.To != e.selfOf(sessionID) || row.Args.ReplyTo != row.Remote.ID {
		return "", ""
	}
	return row.Args.ReplyTo, row.Args.From
}

// RemoteBotReply is only called for a locally recorded outbox entry. Admission
// of the reply and release of any parent wait are a single durable state change.
func (e *Engine) RemoteBotReply(ctx context.Context, id, senderBotID, senderSessionID, remoteTarget, remoteName, text string) error {
	return e.RemoteBotReplyFiles(ctx, id, senderBotID, senderSessionID, remoteTarget, remoteName, "", text, nil)
}

// RemoteBotReplyFiles admits the terminal result with any imported files.
func (e *Engine) RemoteBotReplyFiles(ctx context.Context, id, senderBotID, senderSessionID, remoteTarget, remoteName, remoteConversation, text string, files []session.FileRef) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	if err := ctx.Err(); err != nil {
		return err
	}
	if !e.inboxOn() || !e.inboxWritable() {
		return ErrInboxReadOnly
	}
	if id == "" || senderBotID == "" || senderSessionID == "" || remoteTarget == "" || strings.TrimSpace(text) == "" {
		return errors.New("invalid cross-machine reply")
	}
	replyID := "remote-reply/" + id
	fields := []string{id, senderBotID, senderSessionID, remoteTarget, text}
	digest := remoteDigest(fields)
	if len(files) != 0 {
		digest = remoteDigest([]any{fields, files})
	}
	if row := e.inbox.rows[replyID]; row != nil {
		if row.Remote == nil || row.Remote.Fingerprint != digest {
			return errors.New("this message already has a different reply")
		}
		if err := e.save(true); err != nil {
			return err
		}
		delete(e.inbox.admitting, replyID)
		e.inboxNow()
		return nil
	}
	if w := e.works[id]; w != nil && (w.From != senderBotID || w.FromPart != senderSessionID || w.To != remoteTarget) {
		return errors.New("the reply belongs to another request")
	}
	if e.conversationHead(senderBotID, senderSessionID) == "" {
		return errors.New("the original bot conversation is unavailable")
	}
	head, err := e.openConversation(ctx, senderBotID, senderSessionID)
	if err != nil {
		return err
	}
	if head == "" {
		return errors.New("the original bot conversation is unavailable")
	}
	name := remoteLabel(remoteName)
	if name == "" {
		name = "Remote bot"
	}
	body, ok := e.attachLong(text, "Remote bot reply.txt")
	if !ok {
		return errors.New("the reply exceeds this host's inline and attachment capacity")
	}
	args := Delivery{From: remoteTarget, FromName: name, To: senderBotID, SessionID: head, Role: "reply", ReplyTo: id,
		ExchangeID: replyID, Text: body.Text, Files: appendRemoteFiles(body.Files, files), Length: body.Length, Initiator: remoteOrigin(remoteTarget)}
	late := false
	if work := e.works[id]; work != nil {
		args.Work = work.Parent
	} else if e.abandoned[id] != nil {
		args.Text = LateAnswer + args.Text
		late = true
		delete(e.abandoned, id)
		e.touch(FieldAbandoned, id)
	}
	row := e.makeRow(args)
	row.Remote = &remoteInbox{ID: id, FromBotID: remoteTarget, Thread: senderSessionID, ReplyConversation: remoteConversation, Fingerprint: digest, Late: late}
	e.inbox.admitting[replyID] = true
	e.inbox.put(row)
	e.touch(FieldInbox, replyID)
	e.closeWork(id, name, text)
	if err := e.save(true); err != nil {
		return err
	}
	delete(e.inbox.admitting, replyID)
	e.inboxNow()
	return nil
}
