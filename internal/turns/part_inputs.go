package turns

import (
	"context"
	"encoding/json"
	"maps"
	"slices"

	"github.com/google/uuid"
)

// PartInput preserves an accepted user message while a conversation changes parts.
// TransferID is the same on every attempt to deliver it to the destination.
type PartInput struct {
	TransferID  string  `json:"transferId"`
	Destination string  `json:"destination,omitempty"`
	Message     Message `json:"message"`
}

// HoldPartInputs moves user input from turn recovery to part recovery before
// the turn that claimed it can end.
func (e *Engine) HoldPartInputs(sessionID string, messages []Message) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	return e.holdPartInputsLocked(sessionID, messages)
}

func (e *Engine) holdPartInputsLocked(sessionID string, messages []Message) error {
	before := e.resume.partInputs[sessionID]
	held := slices.Clone(before)
	for _, message := range messages {
		if message.ID == "" || sourceOf(message).Kind != KindUser ||
			slices.ContainsFunc(held, func(h PartInput) bool { return h.Message.ID == message.ID }) {
			continue
		}
		transferID := uuid.NewSHA1(uuid.NameSpaceOID, []byte(sessionID+"\x00"+message.ID)).String()
		held = append(held, PartInput{TransferID: transferID, Message: message})
	}
	if len(held) == len(before) {
		return nil
	}
	inputs := e.resume.inputs[sessionID]
	remaining := slices.DeleteFunc(slices.Clone(inputs), func(in InputItem) bool {
		return slices.ContainsFunc(held, func(h PartInput) bool { return h.Message.ID == in.Message.ID })
	})
	e.resume.partInputs[sessionID] = held
	setInputList(e.resume.inputs, sessionID, remaining)
	if err := e.persist(); err != nil {
		setInputList(e.resume.partInputs, sessionID, before)
		setInputList(e.resume.inputs, sessionID, inputs)
		return err
	}
	return nil
}

func setInputList[T any](lists map[string][]T, id string, list []T) {
	if len(list) == 0 {
		delete(lists, id)
	} else {
		lists[id] = list
	}
}

func (e *Engine) PartInputWaiting(sessionID, requestID string) bool {
	e.mu.Lock()
	defer e.mu.Unlock()
	return e.partInputWaitingLocked(sessionID, requestID)
}

func (e *Engine) partInputWaitingLocked(sessionID, requestID string) bool {
	return requestID != "" && slices.ContainsFunc(e.resume.partInputs[sessionID], func(held PartInput) bool {
		return sourceOf(held.Message).RPCID == requestID
	})
}

func (e *Engine) PartInputSessions() []string {
	e.mu.Lock()
	defer e.mu.Unlock()
	return slices.Sorted(maps.Keys(e.resume.partInputs))
}

func (e *Engine) HeldPartInputs(sessionID string) []Message {
	e.mu.Lock()
	defer e.mu.Unlock()
	held := e.resume.partInputs[sessionID]
	out := make([]Message, 0, len(held))
	for _, item := range held {
		out = append(out, item.Message)
	}
	return out
}

// RestorePartInputs puts claimed messages back ahead of subsequently queued
// input when a move was unable to create a destination.
func (e *Engine) RestorePartInputs(ctx context.Context, sessionID string) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	held := e.resume.partInputs[sessionID]
	if len(held) == 0 {
		return nil
	}
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	for _, item := range slices.Backward(held) {
		received, err := e.partInputReceived(ctx, a, item)
		if err != nil {
			return err
		}
		_, queued := a.locate(item.Message.ID)
		if queued < 0 && !received {
			message, err := migratedMessage(item)
			if err != nil {
				return err
			}
			if err := e.prependTo(a, NextTurn, message); err != nil {
				return err
			}
		}
	}
	delete(e.resume.partInputs, sessionID)
	if err := e.persist(); err != nil {
		e.resume.partInputs[sessionID] = held
		return err
	}
	return nil
}

// WakePart starts processing a part's existing inbox in its current order.
func (e *Engine) WakePart(ctx context.Context, sessionID string) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	a, err := e.agentLocked(ctx, sessionID)
	if err != nil {
		return err
	}
	if a.hasPending() {
		e.wakeLocked(a, false)
	}
	return nil
}

// ForwardPartInput commits an idempotent user-input transfer. If the host stops
// after the destination commit, replay uses the destination's insertion record.
func (e *Engine) ForwardPartInput(ctx context.Context, from, to string, message Message) error {
	e.mu.Lock()
	defer e.mu.Unlock()
	if err := e.holdPartInputsLocked(from, []Message{message}); err != nil {
		return err
	}
	held := e.resume.partInputs[from]
	at := slices.IndexFunc(held, func(item PartInput) bool { return item.Message.ID == message.ID })
	if at < 0 {
		return nil
	}
	old, err := e.agentLocked(ctx, from)
	if err != nil {
		return err
	}
	dest, err := e.agentLocked(ctx, to)
	if err != nil {
		return err
	}
	item := held[at]
	received, err := e.partInputReceived(ctx, dest, item)
	if err != nil {
		return err
	}
	if !received {
		if item.Destination != to {
			// Save the destination before enqueueing. Its receipt is still
			// authoritative if the conversation changes parts again.
			withDestination := slices.Clone(held)
			withDestination[at].Destination = to
			e.resume.partInputs[from] = withDestination
			if err := e.persist(); err != nil {
				e.resume.partInputs[from] = held
				return err
			}
			held = withDestination
		}
		message, err := migratedMessage(item)
		if err != nil {
			return err
		}
		if err := e.followupLocked(dest, message); err != nil {
			return err
		}
	}
	if from != to {
		if target, at := old.locate(message.ID); at >= 0 {
			if _, err := e.spliceLocked(old, target, at, 1, nil, false); err != nil {
				return err
			}
		}
	}
	remaining := slices.Delete(slices.Clone(held), at, at+1)
	setInputList(e.resume.partInputs, from, remaining)
	if err := e.persist(); err != nil {
		e.resume.partInputs[from] = held
		return err
	}
	return nil
}

func (e *Engine) partInputReceived(ctx context.Context, dest *agent, item PartInput) (bool, error) {
	if hasPartInput(dest, item) {
		return true, nil
	}
	if item.Destination == "" || item.Destination == dest.id {
		return false, nil
	}
	previous, err := e.agentLocked(ctx, item.Destination)
	if err != nil {
		return false, err
	}
	return hasPartInput(previous, item), nil
}

func hasPartInput(a *agent, item PartInput) bool {
	if a.partInputs[item.TransferID] {
		return true
	}
	// Recovery of the original input may have reached the turn before a
	// failed hold was retried.
	requestID := sourceOf(item.Message).RPCID
	return requestID != "" && a.inputReceipts[requestID].StartedAt != 0
}

func migratedMessage(item PartInput) (Message, error) {
	message := item.Message
	message.ID = item.TransferID
	var source map[string]json.RawMessage
	if err := json.Unmarshal(message.Source, &source); err != nil {
		return Message{}, err
	}
	source["partInput"] = json.RawMessage("true")
	message.Source = mustJSON(source)
	return message, nil
}
