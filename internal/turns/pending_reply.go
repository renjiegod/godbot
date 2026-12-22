package turns

import (
	"context"
	"slices"
	"strings"
)

// A reply target names an existing local inbox row. It is never a workbench
// address, an authorization grant or a request to start another conversation.
const pendingReplyPrefix = "godbot://reply/"

// Bind the address to the exact attempt without exposing the owner UI's
// attempt token. A stale address cannot answer a later retry of the same ID.
func (row *InboxRow) replyTarget() string {
	return pendingReplyPrefix + row.ID + "?attempt=" + remoteDigest(row.Attempt.Token)[:16]
}

func (e *Engine) remoteReplyScope(sessionID string, row *InboxRow) bool {
	if !e.currentRow(row) || row.Remote == nil || row.Remote.Peer == "" || row.Args.Role != "request" ||
		row.Args.Audience == "user" || row.Args.senderConversation(row.Remote) == "" ||
		row.ID != remoteExchange(row.Remote.Peer, row.Remote.ID) {
		return false
	}
	bot, err := e.sessionCaller(sessionID)
	if err != nil || bot != row.Args.To || e.keyOf(bot, sessionID) != row.Conversation ||
		e.conversationHead(bot, sessionID) != sessionID || e.hooks.Switching(bot) ||
		!e.canRouteBetween(bot, sessionID, row.Args.SessionID) {
		return false
	}
	b, ok := e.botOf(bot)
	return ok && !b.Private
}

// Do not take over a queued retry, a live native delivery, an already
// accepted request, a restart continuation or work waiting for children.
func (e *Engine) canReplyToBlockedRemote(sessionID string, row *InboxRow) bool {
	if !e.unconfirmedHead(row) || row.Resume != nil || row.Attempt.Turn == nil || row.Attempt.Token == "" ||
		row.Attempt.SessionID != row.Args.SessionID || row.Attempt.Legacy ||
		row.Attempt.Steered || len(row.Attempt.Native) != 0 || !e.remoteReplyScope(sessionID, row) {
		return false
	}
	work := e.works[row.ID]
	return work != nil && work.To == row.Args.To && work.From == row.Args.From && work.Parent == "" &&
		len(work.Open) == 0 && len(work.Results) == 0 && len(row.Remote.ReplyAttachments) == 0
}

// HasBlockedRemoteReply distinguishes a reverse send to the verified sender
// from a reply. A same-named Bot on another account or device is unrelated.
func (e *Engine) HasBlockedRemoteReply(sessionID, peer, botID, conversation string) bool {
	e.mu.Lock()
	defer e.mu.Unlock()
	for _, row := range e.inbox.rows {
		if row.Remote != nil && row.Remote.Peer == peer && row.Remote.FromBotID == botID &&
			(conversation == "" || conversation == row.Remote.Thread) && e.canReplyToBlockedRemote(sessionID, row) {
			return true
		}
	}
	return false
}

func (e *Engine) replyToBlockedRemote(ctx context.Context, sessionID string, turn int64, args MessageBotArgs) (string, error) {
	entry := e.live[sessionID]
	origin := e.origin.current(sessionID)
	if entry == nil || !entry.hasTurn || turn <= 0 || entry.turn != turn || entry.info != nil || entry.routeInput == nil ||
		entry.switched || entry.carried || entry.routeMixed || entry.transferred != nil || len(entry.joined)+len(entry.later) != 0 ||
		len(e.inboxSteered(sessionID, turn, false)) > 0 || origin.Kind != "person" ||
		origin.Unattended || origin.ReadOnly || origin.RemoteBot || origin.DelegatedBy != "" {
		return "", refuse("Answer a blocked request from a user turn in its original receiving conversation.")
	}
	input := sourceOf(*entry.routeInput)
	target := strings.TrimSpace(args.To)
	id, _, _ := strings.Cut(strings.TrimPrefix(target, pendingReplyPrefix), "?attempt=")
	row := e.inbox.rows[id]
	if input.Kind != KindUser || !input.OwnerInput || input.ChatSteer || !e.remoteReplyScope(sessionID, row) || row.Attempt == nil || target != row.replyTarget() {
		return "", refuse("This reply target is unavailable in this conversation.")
	}
	conversation := row.Args.senderConversation(row.Remote)
	text := strings.TrimSpace(args.Message)
	if text == "" || utf16Len(text) > MessageInlineMax || args.NewConversation || args.ReplyTo != "" && args.ReplyTo != "me" ||
		args.Conversation != "" && args.Conversation != conversation || len(args.Attachments) != 0 ||
		args.WorkItemID != "" || args.WorkIntent != "" || args.Acceptance != "" || args.RequestID != "" {
		return "", refuse("Use the exact replyTarget as to and a text message only. The original request already identifies the reply and its destination.")
	}
	receipt := "Reply recorded for the sender's original conversation " + conversation + ". The sender retrieves it through the original request. Do not send again."
	if row.State == RowReplied && row.Resolution != nil && row.Resolution.Action == "reply" && row.Remote.Reply == text {
		return receipt, nil
	}
	if !e.canReplyToBlockedRemote(sessionID, row) {
		return "", refuse("This request no longer accepts a reply. Check list_pending_tasks.")
	}
	// A missing receipt by itself is not a failed turn. Confirm the exact
	// attempt ended with an error before closing it with an explicit answer.
	events, err := e.readHistory(ctx, row.Attempt.SessionID)
	if err != nil {
		return "", err
	}
	failed := turnOf(events, id)
	if failed == nil || failed.turn != *row.Attempt.Turn || failed.reason == nil || failed.reason.Kind != EndError ||
		len(failed.texts) != 0 || !slices.ContainsFunc(failed.took, func(s Source) bool {
		return s.ExchangeID == id && tokenOf(s) == row.Attempt.Token
	}) {
		return "", refuse("The original delivery has no confirmed failed turn. Its reply is still pending.")
	}
	// Answer the original status RPC, retaining the failed attempt. This
	// remote work is a root without children. Publish only after commit.
	before, remote, work := *row, *row.Remote, e.works[id]
	row.Remote = &remote
	row.Resolution = &InboxResolution{Action: "reply", Actor: row.Args.To, At: e.now(), Reason: row.Reason}
	row.Remote.Reply, row.FullText = text, ""
	e.replied(row)
	e.unlinkWork(id, work)
	if err := e.save(true); err != nil {
		*row, e.works[id] = before, work
		return "", err
	}
	if observer, ok := e.hooks.(WorkObserver); ok {
		observer.WorkClosed(id, text, nil)
	}
	e.inboxNow()
	return receipt, nil
}
