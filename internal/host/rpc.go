package host

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

// maxEventRecords bounds one session/events answer.
const maxEventRecords = 5000

// RPC serves the methods only a running team has: dsh's session controller
// methods the Web composer and the release e2e suite call (typert
// session/prompt, session/updateQueue, session/state and session/events, with
// their {request} parameter), over the turn engine.
func (r *Runtime) RPC(ctx context.Context, method string, args json.RawMessage) (team.Reply, bool) {
	r.updateDrain.RLock()
	defer r.updateDrain.RUnlock()
	if r.updateDraining {
		return team.Failure("bot/refused", "Godbot is restarting after an update."), true
	}
	switch method {
	case "account":
		return r.accountRPC(ctx, args), true
	case "clusterManage":
		return r.clusterManage(ctx, args), true
	case "workbench":
		return r.workbenches.Handle(ctx, args), true
	case "machine", "machineHost":
		return r.machineRPC(ctx, method, args), true
	case "dispatch":
		return r.dispatch(ctx, args), true
	case "terminalStatus", "terminalOpen", "terminalRead", "terminalWrite", "terminalResize", "terminalClose":
		return r.terminalRPC(ctx, method, args), true
	case "commands/list":
		var body struct {
			AgentID string `json:"agentId"`
		}
		_ = json.Unmarshal(args, &body)
		return team.Success(r.commandsList(body.AgentID)), true
	case "session/prompt":
		return r.rpcPrompt(ctx, args), true
	case "session/updateQueue":
		return r.rpcUpdateQueue(ctx, args), true
	case "session/state":
		return r.rpcState(ctx, args), true
	case "session/events":
		var body struct {
			Request struct {
				Address struct {
					Kind      string `json:"kind"`
					SessionID string `json:"sessionId"`
				} `json:"address"`
				AfterSeq *int64 `json:"afterSeq"`
			} `json:"request"`
		}
		if err := json.Unmarshal(args, &body); err != nil || body.Request.Address.Kind != "session" || body.Request.Address.SessionID == "" {
			return team.Failure("bot/invalid", "session/events needs a session address."), true
		}
		from := int64(0)
		if body.Request.AfterSeq != nil {
			from = *body.Request.AfterSeq + 1
		}
		events, err := r.db.Read(ctx, body.Request.Address.SessionID, from)
		if errors.Is(err, session.ErrNotFound) {
			return team.Failure("bot/not-found", "Unknown session."), true
		}
		if err != nil {
			return team.Failure("bot/internal", "Could not read the session."), true
		}
		more := len(events) > maxEventRecords
		if more {
			events = events[:maxEventRecords]
		}
		records := make([]any, 0, len(events))
		for _, event := range events {
			records = append(records, map[string]any{"event": event})
		}
		return team.Success(map[string]any{"records": records, "more": more}), true
	}
	return team.Reply{}, false
}

// engineFailure answers an engine rejection with its session controller code
// (session/agent-busy, session/steer-unavailable, …).
func engineFailure(err error) team.Reply {
	var te *turns.Error
	if errors.As(err, &te) {
		return team.Failure(te.Code, te.Message)
	}
	var r refusal
	if errors.As(err, &r) {
		return team.Failure(r.code, r.message)
	}
	return team.Failure("bot/internal", err.Error())
}

type promptBlock struct {
	Type      string `json:"type"`
	Text      string `json:"text"`
	MediaType string `json:"mediaType"`
	Data      string `json:"data"`
	Name      string `json:"name"`
}

// rpcPrompt is session/prompt: one prompt queued or steered into a session.
func (r *Runtime) rpcPrompt(ctx context.Context, args json.RawMessage) team.Reply {
	var body struct {
		Request struct {
			RequestID      string        `json:"requestId"`
			SessionID      string        `json:"sessionId"`
			Mode           string        `json:"mode"`
			Content        []promptBlock `json:"content"`
			ClientTimeZone string        `json:"clientTimeZone"`
		} `json:"request"`
	}
	if err := json.Unmarshal(args, &body); err != nil || body.Request.SessionID == "" || body.Request.RequestID == "" ||
		(body.Request.Mode != "queue" && body.Request.Mode != "steer") {
		return team.Failure(turns.CodeBadRequest, "session/prompt needs a requestId, a sessionId and a queue or steer mode.")
	}
	sessionID, err := r.target(body.Request.SessionID)
	if err != nil {
		return engineFailure(err)
	}
	if err := r.ensureSession(ctx, sessionID); err != nil {
		return engineFailure(err)
	}
	var content []llm.Block
	for _, block := range body.Request.Content {
		switch block.Type {
		case "text":
			content = append(content, llm.Text(block.Text))
		case "image":
			data, err := base64.StdEncoding.DecodeString(block.Data)
			if err != nil || !stagedTypes[block.MediaType] {
				return team.Failure("session/attachment-invalid", "This is not an image Godbot can send.")
			}
			saved, err := r.files.SaveImage(ctx, data, block.MediaType, block.Name)
			if err != nil {
				return team.Failure("session/attachment-invalid", strings.TrimPrefix(err.Error(), "attachment: "))
			}
			content = append(content, llm.Block{Type: llm.BlockImage, Attachment: mustJSON(saved)})
		default:
			return team.Failure(turns.CodeBadRequest, "Unsupported prompt content "+block.Type+".")
		}
	}
	var route *turns.GroupRoute
	if owner := (teamView{r}).Owner(sessionID); owner.Kind == turns.GroupRoom && len(content) > 0 {
		release, admissionErr := r.beginGroupInput(ctx, owner.RoomID, sessionID, body.Request.RequestID)
		if admissionErr != nil {
			return engineFailure(admissionErr)
		}
		if release == nil {
			return team.Success(map[string]any{"accepted": true})
		}
		defer release()
		texts := []string{}
		for _, b := range content {
			if b.Type == llm.BlockText {
				texts = append(texts, b.Text)
			}
		}
		route, err = r.planGroupRoute(ctx, owner.RoomID, strings.Join(texts, "\n"), nil, true)
		if err != nil {
			return reply(nil, err)
		}
	}
	var principal json.RawMessage
	if team.RPCCaller(ctx) == team.BrowserOwner && !team.WorkbenchSession(ctx) && r.cfg.mobileDevice == "" {
		principal = mustJSON(object{"doctorScope": "desktop"})
	}
	err = r.engine.Prompt(ctx, turns.PromptRequest{GroupRoute: route, RequestID: body.Request.RequestID, SessionID: sessionID, Principal: principal,
		Mode: turns.Mode(body.Request.Mode), Content: content, ClientTimeZone: body.Request.ClientTimeZone,
		OwnerInput: team.RPCCaller(ctx).IsOwner()})
	if err != nil {
		return engineFailure(err)
	}
	return team.Success(map[string]any{"accepted": true})
}

// rpcUpdateQueue is session/updateQueue: edit, remove or steer a queued input.
func (r *Runtime) rpcUpdateQueue(ctx context.Context, args json.RawMessage) team.Reply {
	var body struct {
		Request struct {
			SessionID string `json:"sessionId"`
			ItemID    string `json:"itemId"`
			Action    struct {
				Kind    string        `json:"kind"`
				Content []promptBlock `json:"content"`
			} `json:"action"`
		} `json:"request"`
	}
	if err := json.Unmarshal(args, &body); err != nil || body.Request.SessionID == "" || body.Request.ItemID == "" {
		return team.Failure(turns.CodeBadRequest, "session/updateQueue needs a sessionId, an itemId and an action.")
	}
	var content []llm.Block
	for _, block := range body.Request.Action.Content {
		if block.Type != "text" {
			return team.Failure(turns.CodeBadRequest, "A queued input is edited with text only.")
		}
		content = append(content, llm.Text(block.Text))
	}
	sessionID, err := r.target(body.Request.SessionID)
	if err != nil {
		return engineFailure(err)
	}
	return r.updateQueuedInput(ctx, sessionID, body.Request.ItemID, turns.QueueAction(body.Request.Action.Kind), content, false)
}

func (r *Runtime) chatQueueUpdate(ctx context.Context, caller team.Caller, body object) team.Reply {
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Updating a queued message requires the profile owner.")
	}
	sessionID, itemID := str(body["sessionId"]), str(body["itemId"])
	action := obj(body["action"])
	if sessionID == "" || itemID == "" {
		return team.Failure("bot/invalid", "A session ID and queued item ID are required.")
	}
	kind := turns.QueueAction(str(action["kind"]))
	switch kind {
	case "read":
		text, err := r.engine.ChatQueueEditText(ctx, sessionID, itemID)
		if err != nil {
			return engineFailure(err)
		}
		return team.Success(object{"text": text})
	case turns.QueueEdit:
		blocks, _ := action["content"].([]any)
		content := make([]llm.Block, 0, len(blocks))
		for _, value := range blocks {
			block := obj(value)
			text, ok := block["text"].(string)
			if block["type"] != "text" || !ok {
				return team.Failure(turns.CodeBadRequest, "A queued input is edited with text only.")
			}
			content = append(content, llm.Text(text))
		}
		if r.cfg.mobileDevice != "" {
			var text strings.Builder
			for _, block := range content {
				text.WriteString(block.Text)
			}
			if parsePhoneIntent(text.String(), "auto").target != "computer" {
				return team.Failure("bot/refused", "Send a new phone command from the phone chat.")
			}
		}
		if r.cfg.mobileDevice != "" && team.WorkbenchSession(ctx) {
			// Queue edits preserve the input's original principal. End any
			// phone grant before replacing its text from the computer.
			r.phoneControl.revokeBot((teamView{r}).Owner(sessionID).BotID)
		}
		return r.updateQueuedInput(ctx, sessionID, itemID, kind, content, true)
	case turns.QueueRemove:
		return r.updateQueuedInput(ctx, sessionID, itemID, kind, nil, true)
	default:
		return team.Failure(turns.CodeBadRequest, "Unknown chat queue action.")
	}
}

func (r *Runtime) updateQueuedInput(ctx context.Context, sessionID, itemID string, action turns.QueueAction, content []llm.Block, chatOnly bool) team.Reply {
	if owner := (teamView{r}).Owner(sessionID); action == turns.QueueEdit && owner.Kind == turns.GroupRoom {
		var texts []string
		for _, b := range content {
			texts = append(texts, b.Text)
		}
		err := r.engine.EditGroupInput(ctx, sessionID, itemID, content, func() (*turns.GroupRoute, error) {
			return r.planGroupRoute(ctx, owner.RoomID, strings.Join(texts, "\n"), nil, true)
		})
		if err != nil {
			return engineFailure(err)
		}
		return team.Success(object{"accepted": true})
	}
	removed := ""
	if action == turns.QueueRemove {
		removed = r.queuedWeixinRequest(ctx, sessionID, itemID)
	}
	update := r.engine.UpdateQueue
	if chatOnly {
		update = r.engine.UpdateChatInput
	}
	if err := update(ctx, sessionID, itemID, action, content); err != nil {
		return engineFailure(err)
	}
	if removed != "" && r.queuedWeixinRequest(ctx, sessionID, itemID) == "" {
		r.telegramIM.removeWeixinQueueReply(ctx, sessionID, removed)
	}
	return team.Success(map[string]any{"accepted": true})
}

// rpcState is a subset of session/state: whether a turn runs and the inputs that
// wait, next-step first, so a composer can steer or edit a queued one.
func (r *Runtime) rpcState(ctx context.Context, args json.RawMessage) team.Reply {
	var body struct {
		Request struct {
			SessionID string `json:"sessionId"`
		} `json:"request"`
	}
	if err := json.Unmarshal(args, &body); err != nil || body.Request.SessionID == "" {
		return team.Failure(turns.CodeBadRequest, "session/state needs a sessionId.")
	}
	sessionID, err := r.target(body.Request.SessionID)
	if err != nil {
		return engineFailure(err)
	}
	snapshot, err := r.engine.SessionState(ctx, sessionID)
	if err != nil {
		return engineFailure(err)
	}
	state := map[string]any{"sessionId": sessionID, "status": "idle", "canSendSteer": snapshot.CanSendSteer,
		"queue": map[string]any{"nextStep": queueRows(snapshot.NextStep), "nextTurn": queueRows(snapshot.NextTurn)}}
	if snapshot.Running {
		state["status"] = "running"
		state["turn"] = snapshot.Turn.Turn
	}
	return team.Success(state)
}

// ChatQueue projects only the owner's queued inputs, leaving private team
// deliveries in the engine. Historical parts and member sessions have no dock.
func (r *Runtime) ChatQueue(ctx context.Context, sessionID string) (map[string]any, error) {
	owner := teamView{r}.Owner(sessionID)
	if owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupRoom {
		return nil, nil
	}
	state, err := r.engine.SessionState(ctx, sessionID)
	var fault *turns.Error
	if err != nil && !(errors.As(err, &fault) && fault.Code == turns.CodeNotFound) {
		return nil, err
	}
	items := []object{}
	for _, item := range state.NextTurn {
		if turns.IsChatQueueInput(item) {
			source := decodeSourceOf(item)
			meta := object{"kind": source.Kind}
			if source.RPCID != "" {
				meta["rpcId"] = source.RPCID
			}
			items = append(items, object{"id": item.ID, "source": meta, "content": queuePreview(item.Content),
				"editable": turns.IsChatQueueEditable(item)})
		}
	}
	return object{"sessionId": sessionID, "items": items, "running": state.Running, "turn": state.Turn.Turn, "canSendSteer": state.CanSendSteer,
		"canSteer": state.Running && !r.automaticAgentRoute(sessionID)}, nil
}

// The mobile list uses compact previews and reads the full text when editing.
// Queue mutations address the host's complete item by ID.
func queuePreview(content []llm.Block) []object {
	preview := []object{}
	for _, block := range content {
		switch block.Type {
		case llm.BlockText:
			preview = append(preview, object{"type": "text", "text": clip(block.Text, 384)})
		case llm.BlockImage, llm.BlockFile:
			var ref session.FileRef
			_ = json.Unmarshal(block.Attachment, &ref)
			preview = append(preview, object{"type": block.Type, "attachment": object{"name": clip(ref.Name, 120)}})
		}
		if len(preview) == 6 {
			break
		}
	}
	return preview
}

type queueRow struct {
	llm.Message
	HasReferences bool `json:"hasReferences,omitempty"`
}

func queueRows(messages []llm.Message) []queueRow {
	rows := make([]queueRow, 0, len(messages))
	for _, message := range messages {
		row := queueRow{Message: message}
		for i, block := range message.Content {
			if block.ConversationContext == "" {
				continue
			}
			if !row.HasReferences {
				row.Content = slices.Clone(message.Content)
			}
			row.HasReferences = true
			row.Content[i].ConversationContext = ""
		}
		rows = append(rows, row)
	}
	return rows
}
