package gateway

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
	"golang.org/x/oauth2"
)

const (
	githubFlowTTL    = 10 * time.Minute
	githubPollPeriod = time.Second
	maxGitHubFlows   = 1024
)

type githubStart struct {
	Name  string              `json:"name"`
	Links []account.LinkInput `json:"links"`
}

type githubFlow struct {
	// state identifies the browser callback. Only the initiating app has
	// the unrelated flow token needed to obtain the relay session.
	state    string
	verifier string
	expires  time.Time
	input    githubStart
	profile  githublogin.Profile
	failure  int
	session  *account.Session
}

// githubFlows are protected by the gateway lock. The outgoing GitHub HTTP
// requests run outside it.
type githubFlows struct {
	tokens map[[sha256.Size]byte]*githubFlow
	states map[string]*githubFlow
}

func (f *githubFlows) remove(key [sha256.Size]byte, flow *githubFlow) {
	if flow != nil {
		delete(f.tokens, key)
		delete(f.states, flow.state)
		flow.expires = time.Time{}
		flow.input = githubStart{}
	}
}

func (f *githubFlows) prune(now time.Time) {
	for key, flow := range f.tokens {
		if !now.Before(flow.expires) {
			f.remove(key, flow)
		}
	}
}

func (g *Gateway) serveGitHub(w http.ResponseWriter, r *http.Request, path, addr string) {
	if g.opts.GitHub == nil {
		accountError(w, http.StatusNotFound, "GITHUB_UNAVAILABLE")
		return
	}
	switch {
	case path == "github/start" && r.Method == http.MethodPost:
		g.startGitHub(w, r, addr)
	case path == "github/callback" && r.Method == http.MethodGet:
		g.callbackGitHub(w, r)
	case path == "github/complete" && r.Method == http.MethodPost:
		g.completeGitHub(w, r)
	case path == "github/flow" && r.Method == http.MethodDelete:
		g.cancelGitHub(w, r)
	default:
		accountError(w, http.StatusNotFound, "NOT_FOUND")
	}
}

func (g *Gateway) cancelGitHub(w http.ResponseWriter, r *http.Request) {
	key := sha256.Sum256([]byte(accountBearer(r)))
	g.mu.Lock()
	flow := g.githubFlows.tokens[key]
	if flow != nil && flow.session != nil && g.clock.Now().Before(flow.expires) {
		device := flow.session
		err := g.revokeAccountSession(r.Context(), device.Token, device.DeviceID)
		if err != nil && !errors.Is(err, account.ErrUnauthorized) && !errors.Is(err, account.ErrDeviceNotFound) {
			g.mu.Unlock()
			g.accountFailure(w, err)
			return
		}
	}
	g.githubFlows.remove(key, flow)
	g.mu.Unlock()
	w.WriteHeader(http.StatusNoContent)
}

func (g *Gateway) startGitHub(w http.ResponseWriter, r *http.Request, addr string) {
	var in githubStart
	if !decodeAccount(w, r, &in) {
		return
	}
	if err := account.ValidateGitHubEnrollment(in.Name, in.Links); err != nil {
		g.accountFailure(w, err)
		return
	}
	in.Name = strings.TrimSpace(in.Name)
	token, state, verifier := oauth2.GenerateVerifier(), oauth2.GenerateVerifier(), oauth2.GenerateVerifier()
	g.mu.Lock()
	now := g.clock.Now()
	f := &g.githubFlows
	f.prune(now)
	if g.closed || len(f.tokens) >= maxGitHubFlows || g.accountLimits.logins.Add(addr, now, 1) > 60 {
		g.mu.Unlock()
		accountError(w, http.StatusTooManyRequests, CodeRateLimited)
		return
	}
	if f.tokens == nil {
		f.tokens = make(map[[sha256.Size]byte]*githubFlow)
		f.states = make(map[string]*githubFlow)
	}
	flow := &githubFlow{state: state, verifier: verifier, expires: now.Add(githubFlowTTL), input: in}
	f.tokens[sha256.Sum256([]byte(token))] = flow
	f.states[state] = flow
	g.mu.Unlock()
	_ = json.NewEncoder(w).Encode(struct {
		FlowToken        string `json:"flowToken"`
		AuthorizationURL string `json:"authorizationURL"`
		ExpiresInMs      int64  `json:"expiresInMs"`
		PollAfterMs      int64  `json:"pollAfterMs"`
	}{token, g.opts.GitHub.AuthorizationURL(state, verifier), githubFlowTTL.Milliseconds(), githubPollPeriod.Milliseconds()})
}

func githubCallbackPage(w http.ResponseWriter, status int) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Referrer-Policy", "no-referrer")
	w.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
	w.WriteHeader(status)
	if status == http.StatusOK {
		_, _ = io.WriteString(w, "<!doctype html><meta charset=utf-8><title>Godbot</title><h1>GitHub authorized</h1><p>Return to Godbot to finish signing in.</p>")
		return
	}
	_, _ = io.WriteString(w, "<!doctype html><meta charset=utf-8><title>Godbot</title><h1>GitHub sign-in could not continue</h1><p>Return to Godbot to start again.</p>")
}

func (g *Gateway) callbackGitHub(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query()
	state := query.Get("state")
	g.mu.Lock()
	flow := g.githubFlows.states[state]
	if len(query["state"]) != 1 || flow == nil || !g.clock.Now().Before(flow.expires) || g.closed {
		g.mu.Unlock()
		githubCallbackPage(w, http.StatusBadRequest)
		return
	}
	delete(g.githubFlows.states, state)
	verifier := flow.verifier
	flow.verifier = ""
	g.mu.Unlock()

	var profile githublogin.Profile
	status := http.StatusForbidden
	code := query.Get("code")
	if len(query["code"]) == 1 && code != "" && len(code) <= 512 && !query.Has("error") {
		ctx, cancel := context.WithTimeout(r.Context(), 12*time.Second)
		var err error
		profile, err = g.opts.GitHub.Identity(ctx, code, verifier)
		cancel()
		status = http.StatusOK
		if err != nil {
			status = http.StatusBadGateway
		}
	}

	g.mu.Lock()
	if !g.clock.Now().Before(flow.expires) || g.closed {
		status = http.StatusBadRequest
	} else if status == http.StatusOK {
		flow.profile = profile
	} else {
		flow.failure = status
		flow.input = githubStart{}
	}
	g.mu.Unlock()
	githubCallbackPage(w, status)
}

type githubCompletion struct {
	Status  string           `json:"status"`
	Session *account.Session `json:"session,omitempty"`
}

func (g *Gateway) completeGitHub(w http.ResponseWriter, r *http.Request) {
	var in struct {
		FlowToken string `json:"flowToken"`
	}
	if !decodeAccount(w, r, &in) {
		return
	}
	key := sha256.Sum256([]byte(in.FlowToken))
	g.mu.Lock()
	flow := g.githubFlows.tokens[key]
	now := g.clock.Now()
	if flow == nil || !now.Before(flow.expires) || g.closed {
		g.githubFlows.remove(key, flow)
		g.mu.Unlock()
		accountError(w, http.StatusNotFound, "GITHUB_FLOW_EXPIRED")
		return
	}
	if flow.failure != 0 {
		failure := flow.failure
		g.mu.Unlock()
		code := "GITHUB_UNAVAILABLE"
		if failure == http.StatusForbidden {
			code = "GITHUB_DENIED"
		}
		accountError(w, failure, code)
		return
	}
	if flow.profile.ID != 0 && flow.session == nil {
		session, moved, err := g.opts.Accounts.SignInGitHub(r.Context(),
			flow.profile.ID, flow.profile.Login, flow.input.Name, flow.input.Links, g.canBindAccountLink, now)
		if err != nil {
			g.mu.Unlock()
			g.accountFailure(w, err)
			return
		}
		flow.session, flow.input = &session, githubStart{}
		g.disconnectMovedAccountLinks(moved)
	}
	session := flow.session
	g.mu.Unlock()
	reply := githubCompletion{Status: "pending"}
	if session != nil {
		reply.Status, reply.Session = "complete", session
	}
	_ = json.NewEncoder(w).Encode(reply)
}
