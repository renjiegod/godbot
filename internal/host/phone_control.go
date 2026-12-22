package host

import (
	"context"
	"encoding/json"
	"errors"
	"regexp"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

// Only the browser's per-Bot ceiling survives a restart. A phone must register
// on its authenticated tunnel and grant a fresh, shorter-lived session itself.
const (
	phoneLifetime = 10 * time.Minute
	phonePoll     = 12 * time.Second
	phoneTimeout  = 15 * time.Second
	phoneIdle     = 32 * time.Second
)

type phonePolicy struct {
	DeviceID string `json:"deviceId"`
	Mode     string `json:"mode"`
}

func phonePolicyOf(bot object) phonePolicy {
	p := obj(bot["phoneControl"])
	if id, mode := str(p["deviceId"]), str(p["mode"]); id != "" && (mode == "view" || mode == "control") {
		return phonePolicy{id, mode}
	}
	return phonePolicy{Mode: "off"}
}

type phoneControl struct {
	decide func(context.Context, string, string, string) (string, error)
	// Lock order: team state before this mutex. Never wait for a phone while locked.
	mu      sync.Mutex
	devices map[string]*phoneDevice
	closed  bool
}
type phoneDevice struct {
	name, tunnel string
	plan         *phonePlan
	grant        *phoneGrant
	recentPlans  map[string]time.Time
}
type phoneGrant struct {
	scope                  string
	inputs                 map[string]phonePlan
	recent                 []phoneExchange
	cancelDecision         context.CancelFunc
	turn                   int64
	id, bot, session, mode string
	apps                   []string
	visual                 bool
	expires, lastPoll      time.Time
	paused, polling        bool
	wake                   chan struct{}
	pending                *phoneCommand
	last                   string
	completed              int
}
type phoneCommand struct {
	id, action     string
	turn           int64
	args           object
	deadline       time.Time
	taken, checked bool
	done           chan phoneAnswer
}
type phoneAnswer struct {
	result json.RawMessage
	err    error
}

func (g *phoneGrant) notify() {
	close(g.wake)
	g.wake = make(chan struct{})
}

func (g *phoneGrant) finish(a phoneAnswer) {
	if g.pending != nil {
		g.pending.done <- a
		g.pending = nil
	}
}

func (g *phoneGrant) pause() {
	g.paused = true
	g.inputs = nil
	g.recent = nil
	if g.cancelDecision != nil {
		g.cancelDecision()
		g.cancelDecision = nil
	}
	g.turn = 0
	// Previously queued owner prompts cannot resume access after a handoff.
	g.scope = uuid.NewString()
}

func (g *phoneGrant) matches(bot object, device string) bool {
	p := phonePolicyOf(bot)
	return bot != nil && currentPart(bot) == g.session && p.DeviceID == device &&
		(p.Mode == "control" || (p.Mode == "view" && g.mode == "view"))
}

// A conversation switch or Bot removal must also wake a long poll when
// neither the browser pane nor a model is currently checking the grant.
func (c *phoneControl) teamSaved(st *teamState) {
	c.mu.Lock()
	defer c.mu.Unlock()
	for id, d := range c.devices {
		if p := d.plan; p != nil && currentPart(st.bot(p.bot)) != p.session {
			d.plan = nil
		}
		if g := d.current(); g != nil && !g.matches(st.bot(g.bot), id) {
			d.revoke()
		}
	}
}

func (d *phoneDevice) revoke() {
	d.plan = nil
	if g := d.grant; g != nil {
		if g.cancelDecision != nil {
			g.cancelDecision()
			g.cancelDecision = nil
		}
		g.finish(phoneAnswer{err: refused("Phone control ended. Check the phone before repeating an action.")})
		g.notify()
		d.grant = nil
	}
}

func (d *phoneDevice) current() *phoneGrant {
	if d == nil {
		return nil
	}
	if g := d.grant; g != nil && (!time.Now().Before(g.expires) || time.Since(g.lastPoll) > phoneIdle) {
		d.revoke()
	}
	return d.grant
}

func (c *phoneControl) close() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.closed = true
	for _, d := range c.devices {
		d.revoke()
	}
	c.devices = nil
}

func (c *phoneControl) revokeBot(bot string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	for _, d := range c.devices {
		if d.grant != nil && d.grant.bot == bot {
			d.revoke()
		}
	}
}

func (r *Runtime) phoneControlSettings(ctx context.Context, caller team.Caller, body object) team.Reply {
	if caller != team.BrowserOwner {
		return reply(nil, refused("Manage phone control in the local workbench."))
	}
	return r.botPhonePolicy(ctx, body)
}

// A Bot editor can limit or revoke access. Only the actual phone can
// authorize a session, approve apps or resume control.
func (r *Runtime) botPhonePolicy(ctx context.Context, body object) team.Reply {
	if r.cfg.AccountPhone == nil {
		return reply(nil, refused("Phone control is unavailable on this workbench."))
	}
	id := str(body["botId"])
	c := &r.phoneControl
	switch str(body["action"]) {
	case "configure":
		mode, device := str(body["mode"]), str(body["deviceId"])
		if mode != "off" && mode != "view" && mode != "control" {
			return reply(nil, invalid("Choose Off, View only or Control."))
		}
		err := r.change(ctx, func(st *teamState) error {
			bot := st.bot(id)
			if bot == nil {
				return refused("Unknown Bot.")
			}
			if mode == "off" {
				delete(bot, "phoneControl")
			} else {
				c.mu.Lock()
				online := c.devices[device] != nil
				c.mu.Unlock()
				if !online {
					return refused("Open Phone control on the selected phone first.")
				}
				bot["phoneControl"] = object{"deviceId": device, "mode": mode}
			}
			st.touchEntity("bots", id)
			return nil
		}, func(tx *store.WriteTx) error {
			tx.AfterCommit(func() { c.revokeBot(id) })
			return nil
		})
		if err != nil {
			return reply(nil, err)
		}
	case "stop":
		c.revokeBot(id)
	case "view":
	default:
		return reply(nil, invalid("Unknown phone control setting."))
	}
	var view object
	r.read(func(st *teamState) {
		bot := st.bot(id)
		if bot == nil {
			return
		}
		p := phonePolicyOf(bot)
		c.mu.Lock()
		defer c.mu.Unlock()
		devices := []object{}
		for _, key := range sortedPhoneIDs(c.devices) {
			d := c.devices[key]
			devices = append(devices, object{"deviceId": key, "name": d.name})
		}
		view = object{"policy": p, "devices": devices, "active": false}
		if g := c.devices[p.DeviceID].current(); g != nil && g.bot == id {
			if g.session != currentPart(bot) {
				c.devices[p.DeviceID].revoke()
				return
			}
			view["active"], view["paused"], view["mode"], view["visual"] = true, g.paused, g.mode, g.visual
			view["expiresAt"], view["last"], view["completed"] = g.expires.UnixMilli(), g.last, g.completed
			view["appCount"] = len(g.apps)
			if g.pending != nil {
				view["pending"] = g.pending.action
			}
		}
	})
	if view == nil {
		return reply(nil, refused("Unknown Bot."))
	}
	return team.Success(view)
}

func sortedPhoneIDs(devices map[string]*phoneDevice) []string {
	ids := make([]string, 0, len(devices))
	for id := range devices {
		ids = append(ids, id)
	}
	slices.Sort(ids)
	return ids
}

type phoneRequest struct {
	PlanID string          `json:"planId"`
	Name   string          `json:"name"`
	BotID  string          `json:"botId"`
	Mode   string          `json:"mode"`
	Apps   []string        `json:"apps"`
	Visual bool            `json:"visual"`
	Grant  string          `json:"grantId"`
	ID     string          `json:"id"`
	OK     bool            `json:"ok"`
	Result json.RawMessage `json:"result"`
	Error  string          `json:"error"`
}

var phonePackage = regexp.MustCompile(`^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$`)

func (r *Runtime) phoneRPC(ctx context.Context, peer link.Request, method string, raw json.RawMessage) (any, error) {
	var req phoneRequest
	if peer.DeviceID == "" || peer.TunnelID == "" || len(raw) > 2<<20 || json.Unmarshal(raw, &req) != nil || ctx.Err() != nil {
		return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Invalid phone control request."}
	}
	c := &r.phoneControl
	if method == "control.plan" {
		return r.planPhone(peer, raw)
	}
	if method == "control.info" || method == "control.start" {
		return r.phoneRegister(ctx, peer, req, method == "control.start")
	}
	if method == "control.next" {
		return c.next(ctx, peer, req.Grant)
	}
	if method == "control.check" {
		r.mu.Lock()
		defer r.mu.Unlock()
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	d := c.devices[peer.DeviceID]
	g := d.current()
	if g == nil || g.id != req.Grant || d.tunnel != peer.TunnelID {
		return nil, phoneEnded()
	}
	switch method {
	case "control.check":
		cmd := g.pending
		if !g.matches(r.st.bot(g.bot), peer.DeviceID) {
			d.revoke()
			return nil, phoneEnded()
		}
		if g.paused || cmd == nil || cmd.id != req.ID || cmd.turn != g.turn || !cmd.taken || cmd.checked || time.Until(cmd.deadline) < time.Millisecond {
			return nil, &link.CallError{Code: "STALE_COMMAND", Message: "This action is no longer available."}
		}
		cmd.checked = true
		return object{"ok": true, "ttlMs": time.Until(cmd.deadline).Milliseconds()}, nil
	case "control.stop":
		d.revoke()
	case "control.pause", "control.resume":
		g.paused = method == "control.pause"
		if g.paused {
			d.plan = nil
			g.pause()
			g.finish(phoneAnswer{err: refused("The user paused phone control. Do not retry the action.")})
		}
		g.notify()
	case "control.result":
		cmd := g.pending
		if cmd == nil || cmd.id != req.ID || cmd.turn != g.turn || !cmd.checked || !time.Now().Before(cmd.deadline) {
			return nil, &link.CallError{Code: "STALE_COMMAND", Message: "This action is no longer pending."}
		}
		a := phoneAnswer{result: req.Result}
		if !req.OK {
			message := strings.TrimSpace(req.Error)
			if message == "" || len(message) > 300 {
				message = "The phone declined this action."
			}
			a.err = errors.New(message)
		} else if len(req.Result) == 0 || req.Result[0] != '{' || (cmd.action != "screenshot" && len(req.Result) > 96<<10) {
			a.err = refused("Invalid phone response.")
		}
		var outcome struct {
			Paused bool `json:"paused"`
		}
		_ = json.Unmarshal(req.Result, &outcome)
		if cmd.action == "handoff" || outcome.Paused {
			g.pause()
			d.plan = nil
			if cmd.action != "handoff" {
				a.err = refused("Phone control paused for user takeover. Do not retry the action.")
			}
		}
		if a.err == nil {
			g.last = cmd.action
			g.completed++
		}
		g.finish(a)
		g.notify()
	default:
		return nil, &link.CallError{Code: "METHOD_NOT_FOUND", Message: "Unknown phone control method."}
	}
	return object{"ok": true}, nil
}

func phoneEnded() error {
	return &link.CallError{Code: "CONTROL_ENDED", Message: "Phone control ended. Start a new session on the phone."}
}

func (r *Runtime) phoneRegister(ctx context.Context, peer link.Request, req phoneRequest, start bool) (any, error) {
	c := &r.phoneControl
	var response object
	r.read(func(st *teamState) {
		c.mu.Lock()
		defer c.mu.Unlock()
		if c.closed || ctx.Err() != nil {
			return
		}
		id := peer.DeviceID
		d := c.devices[id]
		if !start {
			if d == nil || d.tunnel != peer.TunnelID {
				if d != nil {
					d.revoke()
				}
				d = &phoneDevice{tunnel: peer.TunnelID}
				if c.devices == nil {
					c.devices = make(map[string]*phoneDevice)
				}
				c.devices[id] = d
				context.AfterFunc(ctx, func() {
					c.mu.Lock()
					defer c.mu.Unlock()
					if c.devices[id] == d {
						d.revoke()
						delete(c.devices, id)
					}
				})
			}
			name := strings.TrimSpace(req.Name)
			if name == "" || len(name) > 96 || strings.ContainsAny(name, "\r\n\x00") {
				name = "Android"
			}
			d.name = name
			bots := []object{}
			for _, key := range st.order["bots"] {
				bot := st.bot(key)
				if p := phonePolicyOf(bot); p.DeviceID == id {
					bots = append(bots, object{"botId": key, "name": str(bot["name"]), "mode": p.Mode})
				}
			}
			response = object{"deviceId": id, "bots": bots}
			return
		}
		bot := st.bot(req.BotID)
		p := phonePolicyOf(bot)
		if d == nil || d.tunnel != peer.TunnelID || d.current() != nil || p.DeviceID != id ||
			(req.Mode != "view" && !(req.Mode == "control" && p.Mode == "control")) ||
			len(req.Apps) == 0 || len(req.Apps) > 32 {
			return
		}
		for _, pkg := range req.Apps {
			if len(pkg) > 220 || !phonePackage.MatchString(pkg) {
				return
			}
		}
		session := currentPart(bot)
		if owner := st.idx.owners[session]; owner.Kind != turns.PrivateChat || owner.BotID != req.BotID || owner.Background {
			return
		}
		g := &phoneGrant{id: uuid.NewString(), scope: uuid.NewString(), bot: req.BotID, session: session, mode: req.Mode, apps: req.Apps, visual: req.Visual,
			expires: time.Now().Add(phoneLifetime), lastPoll: time.Now(), wake: make(chan struct{})}
		if req.PlanID != "" {
			p := d.plan
			if !p.valid(req.PlanID, session) || p.scope != "" || p.bot != req.BotID || len(req.Apps) != 1 || req.Visual || p.write && req.Mode != "control" || !p.write && req.Mode != "view" || p.action() == "help" || p.action() == "handoff" {
				return
			}
			p.scope = g.scope
		} else {
			d.plan = nil
		}
		d.grant = g
		response = object{"grantId": g.id, "ttlMs": phoneLifetime.Milliseconds()}
	})
	if response == nil {
		return nil, &link.CallError{Code: "CONTROL_DENIED", Message: "Check the selected Bot, phone and access level in the workbench."}
	}
	return response, nil
}

func (c *phoneControl) next(ctx context.Context, peer link.Request, grant string) (object, error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	d := c.devices[peer.DeviceID]
	g := d.current()
	if g == nil || g.id != grant || d.tunnel != peer.TunnelID || ctx.Err() != nil {
		return nil, phoneEnded()
	}
	if g.polling {
		return nil, &link.CallError{Code: "CONTROL_BUSY", Message: "Already waiting for a phone command."}
	}
	g.lastPoll = time.Now()
	g.polling = true
	defer func() { g.polling = false }()
	if g.pending == nil || g.pending.taken || g.paused {
		wake := g.wake
		timer := time.NewTimer(min(phonePoll, time.Until(g.expires)))
		c.mu.Unlock()
		select {
		case <-ctx.Done():
		case <-timer.C:
		case <-wake:
		}
		timer.Stop()
		c.mu.Lock()
	}
	if ctx.Err() != nil || d.current() != g {
		return nil, phoneEnded()
	}
	g.lastPoll = time.Now()
	answer := object{"paused": g.paused}
	if cmd := g.pending; cmd != nil && !cmd.taken && !g.paused {
		ttl := time.Until(cmd.deadline).Milliseconds()
		if ttl > 0 {
			cmd.taken = true
			answer["command"] = object{"id": cmd.id, "action": cmd.action, "args": cmd.args, "ttlMs": ttl}
		}
	}
	return answer, nil
}
