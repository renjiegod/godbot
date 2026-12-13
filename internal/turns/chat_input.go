package turns

import (
	"context"
	"errors"
	"slices"

	"github.com/renjiegod/godbot/internal/session"
)

// ChatInputReceipt is the owner-visible state of one user request. Times are
// host timestamps in milliseconds. FirstOutputAt is the first stored assistant
// event of the turn. A controller measures its own send/read latency separately.
type ChatInputReceipt struct {
	RequestID     string
	SessionID     string
	Status        string
	AcceptedAt    int64
	StartedAt     int64
	FirstOutputAt int64
	FinishedAt    int64
}

func (a *agent) noteChatInput(m Message, at int64, admitted bool) {
	source := sourceOf(m)
	if source.PartInput && m.ID != "" {
		if a.partInputs == nil {
			a.partInputs = map[string]bool{}
		}
		a.partInputs[m.ID] = true
	}
	id := source.RPCID
	if source.Kind != KindUser || id == "" {
		return
	}
	if a.inputReceipts == nil {
		a.inputReceipts = map[string]ChatInputReceipt{}
	}
	receipt, seen := a.inputReceipts[id]
	if !seen {
		receipt = ChatInputReceipt{RequestID: id, SessionID: a.id, Status: "accepted", AcceptedAt: at}
	}
	if admitted {
		receipt.Status = "running"
		receipt.StartedAt = at
		receipt.FirstOutputAt = 0
		receipt.FinishedAt = 0
		if !slices.Contains(a.activeInputs, id) {
			a.activeInputs = append(a.activeInputs, id)
		}
	}
	a.inputReceipts[id] = receipt
}

func (a *agent) noteDiscardedInputs(messages, replacements []Message, at int64) {
	for _, m := range messages {
		source := sourceOf(m)
		id := source.RPCID
		if receipt, ok := a.inputReceipts[id]; ok && source.Kind == KindUser && receipt.Status == "accepted" &&
			!queueHasRequest(replacements, id) {
			receipt.Status = "failed"
			receipt.FinishedAt = at
			a.inputReceipts[id] = receipt
		}
	}
}

func (a *agent) noteChatOutput(at int64) {
	for _, id := range a.activeInputs {
		receipt := a.inputReceipts[id]
		if receipt.FirstOutputAt == 0 {
			receipt.FirstOutputAt = at
			a.inputReceipts[id] = receipt
		}
	}
}

func (a *agent) endChatInputs(reason EndReason, at int64) {
	status := "failed"
	if reason.Kind == EndCompleted {
		status = "completed"
	}
	for _, id := range a.activeInputs {
		receipt := a.inputReceipts[id]
		receipt.Status = status
		receipt.FinishedAt = at
		a.inputReceipts[id] = receipt
	}
	a.activeInputs = nil
}

func (a *agent) chatInput(id string) ChatInputReceipt {
	receipt := a.inputReceipts[id]
	if receipt.Status == "accepted" && (queueHasRequest(a.nextTurn, id) || queueHasRequest(a.nextStep, id)) {
		receipt.Status = "queued"
	}
	return receipt
}

func queueHasRequest(queue []Message, requestID string) bool {
	return slices.ContainsFunc(queue, func(m Message) bool {
		source := sourceOf(m)
		return source.Kind == KindUser && source.RPCID == requestID
	})
}

// ChatInput finds a request in the parts of one conversation, oldest first.
// The newest record is authoritative after a handoff, while the original
// receipt time measures the full wait. This never opens or wakes a part.
func (e *Engine) ChatInput(ctx context.Context, parts []string, requestID string) (ChatInputReceipt, error) {
	result := ChatInputReceipt{RequestID: requestID, Status: "unknown"}
	for _, part := range parts {
		receipt, err := e.chatInput(ctx, part, requestID)
		if err != nil {
			if errors.Is(err, session.ErrNotFound) {
				continue
			}
			return ChatInputReceipt{}, err
		}
		if receipt.Status == "" {
			continue
		}
		if result.AcceptedAt != 0 {
			receipt.AcceptedAt = result.AcceptedAt
		}
		result = receipt
	}
	return result, nil
}

func (e *Engine) cachedChatInputLocked(part, requestID string) (ChatInputReceipt, bool) {
	var receipt ChatInputReceipt
	loaded := false
	if a := e.agents[part]; a != nil {
		receipt, loaded = a.chatInput(requestID), true
	} else if history, ok := e.chatInputHistory[part]; ok {
		receipt, loaded = history[requestID], true
	}
	if e.partInputWaitingLocked(part, requestID) {
		receipt.RequestID = requestID
		receipt.SessionID = part
		receipt.Status = "moving"
	}
	return receipt, loaded
}

func (e *Engine) chatInput(ctx context.Context, part, requestID string) (ChatInputReceipt, error) {
	e.mu.Lock()
	receipt, loaded := e.cachedChatInputLocked(part, requestID)
	e.mu.Unlock()
	if loaded {
		return receipt, nil
	}
	if db, ok := e.cfg.Log.(*session.DB); ok {
		found, err := db.MayContainChatInput(ctx, part, requestID)
		if err != nil || !found {
			return receipt, err
		}
	}
	// Reading a detached part can be expensive. An active agent or another
	// reader may install a newer view while this snapshot is being replayed.
	a, err := e.loadAgent(ctx, part)
	if err != nil {
		return receipt, err
	}
	history := a.inputReceipts
	for _, queue := range [][]Message{a.nextTurn, a.nextStep} {
		for _, m := range queue {
			id := sourceOf(m).RPCID
			if row, ok := history[id]; ok && row.Status == "accepted" {
				row.Status = "queued"
				history[id] = row
			}
		}
	}
	e.mu.Lock()
	defer e.mu.Unlock()
	if _, loaded := e.cachedChatInputLocked(part, requestID); !loaded {
		if e.chatInputHistory == nil {
			e.chatInputHistory = map[string]map[string]ChatInputReceipt{}
		}
		const cachedReceiptParts = 64
		if len(e.chatInputHistory) >= cachedReceiptParts {
			for old := range e.chatInputHistory {
				delete(e.chatInputHistory, old)
				break
			}
		}
		e.chatInputHistory[part] = history
	}
	receipt, _ = e.cachedChatInputLocked(part, requestID)
	return receipt, nil
}
