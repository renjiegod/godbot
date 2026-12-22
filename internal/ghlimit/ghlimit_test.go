package ghlimit

import (
	"net/http"
	"strconv"
	"testing"
	"time"
)

func fixedJitter(val time.Duration) func(min, max time.Duration) time.Duration {
	return func(minD, maxD time.Duration) time.Duration {
		if val < minD {
			return minD
		}
		if val > maxD {
			return maxD
		}
		return val
	}
}

func TestPrimaryRateLimitPersistsAndRecovers(t *testing.T) {
	home := t.TempDir()
	now := time.Date(2026, 12, 22, 13, 0, 0, 0, time.UTC)
	reset := now.Add(25 * time.Minute)

	c1 := New(home)
	c1.Jitter = fixedJitter(10 * time.Second)
	headers := http.Header{
		"X-RateLimit-Limit":     {"60"},
		"X-RateLimit-Remaining": {"0"},
		"X-RateLimit-Reset":     {strconv.FormatInt(reset.Unix(), 10)},
	}
	obs := c1.Observe(ScopePublic, http.StatusForbidden, headers, now)
	if !obs.RateLimited || obs.Reason != "primary" || !obs.WaitUntil.Equal(reset.Add(10*time.Second)) {
		t.Fatalf("unexpected primary obs: %+v", obs)
	}

	// A separate Coordinator instance reading the same home enforces hard silence.
	c2 := New(home)
	if until, ok := c2.Allow(ScopePublic, now.Add(10*time.Minute)); ok || !until.Equal(reset.Add(10*time.Second)) {
		t.Fatalf("expected cooldown on public scope: until=%v ok=%t", until, ok)
	}
	// Auth scope stays independent.
	if _, ok := c2.Allow(ScopeAuth, now.Add(10*time.Minute)); !ok {
		t.Fatal("public cooldown must not block authenticated scope")
	}

	// After waitUntil, a single probe is allowed and 200 clears cooldown.
	after := reset.Add(11 * time.Second)
	if _, ok := c2.Allow(ScopePublic, after); !ok {
		t.Fatal("expected probe allowed after waitUntil")
	}
	okObs := c2.Observe(ScopePublic, http.StatusOK, http.Header{
		"X-RateLimit-Limit":     {"60"},
		"X-RateLimit-Remaining": {"59"},
		"X-RateLimit-Reset":     {strconv.FormatInt(after.Add(time.Hour).Unix(), 10)},
	}, after)
	if okObs.RateLimited || okObs.LowWater {
		t.Fatalf("expected clean recovery, got %+v", okObs)
	}
	if _, ok := c1.Allow(ScopePublic, after.Add(time.Second)); !ok {
		t.Fatal("recovered state should propagate across instances")
	}
}

func TestSecondaryAndHeaderlessExponentialBackoff(t *testing.T) {
	now := time.Date(2026, 12, 22, 13, 0, 0, 0, time.UTC)
	c := New(t.TempDir())
	c.Jitter = fixedJitter(5 * time.Second)

	obs := c.Observe(ScopePublic, http.StatusTooManyRequests, http.Header{"Retry-After": {"90"}}, now)
	if !obs.RateLimited || obs.Reason != "secondary" || !obs.WaitUntil.Equal(now.Add(95*time.Second)) {
		t.Fatalf("secondary obs: %+v", obs)
	}

	// Headerless 429 climbs 2m -> 5m -> 15m -> 30m -> 60m.
	c2 := New(t.TempDir())
	c2.Jitter = func(minD, maxD time.Duration) time.Duration { return (minD + maxD) / 2 }
	for i, want := range HeaderlessBackoff {
		obs := c2.Observe(ScopePublic, http.StatusTooManyRequests, nil, now)
		if !obs.RateLimited || obs.Reason != "headerless" {
			t.Fatalf("step %d: unexpected obs %+v", i, obs)
		}
		if got := obs.WaitUntil.Sub(now); got != want {
			t.Fatalf("step %d: backoff = %v, want %v", i, got, want)
		}
	}
}

func TestLowWaterMarksProactivePacing(t *testing.T) {
	now := time.Date(2026, 12, 22, 13, 0, 0, 0, time.UTC)
	reset := now.Add(40 * time.Minute)
	c := New(t.TempDir())
	c.Jitter = fixedJitter(12 * time.Second)

	obs := c.Observe(ScopePublic, http.StatusOK, http.Header{
		"X-RateLimit-Limit":     {"60"},
		"X-RateLimit-Remaining": {"5"},
		"X-RateLimit-Reset":     {strconv.FormatInt(reset.Unix(), 10)},
	}, now)
	if obs.RateLimited || !obs.LowWater || obs.SuggestedDelay != 40*time.Minute+12*time.Second {
		t.Fatalf("low-water obs: %+v", obs)
	}
}

func TestPermission403DoesNotTriggerRateLimit(t *testing.T) {
	now := time.Date(2026, 12, 22, 13, 0, 0, 0, time.UTC)
	c := New(t.TempDir())
	obs := c.ObserveHTTP(ScopeAuth, http.StatusForbidden, http.Header{
		"X-RateLimit-Remaining": {"4950"},
	}, []byte(`{"message":"Resource not accessible by integration"}`), now)
	if obs.RateLimited {
		t.Fatalf("permission 403 with remaining quota should not be treated as rate limit: %+v", obs)
	}
}
