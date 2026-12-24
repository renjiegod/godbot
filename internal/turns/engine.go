package turns

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

// appendLocked appends events to a session and runs each through the pipeline of
// turns.md §13.3, in append order. What a stage starts elsewhere runs once the
// outermost append's pipeline is done (later).
func (e *Engine) appendLocked(ctx context.Context, sessionID string, drafts ...session.Draft) ([]session.Event, error) {
	events, err := e.cfg.Log.Append(ctx, sessionID, drafts...)
	if err != nil {
		return nil, err
	}
	e.depth++
	for _, event := range events {
		e.dispatch(sessionID, event)
	}
	e.depth--
	if e.depth == 0 {
		e.drain()
	}
	return events, nil
}

// later runs fn after the event being dispatched went through every stage.
func (e *Engine) later(fn func()) {
	if e.depth == 0 {
		fn()
		return
	}
	e.deferred = append(e.deferred, fn)
}

func (e *Engine) drain() {
	for len(e.deferred) > 0 {
		fn := e.deferred[0]
		e.deferred = e.deferred[1:]
		e.depth++
		fn()
		e.depth--
	}
}

// dispatch is the event pipeline (turns.md §13.3): governance, turn tracking and
// routing, failover, the private-chat steer, the Bot inbox, recovery notes, then
// observers.
func (e *Engine) dispatch(id string, event session.Event) {
	owner := e.owner(id)
	delete(e.chatInputHistory, id)
	if a := e.agents[id]; a != nil {
		switch event.Type {
		case session.TypeUserMessage:
			a.noteChatInput(userMessageOf(event), event.Time, true)
		case session.TypeInboxSpliced:
			var splice spliceData
			if json.Unmarshal(event.Data, &splice) == nil {
				for _, m := range splice.Inserted {
					a.noteChatInput(m, event.Time, false)
				}
			}
		case session.TypeTurnStart:
			a.lastEnd = nil
		case session.TypeAssistantMessage:
			a.noteChatOutput(event.Time)
		case session.TypeTurnEnd:
			reason := turnEndOf(event).Reason
			a.lastEnd = &reason
			a.endChatInputs(reason, event.Time)
		}
	}
	entry := e.live[id]
	e.governanceStage(id, owner, event, entry != nil && entry.hasTurn)
	e.turnsStage(id, owner, event)
	if entry := e.live[id]; entry != nil {
		e.noteWork(id, entry)
	}
	e.failoverStage(id, owner, event)
	e.steerStage(id, owner, event)
	if e.inboxEnabled {
		e.inboxObserve(id, event)
	} else if obs, ok := e.hooks.(interface {
		InboxObserve(sessionID string, event session.Event)
	}); ok {
		obs.InboxObserve(id, event)
	}
	e.resumeStage(id, owner, event)
	if e.cfg.Observe != nil {
		e.cfg.Observe(id, event)
	}
}

// retryableEnd lists the failures after which an empty queued prompt continues
// (dsh-api-session-controller continuation.ts).
var retryableEnd = []string{"RATE_LIMIT", "SERVER", "TIMEOUT", "TRANSPORT", "EMPTY_RESPONSE", "STREAM_CLOSED"}

func hasContent(content []llm.Block) bool {
	for _, block := range content {
		switch block.Type {
		case llm.BlockText:
			if strings.TrimSpace(block.Text) != "" {
				return true
			}
		case llm.BlockImage, llm.BlockFile:
			return true
		}
	}
	return false
}

// Prompt accepts user input (sessionController.prompt, turns.md §3.2). A request
// id the session has seen before is accepted again without queueing, even when its
// message was claimed or removed (SEM-TURN-013). steer joins the running turn's
// next step; queue waits for a turn of its own (SEM-TURN-012). An empty queued
// prompt continues a session whose last turn failed on a transient error
// (SEM-TURN-011). A rejection for a team session carries its cleaned reason
// (SEM-ROUTE-023).
func (e *Engine) Prompt(ctx context.Context, req PromptRequest) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	if err := e.promptLocked(ctx, req); err != nil {
		return e.promptRejected(req.SessionID, err)
	}
	return nil
}

func (e *Engine) promptLocked(ctx context.Context, req PromptRequest) error {
	a, err := e.agentLocked(ctx, req.SessionID)
	if err != nil {
		return err
	}
	if _, seen := a.inputReceipts[req.RequestID]; seen {
		return nil
	}
	if !hasContent(req.Content) {
		if req.Mode == ModeSteer {
			return remoteError(CodeBadRequest, "prompt content must include non-whitespace text or an attachment", nil)
		}
		if a.running || e.queuesSteering(a.id) || e.promptMayHaveRun(a.id, a.lastTurn) ||
			a.lastEnd == nil || a.lastEnd.Kind != EndError || a.lastEnd.Error == nil ||
			!slices.Contains(retryableEnd, a.lastEnd.Error.Code) {
			return remoteError(CodeContinuationUnavailble, "the last turn cannot be continued", nil)
		}
		message := Message{ID: e.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{}, Source: mustJSON(Source{Kind: KindRetry})}
		if err := e.followupLocked(a, message); err != nil {
			return remoteError(CodeAgentBusy, "prompt rejected", map[string]string{"reason": err.Error()})
		}
		return nil
	}
	source := Source{Kind: KindUser, GroupRoute: req.GroupRoute, RPCID: req.RequestID, Principal: req.Principal, ClientTimeZone: req.ClientTimeZone, OwnerInput: req.OwnerInput}
	var wake func()
	if req.Mode == ModeSteer && req.ExpectedTurn > 0 && req.OwnerInput {
		wake, source.ChatSteer = e.chatSteerLocked(a, req.ExpectedTurn)
	}
	message := Message{ID: e.cfg.NewID(), Role: llm.RoleUser, Content: slices.Clone(req.Content), Source: mustJSON(source)}
	if req.Mode == ModeSteer && (req.ExpectedTurn == 0 || source.ChatSteer) {
		err = e.steerLocked(a, message)
	} else {
		err = e.followupLocked(a, message)
	}
	if err != nil {
		return remoteError(CodeAgentBusy, "prompt rejected", map[string]string{"reason": err.Error()})
	}
	if wake != nil {
		wake()
	}
	return nil
}

func (e *Engine) chatSteerLocked(a *agent, turn int64) (func(), bool) {
	if a == nil || turn <= 0 || !a.running || a.cause != nil || a.turn != turn || a.step == 0 ||
		e.closed || e.updateDraining || e.readOnly() {
		return nil, false
	}
	owner := e.owner(a.id)
	origin := e.origin.active[a.id]
	if owner.Kind != PrivateChat || origin == nil || origin.Kind != "person" || origin.ReadOnly || origin.Unattended ||
		e.queuesSteering(a.id) ||
		e.hooks.Switching(owner.BotID) || e.hooks.WaitsForApproval(a.id) {
		return nil, false
	}
	if executor, ok := e.cfg.Executor.(ChatSteerer); ok {
		return executor.ChatSteer(a.id, turn)
	}
	return nil, false
}

// promptRejected writes a team session's rejection reason to the diagnostics and
// into the error, keeping its identity (core/turns.js admitted).
func (e *Engine) promptRejected(id string, err error) error {
	owner := e.owner(id)
	if owner.Kind != GroupRoom && !owner.botSession() {
		return err
	}
	var remote *Error
	reason := ""
	code := ""
	if errors.As(err, &remote) {
		code = remote.Code
		if raw := remote.Details["reason"]; raw != "" {
			reason = e.clean(raw)
		}
	}
	text := "prompt rejected for " + e.placeOf(id)
	if reason != "" {
		text += ": " + reason
	}
	e.note(Diagnostic{Source: "prompt", Text: text, Code: code, Where: e.placeOf(id), SessionID: id})
	if remote != nil && reason != "" {
		message := remote.Message
		if message == "" {
			message = "prompt rejected"
		}
		remote.Message = message + " — " + reason
		remote.Details["reason"] = reason
	}
	return err
}

// placeOf is where a session speaks, for the diagnostics.
func (e *Engine) placeOf(id string) string {
	owner := e.owner(id)
	if owner.Kind == GroupMember || owner.Kind == GroupRoom || owner.RoomID != "" {
		return `group "` + owner.RoomName + `"`
	}
	return "own chat"
}

// UpdateQueue edits, removes or steers a waiting message (updateQueue,
// SEM-TURN-014): steer only takes a next-turn message while a turn runs.
func (e *Engine) UpdateQueue(ctx context.Context, sessionID, itemID string, action QueueAction, content []llm.Block) error {
	return e.updateQueue(ctx, sessionID, itemID, action, content, false, nil)
}

// SteerChatInput promotes a row visible in the owner's chat queue. Check the
// row, the conversation and the routing policy under the same lock as the move.
func (e *Engine) SteerChatInput(ctx context.Context, sessionID, itemID string) error {
	return e.UpdateChatInput(ctx, sessionID, itemID, QueueSteer, nil)
}

// UpdateChatInput changes a row visible in the owner's chat queue.
func (e *Engine) UpdateChatInput(ctx context.Context, sessionID, itemID string, action QueueAction, content []llm.Block) error {
	return e.updateQueue(ctx, sessionID, itemID, action, content, true, nil)
}

// ChatQueueEditText reads the full text of one editable row. The compact queue
// projection can clip its previews, so it cannot supply the edit buffer.
func (e *Engine) ChatQueueEditText(ctx context.Context, sessionID, itemID string) (string, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, target, at, err := e.findQueuedLocked(ctx, sessionID, itemID, true)
	if err != nil {
		return "", err
	}
	if target != NextTurn {
		return "", queueItemNotFound(itemID)
	}
	item := a.nextTurn[at]
	if !IsChatQueueEditable(item) {
		return "", queueItemNotEditable()
	}
	var text strings.Builder
	for _, block := range item.Content {
		text.WriteString(block.Text)
	}
	return text.String(), nil
}

// EditGroupInput installs text and updated recipients in the same queue edit.
// A user's explicit choice, including record-only, belongs to this input.
func (e *Engine) EditGroupInput(ctx context.Context, sessionID, itemID string, content []llm.Block, plan func() (*GroupRoute, error)) error {
	e.mu.Lock()
	a, target, at, err := e.findQueuedLocked(ctx, sessionID, itemID, true)
	var manual bool
	if err == nil {
		item := a.queue(target)[at]
		if e.owner(sessionID).Kind != GroupRoom || target != NextTurn || !IsChatQueueEditable(item) {
			err = queueItemNotEditable()
		}
		route := sourceOf(item).GroupRoute
		manual = route != nil && route.Reason == "manual"
	}
	e.mu.Unlock()
	if err != nil {
		return err
	}
	var route *GroupRoute
	if !manual {
		route, err = plan()
		if err != nil {
			return err
		}
	}
	return e.updateQueue(ctx, sessionID, itemID, QueueEdit, content, true, route)
}

func (e *Engine) updateQueue(ctx context.Context, sessionID, itemID string, action QueueAction, content []llm.Block, chatOnly bool, route *GroupRoute) error {
	if action == QueueEdit {
		for _, block := range content {
			if block.Type != llm.BlockText {
				return remoteError("session/attachment-invalid", "queue edits accept text content only", map[string]string{"reason": "QUEUE_EDIT_NON_TEXT"})
			}
		}
		if !hasContent(content) {
			return remoteError(CodeBadRequest, "queue edit content must include non-whitespace text", nil)
		}
	}
	e.mu.Lock()
	defer e.mu.Unlock()
	a, target, at, err := e.findQueuedLocked(ctx, sessionID, itemID, chatOnly)
	if err != nil {
		return err
	}
	item := a.queue(target)[at]
	if chatOnly && action != QueueSteer && target != NextTurn {
		return queueItemNotFound(itemID)
	}
	if action == QueueSteer && (isPhoneTask(item) || target != NextTurn || !a.running || (chatOnly && e.queuesSteering(a.id))) {
		return remoteError(CodeSteerUnavailable, "current turn no longer accepts steering", map[string]string{"itemId": itemID})
	}
	switch action {
	case QueueEdit:
		if (chatOnly && !IsChatQueueEditable(item)) || hasConversationContext(item) || isPhoneTask(item) {
			return queueItemNotEditable()
		}
		if old := sourceOf(item).GroupRoute; old == nil || old.Reason != "manual" {
			if old != nil && route == nil {
				return queueItemNotEditable()
			}
			if route != nil {
				var source map[string]json.RawMessage
				if json.Unmarshal(item.Source, &source) != nil || source == nil {
					return queueItemNotEditable()
				}
				source["groupRoute"] = mustJSON(route)
				item.Source = mustJSON(source)
			}
		}
		item.Content = slices.Clone(content)
		_, err = e.replaceLocked(a, itemID, item)
	case QueueRemove:
		_, err = e.spliceLocked(a, target, at, 1, nil, true)
	case QueueSteer:
		if e.queuesSteering(a.id) {
			return nil
		}
		e.removeLocked(a, itemID)
		err = e.steerLocked(a, item)
	default:
		return remoteError(CodeBadRequest, "unknown queue action", nil)
	}
	return err
}

func (e *Engine) findQueuedLocked(ctx context.Context, sessionID, itemID string, chatOnly bool) (*agent, Target, int, error) {
	if chatOnly {
		owner := e.owner(sessionID)
		if owner.Kind != PrivateChat && owner.Kind != GroupRoom {
			return nil, "", -1, remoteError("bot/stale", "This conversation is no longer active.", nil)
		}
	}
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		var remote *Error
		if errors.As(err, &remote) && remote.Code == CodeNotFound {
			err = queueItemNotFound(itemID)
		}
		return nil, "", -1, err
	}
	target, at := a.locate(itemID)
	if at < 0 || (chatOnly && !IsChatQueueInput(a.queue(target)[at])) {
		return nil, "", -1, queueItemNotFound(itemID)
	}
	return a, target, at, nil
}

func queueItemNotFound(itemID string) error {
	return remoteError(CodeQueueItemNotFound, "queued item is no longer pending", map[string]string{"itemId": itemID})
}

func queueItemNotEditable() error {
	return remoteError("session/attachment-invalid", "only queued text messages can be edited", map[string]string{"reason": "QUEUE_EDIT_NON_TEXT"})
}

// IsChatQueueInput identifies the rows shown in the user's queue dock.
func IsChatQueueInput(message Message) bool {
	return slices.Contains(inputKinds, sourceOf(message).Kind)
}

func hasConversationContext(item Message) bool {
	return slices.ContainsFunc(item.Content, func(block llm.Block) bool { return block.ConversationContext != "" })
}

// A confirmed phone operation must run in its own owner turn. Editing or
// steering it into a live local CLI would invalidate the confirmation.
func isPhoneTask(item Message) bool {
	var p struct {
		Task string `json:"phoneTask"`
	}
	src := sourceOf(item)
	return src.Kind == KindUser && len(src.Principal) > 0 && json.Unmarshal(src.Principal, &p) == nil && p.Task != ""
}

// IsChatQueueEditable matches the Web dock's text-only edit control.
func IsChatQueueEditable(message Message) bool {
	return !isPhoneTask(message) && !hasConversationContext(message) && sourceOf(message).Kind != KindQuestionReply && len(message.Content) != 0 &&
		!slices.ContainsFunc(message.Content, func(block llm.Block) bool { return block.Type != llm.BlockText })
}

// EnterSteer is the client's Enter on an empty input (client/enter-steer.js):
// every queued user message is steered into the running turn; a message no longer
// queued, or a turn that no longer takes steering, counts as done.
func (e *Engine) EnterSteer(ctx context.Context, sessionID string) error {
	_, queued, err := e.Pending(ctx, sessionID)
	if err != nil {
		return err
	}
	for _, m := range queued {
		if sourceOf(m).Kind != KindUser {
			continue
		}
		err := e.UpdateQueue(ctx, sessionID, m.ID, QueueSteer, nil)
		var remote *Error
		if errors.As(err, &remote) && (remote.Code == CodeSteerUnavailable || remote.Code == CodeQueueItemNotFound) {
			continue
		}
		if err != nil {
			return err
		}
	}
	return nil
}

// Cancel aborts the running turn (sessionController.cancel; dsh Stop keeps the
// inbox, SEM-CANCEL-001). A session not attached is not found.
func (e *Engine) Cancel(ctx context.Context, sessionID string, cause Cause, keepInbox bool) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a := e.agents[sessionID]
	if a == nil {
		return remoteError(CodeNotFound, "session "+sessionID+" not found (not attached)", map[string]string{"sessionId": sessionID})
	}
	e.cancelLocked(a, cause, keepInbox)
	return nil
}

// Followup queues a message for a turn of its own and wakes the session (queue).
func (e *Engine) Followup(ctx context.Context, sessionID string, m Message) error {
	return e.send(ctx, sessionID, m, NextTurn, true)
}

// Steer puts a message into the running turn's next step, or starts a turn (steer).
func (e *Engine) Steer(ctx context.Context, sessionID string, m Message) error {
	return e.send(ctx, sessionID, m, NextStep, true)
}

// Answer delivers the user's answer to a card the Bot asked (ask_user,
// show_view). A running turn that takes the owner's input in the same turn, as a
// local agent CLI's turn does after it asked through Godbot's tools, reads the
// answer in its next step, the way the chat composer's same-turn input reaches
// it. Otherwise the answer waits for a turn of its own and wakes an idle session.
// The choice and the queueing share the engine lock: a turn that ends in between
// still claims what is left in next-step in the turn that follows.
func (e *Engine) Answer(ctx context.Context, sessionID string, m Message) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	if m.ID == "" {
		m.ID = e.cfg.NewID()
	}
	if m.Role == "" {
		m.Role = llm.RoleUser
	}
	if m.Content == nil {
		m.Content = []llm.Block{}
	}
	if a.running {
		if wake, ok := e.chatSteerLocked(a, a.turn); ok {
			if source, err := withChatSteer(m.Source); err == nil {
				m.Source = source
				if err := e.sendLocked(a, m, NextStep, true); err != nil {
					return err
				}
				if wake != nil {
					wake()
				}
				return nil
			}
		}
	}
	return e.sendLocked(a, m, NextTurn, true)
}

// withChatSteer marks a source as same-turn chat input, keeping every field the
// host wrote (a card's questionId binds the answer to its work).
func withChatSteer(raw json.RawMessage) (json.RawMessage, error) {
	fields := map[string]json.RawMessage{}
	if len(raw) > 0 {
		if err := json.Unmarshal(raw, &fields); err != nil {
			return nil, err
		}
	}
	fields["chatSteer"] = json.RawMessage("true")
	return json.Marshal(fields)
}

// Inject puts a message into the next step without waking anything (append,
// SEM-TURN-017): a running turn reads it at its next step, an idle session with
// the next input that wakes it.
func (e *Engine) Inject(ctx context.Context, sessionID string, m Message) error {
	return e.send(ctx, sessionID, m, NextStep, false)
}

// Queue appends a message to a list without waking anything (inbox.append).
func (e *Engine) Queue(ctx context.Context, sessionID string, target Target, m Message) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	return e.appendTo(a, target, m)
}

// Prepend puts a message at the front of a list without waking anything
// (inbox.prepend): a part switch puts back the input it could not hand on.
func (e *Engine) Prepend(ctx context.Context, sessionID string, target Target, m Message) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	return e.prependTo(a, target, m)
}

// Send queues a message on a list and, with wake, wakes the session
// (ReactLoopAgent.send): a part switch re-sends kept input this way.
func (e *Engine) Send(ctx context.Context, sessionID string, m Message, target Target, wake bool) error {
	return e.send(ctx, sessionID, m, target, wake)
}

// Remove takes a waiting message out of a session's inbox.
func (e *Engine) Remove(ctx context.Context, sessionID, messageID string) (bool, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return false, err
	}
	return e.removeLocked(a, messageID), nil
}

func (e *Engine) send(ctx context.Context, sessionID string, m Message, target Target, wake bool) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	if m.ID == "" {
		m.ID = e.cfg.NewID()
	}
	if m.Role == "" {
		m.Role = llm.RoleUser
	}
	if m.Content == nil {
		m.Content = []llm.Block{}
	}
	return e.sendLocked(a, m, target, wake)
}

// JobSettled hands a finished background job's notice (source tool-jobs) to the
// session that owns the job (turns.md §13.1, dsh-tool-jobs): an idle owner reads it
// in a turn of its own, a running one in its next step without a wake. The job
// table itself, its numbering and limits are internal/tools' (P2.5); jobs are not
// restored after a restart.
func (e *Engine) JobSettled(ctx context.Context, sessionID string, notice Message) error {
	e.mu.Lock()
	running := e.agents[sessionID] != nil && e.agents[sessionID].running
	e.mu.Unlock()
	if running {
		return e.Inject(ctx, sessionID, notice)
	}
	return e.Followup(ctx, sessionID, notice)
}

// SubagentSettledNotice hands a subagent's settlement notice to its parent
// (turns.md §13.1, dsh-subagent manager.ts): an idle parent reads it in a turn of
// its own, a running one in its current turn's next step, and a parent whose tree
// is being torn down only gets it appended.
func (e *Engine) SubagentSettledNotice(ctx context.Context, parentID string, notice Message, teardown bool) error {
	e.mu.Lock()
	running := e.agents[parentID] != nil && e.agents[parentID].running
	// The run's sub-work settles with its closing text (subagent/end, SEM-SUB-004).
	if s := sourceOf(notice); s.Kind == KindSubagentSettled && s.SenderSessionID != "" {
		child := s.SenderSessionID
		closing := settledText(notice.Content)
		e.settleSubRun(child, closing, s.StopReason)
		// A group member's helper that did not finish gets a row in the group,
		// unless the user stopped it.
		if rooms, ok := e.hooks.(RoomHooks); ok && e.owner(parentID).Kind == GroupMember && s.StopReason != "" &&
			s.StopReason != "completed" && !e.subs.stoppedParents[parentID] && !e.subs.stopped[child] {
			label := ""
			if run := e.subs.byParent[parentID][child]; run != nil {
				label = run.label
			}
			if label == "" {
				label = e.subs.endedLabels[child]
			}
			rooms.HelperFailed(parentID, child, s.StopReason, label, closing)
		}
	}
	e.mu.Unlock()
	switch {
	case teardown:
		return e.Inject(ctx, parentID, notice)
	case running:
		return e.Steer(ctx, parentID, notice)
	}
	return e.Followup(ctx, parentID, notice)
}

// settledText is a settlement notice's closing message: the text after "Its
// closing message:".
func settledText(content []llm.Block) string {
	var out []string
	closing := false
	for _, block := range content {
		if block.Type != llm.BlockText {
			continue
		}
		if closing {
			out = append(out, block.Text)
		}
		if block.Text == "Its closing message:" {
			closing = true
		}
	}
	return strings.TrimSpace(strings.Join(out, "\n"))
}
