package link

import (
	"bytes"
	"context"
	"encoding/json"
	"slices"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

const (
	WorkbenchDoctor       = "workbench.doctor"
	WorkbenchSessionDebug = "workbench.session-debug"
	doctorLifetime        = doctor.ShareMinutes * time.Minute
	doctorTimeout         = 6 * time.Second
)

// Doctor is deliberately a separate, local-only operation. A peer cannot
// select a second destination or request an arbitrary team endpoint.
type Doctor func(context.Context, Request, int) (doctor.Report, error)
type SessionDebug func(context.Context, Request, team.DebugQuery) (team.DebugSearch, error)

type diagnosis struct {
	mu      sync.Mutex
	host    Doctor
	session SessionDebug
	shares  map[string]*diagnosticShare
	events  []doctor.Event
}

type diagnosticShare struct {
	peer    Request
	expires time.Time
	done    chan struct{}
	stop    func() bool
	timer   *time.Timer
	pending *probe
}

type probe struct {
	Target string `json:"target"`
	ID     string `json:"id"`
	Limit  int    `json:"limit"`
	answer chan doctor.Report
}

type PhoneTarget struct {
	ID        string `json:"id"`
	ExpiresAt int64  `json:"expiresAt"`
}

func (p *Phone) SetDoctor(handler Doctor, session SessionDebug) {
	d := &p.diagnosis
	d.mu.Lock()
	defer d.mu.Unlock()
	d.host = handler
	d.session = session
	if handler == nil {
		for id := range d.shares {
			d.remove(id)
		}
	}
}

func (p *Phone) debugHandler() SessionDebug {
	p.diagnosis.mu.Lock()
	defer p.diagnosis.mu.Unlock()
	return p.diagnosis.session
}

func (p *Phone) sessionDebug(ctx context.Context, peer Request, data json.RawMessage) (any, error) {
	handler := p.debugHandler()
	if handler == nil {
		return nil, doctorError("METHOD_NOT_FOUND")
	}
	if len(data) > 512 || !json.Valid(data) {
		return nil, doctorError("INVALID_PARAMS")
	}
	var q team.DebugQuery
	d := json.NewDecoder(bytes.NewReader(data))
	d.DisallowUnknownFields()
	if d.Decode(&q) != nil || !q.Valid() {
		return nil, doctorError("INVALID_PARAMS")
	}
	return handler(ctx, peer, q)
}

func (d *diagnosis) handler() Doctor {
	d.mu.Lock()
	defer d.mu.Unlock()
	return d.host
}

func (d *diagnosis) record(s Status) {
	if s == StatusStopped {
		return
	}
	d.mu.Lock()
	defer d.mu.Unlock()
	level := "info"
	if s == StatusOffline {
		level = "warn"
	}
	if len(d.events) == doctor.MaxEvents {
		d.events = d.events[1:]
	}
	d.events = append(d.events, doctor.Event{At: time.Now().UnixMilli(), Source: "link", Code: doctor.Code(string(s)), Level: level})
}

// LinkChecks discloses only status and counts, never the server URL or
// device registry. A deliberately unused transport is informational.
func (p *Phone) LinkChecks(r *doctor.Report) []doctor.Event {
	p.mu.Lock()
	pair, account := p.link, p.accountLink
	blocked, login := p.blocked != "", p.account.Token != ""
	p.mu.Unlock()
	var count int64
	add := func(name string, l *HostLink, expected bool) {
		if l == nil {
			if expected {
				r.Add(name, "warn", "blocked")
			} else {
				r.Add(name, "info", "disabled")
			}
			return
		}
		status := l.Status()
		state := "ok"
		if status != StatusOnline {
			state = "warn"
		}
		if status == "" {
			status = StatusConnecting
		}
		r.Add(name, state, string(status))
		count += int64(len(l.ConnectedDevices()))
	}
	add("pairedRelay", pair, blocked)
	add("accountRelay", account, login)
	r.Metric("connections", "info", count)
	p.diagnosis.mu.Lock()
	defer p.diagnosis.mu.Unlock()
	return slices.Clone(p.diagnosis.events)
}

// Called with d.mu held. Each share belongs to the authenticated tunnel's
// context, including when Android is using the separate mobile workbench.
func (d *diagnosis) remove(target string) {
	if s := d.shares[target]; s != nil {
		delete(d.shares, target)
		close(s.done)
		s.stop()
		s.timer.Stop()
	}
}

func doctorError(code string) error {
	return &CallError{Code: code, Message: "The diagnostics request could not be completed."}
}

func (p *Phone) handleDoctor(ctx context.Context, peer Request, method string, data json.RawMessage) (any, error) {
	d := &p.diagnosis
	handler := d.handler()
	if handler == nil {
		return nil, doctorError("METHOD_NOT_FOUND")
	}
	if peer.TunnelID == "" || peer.DeviceID == "" || ctx.Err() != nil {
		return nil, doctorError("DEVICE_REVOKED")
	}
	if len(data) > doctor.MaxBytes+512 || !json.Valid(data) {
		return nil, doctorError("INVALID_PARAMS")
	}
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	if method == WorkbenchDoctor {
		var req struct {
			Limit *int `json:"limit"`
		}
		if dec.Decode(&req) != nil || req.Limit == nil || *req.Limit < 0 || *req.Limit > doctor.MaxEvents {
			return nil, doctorError("INVALID_PARAMS")
		}
		return handler(ctx, peer, *req.Limit)
	}
	if peer.MobileHomeKey() == "" {
		return nil, doctorError("FORBIDDEN")
	}
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.host == nil || ctx.Err() != nil {
		return nil, doctorError("DEVICE_REVOKED")
	}
	switch method {
	case "doctor.share":
		if dec.Decode(&struct{}{}) != nil || bytes.Equal(bytes.TrimSpace(data), []byte("null")) {
			return nil, doctorError("INVALID_PARAMS")
		}
		for id, s := range d.shares {
			if s.peer == peer {
				d.remove(id)
			}
		}
		if d.shares == nil {
			d.shares = map[string]*diagnosticShare{}
		}
		target := "phone-" + uuid.NewString()
		s := &diagnosticShare{peer: peer, expires: time.Now().Add(doctorLifetime), done: make(chan struct{})}
		d.shares[target] = s
		expire := func() { d.mu.Lock(); defer d.mu.Unlock(); d.remove(target) }
		s.stop = context.AfterFunc(ctx, expire)
		s.timer = time.AfterFunc(doctorLifetime, expire)
		return map[string]any{"target": target, "ttlMs": doctorLifetime.Milliseconds()}, nil
	case "doctor.stop", "doctor.result":
		var req struct {
			Target string          `json:"target"`
			ID     string          `json:"id"`
			Report json.RawMessage `json:"report"`
		}
		if dec.Decode(&req) != nil {
			return nil, doctorError("INVALID_PARAMS")
		}
		s := d.shares[req.Target]
		if s == nil || s.peer != peer || !time.Now().Before(s.expires) {
			return nil, doctorError("FORBIDDEN")
		}
		if method == "doctor.stop" {
			d.remove(req.Target)
			return true, nil
		}
		if s.pending == nil || req.ID != s.pending.ID {
			return nil, doctorError("FORBIDDEN")
		}
		report, err := doctor.Decode(req.Report, "android", s.pending.Limit)
		if err != nil {
			return nil, doctorError("INVALID_PARAMS")
		}
		s.pending.answer <- report
		s.pending = nil
		return true, nil
	default:
		return nil, doctorError("METHOD_NOT_FOUND")
	}
}

// home is empty only for the local desktop owner. A mobile Bot may see
// exclusively the share from its authenticated mobile workspace.
func (p *Phone) DoctorPhones(home string) []PhoneTarget {
	d := &p.diagnosis
	d.mu.Lock()
	defer d.mu.Unlock()
	var targets []PhoneTarget
	for id, s := range d.shares {
		if (home == "" || s.peer.MobileHomeKey() == home) && time.Now().Before(s.expires) {
			targets = append(targets, PhoneTarget{ID: id, ExpiresAt: s.expires.UnixMilli()})
		}
	}
	return targets
}

func (p *Phone) ProbePhone(ctx context.Context, home, target string, limit int) (doctor.Report, error) {
	d := &p.diagnosis
	var empty doctor.Report
	d.mu.Lock()
	s := d.shares[target]
	if s == nil || home != "" && s.peer.MobileHomeKey() != home || !time.Now().Before(s.expires) {
		d.mu.Unlock()
		return empty, doctorError("SHARE_ENDED")
	}
	if s.pending != nil {
		d.mu.Unlock()
		return empty, doctorError("BUSY")
	}
	q := &probe{Target: target, ID: uuid.NewString(), Limit: limit, answer: make(chan doctor.Report, 1)}
	s.pending = q
	d.mu.Unlock()
	defer func() {
		d.mu.Lock()
		defer d.mu.Unlock()
		if s.pending == q {
			s.pending = nil
		}
	}()
	p.mu.Lock()
	to := p.link
	if s.peer.AccountKind != "" {
		to = nil
		if s.peer.AccountKind == relayaccount.TeamClient && s.peer.AccountRealm == p.account.Realm() {
			to = p.accountLink
		}
	}
	p.mu.Unlock()
	if to == nil {
		return empty, doctorError("SHARE_ENDED")
	}
	raw, _ := json.Marshal(q)
	to.emitTo("doctor.probe", raw, &s.peer, s.peer.TunnelID)
	ctx, cancel := context.WithTimeout(ctx, doctorTimeout)
	defer cancel()
	select {
	case <-ctx.Done():
		return empty, ctx.Err()
	case <-s.done:
		return empty, doctorError("SHARE_ENDED")
	case report := <-q.answer:
		d.mu.Lock()
		valid := d.shares[target] == s && time.Now().Before(s.expires)
		d.mu.Unlock()
		if !valid {
			return empty, doctorError("SHARE_ENDED")
		}
		return report, nil
	}
}
