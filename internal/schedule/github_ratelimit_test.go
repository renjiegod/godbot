package schedule

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/ghlimit"
	"github.com/renjiegod/godbot/internal/store"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (fn roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return fn(r) }

func TestGitHubEventsUsesConnectorAuthAndSharesPublicRateLimit(t *testing.T) {
	home, err := store.OpenHome(context.Background(), t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer home.Close()

	clock := &fakeClock{now: time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)}
	coord := ghlimit.New(home.Dir)
	coord.Jitter = func(minD, _ time.Duration) time.Duration { return minD }

	// Pre-exhaust public scope (simulating updater hitting 403).
	coord.Observe(ghlimit.ScopePublic, http.StatusForbidden, http.Header{
		"X-RateLimit-Remaining": {"0"},
		"X-RateLimit-Reset":     {strconv.FormatInt(clock.Now().Add(30*time.Minute).Unix(), 10)},
	}, clock.Now())

	var mu sync.Mutex
	var authHeaders []string
	token := "gho_connector_token"
	status401 := false
	client := &http.Client{
		Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
			mu.Lock()
			auth := r.Header.Get("Authorization")
			authHeaders = append(authHeaders, auth)
			failAuth := status401 && auth != ""
			mu.Unlock()
			if failAuth {
				return &http.Response{
					StatusCode: http.StatusUnauthorized,
					Header:     http.Header{},
					Body:       io.NopCloser(strings.NewReader(`{"message":"Bad credentials"}`)),
				}, nil
			}
			body, _ := json.Marshal([]map[string]any{{"id": "10", "type": "PushEvent"}})
			return &http.Response{
				StatusCode: http.StatusOK,
				Header: http.Header{
					"ETag":                  {`"ev-1"`},
					"X-RateLimit-Remaining": {"4990"},
				},
				Body: io.NopCloser(strings.NewReader(string(body))),
			}, nil
		}),
	}

	team := newFakeTeam()
	nextID := 0
	sched := New(Config{
		Home:        home,
		Deliver:     team,
		Team:        team,
		Runs:        &fakeRuns{home: home},
		Now:         clock.Now,
		NewID:       func() string { nextID++; return "id-" + strconv.Itoa(nextID) },
		GitHubAPI:   "https://api.github.example",
		GitHubToken: func() string { mu.Lock(); defer mu.Unlock(); return token },
		RateLimit:   coord,
		HTTPClient:  client,
	})
	defer sched.Close()

	// With connector token present, ScopeAuth succeeds even while ScopePublic is in cooldown.
	ctx := context.Background()
	created, err := sched.API.Owner(ctx, map[string]any{
		"action": "automation.githubCreate", "repo": "acme/app", "label": "Pushes",
		"ownerId": "bot-1", "title": "Review", "criteria": "Done", "eventType": "PushEvent",
	})
	if err != nil {
		t.Fatal(err)
	}
	src := created.(map[string]any)
	if src["issue"] != nil || src["lastId"] != "10" {
		t.Fatalf("expected authenticated poll to succeed despite public cooldown: %v", src)
	}
	if len(authHeaders) != 1 || authHeaders[0] != "Bearer gho_connector_token" {
		t.Fatalf("expected connector bearer token, got %v", authHeaders)
	}

	// Without token, shared public cooldown blocks request with 0 HTTP calls.
	mu.Lock()
	token = ""
	mu.Unlock()
	if _, err := sched.API.Owner(ctx, map[string]any{"action": "automation.githubPoll", "id": src["id"]}); err == nil || !strings.Contains(err.Error(), "rate limit") {
		t.Fatalf("expected shared public cooldown refusal, got %v", err)
	}
	if len(authHeaders) != 1 {
		t.Fatalf("shared cooldown must block without network request, got %d calls", len(authHeaders))
	}

	// Expired connector token (401) falls back once to public scope (and honors public cooldown).
	mu.Lock()
	token = "gho_expired"
	status401 = true
	mu.Unlock()
	if _, err := sched.API.Owner(ctx, map[string]any{"action": "automation.githubPoll", "id": src["id"]}); err == nil || !strings.Contains(err.Error(), "rate limit") {
		t.Fatalf("expected fallback to hit public cooldown after 401, got %v", err)
	}
	if len(authHeaders) != 2 || authHeaders[1] != "Bearer gho_expired" {
		t.Fatalf("expected one auth attempt then cooldown block, got %v", authHeaders)
	}
}
