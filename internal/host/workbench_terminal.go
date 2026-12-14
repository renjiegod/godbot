package host

import (
	"context"
	"encoding/json"
	"sync"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
)

// WorkbenchBotControls reports installed control modes. Policy and approval
// are checked separately by the target on each workbench.machine call.
func (r *Runtime) WorkbenchBotControls() (native, browser bool) {
	return r.cfg.WorkbenchMachine != nil, r.cfg.WorkbenchMachine != nil && r.BrowserViewerAvailable()
}

// A workbench session can use only the PTY it created, for one current chat.
// Its terminal ID is set by the target, never by a request to reattach.
type workbenchTerminal struct {
	r             *Runtime
	mu            sync.Mutex
	bot, part, id string
	closed        bool
}

func (w *workbenchTerminal) Call(ctx context.Context, method string, raw json.RawMessage) (any, error) {
	var req terminalRequest
	if json.Unmarshal(raw, &req) != nil || req.MemberID != nil || req.WorkItemID != "" {
		return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Invalid Bot terminal request"}
	}
	w.r.updateDrain.RLock()
	defer w.r.updateDrain.RUnlock()
	if w.r.updateDraining {
		return nil, &link.CallError{Code: "SESSION_CLOSED", Message: "Godbot is restarting after an update."}
	}
	result := w.call(ctx, method, req)
	if fault := result.Error; fault != nil {
		return nil, &link.CallError{Code: fault.Code, Message: fault.Message}
	}
	return *result.Value, nil
}

func (w *workbenchTerminal) call(ctx context.Context, method string, req terminalRequest) team.Reply {
	w.mu.Lock()
	// A reply may be lost after handback. Retrying can only acknowledge
	// the exact same terminal, never acquire a new one under this grant.
	if w.closed && method == "native.close" && w.id != "" && req.TerminalID == w.id {
		w.mu.Unlock()
		return team.Success(true)
	}
	if w.closed || ctx.Err() != nil {
		w.mu.Unlock()
		return team.Failure("SESSION_CLOSED", "This session is no longer active")
	}
	b := w.r.terminals
	// An owner on the target can hand back the PTY or change the Bot's
	// permissions, folder or route while this viewer is still connected.
	if w.id != "" && method != "native.close" {
		if entry := b.entry(w.id); entry == nil || !entry.lease.stillCurrent() {
			w.closed = b.close(w.id)
			w.mu.Unlock()
			return team.Failure("SESSION_CLOSED", "The Bot's terminal or permissions have changed")
		}
	}
	if method == "native.open" {
		defer w.mu.Unlock()
		if (w.bot != "" && (req.BotID != w.bot || req.SessionID != w.part)) ||
			(req.TerminalID != "" && req.TerminalID != w.id) {
			return team.Failure("SCOPE_DENIED", "This terminal belongs to a different session")
		}
		owner, err := b.owner(req.BotID, req.SessionID)
		if err != nil {
			return reply(nil, err)
		}
		if req.Agent != owner.route {
			return team.Failure("bot/refused", "Bot 的运行引擎已改变，请重新打开终端。")
		}
		req.workbench, req.TerminalID = true, w.id
		view, err := b.open(ctx, req)
		if err != nil {
			return reply(nil, err)
		}
		w.bot, w.part, w.id = req.BotID, req.SessionID, str(view["terminalId"])
		delete(view, "nativeId")
		delete(view, "accountProfileId")
		return team.Success(view)
	}
	if w.id == "" || w.id != req.TerminalID {
		w.mu.Unlock()
		return team.Failure("SCOPE_DENIED", "This terminal belongs to a different session")
	}
	if method == "native.close" {
		defer w.mu.Unlock()
		if !b.close(w.id) {
			return team.Failure("bot/refused", "Could not hand the terminal back to chat")
		}
		w.closed = true
		return team.Success(true)
	}
	// A read can wait for several seconds. Let writes and Close run while it waits.
	w.mu.Unlock()
	switch method {
	case "native.history":
		return reply(b.history(ctx, req.TerminalID))
	case "native.read", "native.write", "native.resize":
		return b.call(ctx, method, req)
	default:
		return team.Failure("SCOPE_DENIED", "Unknown Bot terminal operation")
	}
}

func (w *workbenchTerminal) Close() {
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.closed {
		return
	}
	w.closed = true
	if w.id != "" {
		w.r.terminals.close(w.id)
		w.id = ""
	}
}
