package update

import (
	"context"
	"encoding/json"
	"errors"
	"sync"
	"time"

	"github.com/google/uuid"
)

const (
	IdleDelay                  = 2 * time.Minute
	DefaultCheckInterval       = 30 * time.Minute
	defaultManualCheckCooldown = time.Minute
	defaultStartupDelayMin     = 5 * time.Second
	defaultStartupDelayMax     = 15 * time.Second
	restartReplyGrace          = 500 * time.Millisecond
)

// Waiting describes work that prevents activation.
type Waiting struct {
	Kind  string `json:"kind"`
	Count int    `json:"count,omitempty"`
}

// RestartStatus describes the owner's explicit restart request.
type RestartStatus struct {
	Boot  string    `json:"boot"`
	Work  []Waiting `json:"work"`
	Phase string    `json:"phase,omitempty"`
	ID    string    `json:"id,omitempty"`
	Error string    `json:"error,omitempty"`
}

type scheduledRestart struct {
	id        string
	after     time.Time
	immediate bool
	interrupt bool
	hostOnly  bool
}

// ActivationGate serializes activation with work admission. A confirmed
// interruption may activate while work is still running.
type ActivationGate func(delay time.Duration, interrupt bool, action func() error) ([]Waiting, bool, error)

// RestartCapabilities describe the restart operations supported by the running
// supervisor. An older supervisor may only relaunch after an update.
type RestartCapabilities struct {
	Update bool
	Host   bool
}

// Controller keeps a release staged while this process still serves the old
// binary. Only the host's explicit activation gate may replace its executable.
type Controller struct {
	cfg      Config
	enabled  bool
	managed  RestartCapabilities
	delay    time.Duration
	gate     ActivationGate
	saveMode func(context.Context, string) error
	ctx      context.Context
	cancel   context.CancelFunc
	wake     chan struct{}
	done     chan struct{}

	mu             sync.Mutex
	mode           string
	phase          string
	note           string
	checkedAt      time.Time
	nextCheckAt    time.Time
	rateLimitUntil time.Time
	candidate      *Candidate
	staged         stagedRelease
	checking       bool
	cancelCheck    context.CancelFunc
	failed         bool
	fresh          bool
	requested      bool
	installed      string
	blocked        bool
	waiting        []Waiting
	restart        *scheduledRestart
	restartError   string
	onChange       func()
	lastKey        string
}

// NewController loads the persisted mode. A build without a trusted key can
// still save a setting, while network checks and installation stay disabled.
func NewController(ctx context.Context, cfg Config, enabled bool, managed RestartCapabilities, mode string, delay time.Duration, gate ActivationGate, saveMode func(context.Context, string) error) *Controller {
	if !ValidMode(mode) {
		mode = "auto"
	}
	if delay <= 0 {
		delay = IdleDelay
	}
	ctx, cancel := context.WithCancel(ctx)
	if cfg.CheckInterval <= 0 {
		cfg.CheckInterval = DefaultCheckInterval
	}
	c := &Controller{ctx: ctx, cancel: cancel, cfg: cfg, enabled: enabled && len(cfg.Keys) > 0, managed: managed,
		delay: delay, gate: gate, mode: mode, saveMode: saveMode, phase: "idle", wake: make(chan struct{}, 1), done: make(chan struct{})}
	if cfg.StartupDelay > 0 {
		c.nextCheckAt = cfg.now().Add(cfg.StartupDelay)
	}
	if state := cfg.ReadState(); state.Current == cfg.Current && state.Previous != "" {
		c.phase = "updated"
	}
	go c.run()
	return c
}

func ValidMode(mode string) bool { return mode == "auto" || mode == "notify" || mode == "off" }

func (c *Controller) Close() {
	c.cancel()
	<-c.done
}

func (c *Controller) signal() {
	select {
	case c.wake <- struct{}{}:
	default:
	}
}

// SetOnChange registers a callback fired whenever externally visible update or
// restart status changes. It is invoked without holding c.mu.
func (c *Controller) SetOnChange(fn func()) {
	c.mu.Lock()
	c.onChange = fn
	if fn != nil {
		c.lastKey = c.changeKeyLocked()
	} else {
		c.lastKey = ""
	}
	c.mu.Unlock()
}

func (c *Controller) changeKeyLocked() string {
	var latest string
	if c.candidate != nil {
		latest = c.candidate.Version
	}
	payload := struct {
		Mode      string        `json:"mode"`
		Phase     string        `json:"phase"`
		Note      string        `json:"note"`
		Latest    string        `json:"latest"`
		Installed string        `json:"installed"`
		Checking  bool          `json:"checking"`
		Failed    bool          `json:"failed"`
		Blocked   bool          `json:"blocked"`
		Waiting   []Waiting     `json:"waiting"`
		Restart   RestartStatus `json:"restart"`
		CanStart  bool          `json:"canStart"`
	}{
		Mode:      c.mode,
		Phase:     c.phase,
		Note:      c.note,
		Latest:    latest,
		Installed: c.installed,
		Checking:  c.checking || (c.fresh && c.installed == ""),
		Failed:    c.failed,
		Blocked:   c.blocked,
		Waiting:   c.waiting,
		Restart:   c.restartStatusLocked(),
		CanStart:  c.canRestartLocked(),
	}
	raw, _ := json.Marshal(payload)
	return string(raw)
}

func (c *Controller) notifyChange() {
	c.mu.Lock()
	fn := c.onChange
	if fn == nil {
		c.mu.Unlock()
		return
	}
	key := c.changeKeyLocked()
	if key == c.lastKey {
		c.mu.Unlock()
		return
	}
	c.lastKey = key
	c.mu.Unlock()
	fn()
}

// Check serves cached metadata immediately. An explicit check wakes the network
// worker, even in off mode, without blocking an HTTP request on the feed.
// During an active GitHub API rate-limit cooldown (when no static manifest is
// configured), fresh checks honor hard silence and return the cached view.
func (c *Controller) Check(fresh bool) map[string]any {
	c.mu.Lock()
	woke := false
	now := c.cfg.now()
	if fresh && c.enabled && !c.checking && c.installed == "" && !c.restartingLocked() {
		if c.canStartManualCheckLocked(now) {
			c.fresh = true
			c.signal()
			woke = true
		}
	}
	view := c.viewLocked()
	c.mu.Unlock()
	if woke {
		c.notifyChange()
	}
	return view
}

func (c *Controller) activeRateLimitLocked(now time.Time) time.Time {
	until := c.rateLimitUntil
	if waitUntil, allowed := c.cfg.rateLimiter().Allow(c.cfg.apiScope(), now); !allowed && waitUntil.After(until) {
		until = waitUntil
	}
	if now.Before(until) {
		return until
	}
	return time.Time{}
}

func (c *Controller) canStartManualCheckLocked(now time.Time) bool {
	if c.cfg.ManifestURL != "" {
		return true
	}
	if until := c.activeRateLimitLocked(now); !until.IsZero() {
		c.rateLimitUntil = until
		if until.After(c.nextCheckAt) {
			c.nextCheckAt = until
		}
		return false
	}
	if c.cfg.ManualCheckCooldown > 0 && !c.checkedAt.IsZero() && now.Sub(c.checkedAt) < c.cfg.ManualCheckCooldown {
		return false
	}
	return true
}

func (c *Controller) jitteredInterval() time.Duration {
	base := c.cfg.CheckInterval
	if base <= 0 {
		base = DefaultCheckInterval
	}
	spread := base / 10
	if spread <= 0 {
		return base
	}
	return base - spread + randomDuration(0, 2*spread)
}

func (c *Controller) SetMode(ctx context.Context, mode string) (map[string]any, error) {
	if !ValidMode(mode) {
		return nil, errors.New("choose an update mode")
	}
	c.mu.Lock()
	if mode != c.mode {
		if c.saveMode != nil {
			if err := c.saveMode(ctx, mode); err != nil {
				c.mu.Unlock()
				return nil, err
			}
		}
		c.mode = mode
		if c.mode == "auto" && c.installed == "" && !c.restartingLocked() {
			c.restart = nil
			c.restartError = ""
		}
		c.signal()
	}
	view := c.viewLocked()
	c.mu.Unlock()
	c.notifyChange()
	return view, nil
}

func (c *Controller) Install() (map[string]any, bool) {
	c.mu.Lock()
	if !c.enabled || c.candidate == nil || c.blocked || c.installed != "" || c.restart != nil {
		c.mu.Unlock()
		return nil, false
	}
	c.requested = true
	c.signal()
	view := c.viewLocked()
	c.mu.Unlock()
	c.notifyChange()
	return view, true
}

// RestartStatus reads the browser restart capability and state together.
func (c *Controller) RestartStatus() (bool, RestartStatus) {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.canRestartLocked(), c.restartStatusLocked()
}

func (c *Controller) canRestartLocked() bool {
	return c.enabled && c.managed.Update && c.gate != nil &&
		c.phase == "ready" && c.candidate != nil && !c.blocked && c.installed == ""
}

func (c *Controller) restartingLocked() bool {
	return c.restart != nil && (c.restart.immediate || c.installed != "")
}

func (c *Controller) restartStatusLocked() RestartStatus {
	view := RestartStatus{Work: append([]Waiting{}, c.waiting...), Error: c.restartError}
	if c.restart != nil {
		view.ID = c.restart.id
		view.Phase = "waiting"
		if c.restartingLocked() {
			view.Phase = "restarting"
		}
	}
	return view
}

// CanRestartHost reports whether this supervisor can relaunch the same release.
func (c *Controller) CanRestartHost() bool {
	return c.managed.Host && c.gate != nil
}

// RequestHostRestart queues a relaunch without activating a staged update.
// The gate checks for work after the caller has received its receipt.
func (c *Controller) RequestHostRestart() (RestartStatus, error) {
	c.mu.Lock()
	if !c.CanRestartHost() {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("this supervisor cannot restart the current host")
	}
	if c.restart != nil && c.restart.hostOnly {
		status := c.restartStatusLocked()
		c.mu.Unlock()
		return status, nil
	}
	if c.restart != nil || c.installed != "" || c.requested && !c.blocked {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("an update is already pending activation")
	}
	c.restart = &scheduledRestart{id: uuid.NewString(), after: time.Now().Add(restartReplyGrace), immediate: true, hostOnly: true}
	c.restartError = ""
	if c.cancelCheck != nil {
		c.cancelCheck()
	}
	c.signal()
	status := c.restartStatusLocked()
	c.mu.Unlock()
	c.notifyChange()
	return status, nil
}

// RequestRestart queues activation of a verified staged release. An immediate
// request can advance a pending schedule and skips the idle interval.
func (c *Controller) RequestRestart(immediate, interrupt bool, expectedVersion string) (RestartStatus, error) {
	c.mu.Lock()
	if expectedVersion != "" && (c.candidate == nil || c.candidate.Version != expectedVersion) {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("the verified update changed; refresh before restarting")
	}
	if c.restart != nil && c.restart.hostOnly {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("a restart of the current host is already in progress")
	}
	if c.restart != nil && (!immediate || c.restartingLocked()) {
		status := c.restartStatusLocked()
		c.mu.Unlock()
		return status, nil
	}
	if !c.canRestartLocked() {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("no verified update is ready to restart")
	}
	if !immediate && c.mode == "auto" {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("automatic updates already restart when work finishes")
	}
	if c.restart == nil {
		c.restart = &scheduledRestart{id: uuid.NewString()}
	}
	c.restart.after = time.Now().Add(restartReplyGrace)
	c.restart.immediate = immediate
	c.restart.interrupt = immediate && interrupt
	if immediate {
		if c.cancelCheck != nil {
			c.cancelCheck()
		}
		c.fresh = false
	} else {
		c.requested = false
	}
	c.restartError = ""
	c.signal()
	status := c.restartStatusLocked()
	c.mu.Unlock()
	c.notifyChange()
	return status, nil
}

func (c *Controller) CancelRestart() (RestartStatus, error) {
	c.mu.Lock()
	if !c.enabled || !c.managed.Update {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("this host does not support a scheduled restart")
	}
	if c.restartingLocked() {
		c.mu.Unlock()
		return RestartStatus{}, errors.New("the host is already restarting")
	}
	if c.restart != nil {
		c.waiting = nil
	}
	c.restart, c.restartError = nil, ""
	status := c.restartStatusLocked()
	c.mu.Unlock()
	c.notifyChange()
	return status, nil
}

func (c *Controller) viewLocked() map[string]any {
	var installed, latest, errorText any
	if c.installed != "" {
		installed = c.installed
	}
	var notes string
	notesURL := "https://github.com/" + Repo + "/releases"
	if c.candidate != nil {
		latest, notes = c.candidate.Version, c.candidate.Notes
		notesURL += "/tag/" + c.candidate.Tag
	}
	if c.note != "" {
		errorText = c.note
	}
	view := map[string]any{"name": "godbot", "source": "archive", "phase": c.phase, "mode": c.mode,
		"current": c.cfg.Current, "installed": installed, "enabled": c.enabled, "latest": latest,
		"available": c.candidate != nil, "notes": notes, "notesUrl": notesURL,
		"repoUrl": "https://github.com/" + Repo, "error": errorText,
		"checking": c.checking || (c.fresh && c.installed == ""), "checkFailed": c.failed, "checkedAt": int64(0),
		"waiting": append([]Waiting{}, c.waiting...)}
	if !c.checkedAt.IsZero() {
		view["checkedAt"] = c.checkedAt.UnixMilli()
	}
	if until := c.activeRateLimitLocked(c.cfg.now()); !until.IsZero() {
		view["rateLimitUntil"] = until.UnixMilli()
	}
	if c.blocked {
		view["blocked"] = map[string]any{"reason": "integrity"}
	}
	return view
}

func (c *Controller) run() {
	defer close(c.done)
	if !c.enabled && !c.CanRestartHost() {
		<-c.ctx.Done()
		return
	}
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		if c.ctx.Err() != nil {
			return
		}
		c.step()
		c.notifyChange()
		select {
		case <-c.ctx.Done():
			return
		case <-ticker.C:
		case <-c.wake:
		}
	}
}

func (c *Controller) step() {
	c.mu.Lock()
	now := c.cfg.now()
	due := c.mode != "off" && (c.nextCheckAt.IsZero() || !now.Before(c.nextCheckAt))
	if due && c.cfg.ManifestURL == "" {
		if until := c.activeRateLimitLocked(now); !until.IsZero() {
			c.rateLimitUntil = until
			c.nextCheckAt = until
			due = false
		}
	}
	if c.enabled && c.installed == "" && !c.restartingLocked() && (c.fresh || due) {
		ctx, cancel := context.WithCancel(c.ctx)
		c.cancelCheck = cancel
		c.fresh = false
		c.checking = true
		c.mu.Unlock()
		c.notifyChange()
		c.fetch(ctx)
		cancel()
		c.mu.Lock()
		c.cancelCheck = nil
	}
	defer c.mu.Unlock()
	if c.ctx.Err() != nil {
		return
	}
	if c.restart != nil && c.restart.hostOnly {
		if time.Now().Before(c.restart.after) {
			return
		}
		_, ran, err := c.gate(0, false, func() error { return nil })
		if !ran || err != nil {
			c.restart, c.restartError = nil, "Godbot is busy. Try restarting after the active work finishes."
		}
		return
	}
	if c.phase != "ready" || c.candidate == nil || c.gate == nil {
		return
	}
	if c.mode != "auto" && !c.requested && c.restart == nil {
		c.waiting = nil
		return
	}
	delay, interrupt := c.delay, false
	if c.restart != nil {
		if time.Now().Before(c.restart.after) {
			return
		}
		if c.restart.immediate {
			delay, interrupt = 0, c.restart.interrupt
		}
	}
	var receipt State
	waiting, ran, err := c.gate(delay, interrupt, func() (err error) {
		receipt, err = c.cfg.activateStaged(c.ctx, c.staged, true)
		return err
	})
	c.waiting = waiting
	if !ran && c.restartingLocked() && !interrupt && len(waiting) > 0 && waiting[0].Kind != "requests" {
		c.restart, c.restartError = nil, "Work is in progress. Confirm the interruption to restart now."
	}
	if !ran || errors.Is(err, errUpdateBusy) {
		return
	}
	if err != nil {
		c.phase, c.note, c.blocked = "failed", "Godbot could not activate the verified release.", true
		if c.restart != nil {
			c.restart, c.restartError = nil, c.note
		}
		return
	}
	c.phase, c.installed, c.waiting = "installed", receipt.Current, nil
}

func (c *Controller) fetch(ctx context.Context) {
	candidate, meta, err := c.cfg.findWithMeta(ctx, "")
	c.mu.Lock()
	if ctx.Err() != nil {
		c.checking = false
		c.mu.Unlock()
		return
	}
	now := c.cfg.now()
	c.checkedAt, c.checking, c.failed = now, false, err != nil
	nextDelay := c.jitteredInterval()
	if meta.obs.LowWater && meta.obs.SuggestedDelay > nextDelay {
		nextDelay = meta.obs.SuggestedDelay
	}
	c.nextCheckAt = now.Add(nextDelay)
	if err != nil {
		var rl *RateLimitError
		if errors.As(err, &rl) && rl.WaitUntil.After(now) {
			c.rateLimitUntil = rl.WaitUntil
			c.nextCheckAt = rl.WaitUntil
		} else {
			c.cfg.logf("warn", "Background update check failed", map[string]any{
				"source": meta.source,
				"error":  err.Error(),
			})
		}
		// Keep any already-verified ready candidate intact when a check fails or is rate-limited.
		c.mu.Unlock()
		return
	}
	c.rateLimitUntil = time.Time{}
	if candidate == nil || candidate.Version == c.cfg.ReadState().Rejected || !Newer(candidate.Version, c.cfg.Current) {
		if c.candidate != nil {
			c.candidate, c.phase, c.blocked, c.note, c.requested = nil, "idle", false, "", false
			c.clearChangedRestart()
		}
		c.mu.Unlock()
		return
	}
	if c.candidate != nil && c.candidate.sameAssets(*candidate) && c.phase == "ready" {
		c.candidate = candidate
		c.mu.Unlock()
		return
	}
	if c.candidate == nil || !c.candidate.sameAssets(*candidate) {
		c.requested = false
		c.clearChangedRestart()
	}
	c.candidate, c.phase, c.note, c.blocked = candidate, "downloading", "", false
	c.mu.Unlock()
	c.notifyChange()
	staged, err := c.cfg.stage(ctx, *candidate)
	c.mu.Lock()
	defer c.mu.Unlock()
	if ctx.Err() != nil || errors.Is(err, errUpdateBusy) {
		c.phase, c.fresh = "idle", true
		return
	}
	if err != nil {
		c.phase, c.note, c.blocked = "failed", "Godbot could not verify the release archive.", true
		return
	}
	c.phase, c.staged = "ready", staged
}

func (c Candidate) sameAssets(other Candidate) bool {
	return c.Version == other.Version && c.archive == other.archive && c.sums == other.sums && c.sig == other.sig
}

func (c *Controller) clearChangedRestart() {
	if c.restart != nil {
		c.restart, c.restartError = nil, "The verified update changed. Choose when to restart again."
		c.waiting = nil
	}
}
