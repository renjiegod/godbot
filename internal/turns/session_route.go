package turns

import (
	"context"
	"regexp"
	"sort"
	"strings"
	"unicode/utf8"

	"github.com/renjiegod/godbot/internal/llm"
)

// A key belongs to the receiving Bot. Only the host chooses a part, follows
// part changes, and recovers the original input and its authority.
type SessionBinding struct {
	BotID        string `json:"botId"`
	Key          string `json:"key"`
	Title        string `json:"title"`
	Conversation string `json:"conversation"`
}

type SessionTransfer struct {
	Key       string `json:"key"`
	Title     string `json:"title"`
	Reason    string `json:"reason,omitempty"`
	Source    string `json:"source"`
	Turn      int64  `json:"turn"`
	Target    string `json:"target"`
	MessageID string `json:"messageId"`
	Direct    bool   `json:"direct,omitempty"`
}

type SessionRouteArgs struct {
	Key    string `json:"key"`
	Title  string `json:"title,omitempty"`
	Reason string `json:"reason,omitempty"`
}

type SessionReceipt struct {
	Status      string `json:"status"`
	SessionID   string `json:"sessionId"`
	Key         string `json:"key"`
	Position    int    `json:"position,omitempty"`
	Instruction string `json:"instruction"`
}

var sessionKey = regexp.MustCompile(`^[\p{L}\p{N}][\p{L}\p{N}_.:/-]{0,95}$`)

func routeID(bot, key string) string { return bot + "/" + key }

func (e *Engine) followTransfer(sender, bot, from, named string) string {
	target := ""
	for _, row := range e.inbox.rows {
		if row.Route == nil || terminalState(row.State) || row.Args.To != bot || row.Args.From != sender ||
			e.conversationHead(bot, row.Route.Source) != named || e.keyOf(sender, from) != e.keyOf(sender, row.Args.FromPart) {
			continue
		}
		head := e.conversationHead(bot, row.Conversation)
		if head == "" || target != "" && target != head {
			return named
		}
		target = head
	}
	if target != "" {
		return target
	}
	return named
}

func (e *Engine) routeWaiting(id string) bool {
	if e.hooks.WaitsForApproval(id) {
		return true
	}
	team, ok := e.cfg.Team.(interface{ SessionNeedsAnswer(string) bool })
	return ok && team.SessionNeedsAnswer(id)
}

func (e *Engine) transferred(id string, turn int64) bool {
	entry := e.live[id]
	return entry != nil && entry.hasTurn && entry.turn == turn && entry.transferred != nil
}

// Transferred also guards native tools whose process finishes after the MCP receipt.
func (e *Engine) Transferred(id string, turn int64) bool {
	e.mu.Lock()
	defer e.mu.Unlock()
	return e.transferred(id, turn)
}

func (e *Engine) canRouteBetween(botID, from, to string) bool {
	if check, ok := e.cfg.Team.(interface {
		CanRouteBetween(string, string, string) bool
	}); ok {
		return check.CanRouteBetween(botID, from, to)
	}
	return true
}

func (e *Engine) sessionCaller(id string) (string, error) {
	owner := e.owner(id)
	if owner.Kind != PrivateChat || owner.BotID == "" || e.origin.current(id).RemoteBot {
		return "", refuse("Session routing requires a local private Bot conversation.")
	}
	return owner.BotID, nil
}

// RouteToSession transfers one opening request. The old turn loses the right
// to answer only after the queue entry, key and board binding have committed.
// No message_bot to self, extra Work, or caller-supplied prompt is involved.
func (e *Engine) RouteToSession(ctx context.Context, id string, turn int64, args SessionRouteArgs) (SessionReceipt, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	var none SessionReceipt
	key := strings.ToLower(strings.TrimSpace(args.Key))
	title, reason := strings.Join(strings.Fields(args.Title), " "), strings.Join(strings.Fields(args.Reason), " ")
	if !sessionKey.MatchString(key) || utf8.RuneCountInString(title) > 80 || utf8.RuneCountInString(reason) > 300 {
		return none, refuse("Use a stable key (1–96 letters, digits or _ . : / -), title up to 80 and reason up to 300 characters.")
	}
	if title == "" {
		title = key
	}
	if err := ctx.Err(); err != nil {
		return none, err
	}
	bot, err := e.sessionCaller(id)
	if err != nil {
		return none, err
	}
	entry := e.live[id]
	if entry == nil || !entry.hasTurn || entry.turn != turn || turn <= 0 || !e.inboxEnabled || !e.inboxWritable() || e.updateDraining ||
		e.hooks.Switching(bot) || e.origin.current(id).ReadOnly {
		return none, refuse("This turn cannot transfer work.")
	}
	if prior := entry.transferred; prior != nil {
		if prior.Key != key {
			return none, refuse("This request has already been transferred.")
		}
		return e.transferReceipt(prior), nil
	}
	bindingID := routeID(bot, key)
	bound := e.durable.routes[bindingID]
	if bound != nil && e.conversationHead(bot, bound.Conversation) == id {
		return SessionReceipt{Status: "current", Key: key, SessionID: id, Instruction: "Execute this request here. Do not route again."}, nil
	}
	if entry.routeInput == nil || entry.routeMixed || entry.carried || entry.switched || len(entry.joined)+len(entry.later) > 0 ||
		len(e.inboxSteered(id, turn, false)) > 0 || e.routeWaiting(id) {
		return none, refuse("Route a single new request before doing the work. Mixed or interrupted turns must stay here.")
	}
	if a := e.agents[id]; a != nil && (a.cause != nil || len(a.nextStep) > 0) {
		return none, refuse("The turn is stopping or has new input.")
	}
	input := *entry.routeInput
	s := sourceOf(input)
	origin := e.origin.current(id)
	var d Delivery
	var previous *InboxRow
	switch {
	case s.Kind == KindBot && s.Role == "request" && s.RoomID == "" && s.SenderRoomID == "" && !s.Resumed && !s.Handoff:
		previous = e.inbox.rows[s.ExchangeID]
		if previous == nil || previous.Route != nil || previous.Remote != nil || previous.Args.To != bot || previous.Args.From == "" ||
			!e.rowActive(previous, id, turn) || previous.Attempt.Steered || previous.State != RowAccepted ||
			previous.Args.WorkIntent == "follow-up" || e.waitsWork(s.ExchangeID) {
			return none, refuse("Only an accepted, untransferred local Bot request without dependent work can move.")
		}
		d = previous.Args
	case s.Kind == KindUser && s.OwnerInput && !s.ChatSteer && !s.Handoff && !s.Resumed && entry.info == nil &&
		origin.Kind == "person" && !origin.Unattended && origin.DelegatedBy == "":
		for _, block := range input.Content {
			if block.Type != llm.BlockText {
				return none, refuse("Only plain text user requests can move. Keep attachments in their original conversation.")
			}
		}
		d = Delivery{To: bot, FromName: "User", Text: textOf(input.Content), Role: "request", Audience: "user", ExchangeID: e.cfg.NewID(), Initiator: origin, Title: title}
		if strings.TrimSpace(d.Text) == "" {
			return none, refuse("There is no user request to transfer.")
		}
	default:
		return none, refuse("Route an original user message or a local Bot request. Replies, schedules and group tasks keep their original context.")
	}
	var head string
	if bound == nil {
		head, _, err = e.ensureInboxConversation(ctx, bot, "session-route\x00"+bindingID, title)
	} else {
		head = e.conversationHead(bot, bound.Conversation)
		if head == "" || !e.canRouteBetween(bot, id, head) {
			return none, refuse("The named session is unavailable for this Bot and account.")
		}
		head, err = e.openConversation(ctx, bot, head)
		title = bound.Title
	}
	if err != nil {
		return none, err
	}
	if head == "" || head == id || e.conversationHead(bot, head) != head || !e.canRouteBetween(bot, id, head) {
		return none, refuse("Cannot route across accounts or outside this Bot.")
	}
	d.SessionID, d.Steer, d.OpensConversation, d.Addressed = head, false, false, ""
	row := e.makeRow(d)
	if previous != nil {
		row.At, row.FullText, row.Progress = previous.At, previous.FullText, previous.Progress
	}
	row.Route = &SessionTransfer{Key: key, Title: title, Reason: reason, Source: id, Turn: turn, Target: head, MessageID: row.ID, Direct: previous == nil}
	if bound == nil {
		e.durable.routes[bindingID] = &SessionBinding{BotID: bot, Key: key, Title: title, Conversation: row.Conversation}
		e.touch(FieldRoutes, bindingID)
	}
	e.inbox.put(row)
	e.touch(FieldInbox, row.ID)
	if err := e.saveChanges(true, row.Route); err != nil {
		if previous != nil {
			e.inbox.put(previous)
		} else {
			e.inbox.remove(row.ID)
		}
		if bound == nil {
			delete(e.durable.routes, bindingID)
		}
		return none, err
	}
	entry.transferred = row.Route
	e.inboxNow()
	return e.transferReceipt(row.Route), nil
}

func (e *Engine) transferReceipt(r *SessionTransfer) SessionReceipt {
	result := SessionReceipt{Status: "transferred", SessionID: r.Target, Key: r.Key, Instruction: "Stop now. Do not execute this task, wait, resubmit, or send a final result. The destination owns the request and its reply."}
	if current := e.inbox.rows[r.MessageID]; current != nil {
		for _, row := range e.inbox.list() {
			if row.Conversation == current.Conversation && row.Sequence <= current.Sequence && !terminalState(row.State) && !row.Done && row.Args.Role == "request" {
				result.Position++
			}
		}
	}
	return result
}

type SessionSummary struct {
	SessionID string `json:"sessionId"`
	Key       string `json:"key,omitempty"`
	Title     string `json:"title,omitempty"`
	Here      bool   `json:"here,omitempty"`
	Running   bool   `json:"running"`
	Pending   int    `json:"pending"`
}

type PendingTask struct {
	MessageID          string `json:"messageId"`
	Title              string `json:"title,omitempty"`
	Sequence           int64  `json:"sequence"`
	State              string `json:"state"`
	Reason             string `json:"reason,omitempty"`
	SenderName         string `json:"senderName,omitempty"`
	SenderConversation string `json:"senderConversation,omitempty"`
	Remote             bool   `json:"remote,omitempty"`
	ReplyTarget        string `json:"replyTarget,omitempty"`
}

// SessionOverview exposes routing metadata only. Do not return another
// conversation's prompts, tools, or attachments to the caller.
func (e *Engine) SessionOverview(id string) ([]SessionSummary, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	bot, err := e.sessionCaller(id)
	if err != nil {
		return nil, err
	}
	byConversation := map[string]*SessionBinding{}
	for _, b := range e.durable.routes {
		if b.BotID == bot {
			byConversation[b.Conversation] = b
		}
	}
	counts := map[string]int{}
	for _, r := range e.inbox.list() {
		if r.Args.To == bot && r.Args.Role == "request" && awaiting(r) {
			counts[r.Conversation]++
		}
	}
	out := []SessionSummary{}
	for _, c := range e.conversations(bot) {
		b := byConversation[c.ID]
		if c.EndedAt != 0 && b == nil || !e.canRouteBetween(bot, id, c.SessionID) {
			continue
		}
		entry := e.live[c.SessionID]
		s := SessionSummary{SessionID: c.SessionID, Here: c.SessionID == id, Running: entry != nil && entry.hasTurn, Pending: counts[c.ID]}
		if b != nil {
			s.Key, s.Title = b.Key, b.Title
		}
		out = append(out, s)
	}
	return out, nil
}

func (e *Engine) PendingTasks(id, key string) ([]PendingTask, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	bot, err := e.sessionCaller(id)
	if err != nil {
		return nil, err
	}
	c := e.keyOf(bot, id)
	if key != "" {
		b := e.durable.routes[routeID(bot, strings.ToLower(strings.TrimSpace(key)))]
		if b == nil || !e.canRouteBetween(bot, id, e.conversationHead(bot, b.Conversation)) {
			return nil, refuse("No such routing key for this Bot.")
		}
		c = b.Conversation
	}
	out := []PendingTask{}
	for _, r := range e.inbox.list() {
		if r.Conversation == c && r.Args.To == bot && r.Args.Role == "request" && awaiting(r) {
			task := PendingTask{MessageID: r.ID, Title: conversationTitle(r.Args.Title), Sequence: r.Sequence, State: r.State, Reason: r.Reason}
			if e.canRouteBetween(bot, id, r.Args.SessionID) {
				task.SenderConversation, task.Remote = r.Args.senderConversation(r.Remote), r.Remote != nil
			}
			if task.SenderConversation != "" {
				task.SenderName = r.Args.FromName
				if task.SenderName == "" && !task.Remote {
					task.SenderName = e.botName(r.Args.From)
				}
				if e.canReplyToBlockedRemote(id, r) {
					task.ReplyTarget = r.replyTarget()
				}
			}
			out = append(out, task)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Sequence < out[j].Sequence })
	return out, nil
}
