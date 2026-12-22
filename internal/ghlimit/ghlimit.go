// Package ghlimit coordinates GitHub API rate-limit state across all Go host
// subsystems (updater, GitHub Events scheduler, and repository metadata reads).
//
// Cooldowns and quota observations are persisted under $GODBOT_HOME so background
// loops, CLI invocations and process restarts share the same backoff window and
// enforce hard silence while an IP's anonymous quota is exhausted.
package ghlimit

import (
	"crypto/rand"
	"encoding/binary"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	ScopePublic = "public"
	ScopeAuth   = "auth"

	fileName = "github-rate-limits.json"

	// LowWaterThreshold triggers proactive pacing before the anonymous quota hits zero.
	LowWaterThreshold = 10

	PrimaryMinJitter   = 5 * time.Second
	PrimaryMaxJitter   = 30 * time.Second
	SecondaryMinJitter = 2 * time.Second
	SecondaryMaxJitter = 10 * time.Second
)

// HeaderlessBackoff is the exponential ladder for 403/429 responses that carry
// neither X-RateLimit-Reset nor Retry-After.
var HeaderlessBackoff = []time.Duration{
	2 * time.Minute,
	5 * time.Minute,
	15 * time.Minute,
	30 * time.Minute,
	60 * time.Minute,
}

// State is the persisted rate-limit record for one quota scope ("public" or "auth").
type State struct {
	WaitUntilUnix int64  `json:"waitUntil,omitempty"`
	Remaining     *int   `json:"remaining,omitempty"`
	Limit         int    `json:"limit,omitempty"`
	ResetAtUnix   int64  `json:"resetAt,omitempty"`
	BackoffStep   int    `json:"backoffStep,omitempty"`
	LastStatus    int    `json:"lastStatus,omitempty"`
	Reason        string `json:"reason,omitempty"`
	UpdatedAtUnix int64  `json:"updatedAt,omitempty"`
}

// WaitUntil returns the cooldown deadline, or zero if not cooling down.
func (s State) WaitUntil() time.Time {
	if s.WaitUntilUnix <= 0 {
		return time.Time{}
	}
	return time.Unix(s.WaitUntilUnix, 0)
}

// ResetAt returns the quota reset instant, or zero if unknown.
func (s State) ResetAt() time.Time {
	if s.ResetAtUnix <= 0 {
		return time.Time{}
	}
	return time.Unix(s.ResetAtUnix, 0)
}

type diskState struct {
	Version int              `json:"version"`
	Scopes  map[string]State `json:"scopes"`
}

// Observation describes the outcome of processing one GitHub HTTP response.
type Observation struct {
	Scope          string
	Status         int
	RateLimited    bool
	LowWater       bool
	HasRemaining   bool
	Remaining      int
	Limit          int
	ResetAt        time.Time
	RetryAfter     time.Duration
	WaitUntil      time.Time
	SuggestedDelay time.Duration
	Reason         string
}

// LogFields returns a strictly sanitized map suitable for structured diagnostic logs.
func (o Observation) LogFields() map[string]any {
	fields := map[string]any{
		"scope":  o.Scope,
		"status": o.Status,
	}
	if o.HasRemaining {
		fields["rateLimitRemaining"] = o.Remaining
	}
	if o.Limit > 0 {
		fields["rateLimitLimit"] = o.Limit
	}
	if !o.ResetAt.IsZero() {
		fields["rateLimitReset"] = o.ResetAt.UTC().Format(time.RFC3339)
	}
	if o.RetryAfter > 0 {
		fields["retryAfterSeconds"] = int64(o.RetryAfter / time.Second)
	}
	if !o.WaitUntil.IsZero() {
		fields["waitUntil"] = o.WaitUntil.UTC().Format(time.RFC3339)
	}
	if o.LowWater {
		fields["lowWater"] = true
	}
	if o.Reason != "" {
		fields["reason"] = o.Reason
	}
	return fields
}

// Coordinator shares GitHub API rate-limit state across packages and processes.
type Coordinator struct {
	home   string
	Jitter func(min, max time.Duration) time.Duration

	mu     sync.Mutex
	scopes map[string]State
}

// New creates a Coordinator persisted in homeDir (or memory-only when homeDir is "").
func New(homeDir string) *Coordinator {
	return &Coordinator{
		home:   strings.TrimSpace(homeDir),
		scopes: map[string]State{},
	}
}

func (c *Coordinator) path() string {
	if c.home == "" {
		return ""
	}
	return filepath.Join(c.home, fileName)
}

func (c *Coordinator) jitter(minD, maxD time.Duration) time.Duration {
	if maxD <= minD {
		return minD
	}
	if c.Jitter != nil {
		return c.Jitter(minD, maxD)
	}
	return cryptoJitter(minD, maxD)
}

func cryptoJitter(minD, maxD time.Duration) time.Duration {
	if maxD <= minD {
		return minD
	}
	span := uint64(maxD - minD)
	var b [8]byte
	if _, err := rand.Read(b[:]); err != nil {
		return minD + (maxD-minD)/2
	}
	return minD + time.Duration(binary.LittleEndian.Uint64(b[:])%(span+1))
}

func (c *Coordinator) loadLocked() {
	path := c.path()
	if path == "" {
		return
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return
	}
	var disk diskState
	if err := json.Unmarshal(data, &disk); err != nil || disk.Scopes == nil {
		return
	}
	for scope, remote := range disk.Scopes {
		local, ok := c.scopes[scope]
		if !ok || remote.UpdatedAtUnix > local.UpdatedAtUnix || remote.WaitUntilUnix > local.WaitUntilUnix {
			c.scopes[scope] = remote
		}
	}
}

func (c *Coordinator) saveLocked() {
	path := c.path()
	if path == "" {
		return
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return
	}
	payload, err := json.MarshalIndent(diskState{Version: 1, Scopes: c.scopes}, "", "  ")
	if err != nil {
		return
	}
	tmp := fmt.Sprintf("%s.%d.tmp", path, os.Getpid())
	if err := os.WriteFile(tmp, append(payload, '\n'), 0o600); err != nil {
		return
	}
	_ = os.Rename(tmp, path)
}

// Allow reports whether scope may send a GitHub API request at now.
// When allowed is false, waitUntil is the earliest time a probe may be sent.
func (c *Coordinator) Allow(scope string, now time.Time) (time.Time, bool) {
	if c == nil {
		return time.Time{}, true
	}
	if scope == "" {
		scope = ScopePublic
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.loadLocked()
	st := c.scopes[scope]
	until := st.WaitUntil()
	if now.Before(until) {
		return until, false
	}
	return time.Time{}, true
}

// State returns the latest known state for scope.
func (c *Coordinator) State(scope string) State {
	if c == nil {
		return State{}
	}
	if scope == "" {
		scope = ScopePublic
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.loadLocked()
	return c.scopes[scope]
}

// NoteCooldown merges an external cooldown deadline (for example from SQLite
// githubRateLimits) into the shared coordinator if it extends the current window.
func (c *Coordinator) NoteCooldown(scope string, waitUntil time.Time, reason string, now time.Time) {
	if c == nil || !waitUntil.After(now) {
		return
	}
	if scope == "" {
		scope = ScopePublic
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.loadLocked()
	st := c.scopes[scope]
	if waitUntil.Unix() > st.WaitUntilUnix {
		st.WaitUntilUnix = waitUntil.Unix()
		if reason != "" {
			st.Reason = reason
		}
		st.UpdatedAtUnix = now.Unix()
		c.scopes[scope] = st
		c.saveLocked()
	}
}

// Observe inspects a GitHub HTTP response without a body snippet.
func (c *Coordinator) Observe(scope string, status int, headers http.Header, now time.Time) Observation {
	return c.ObserveHTTP(scope, status, headers, nil, now)
}

// ObserveHTTP inspects a GitHub HTTP response (status, rate-limit headers and
// optional error body snippet), updates shared cooldown/backoff state, and
// returns the structured Observation.
func (c *Coordinator) ObserveHTTP(scope string, status int, headers http.Header, body []byte, now time.Time) Observation {
	if scope == "" {
		scope = ScopePublic
	}
	obs := Observation{Scope: scope, Status: status}
	if headers != nil {
		if v, err := strconv.Atoi(strings.TrimSpace(headerGet(headers, "X-RateLimit-Limit"))); err == nil && v > 0 {
			obs.Limit = v
		}
		if raw := strings.TrimSpace(headerGet(headers, "X-RateLimit-Remaining")); raw != "" {
			if v, err := strconv.Atoi(raw); err == nil && v >= 0 {
				obs.HasRemaining = true
				obs.Remaining = v
			}
		}
		if raw := strings.TrimSpace(headerGet(headers, "X-RateLimit-Reset")); raw != "" {
			if sec, err := strconv.ParseInt(raw, 10, 64); err == nil && sec > 0 {
				obs.ResetAt = time.Unix(sec, 0)
			}
		}
		obs.RetryAfter = parseRetryAfter(headerGet(headers, "Retry-After"), now)
	}

	if c == nil {
		return obs
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.loadLocked()
	st := c.scopes[scope]
	st.LastStatus = status
	st.UpdatedAtUnix = now.Unix()
	if obs.Limit > 0 {
		st.Limit = obs.Limit
	}
	if obs.HasRemaining {
		rem := obs.Remaining
		st.Remaining = &rem
	}
	if !obs.ResetAt.IsZero() {
		st.ResetAtUnix = obs.ResetAt.Unix()
	}

	switch {
	case (status >= 200 && status < 300) || status == http.StatusNotModified:
		st.WaitUntilUnix = 0
		st.BackoffStep = 0
		st.Reason = ""
		if obs.HasRemaining && obs.Remaining <= LowWaterThreshold {
			obs.LowWater = true
			obs.Reason = "low-water"
			if obs.ResetAt.After(now) {
				obs.SuggestedDelay = obs.ResetAt.Sub(now) + c.jitter(PrimaryMinJitter, PrimaryMaxJitter)
			} else {
				obs.SuggestedDelay = 15*time.Minute + c.jitter(0, 2*time.Minute)
			}
		}
		c.scopes[scope] = st
		c.saveLocked()
		return obs

	case isRateLimited(status, obs, body):
		obs.RateLimited = true
		var waitUntil time.Time
		switch {
		case obs.HasRemaining && obs.Remaining == 0 && obs.ResetAt.After(now):
			obs.Reason = "primary"
			waitUntil = obs.ResetAt.Add(c.jitter(PrimaryMinJitter, PrimaryMaxJitter))
		case obs.RetryAfter > 0:
			obs.Reason = "secondary"
			waitUntil = now.Add(obs.RetryAfter + c.jitter(SecondaryMinJitter, SecondaryMaxJitter))
		default:
			obs.Reason = "headerless"
			step := st.BackoffStep
			if step < 0 {
				step = 0
			}
			if step >= len(HeaderlessBackoff) {
				step = len(HeaderlessBackoff) - 1
			}
			base := HeaderlessBackoff[step]
			if st.BackoffStep < len(HeaderlessBackoff)-1 {
				st.BackoffStep++
			}
			spread := base / 10
			waitUntil = now.Add(base - spread + c.jitter(0, 2*spread))
		}
		if obs.RetryAfter > 0 {
			secUntil := now.Add(obs.RetryAfter + c.jitter(SecondaryMinJitter, SecondaryMaxJitter))
			if secUntil.After(waitUntil) {
				waitUntil = secUntil
			}
		}
		if obs.HasRemaining && obs.Remaining == 0 && obs.ResetAt.After(now) {
			priUntil := obs.ResetAt.Add(c.jitter(PrimaryMinJitter, PrimaryMaxJitter))
			if priUntil.After(waitUntil) {
				waitUntil = priUntil
			}
		}
		obs.WaitUntil = waitUntil
		st.WaitUntilUnix = waitUntil.Unix()
		st.Reason = obs.Reason
		c.scopes[scope] = st
		c.saveLocked()
		return obs
	}

	c.scopes[scope] = st
	c.saveLocked()
	return obs
}

func isRateLimited(status int, obs Observation, body []byte) bool {
	if status == http.StatusTooManyRequests {
		return true
	}
	if status != http.StatusForbidden {
		return false
	}
	if obs.HasRemaining && obs.Remaining == 0 {
		return true
	}
	if obs.RetryAfter > 0 {
		return true
	}
	if obs.HasRemaining && obs.Remaining > 0 {
		// Explicitly non-zero remaining quota without Retry-After: permission/auth 403.
		return bodyMentionsRateLimit(body)
	}
	// Bare 403 with no remaining header: treat as rate limit unless body clearly says otherwise,
	// or if body mentions rate/abuse limit or is empty.
	trimmed := strings.TrimSpace(string(body))
	return trimmed == "" || bodyMentionsRateLimit(body)
}

func bodyMentionsRateLimit(body []byte) bool {
	if len(body) == 0 {
		return false
	}
	lower := strings.ToLower(string(body))
	return strings.Contains(lower, "rate limit") ||
		strings.Contains(lower, "secondary rate") ||
		strings.Contains(lower, "abuse detection") ||
		strings.Contains(lower, "exceeded a secondary")
}

func headerGet(h http.Header, name string) string {
	if v := h.Get(name); v != "" {
		return v
	}
	for k, vals := range h {
		if strings.EqualFold(k, name) && len(vals) > 0 {
			return vals[0]
		}
	}
	return ""
}

func parseRetryAfter(raw string, now time.Time) time.Duration {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return 0
	}
	if sec, err := strconv.ParseInt(raw, 10, 64); err == nil {
		if sec > 0 {
			return time.Duration(sec) * time.Second
		}
		return 0
	}
	if at, err := http.ParseTime(raw); err == nil && at.After(now) {
		return at.Sub(now)
	}
	return 0
}
