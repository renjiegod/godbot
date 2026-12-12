package host

import (
	"context"
	"slices"
)

type workbenchInputScope struct {
	head  string
	parts []string
	open  bool
}

// workbenchInputScope finds the same logical conversation for the original
// receipt and its retries. A manual New Session creates a different scope.
func (r *Runtime) workbenchInputScope(part string) workbenchInputScope {
	var scope workbenchInputScope
	r.read(func(st *teamState) {
		owner := st.idx.owners[part]
		if owner.RoomID != "" && owner.BotID == "" {
			room := st.room(owner.RoomID)
			head := roomPart(room)
			earlier := segmentIDs(room["parts"])
			if part == head || slices.Contains(earlier, part) {
				scope = workbenchInputScope{head: head, parts: append(earlier, head), open: true}
			}
			return
		}
		bot := st.bot(owner.BotID)
		if bot == nil || owner.RoomID != "" {
			return
		}
		for _, conversation := range conversations(bot) {
			if slices.Contains(conversation.parts, part) {
				scope = workbenchInputScope{
					head: conversation.head, parts: conversation.parts, open: liveThread(bot, conversation.head),
				}
				return
			}
		}
	})
	return scope
}

func (r *Runtime) workbenchChatInput(ctx context.Context, part, requestID string) (object, error) {
	scope := r.workbenchInputScope(part)
	if scope.head == "" {
		return nil, refusal{"bot/not-found", "The selected conversation is no longer available."}
	}
	receipt, err := r.engine.ChatInput(ctx, scope.parts, requestID)
	if err != nil {
		return nil, err
	}
	if receipt.SessionID == "" {
		receipt.SessionID = scope.head
	}
	view := object{"requestId": receipt.RequestID, "sessionId": receipt.SessionID, "status": receipt.Status}
	for key, stamp := range map[string]int64{
		"acceptedAt": receipt.AcceptedAt, "startedAt": receipt.StartedAt,
		"firstOutputAt": receipt.FirstOutputAt, "finishedAt": receipt.FinishedAt,
	} {
		if stamp > 0 {
			view[key] = stamp
		}
	}
	return view, nil
}
