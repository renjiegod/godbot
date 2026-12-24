package httpapi

import (
	"context"
	"net/http"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

const accountLoginPath = "/api/godbot/login/account"

type accountLogin struct {
	sessions *sessions
	manager  *relayaccount.Manager

	mu           sync.Mutex
	nextPassword time.Time
	github       map[string]*browserGitHubFlow
}

type browserGitHubFlow struct {
	verification relayaccount.BrowserGitHubLogin
	expires      time.Time
	pollAfter    time.Duration
	nextPoll     time.Time
}

// MountAccountLogin connects the local login page to the existing relay
// enrollment. Configure it before starting the HTTP listener.
func (s *Server) MountAccountLogin(manager *relayaccount.Manager) {
	s.accountLogin.manager = manager
}

func (a *accountLogin) authenticated(r *http.Request) bool {
	return a.manager != nil && a.sessions.authenticatedAccount(r, a.manager.Session().DeviceID)
}

func (a *accountLogin) provider(w http.ResponseWriter, _ *http.Request) {
	var provider, providerName string
	if a.manager != nil {
		provider = a.manager.BrowserLoginProvider()
		providerName = a.manager.BrowserLoginProviderName()
	}
	writeReply(w, http.StatusOK, team.Success(map[string]any{
		"provider":     provider,
		"providerName": providerName,
		"canLink":      a.manager != nil,
	}))
}

func (a *accountLogin) signIn(w http.ResponseWriter, r *http.Request) {
	if a.manager == nil {
		writeReply(w, http.StatusForbidden, team.Failure("bot/forbidden", "Link a Godbot account from the local workbench first."))
		return
	}
	var req struct {
		Action    string `json:"action"`
		Username  string `json:"username"`
		Password  string `json:"password"`
		FlowToken string `json:"flowToken"`
	}
	r.Body = http.MaxBytesReader(w, r.Body, 8<<10)
	if !decode(w, r, &req) {
		return
	}
	// The loopback endpoint is public before login. Bound concurrent scrypt
	// calls and relay requests without making sign-in block the workbench.
	if !a.mu.TryLock() {
		writeReply(w, http.StatusTooManyRequests, team.Failure("bot/busy", "A sign-in request is already running."))
		return
	}
	defer a.mu.Unlock()

	now := time.Now()
	switch req.Action {
	case "password":
		if now.Before(a.nextPassword) {
			writeReply(w, http.StatusTooManyRequests, team.Failure("bot/busy", "Wait a moment and try again."))
			return
		}
		a.nextPassword = now.Add(time.Second)
		device, err := a.manager.VerifyBrowserPassword(r.Context(), req.Username, req.Password)
		a.finish(w, r, device, err)
	case "github-start", "oauth-start":
		a.startOAuth(w, r, now, req.Action == "github-start")
	case "github-complete", "github-cancel", "oauth-complete", "oauth-cancel":
		cancel := req.Action == "github-cancel" || req.Action == "oauth-cancel"
		a.continueOAuth(w, r, now, cancel, req.FlowToken)
	default:
		writeReply(w, http.StatusBadRequest, team.Failure("bot/invalid", "Choose an account sign-in action."))
	}
}

func (a *accountLogin) startOAuth(w http.ResponseWriter, r *http.Request, now time.Time, githubOnly bool) {
	for token, flow := range a.github {
		if !now.Before(flow.expires) {
			delete(a.github, token)
		}
	}
	if len(a.github) >= 16 {
		writeReply(w, http.StatusTooManyRequests, team.Failure("bot/busy", "Too many sign-ins are pending. Try again shortly."))
		return
	}
	var (
		start        relayaccount.OAuthStart
		verification relayaccount.BrowserOAuthLogin
		err          error
	)
	if githubOnly {
		start, verification, err = a.manager.StartBrowserGitHub(r.Context())
	} else {
		start, verification, err = a.manager.StartBrowserOAuth(r.Context())
	}
	if err != nil {
		writeReply(w, http.StatusForbidden, team.Failure("bot/forbidden", err.Error()))
		return
	}
	start.FlowToken = randomToken()
	if a.github == nil {
		a.github = make(map[string]*browserGitHubFlow)
	}
	a.github[start.FlowToken] = &browserGitHubFlow{
		verification: verification,
		expires:      time.Now().Add(time.Duration(start.ExpiresInMS) * time.Millisecond),
		pollAfter:    time.Duration(start.PollAfterMS) * time.Millisecond,
	}
	writeReply(w, http.StatusOK, team.Success(start))
}

func (a *accountLogin) continueOAuth(w http.ResponseWriter, r *http.Request, now time.Time, cancel bool, token string) {
	flow := a.github[token]
	if flow == nil || !now.Before(flow.expires) {
		delete(a.github, token)
		writeReply(w, http.StatusForbidden, team.Failure("bot/forbidden", "The sign-in has expired."))
		return
	}
	if cancel {
		if err := flow.verification.Cancel(r.Context()); err != nil {
			writeReply(w, http.StatusBadGateway, team.Failure("bot/unavailable", err.Error()))
			return
		}
		delete(a.github, token)
		writeReply(w, http.StatusOK, team.Success(nil))
		return
	}
	if now.Before(flow.nextPoll) {
		writeReply(w, http.StatusOK, team.Success(map[string]bool{"pending": true}))
		return
	}
	flow.nextPoll = now.Add(flow.pollAfter)
	device, err := a.manager.VerifyBrowserOAuth(r.Context(), flow.verification)
	if device == "" && err == nil {
		writeReply(w, http.StatusOK, team.Success(map[string]bool{"pending": true}))
		return
	}
	// Redeeming OAuth creates a temporary relay device. Close that
	// flow even if the browser left or the verified account was a mismatch.
	if cleanupErr := flow.verification.Cancel(context.WithoutCancel(r.Context())); cleanupErr != nil {
		writeReply(w, http.StatusBadGateway, team.Failure("bot/unavailable", "Could not close the sign-in. Try again."))
		return
	}
	delete(a.github, token)
	a.finish(w, r, device, err)
}

func (a *accountLogin) finish(w http.ResponseWriter, r *http.Request, device string, err error) {
	if err != nil {
		writeReply(w, http.StatusForbidden, team.Failure("bot/forbidden", err.Error()))
		return
	}
	if device == "" || device != a.manager.Session().DeviceID || r.Context().Err() != nil {
		writeReply(w, http.StatusForbidden, team.Failure("bot/forbidden", "The linked account has changed. Sign in again."))
		return
	}
	a.sessions.setCookie(w, r, a.sessions.accountCookie(device))
	writeReply(w, http.StatusOK, team.Success(nil))
}
