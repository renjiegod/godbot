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
)

// RemoteBotRequest carries an authenticated workbench's bot message. The
// authenticated peer is supplied by the transport and is never a wire field.
type RemoteBotRequest struct {
	ID              string `json:"id"`
	BotID           string `json:"botId"`
	FromBotID       string `json:"fromBotId"`
	FromName        string `json:"fromName"`
	FromMachine     string `json:"fromMachine"`
	Message         string `json:"message"`
	Title           string `json:"title"`
	Thread          string `json:"thread"`
	Conversation    string `json:"conversation"`
	NewConversation bool   `json:"newConversation"`
	ReplyToUser     bool   `json:"replyToUser"`
}

type RemoteBotReceipt struct {
	ID           string `json:"id"`
	State        string `json:"state"`
	BotName      string `json:"botName"`
	Conversation string `json:"conversation"`
	Reply        string `json:"reply,omitempty"`
}

// remoteInbox stays on the durable inbox row. Retrying reads that same row,
// including the terminal reply, without reading another bot's transcript.
type remoteInbox struct {
	ID          string `json:"id"`
	Peer        string `json:"peer,omitempty"`
	FromBotID   string `json:"fromBotId"`
	Thread      string `json:"thread,omitempty"`
	Fingerprint string `json:"fingerprint"`
	Reply       string `json:"reply,omitempty"`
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

func (e *Engine) ReceiveRemoteBot(ctx context.Context, peer string, req RemoteBotRequest) (RemoteBotReceipt, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	if err := ctx.Err(); err != nil {
		return RemoteBotReceipt{}, err
	}
	if !e.inboxOn() || !e.inboxWritable() {
		return RemoteBotReceipt{}, ErrInboxReadOnly
	}
	if peer == "" || req.ID == "" || req.BotID == "" || req.FromBotID == "" ||
		strings.TrimSpace(req.Message) == "" || req.Thread == "" || req.NewConversation && req.Conversation != "" {
		return RemoteBotReceipt{}, ErrRefused{Text: "invalid cross-machine bot request"}
	}
	bot, ok := e.botOf(req.BotID)
	if !ok || bot.Private {
		return RemoteBotReceipt{}, ErrRemoteBotUnavailable
	}
	id := remoteExchange(peer, req.ID)
	digest := remoteDigest(req)
	if row := e.inbox.rows[id]; row != nil {
		if row.Remote == nil || row.Remote.Peer != peer || row.Remote.Fingerprint != digest {
			return RemoteBotReceipt{}, ErrRefused{Text: "this cross-machine message ID already names a different request"}
		}
		return e.remoteReceipt(row)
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
	delivery := Delivery{From: actor, FromName: label, To: bot.ID, SessionID: part, Text: body.Text, Files: body.Files, Length: body.Length,
		Title: remoteLabel(req.Title), Role: "request", ExchangeID: id, Initiator: remoteOrigin(actor), OpensConversation: created}
	opt := EnqueueOptions{remote: &remoteInbox{ID: req.ID, Peer: peer, FromBotID: req.FromBotID, Thread: req.Thread, Fingerprint: digest}}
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
	if creator, ok := e.cfg.Team.(interface {
		EnsureRemoteConversation(context.Context, string, string, string) (string, error)
	}); ok {
		// If the host stops after it created the part but before it admitted
		// the inbox row, the next delivery reuses this exact same part.
		partID := "session-" + uuid.NewHash(sha256.New(), uuid.NameSpaceOID, []byte(id), 8).String()
		part, err := creator.EnsureRemoteConversation(ctx, req.BotID, partID, title)
		return part, true, err
	}
	if conv, ok := e.cfg.Team.(Conversations); ok {
		part, err := conv.NewBackgroundConversation(ctx, req.BotID, title)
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

// RemoteBotReply is only called for a locally recorded outbox entry. Admission
// of the reply and release of any parent wait are a single durable state change.
func (e *Engine) RemoteBotReply(ctx context.Context, id, senderBotID, senderSessionID, remoteTarget, remoteName, text string) error {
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
	digest := remoteDigest([]string{id, senderBotID, senderSessionID, remoteTarget, text})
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
		ExchangeID: replyID, Text: body.Text, Files: body.Files, Length: body.Length, Initiator: remoteOrigin(remoteTarget)}
	if work := e.works[id]; work != nil {
		args.Work = work.Parent
	} else if e.abandoned[id] != nil {
		args.Text = LateAnswer + args.Text
		delete(e.abandoned, id)
		e.touch(FieldAbandoned, id)
	}
	row := e.makeRow(args)
	row.Remote = &remoteInbox{ID: id, FromBotID: remoteTarget, Thread: senderSessionID, Fingerprint: digest}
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
