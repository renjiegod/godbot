package host

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/computer"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

const nativeWindowToolName = "godbot_observe_local_window"
const nativeWindowOwnerID = "godbot-native-window-owner"
const nativeWindowHoldNote = "The user is operating the computer."
const nativeWindowBusy = "The local Mac companion is busy. Try again from a new owner message."

type botWindowObserver interface {
	BotWindowObservationConfigured() bool
	CheckBotWindowObservation(context.Context) error
	ObserveBotWindow(context.Context, computer.BotWindowObservationRequest) (computer.BotWindowObservationResult, error)
}

type nativeWindowPolicy struct {
	bots    map[string]uint64
	holds   map[string]string
	control map[string]nativeControlTurn
}

func (p *nativeWindowPolicy) revoke(botID string) {
	if p.bots == nil {
		p.bots = map[string]uint64{}
	}
	p.bots[botID]++
	delete(p.control, botID)
}

type nativeWindowPermit struct {
	botID string
	bot   uint64
	level string
}

func (r *Runtime) nativeWindowObserver() botWindowObserver {
	observer, _ := r.cfg.ComputerService.(botWindowObserver)
	if observer == nil || !observer.BotWindowObservationConfigured() {
		return nil
	}
	return observer
}

func nativeWindowOwner(ctx context.Context, caller team.Caller) bool {
	return caller == team.BrowserOwner || caller == team.PhoneOwner && team.PhoneDevice(ctx) != "" && !team.WorkbenchSession(ctx)
}

func nativeWindowOwnerInput(inputs []turns.Message) bool {
	for _, input := range inputs {
		var source turns.Source
		var principal object
		if json.Unmarshal(input.Source, &source) != nil || source.Kind != turns.KindUser ||
			json.Unmarshal(source.Principal, &principal) != nil || str(principal["userId"]) != nativeWindowOwnerID {
			return false
		}
	}
	return len(inputs) != 0
}

// Read policy and current part under the same state lock.
func (r *Runtime) nativeWindowBot(sessionID string) string {
	return r.nativeWindowPermit(sessionID).botID
}

func (r *Runtime) nativeWindowPermit(sessionID string) nativeWindowPermit {
	var permit nativeWindowPermit
	r.read(func(st *teamState) {
		permit = r.nativeWindowPermitLocked(st, sessionID)
	})
	return permit
}

func (r *Runtime) nativeWindowPermitLocked(st *teamState, sessionID string) nativeWindowPermit {
	owner := st.idx.owners[sessionID]
	if owner.Kind != turns.PrivateChat || owner.Background || !browserProfileID.MatchString(owner.BotID) ||
		r.windowPolicy.holds[owner.BotID] != "" {
		return nativeWindowPermit{}
	}
	bot := st.bot(owner.BotID)
	if bot == nil || !yes(bot["private"]) || currentPart(bot) != sessionID {
		return nativeWindowPermit{}
	}
	level := team.NativeComputerLevel(obj(bot["computer"]))
	if level == "off" {
		return nativeWindowPermit{}
	}
	return nativeWindowPermit{botID: owner.BotID, bot: r.windowPolicy.bots[owner.BotID], level: level}
}

func (r *Runtime) nativeWindowControl(ctx context.Context, caller team.Caller, endpoint string, body object) team.Reply {
	if !nativeWindowOwner(ctx, caller) {
		return team.Failure("bot/refused", "Local window control requires the profile owner.")
	}
	botID := str(body["botId"])
	if !browserProfileID.MatchString(botID) {
		return reply(nil, invalid("Unknown Bot."))
	}
	outcome := str(body["outcome"])
	callID := str(body["callId"])
	takeover := endpoint == "computer-takeover" || endpoint == "computer-hold-answer" && outcome == "takeover"
	canTakeover := takeover && r.nativeWindowObserver() != nil
	r.windowControlMu.Lock()
	defer r.windowControlMu.Unlock()

	var sessionID, holdID string
	r.read(func(st *teamState) {
		bot := st.bot(botID)
		if bot == nil || !yes(bot["private"]) {
			return
		}
		sessionID = currentPart(bot)
		holdID = r.windowPolicy.holds[botID]
		level := team.NativeComputerLevel(obj(bot["computer"]))
		eligible := level != "off"
		if canTakeover && eligible && holdID == "" && sessionID != "" && callID == "" {
			if r.windowPolicy.holds == nil {
				r.windowPolicy.holds = map[string]string{}
			}
			holdID = r.cfg.NewID()
			r.windowPolicy.holds[botID] = holdID
			// Invalidate a frame already acquired by the outgoing tool, including
			// when the owner returns control before the model reads the frame.
			r.windowPolicy.revoke(botID)
		}
	})
	if sessionID == "" {
		return reply(nil, refused("Local window control requires a private Bot chat."))
	}
	if endpoint == "computer-hold-answer" && callID != "" && callID != holdID {
		return team.Success(false)
	}
	if takeover {
		if holdID == "" {
			return reply(nil, refused("Local window observation is unavailable for this Bot."))
		}
		r.cancelNativeWindows(botID)
		r.liveChanged()
		return team.Success(true)
	}
	if holdID == "" {
		return team.Success(false)
	}
	if err := r.ensureSession(ctx, sessionID); err != nil {
		return reply(nil, err)
	}
	if endpoint == "computer-handback" {
		const message = "The user handed the computer back. Look at the app again before you go on."
		if err := r.engine.Prompt(ctx, turns.PromptRequest{RequestID: "computer-handback:" + holdID,
			SessionID: sessionID, Mode: turns.ModeQueue, Content: []llm.Block{llm.Text(message)}}); err != nil {
			return reply(nil, err)
		}
	} else {
		settled, message := "done", "The user finished this step and gave the computer back. Look at the app again before you go on."
		if outcome == "skip" {
			settled, message = "skipped", "The user skipped this step and took the computer back. Do not retry it. Do what you can without it, or tell the user you cannot."
		}
		text := jsStringify(object{"kind": "answer_to_pending_handoff", "tool": "computer_handoff",
			"callId": holdID, "reason": "takeover", "note": nativeWindowHoldNote, "outcome": settled, "message": message})
		source := turns.Source{Kind: turns.KindQuestionReply, CallID: holdID, Outcome: "answered"}
		if err := r.engine.Followup(ctx, sessionID, turns.Message{Role: llm.RoleUser,
			Content: []llm.Block{llm.Text(text)}, Source: mustJSON(source)}); err != nil {
			return reply(nil, err)
		}
	}
	r.mu.Lock()
	delete(r.windowPolicy.holds, botID)
	r.mu.Unlock()
	r.liveChanged()
	return team.Success(true)
}

func (r *Runtime) approveNativeWindow(parent context.Context, call agent.ToolCall, reason string, allowed, prepare func() bool,
	native computer.BotWindowObservationRequest) (computer.BotWindowObservationResult, error) {
	var empty computer.BotWindowObservationResult
	cancelled := refused("Local window observation was cancelled.")
	observer := r.nativeWindowObserver()
	if observer == nil || !allowed() {
		return empty, cancelled
	}
	if err := observer.CheckBotWindowObservation(parent); err != nil {
		if !allowed() {
			return empty, cancelled
		}
		if errors.Is(err, computer.ErrBotWindowObservationBusy) {
			return empty, refused(nativeWindowBusy)
		}
		return empty, refused("The matching local Mac companion is unavailable.")
	}

	ctx, cancel := context.WithCancel(parent)
	defer cancel()
	request := &desktopApproval{botID: native.BotID, sessionID: call.SessionID, turn: call.Turn, cancel: cancel, nativeWindow: true}
	pending := &r.desktopApprovals
	pending.mu.Lock()
	if ctx.Err() != nil || !allowed() {
		pending.mu.Unlock()
		return empty, cancelled
	}
	if pending.pending == nil {
		pending.pending = map[*desktopApproval]bool{}
	}
	pending.pending[request] = true
	pending.mu.Unlock()
	r.liveChanged()
	defer func() {
		pending.mu.Lock()
		delete(pending.pending, request)
		pending.mu.Unlock()
		r.liveChanged()
	}()

	outcome := r.Ask(ctx, call, reason)
	if outcome == Cancelled || ctx.Err() != nil || !allowed() {
		return empty, cancelled
	}
	if outcome != AllowedOnce {
		return empty, refused("Local window observation was not approved.")
	}
	if prepare != nil && !prepare() {
		return empty, refused("The previous window selection expired. Observe the window again before taking an action.")
	}
	frame, err := observer.ObserveBotWindow(ctx, native)
	if ctx.Err() != nil || !allowed() {
		clear(frame.PNG)
		return empty, cancelled
	}
	if errors.Is(err, computer.ErrBotWindowObservationBusy) {
		clear(frame.PNG)
		return empty, refused(nativeWindowBusy)
	}
	if errors.Is(err, computer.ErrBotWindowObservationUnavailable) {
		clear(frame.PNG)
		return empty, refused("The matching local Mac companion is unavailable.")
	}
	if err != nil {
		clear(frame.PNG)
		if native.Action != nil && errors.Is(err, computer.ErrBotWindowActionRefused) {
			return empty, refused("Input was refused. No action was sent. Observe the selected window before requesting input again.")
		}
		if native.Action != nil {
			return empty, refused("No updated frame was returned. Observe the window and check the result before trying any input again.")
		}
		return empty, refused("No local window was shared.")
	}

	pending.mu.Lock()
	defer pending.mu.Unlock()
	if !pending.pending[request] || ctx.Err() != nil || !allowed() {
		clear(frame.PNG)
		return empty, cancelled
	}
	return frame, nil
}

func nativeWindowImage(frame computer.BotWindowObservationResult) (llm.Image, error) {
	mediaType, size, err := session.DetectImage(frame.PNG)
	if err != nil || mediaType != "image/png" || size.Width != frame.Width || size.Height != frame.Height {
		return llm.Image{}, refused("The local companion returned an invalid window image.")
	}
	return llm.Image{MediaType: mediaType, Data: bytes.Clone(frame.PNG), Width: frame.Width, Height: frame.Height}, nil
}

func (r *Runtime) cancelNativeWindows(botID string) {
	pending := &r.desktopApprovals
	pending.mu.Lock()
	cancelled := false
	for request := range pending.pending {
		if request.nativeWindow && (botID == "" || request.botID == botID) {
			delete(pending.pending, request)
			request.cancel()
			cancelled = true
		}
	}
	pending.mu.Unlock()
	if cancelled {
		r.liveChanged()
	}
}
