package host

import (
	"context"
	"encoding/json"
	"slices"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

// A confirmation belongs to one live control registration. Neither the plan
// nor its app selection is serialized. A durable queue item only records that
// it must never fall through to an unrestricted executor.
type phonePlan struct {
	phoneIntent
	id, bot, session, original, text, scope, pkg string
	expires                                      time.Time
}

const phonePlanTTL = 2 * time.Minute

func (p *phonePlan) valid(id, sid string) bool {
	return p != nil && p.id == id && p.session == sid && time.Now().Before(p.expires)
}

func (r *Runtime) planPhone(peer link.Request, raw json.RawMessage) (any, error) {
	var req struct {
		BotID, SessionID, Text, Target, RequestID string
		Agent, AsGoal                             bool
	}
	if peer.DeviceID != r.cfg.mobileDevice || json.Unmarshal(raw, &req) != nil || req.RequestID == "" || len(req.RequestID) > 128 ||
		!slices.Contains([]string{"phone", "auto", "computer"}, req.Target) {
		return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Invalid mobile request."}
	}
	text := strings.TrimSpace(req.Text)

	if req.Target == "computer" {
		return object{"target": "computer"}, nil
	}
	if len(text) > 8192 && parsePhoneIntent(text, req.Target).target == "computer" {
		return object{"target": "computer"}, nil
	}
	if len(text) == 0 || len(text) > 8192 {
		return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Send a short phone command."}
	}
	var response object
	r.read(func(st *teamState) {
		bot := st.bot(req.BotID)
		owner := st.idx.owners[req.SessionID]
		policy := phonePolicyOf(bot)
		if bot == nil || currentPart(bot) != req.SessionID || owner.Kind != turns.PrivateChat || owner.Background || owner.BotID != req.BotID || policy.DeviceID != peer.DeviceID {
			return
		}
		c := &r.phoneControl
		c.mu.Lock()
		defer c.mu.Unlock()
		d := c.devices[peer.DeviceID]
		if d == nil || d.tunnel != peer.TunnelID {
			return
		}
		g := d.current()
		var intent phoneIntent
		if req.Agent {
			recent := g != nil && g.bot == req.BotID && g.session == req.SessionID && len(g.recent) > 0
			intent = agentPhoneIntent(text, req.Target, recent, req.AsGoal)
		} else {
			intent = parsePhoneIntent(text, req.Target)
		}
		if intent.target != "phone" {
			response = object{"target": intent.target}
			return
		}
		// A lost planning response must not mint two confirmations on retry.
		if d.recentPlans == nil {
			d.recentPlans = make(map[string]time.Time)
		}
		now := time.Now()
		for id, expiry := range d.recentPlans {
			if !now.Before(expiry) {
				delete(d.recentPlans, id)
			}
		}
		if _, duplicate := d.recentPlans[req.RequestID]; duplicate || len(d.recentPlans) >= 128 {
			return
		}
		d.recentPlans[req.RequestID] = now.Add(phonePlanTTL)
		plan := &phonePlan{phoneIntent: intent, id: uuid.NewString(), bot: req.BotID, session: req.SessionID, original: req.RequestID, text: text, expires: time.Now().Add(phonePlanTTL)}
		response = object{"target": "phone", "action": intent.action(), "query": intent.query, "write": intent.write, "mode": policy.Mode, "planId": plan.id, "ttlMs": phonePlanTTL.Milliseconds(), "active": g != nil, "paused": false}
		if intent.followUp {
			response["followUp"] = true
		}
		if g != nil {
			if !g.matches(bot, peer.DeviceID) || g.bot != req.BotID {
				response = nil
				return
			}
			plan.scope = g.scope
			response["apps"], response["mode"], response["paused"] = slices.Clone(g.apps), g.mode, g.paused
		}
		d.plan = plan
	})
	if response == nil {
		return nil, &link.CallError{Code: "CONTROL_DENIED", Message: "Check the current chat and stop any other phone session."}
	}
	return response, nil
}

func (r *Runtime) routePhoneInput(ctx context.Context, body, fields object, sid, text, id string) (bool, error) {
	planID := str(body["phonePlanId"])
	target := str(body["phoneTarget"])
	if target != "" && (target != "computer" || planID != "" || fields["workbenchInput"] != "phone") {
		return true, invalid("Invalid phone target.")
	}
	if planID != "" {
		target = "phone"
	}
	intent := parsePhoneIntent(text, target)
	if intent.target == "computer" {
		delete(fields, "phoneScope")
		if target == "computer" {
			fields["phoneTarget"] = "computer"
		}
		return false, nil
	}
	fields["phoneTask"] = intent.action()
	if intent.target == "choose" {
		fields["phoneTask"] = "choose"
	}
	c := &r.phoneControl
	c.mu.Lock()
	defer c.mu.Unlock()
	d := c.devices[r.cfg.mobileDevice]
	stale := refused("Phone request expired or changed. Check the chat and send again.")
	if fields["workbenchInput"] != "phone" || d == nil || team.PhoneTunnel(ctx) != d.tunnel {
		if planID != "" {
			return true, stale
		}
		return true, nil
	}
	g := d.current()
	var plan phonePlan
	if planID != "" {
		p := d.plan
		if !p.valid(planID, sid) || p.text != text || id == p.original || str(body["requestId"]) == "" {
			return true, stale
		}
		plan = *p
		fields["phoneTask"] = plan.action()
		d.plan = nil
	} else {
		// Legacy phones still use the manual grant screen. Never infer a
		// package from a partial name, or from a single allowlist entry.
		if intent.target != "phone" || g == nil || g.session != sid {
			return true, nil
		}
		plan = phonePlan{phoneIntent: intent, session: sid, bot: g.bot, scope: g.scope, text: text, expires: time.Now().Add(phonePlanTTL)}
	}
	if plan.action() == "help" || plan.action() == "handoff" && plan.scope == "" {
		return true, nil
	}
	if g == nil || g.bot != plan.bot || g.session != sid || g.scope != plan.scope || fields["phoneScope"] != g.scope || g.paused || plan.write && g.mode != "control" {
		if planID == "" {
			return true, nil
		}
		return true, stale
	}
	if plan.agent {
		plan.pkg = str(body["phonePackage"])
		if len(g.apps) != 1 || plan.pkg != g.apps[0] || !plan.write || g.mode != "control" {
			return true, refused("Select one allowed app for this task.")
		}
	}
	if plan.action() == "open" {
		pkg := str(body["phonePackage"])
		if planID == "" {
			pkg = plan.query
		}
		if !slices.Contains(g.apps, pkg) {
			if planID == "" {
				fields["phoneTask"] = "package"
				return true, nil
			}
			return true, refused("App not allowed for this phone session.")
		}
		plan.steps[0].args["package"] = pkg
	}
	if g.inputs == nil {
		g.inputs = make(map[string]phonePlan)
	}
	for k, v := range g.inputs {
		if time.Now().After(v.expires) {
			delete(g.inputs, k)
		}
	}
	if len(g.inputs) >= 32 {
		return true, refused("Too many pending phone commands.")
	}
	g.inputs[id] = plan
	return true, nil
}

func (c *phoneControl) claimPlan(b phoneBinding, turn int64, id, text string) (phonePlan, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	g := c.devices[b.device].current()
	if g == nil || g != b.grant || g.turn != turn || g.paused || g.scope != b.scope {
		return phonePlan{}, false
	}
	p, ok := g.inputs[id]
	delete(g.inputs, id)
	return p, ok && p.text == text && p.scope == g.scope && p.session == b.sid && time.Now().Before(p.expires)
}
