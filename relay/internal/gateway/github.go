package gateway

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"html"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"golang.org/x/oauth2"
)

const (
	authFlowTTL      = 10 * time.Minute
	githubFlowTTL    = authFlowTTL
	authPollPeriod   = time.Second
	githubPollPeriod = authPollPeriod
	maxAuthFlows     = 1024
)

type authStart struct {
	Name  string              `json:"name"`
	Links []account.LinkInput `json:"links"`
}

type githubStart = authStart

type authFlow struct {
	// state identifies the browser callback. Only the initiating app has
	// the unrelated flow token needed to obtain the relay session.
	providerID   string
	providerName string
	legacyGitHub bool
	state        string
	verifier     string
	nonce        string
	expires      time.Time
	input        authStart
	identity     *authlogin.Identity
	failure      int
	failureCode  string
	session      *account.Session
}

// authFlows are protected by the gateway lock. The outgoing upstream HTTP
// requests run outside it.
type authFlows struct {
	tokens map[[sha256.Size]byte]*authFlow
	states map[string]*authFlow
}

func (f *authFlows) remove(key [sha256.Size]byte, flow *authFlow) {
	if flow != nil {
		delete(f.tokens, key)
		delete(f.states, flow.state)
		flow.expires = time.Time{}
		flow.input = authStart{}
	}
}

func (f *authFlows) prune(now time.Time) {
	for key, flow := range f.tokens {
		if !now.Before(flow.expires) {
			f.remove(key, flow)
		}
	}
}

func isAuthCallbackPath(escapedPath string) bool {
	rest, ok := strings.CutPrefix(escapedPath, accountPath+"auth/")
	if !ok {
		return false
	}
	id, action, ok := strings.Cut(rest, "/")
	return ok && id != "" && action == "callback"
}

func (g *Gateway) serveGitHub(w http.ResponseWriter, r *http.Request, path, addr string) {
	provider := g.opts.AuthProviders.Get(authlogin.TypeGitHub)
	if provider == nil {
		accountError(w, http.StatusNotFound, "GITHUB_UNAVAILABLE")
		return
	}
	action := strings.TrimPrefix(path, "github/")
	g.serveProviderAction(w, r, provider, action, addr, true)
}

func (g *Gateway) serveExternalAuth(w http.ResponseWriter, r *http.Request, rest, addr string) {
	providerID, action, ok := strings.Cut(rest, "/")
	if !ok || providerID == "" || action == "" {
		accountError(w, http.StatusNotFound, "NOT_FOUND")
		return
	}
	provider := g.opts.AuthProviders.Get(providerID)
	if provider == nil {
		accountError(w, http.StatusNotFound, "PROVIDER_UNAVAILABLE")
		return
	}
	g.serveProviderAction(w, r, provider, action, addr, false)
}

func (g *Gateway) serveProviderAction(w http.ResponseWriter, r *http.Request, provider *authlogin.Provider, action, addr string, legacyGitHub bool) {
	switch {
	case action == "start" && r.Method == http.MethodPost:
		g.startExternalAuth(w, r, provider, addr, legacyGitHub)
	case action == "callback" && r.Method == http.MethodGet:
		g.callbackExternalAuth(w, r, provider)
	case action == "complete" && r.Method == http.MethodPost:
		g.completeExternalAuth(w, r, provider, legacyGitHub)
	case action == "flow" && r.Method == http.MethodDelete:
		g.cancelExternalAuth(w, r, provider.ID())
	default:
		accountError(w, http.StatusNotFound, "NOT_FOUND")
	}
}

func (g *Gateway) cancelExternalAuth(w http.ResponseWriter, r *http.Request, providerID string) {
	key := sha256.Sum256([]byte(accountBearer(r)))
	g.mu.Lock()
	flow := g.authFlows.tokens[key]
	if flow != nil && flow.providerID != providerID {
		g.mu.Unlock()
		w.WriteHeader(http.StatusNoContent)
		return
	}
	if flow != nil && flow.session != nil && g.clock.Now().Before(flow.expires) {
		device := flow.session
		err := g.revokeAccountSession(r.Context(), device.Token, device.DeviceID)
		if err != nil && !errors.Is(err, account.ErrUnauthorized) && !errors.Is(err, account.ErrDeviceNotFound) {
			g.mu.Unlock()
			g.accountFailure(w, err)
			return
		}
	}
	g.authFlows.remove(key, flow)
	g.mu.Unlock()
	w.WriteHeader(http.StatusNoContent)
}

func (g *Gateway) startExternalAuth(w http.ResponseWriter, r *http.Request, provider *authlogin.Provider, addr string, legacyGitHub bool) {
	var in authStart
	if !decodeAccount(w, r, &in) {
		return
	}
	if err := account.ValidateExternalEnrollment(in.Name, in.Links); err != nil {
		g.accountFailure(w, err)
		return
	}
	in.Name = strings.TrimSpace(in.Name)
	token, state, verifier, nonce := oauth2.GenerateVerifier(), oauth2.GenerateVerifier(), oauth2.GenerateVerifier(), oauth2.GenerateVerifier()

	authCtx, cancel := context.WithTimeout(r.Context(), 8*time.Second)
	authURL, err := provider.AuthorizationURL(authCtx, authlogin.FlowOptions{
		State:    state,
		Verifier: verifier,
		Nonce:    nonce,
	})
	cancel()
	if err != nil {
		code := "PROVIDER_UNAVAILABLE"
		if legacyGitHub {
			code = "GITHUB_UNAVAILABLE"
		}
		accountError(w, http.StatusBadGateway, code)
		return
	}

	g.mu.Lock()
	now := g.clock.Now()
	f := &g.authFlows
	f.prune(now)
	if g.closed || len(f.tokens) >= maxAuthFlows || g.accountLimits.logins.Add(addr, now, 1) > 60 {
		g.mu.Unlock()
		accountError(w, http.StatusTooManyRequests, CodeRateLimited)
		return
	}
	if f.tokens == nil {
		f.tokens = make(map[[sha256.Size]byte]*authFlow)
		f.states = make(map[string]*authFlow)
	}
	flow := &authFlow{
		providerID:   provider.ID(),
		providerName: provider.Name(),
		legacyGitHub: legacyGitHub,
		state:        state,
		verifier:     verifier,
		nonce:        nonce,
		expires:      now.Add(authFlowTTL),
		input:        in,
	}
	f.tokens[sha256.Sum256([]byte(token))] = flow
	f.states[state] = flow
	g.mu.Unlock()
	_ = json.NewEncoder(w).Encode(struct {
		FlowToken        string `json:"flowToken"`
		AuthorizationURL string `json:"authorizationURL"`
		ExpiresInMs      int64  `json:"expiresInMs"`
		PollAfterMs      int64  `json:"pollAfterMs"`
	}{token, authURL, authFlowTTL.Milliseconds(), authPollPeriod.Milliseconds()})
}

func authCallbackPage(w http.ResponseWriter, providerName string, status int) {
	if providerName == "" {
		providerName = "Account"
	}
	safeName := html.EscapeString(providerName)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Referrer-Policy", "no-referrer")
	w.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
	w.WriteHeader(status)
	if status == http.StatusOK {
		_, _ = io.WriteString(w, "<!doctype html><meta charset=utf-8><title>Godbot</title><h1>"+safeName+" authorized</h1><p>Return to Godbot to finish signing in.</p>")
		return
	}
	_, _ = io.WriteString(w, "<!doctype html><meta charset=utf-8><title>Godbot</title><h1>"+safeName+" sign-in could not continue</h1><p>Return to Godbot to start again.</p>")
}

func (g *Gateway) callbackExternalAuth(w http.ResponseWriter, r *http.Request, provider *authlogin.Provider) {
	query := r.URL.Query()
	state := query.Get("state")
	g.mu.Lock()
	flow := g.authFlows.states[state]
	if len(query["state"]) != 1 || flow == nil || flow.providerID != provider.ID() || !g.clock.Now().Before(flow.expires) || g.closed {
		g.mu.Unlock()
		authCallbackPage(w, provider.Name(), http.StatusBadRequest)
		return
	}
	delete(g.authFlows.states, state)
	verifier := flow.verifier
	nonce := flow.nonce
	legacyGitHub := flow.legacyGitHub
	flow.verifier = ""
	flow.nonce = ""
	g.mu.Unlock()

	var resolved authlogin.Identity
	status := http.StatusForbidden
	failureCode := "AUTH_DENIED"
	if legacyGitHub {
		failureCode = "GITHUB_DENIED"
	}
	code := query.Get("code")
	if code == "" {
		// DingTalk returns authCode instead of code.
		code = query.Get("authCode")
	}
	codeCount := len(query["code"]) + len(query["authCode"])
	if codeCount == 1 && code != "" && len(code) <= 1024 && !query.Has("error") {
		ctx, cancel := context.WithTimeout(r.Context(), 12*time.Second)
		var err error
		resolved, err = provider.Identity(ctx, code, authlogin.FlowOptions{
			State:    state,
			Verifier: verifier,
			Nonce:    nonce,
		})
		cancel()
		switch {
		case err == nil:
			status = http.StatusOK
			failureCode = ""
		case errors.Is(err, authlogin.ErrDomainNotAllowed):
			status = http.StatusForbidden
			failureCode = "DOMAIN_NOT_ALLOWED"
		case errors.Is(err, authlogin.ErrOrgNotAllowed):
			status = http.StatusForbidden
			failureCode = "ORG_NOT_ALLOWED"
		default:
			status = http.StatusBadGateway
			if legacyGitHub {
				failureCode = "GITHUB_UNAVAILABLE"
			} else {
				failureCode = "PROVIDER_UNAVAILABLE"
			}
		}
	}

	g.mu.Lock()
	if !g.clock.Now().Before(flow.expires) || g.closed {
		status = http.StatusBadRequest
	} else if status == http.StatusOK {
		copyID := resolved
		flow.identity = &copyID
	} else {
		flow.failure = status
		flow.failureCode = failureCode
		flow.input = authStart{}
	}
	g.mu.Unlock()
	authCallbackPage(w, provider.Name(), status)
}

type authCompletion struct {
	Status  string           `json:"status"`
	Session *account.Session `json:"session,omitempty"`
}

type githubCompletion = authCompletion

func (g *Gateway) completeExternalAuth(w http.ResponseWriter, r *http.Request, provider *authlogin.Provider, legacyGitHub bool) {
	var in struct {
		FlowToken string `json:"flowToken"`
	}
	if !decodeAccount(w, r, &in) {
		return
	}
	key := sha256.Sum256([]byte(in.FlowToken))
	g.mu.Lock()
	flow := g.authFlows.tokens[key]
	now := g.clock.Now()
	if flow == nil || flow.providerID != provider.ID() || !now.Before(flow.expires) || g.closed {
		if flow != nil && flow.providerID == provider.ID() {
			g.authFlows.remove(key, flow)
		}
		g.mu.Unlock()
		if legacyGitHub {
			accountError(w, http.StatusNotFound, "GITHUB_FLOW_EXPIRED")
		} else {
			accountError(w, http.StatusNotFound, "AUTH_FLOW_EXPIRED")
		}
		return
	}
	if flow.failure != 0 {
		failure := flow.failure
		code := flow.failureCode
		g.mu.Unlock()
		if code == "" {
			if legacyGitHub {
				code = "GITHUB_UNAVAILABLE"
				if failure == http.StatusForbidden {
					code = "GITHUB_DENIED"
				}
			} else {
				code = "PROVIDER_UNAVAILABLE"
				if failure == http.StatusForbidden {
					code = "AUTH_DENIED"
				}
			}
		}
		accountError(w, failure, code)
		return
	}
	if flow.identity != nil && flow.session == nil {
		ext := account.ExternalIdentity{
			Provider:              flow.identity.Provider,
			ProviderName:          flow.identity.ProviderName,
			Subject:               flow.identity.Subject,
			Username:              flow.identity.Username,
			DisplayName:           flow.identity.DisplayName,
			Email:                 flow.identity.Email,
			EmailVerified:         flow.identity.EmailVerified,
			AutoLinkVerifiedEmail: provider.AutoLinkVerifiedEmail(),
		}
		session, moved, err := g.opts.Accounts.SignInExternal(r.Context(),
			ext, flow.input.Name, flow.input.Links, g.canBindAccountLink, now)
		if err != nil {
			g.mu.Unlock()
			g.accountFailure(w, err)
			return
		}
		flow.session, flow.input = &session, authStart{}
		g.disconnectMovedAccountLinks(moved)
	}
	session := flow.session
	g.mu.Unlock()
	reply := authCompletion{Status: "pending"}
	if session != nil {
		reply.Status, reply.Session = "complete", session
	}
	_ = json.NewEncoder(w).Encode(reply)
}
