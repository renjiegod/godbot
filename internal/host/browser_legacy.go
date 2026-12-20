package host

import (
	"context"
	"slices"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

const legacyBrowserNote = "The user is controlling this browser."

type legacyBrowserHold struct {
	holder  string
	reason  string
	expires time.Time
}

func legacyBrowserHolder(ctx context.Context, caller team.Caller) string {
	switch caller {
	case team.BrowserOwner:
		return "profile-browser"
	case team.PhoneOwner:
		if id := team.PhoneDevice(ctx); id != "" {
			return "paired-phone:" + id
		}
	}
	return ""
}

func (r *Runtime) legacyBrowserEndpoint(ctx context.Context, caller team.Caller, endpoint string, body object) team.Reply {
	holder := legacyBrowserHolder(ctx, caller)
	if holder == "" {
		return team.Failure("bot/refused", "Browser control requires the profile owner.")
	}
	botID := str(body["botId"])
	partID := (teamView{r}).ChatOf(botID)
	if !browserProfileID.MatchString(botID) || partID == "" {
		return team.Failure("bot/not-found", "Unknown Bot")
	}
	if endpoint == "browser-give-back" {
		if value, present := body["outcome"]; present && !slices.Contains([]string{"done", "skip", "returned"}, str(value)) {
			return team.Failure("bot/invalid", "Nothing to send")
		}
	}
	if !r.BrowserViewerAvailable() {
		if endpoint == "browser-stop" {
			return reply(true, r.stopBrowserWork(ctx, botID, partID))
		}
		return team.Failure("bot/browser-off", "Bot browsers are off on this host")
	}
	entry, err := r.browsers.entry(botID)
	if err != nil {
		return reply(nil, err)
	}
	result := r.browsers.legacyOperation(ctx, entry, endpoint, holder, botID, partID, body)
	if !result.OK || endpoint != "browser-stop" {
		return result
	}
	return reply(true, r.stopBrowserWork(ctx, botID, partID))
}

func (v *browserViews) legacyOperation(ctx context.Context, entry *browserView, endpoint, holder, botID, partID string, body object) team.Reply {
	entry.mu.Lock()
	defer entry.mu.Unlock()
	if (teamView{v.r}).ChatOf(botID) != partID {
		return team.Failure("bot/stale", "The Bot has changed conversations")
	}
	if err := v.bindSession(ctx, entry, botID, partID); err != nil {
		return reply(nil, err)
	}
	prompt := entry.handoff.Load()
	if value, has := body["callId"]; endpoint == "browser-give-back" && has && (prompt == nil || prompt.callID != str(value)) {
		return team.Failure("bot/stale", "This handoff is no longer open")
	}
	if !entry.isOpen() {
		if endpoint == "browser-stop" {
			return team.Success(true)
		}
		return team.Failure("bot/not-found", "This Bot has no open browser")
	}
	hold := entry.legacyHold.Load()
	mine := hold != nil && hold.holder == holder
	if endpoint == "browser-frame" {
		frame, err := v.frame(ctx, entry, object{}, mine)
		if err != nil {
			return reply(nil, err)
		}
		if mine {
			entry.legacyHold.Store(&legacyBrowserHold{holder, hold.reason, entry.leaseUntil})
		}
		return team.Success(object{"mime": "image/jpeg", "data": frame["data"], "url": frame["url"], "title": frame["title"]})
	}
	if endpoint == "browser-give-back" {
		if !mine && (entry.lease != "" || prompt == nil || prompt.callID != str(body["callId"])) {
			return team.Failure("bot/forbidden", "This browser is not held by this client")
		}
		if prompt != nil {
			if err := v.answerHandoff(ctx, entry, prompt, str(body["outcome"])); err != nil {
				return reply(nil, err)
			}
		}
		entry.lease = ""
		entry.legacyHold.Store(nil)
		v.r.liveChanged()
		return team.Success(true)
	}
	if entry.lease != "" && !mine {
		return team.Failure("bot/forbidden", "Another client is controlling this browser")
	}
	entry.resetActions()
	reason := "takeover"
	if endpoint == "browser-stop" {
		entry.handoff.Store(nil)
		reason = "stopped"
	}
	if entry.lease == "" {
		entry.lease = uuid.NewString()
	}
	entry.leaseUntil, entry.expired = time.Now().Add(v.leaseTime), false
	entry.legacyHold.Store(&legacyBrowserHold{holder, reason, entry.leaseUntil})
	v.r.liveChanged()
	return team.Success(true)
}

// BrowserViewerAvailable reports whether this host has a Bot browser environment.
func (r *Runtime) BrowserViewerAvailable() bool {
	return len(r.browsers.configuredTargets()) > 0
}

func (v *browserViews) legacyHolds() object {
	v.mu.Lock()
	defer v.mu.Unlock()
	var out object
	now := time.Now()
	for botID, entry := range v.byBot {
		hold := entry.legacyHold.Load()
		held := hold != nil && now.Before(hold.expires)
		prompt := entry.handoff.Load()
		if !held && prompt == nil {
			continue
		}
		if out == nil {
			out = object{}
		}
		if prompt != nil {
			by := "bot"
			if held {
				by = "user"
			}
			out[botID] = object{"by": by, "reason": prompt.reason, "note": prompt.note, "callId": prompt.callID, "sessionId": prompt.session}
		} else {
			out[botID] = object{"by": "user", "reason": hold.reason, "note": legacyBrowserNote}
		}
	}
	return out
}

func (r *Runtime) stopBrowserWork(ctx context.Context, botID, partID string) error {
	if r.engine.Running(partID) {
		if _, err := r.engine.StopChat(ctx, botID, partID); err != nil {
			return err
		}
	}
	var roomIDs []string
	r.read(func(st *teamState) {
		for _, room := range st.all("rooms") {
			if slices.Contains(strs(room["members"]), botID) {
				roomIDs = append(roomIDs, str(room["id"]))
			}
		}
	})
	for _, roomID := range roomIDs {
		r.stopMemberWork(ctx, roomID, botID)
	}
	return nil
}

type browserHandoff struct{ session, callID, reason, note string }

func (r *Runtime) browserHandoff(e *browserView, call agent.ToolCall, args browserToolArgs) (agent.ToolResult, error) {
	switch args.Reason {
	case "login", "payment", "captcha", "other":
	default:
		return agent.ToolResult{}, invalid("Choose a browser handoff reason.")
	}
	e.resetActions()
	hold := &browserHandoff{call.SessionID, firstString(call.CallID, r.cfg.NewID()), args.Reason, clip(r.redactStored(args.Note), 300)}
	e.handoff.Store(hold)
	r.liveChanged()
	result := agent.TextResult("Waiting for the user (" + hold.reason + "). " + hold.note + " Use browser_resume after they give it back.")
	result.ConcludesTurn = true
	return result, nil
}

// The caller holds entry.mu. An owner answer is sent only to the session
// that created the card. Failed delivery leaves the card answerable.
func (v *browserViews) answerHandoff(ctx context.Context, entry *browserView, hold *browserHandoff, outcome string) error {
	if entry.session != hold.session || !entry.handoff.CompareAndSwap(hold, nil) {
		return refusal{"bot/stale", "This handoff is no longer open"}
	}
	entry.resetActions()
	var text string
	switch outcome {
	case "done":
		text = "The user finished this step and gave the browser back. Take a browser_snapshot before continuing."
	case "skip":
		outcome = "skipped"
		text = "The user skipped this step and gave the browser back. Do not retry this step."
	default:
		outcome = "returned"
		text = "The user gave the browser back. Do not assume the step is finished. Take a browser_snapshot."
	}
	reply := object{"kind": "answer_to_pending_handoff", "tool": "browser_handoff", "callId": hold.callID, "reason": hold.reason, "note": hold.note, "outcome": outcome, "message": text}
	source := turns.Source{Kind: turns.KindQuestionReply, CallID: hold.callID, Outcome: "answered"}
	msg := turns.Message{ID: v.r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(jsStringify(reply))}, Source: mustJSON(source)}
	if err := v.r.engine.Followup(ctx, hold.session, msg); err != nil {
		entry.handoff.Store(hold)
		return err
	}
	v.r.liveChanged()
	return nil
}
