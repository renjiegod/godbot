package relayaccount

import (
	"context"
	"errors"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"

	"github.com/google/uuid"
)

var githubLoginPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_-]{0,38}$`)

// ProviderInfo describes one external OAuth2/OIDC provider advertised by a relay.
type ProviderInfo struct {
	ID              string `json:"id"`
	Type            string `json:"type"`
	Name            string `json:"name"`
	AuthorizeOrigin string `json:"authorizeOrigin"`
	AuthorizePath   string `json:"authorizePath,omitempty"`
}

// ProvidersInfo describes a relay's enabled login methods and account policies.
type ProvidersInfo struct {
	GitHub           bool           `json:"github"`
	PasswordLogin    bool           `json:"passwordLogin"`
	PasswordRegister bool           `json:"passwordRegister"`
	RequireAccount   bool           `json:"requireAccount"`
	Providers        []ProviderInfo `json:"providers"`
}

// OAuthStart is returned when initiating a browser-based OAuth2/OIDC sign-in.
type OAuthStart struct {
	Provider         string `json:"provider,omitempty"`
	ProviderName     string `json:"providerName,omitempty"`
	FlowToken        string `json:"flowToken"`
	AuthorizationURL string `json:"authorizationURL"`
	ExpiresInMS      int64  `json:"expiresInMs"`
	PollAfterMS      int64  `json:"pollAfterMs"`
}

// GitHubStart is kept as an alias for compatibility with existing callers.
type GitHubStart = OAuthStart

type oauthFlow struct {
	localID      string
	providerID   string
	providerName string
	legacyGitHub bool
	relayToken   string
	server       string
	expires      time.Time
	nextPoll     time.Time
	pollAfter    time.Duration
	links        map[string]Credentials
}

// Providers fetches the relay's enabled auth providers and enterprise policies.
// Older relays that only expose {"github": true} are normalized seamlessly.
func Providers(ctx context.Context, server string) (ProvidersInfo, error) {
	server, err := ServerURL(server)
	if err != nil {
		return ProvidersInfo{}, err
	}
	ctx, cancel := context.WithTimeout(ctx, 4*time.Second)
	defer cancel()
	var raw struct {
		GitHub           bool           `json:"github"`
		PasswordLogin    *bool          `json:"passwordLogin"`
		PasswordRegister *bool          `json:"passwordRegister"`
		RequireAccount   bool           `json:"requireAccount"`
		Providers        []ProviderInfo `json:"providers"`
	}
	if err := request(ctx, server, "", http.MethodGet, "providers", nil, &raw); err != nil {
		return ProvidersInfo{}, err
	}
	info := ProvidersInfo{
		GitHub:           raw.GitHub,
		PasswordLogin:    raw.PasswordLogin == nil || *raw.PasswordLogin,
		PasswordRegister: raw.PasswordRegister == nil || *raw.PasswordRegister,
		RequireAccount:   raw.RequireAccount,
		Providers:        make([]ProviderInfo, 0, len(raw.Providers)),
	}
	for _, p := range raw.Providers {
		p.ID = strings.ToLower(strings.TrimSpace(p.ID))
		p.Type = strings.ToLower(strings.TrimSpace(p.Type))
		p.Name = strings.TrimSpace(p.Name)
		if !providerIDPattern.MatchString(p.ID) || p.Name == "" || !validOrigin(p.AuthorizeOrigin) {
			continue
		}
		info.Providers = append(info.Providers, p)
	}
	if len(info.Providers) == 0 && raw.GitHub {
		info.Providers = append(info.Providers, ProviderInfo{
			ID:              "github",
			Type:            "github",
			Name:            "GitHub",
			AuthorizeOrigin: "https://github.com",
			AuthorizePath:   "/login/oauth/authorize",
		})
	}
	return info, nil
}

func GitHubAvailable(ctx context.Context, server string) bool {
	info, err := Providers(ctx, server)
	return err == nil && info.GitHub
}

func validOrigin(raw string) bool {
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.Host == "" || u.User != nil ||
		(u.Path != "" && u.Path != "/") || u.RawQuery != "" || u.Fragment != "" {
		return false
	}
	return true
}

func validAuthorizationURL(raw string) bool {
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.Host != "github.com" || u.User != nil ||
		u.EscapedPath() != "/login/oauth/authorize" || u.Fragment != "" {
		return false
	}
	query, err := url.ParseQuery(u.RawQuery)
	if err != nil || query.Has("scope") || query.Get("code_challenge_method") != "S256" {
		return false
	}
	for _, key := range []string{"state", "client_id", "code_challenge", "code_challenge_method"} {
		if len(query[key]) != 1 || query.Get(key) == "" {
			return false
		}
	}
	return true
}

func validProviderAuthorizationURL(raw string, desc *ProviderInfo, legacyGitHub bool) bool {
	if legacyGitHub {
		return validAuthorizationURL(raw)
	}
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.Host == "" || u.User != nil || u.Fragment != "" {
		return false
	}
	if desc != nil {
		if desc.AuthorizeOrigin != "" && (u.Scheme+"://"+u.Host) != desc.AuthorizeOrigin {
			return false
		}
		if desc.AuthorizePath != "" && u.EscapedPath() != desc.AuthorizePath {
			return false
		}
	}
	query, err := url.ParseQuery(u.RawQuery)
	if err != nil || len(query["state"]) != 1 || query.Get("state") == "" {
		return false
	}
	return true
}

func authEndpointPrefix(providerID string, legacyGitHub bool) string {
	if legacyGitHub && providerID == "github" {
		return "github"
	}
	return "auth/" + providerID
}

func startOAuth(ctx context.Context, server, providerID string, desc *ProviderInfo, legacyGitHub bool, name string, links []binding) (OAuthStart, error) {
	var started OAuthStart
	prefix := authEndpointPrefix(providerID, legacyGitHub)
	err := request(ctx, server, "", http.MethodPost, prefix+"/start", map[string]any{"name": name, "links": links}, &started)
	if errors.Is(err, httpError(http.StatusNotFound)) {
		if providerID == "github" {
			return OAuthStart{}, errors.New("this relay has not enabled GitHub login")
		}
		return OAuthStart{}, errors.New("this relay has not enabled the selected login provider")
	}
	if err != nil {
		return OAuthStart{}, err
	}
	if len(started.FlowToken) < 32 || len(started.FlowToken) > 256 ||
		!validProviderAuthorizationURL(started.AuthorizationURL, desc, legacyGitHub) ||
		started.ExpiresInMS <= 0 || started.ExpiresInMS > 15*60*1000 ||
		started.PollAfterMS < 500 || started.PollAfterMS > 30000 {
		if providerID == "github" {
			return OAuthStart{}, errors.New("the relay returned an invalid GitHub sign-in request")
		}
		return OAuthStart{}, errors.New("the relay returned an invalid sign-in request")
	}
	started.Provider = providerID
	if desc != nil {
		started.ProviderName = desc.Name
	} else if providerID == "github" {
		started.ProviderName = "GitHub"
	}
	return started, nil
}

// BeginOAuth sends this device's transport public keys before browser consent
// for any external provider configured on the relay.
func (m *Manager) BeginOAuth(ctx context.Context, server, providerID, name string) (OAuthStart, error) {
	providerID = strings.ToLower(strings.TrimSpace(providerID))
	if !providerIDPattern.MatchString(providerID) {
		return OAuthStart{}, errors.New("invalid login provider")
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.session.Token != "" {
		return OAuthStart{}, errors.New("sign out this device before changing accounts")
	}
	server, err := ServerURL(server)
	if err != nil {
		return OAuthStart{}, errors.New("enter a secure wss:// Godbot relay address")
	}

	var desc *ProviderInfo
	legacyGitHub := providerID == "github"
	if info, infoErr := Providers(ctx, server); infoErr == nil {
		for i := range info.Providers {
			if info.Providers[i].ID == providerID {
				p := info.Providers[i]
				desc = &p
				if providerID == "github" && p.AuthorizeOrigin != "https://github.com" {
					legacyGitHub = false
				}
				break
			}
		}
	}

	links, identities, err := prepareLinks()
	if err != nil {
		return OAuthStart{}, err
	}
	started, err := startOAuth(ctx, server, providerID, desc, legacyGitHub, name, links)
	if err != nil {
		return OAuthStart{}, err
	}
	flow := &oauthFlow{
		localID:      uuid.NewString(),
		providerID:   providerID,
		providerName: started.ProviderName,
		legacyGitHub: legacyGitHub,
		relayToken:   started.FlowToken,
		server:       server,
		links:        identities,
		expires:      time.Now().Add(time.Duration(started.ExpiresInMS) * time.Millisecond),
		pollAfter:    time.Duration(started.PollAfterMS) * time.Millisecond,
	}
	m.oauth = flow
	started.FlowToken = flow.localID
	return started, nil
}

// BeginGitHub sends this device's transport public keys before the browser
// consent. The originating host owns the private keys and the relay poll token.
func (m *Manager) BeginGitHub(ctx context.Context, server, name string) (GitHubStart, error) {
	return m.BeginOAuth(ctx, server, "github", name)
}

type oauthResult struct {
	Status  string  `json:"status"`
	Session Session `json:"session"`
}

func pollOAuth(ctx context.Context, server, providerID string, legacyGitHub bool, token string) (oauthResult, error) {
	var result oauthResult
	prefix := authEndpointPrefix(providerID, legacyGitHub)
	err := request(ctx, server, "", http.MethodPost, prefix+"/complete", map[string]string{"flowToken": token}, &result)
	return result, err
}

func (m *Manager) CompleteOAuth(ctx context.Context, localID string) (Session, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	flow := m.oauth
	if flow == nil || flow.localID != localID || m.session.Token != "" {
		return Session{}, errors.New("start a new sign-in")
	}
	now := time.Now()
	if !now.Before(flow.expires) {
		m.oauth = nil
		if flow.providerID == "github" {
			return Session{}, errors.New("the GitHub sign-in has expired")
		}
		return Session{}, errors.New("the sign-in has expired")
	}
	if now.Before(flow.nextPoll) {
		return Session{}, nil
	}
	flow.nextPoll = now.Add(flow.pollAfter)
	result, err := pollOAuth(ctx, flow.server, flow.providerID, flow.legacyGitHub, flow.relayToken)
	if err != nil {
		switch {
		case errors.Is(err, httpError(http.StatusForbidden)):
			m.oauth = nil
			if flow.providerID == "github" {
				return Session{}, errors.New("the GitHub authorization was denied")
			}
			return Session{}, errors.New("the authorization was denied or restricted by relay policy")
		case errors.Is(err, httpError(http.StatusNotFound)):
			m.oauth = nil
			if flow.providerID == "github" {
				return Session{}, errors.New("the GitHub sign-in has expired")
			}
			return Session{}, errors.New("the sign-in has expired")
		case errors.Is(err, httpError(http.StatusBadGateway)):
			m.oauth = nil
			if flow.providerID == "github" {
				return Session{}, errors.New("GitHub could not finish signing in")
			}
			return Session{}, errors.New("the identity provider could not finish signing in")
		default:
			return Session{}, err
		}
	}
	if result.Status == "pending" {
		return Session{}, nil
	}
	session := result.Session
	session.Server, session.Links = flow.server, flow.links
	if session.ProviderName == "" {
		session.ProviderName = flow.providerName
	}
	if result.Status != "complete" || session.Provider != flow.providerID || !session.valid() {
		return Session{}, errors.New("the relay returned an invalid external account")
	}
	if err := save(m.dir, fileName, session); err != nil {
		return Session{}, errors.New("could not save the relay account on this device")
	}
	m.oauth, m.session = nil, session
	return session, nil
}

func (m *Manager) CompleteGitHub(ctx context.Context, localID string) (Session, error) {
	return m.CompleteOAuth(ctx, localID)
}

func (m *Manager) CancelOAuth(ctx context.Context, localID string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	flow := m.oauth
	if flow == nil || flow.localID != localID {
		return nil
	}
	m.oauth = nil
	return cancelOAuth(ctx, flow.server, flow.providerID, flow.legacyGitHub, flow.relayToken)
}

func (m *Manager) CancelGitHub(ctx context.Context, localID string) error {
	return m.CancelOAuth(ctx, localID)
}

func cancelOAuth(ctx context.Context, server, providerID string, legacyGitHub bool, token string) error {
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	prefix := authEndpointPrefix(providerID, legacyGitHub)
	err := request(ctx, server, token, http.MethodDelete, prefix+"/flow", nil, nil)
	if errors.Is(err, httpError(http.StatusNotFound)) {
		return nil
	}
	return err
}
