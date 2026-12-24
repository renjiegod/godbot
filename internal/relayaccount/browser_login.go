package relayaccount

import (
	"context"
	"crypto/ed25519"
	"crypto/subtle"
	"errors"
	"net/http"
	"strings"
)

var errBrowserLogin = errors.New("use the account already linked to this workbench")

// BrowserLoginProvider exposes only the linked sign-in method.
func (m *Manager) BrowserLoginProvider() string {
	session := m.Session()
	switch {
	case session.Token == "":
		return ""
	case session.Provider != "":
		return session.Provider
	default:
		return "password"
	}
}

// BrowserLoginProviderName returns the friendly provider display name if linked.
func (m *Manager) BrowserLoginProviderName() string {
	session := m.Session()
	if session.Token == "" {
		return ""
	}
	if session.ProviderName != "" {
		return session.ProviderName
	}
	if session.Provider == "github" {
		return "GitHub"
	}
	return session.Provider
}

// VerifyBrowserPassword proves possession of the existing account key without
// enrolling a device or changing the host's linked account.
func (m *Manager) VerifyBrowserPassword(ctx context.Context, username, password string) (string, error) {
	owner := m.Session()
	username = strings.ToLower(strings.TrimSpace(username))
	if owner.Token == "" || owner.Provider != "" || username != owner.Username {
		return "", errBrowserLogin
	}
	_, key, err := derive(owner.Server, username, password)
	if err != nil {
		return "", errBrowserLogin
	}
	defer clear(key)
	publicKey := wireEncoding.EncodeToString(key.Public().(ed25519.PublicKey))
	if subtle.ConstantTimeCompare([]byte(publicKey), []byte(owner.AccountKey)) != 1 {
		return "", errBrowserLogin
	}
	return m.activeBrowserOwner(ctx, owner)
}

// BrowserOAuthLogin holds a transient OAuth/OIDC flow for local browser sign-in.
// Its unused transport identity is independent of every paired device.
type BrowserOAuthLogin struct {
	owner        Session
	providerID   string
	legacyGitHub bool
	relayToken   string
}

// BrowserGitHubLogin is an alias preserved for existing callers.
type BrowserGitHubLogin = BrowserOAuthLogin

func (m *Manager) StartBrowserOAuth(ctx context.Context) (OAuthStart, BrowserOAuthLogin, error) {
	owner := m.Session()
	if owner.Token == "" || owner.Provider == "" {
		return OAuthStart{}, BrowserOAuthLogin{}, errBrowserLogin
	}
	credentials, err := newCredentials()
	if err != nil {
		return OAuthStart{}, BrowserOAuthLogin{}, err
	}
	link := binding{
		Link:        Link{DeviceID: credentials.DeviceID, IdentityKey: credentials.PublicKey, Role: "client", Kind: WorkbenchClient},
		AccessToken: credentials.AccessToken,
	}
	var desc *ProviderInfo
	legacyGitHub := owner.Provider == "github"
	if info, infoErr := Providers(ctx, owner.Server); infoErr == nil {
		for i := range info.Providers {
			if info.Providers[i].ID == owner.Provider {
				p := info.Providers[i]
				desc = &p
				if owner.Provider == "github" && p.AuthorizeOrigin != "https://github.com" {
					legacyGitHub = false
				}
				break
			}
		}
	}
	started, err := startOAuth(ctx, owner.Server, owner.Provider, desc, legacyGitHub, "Godbot browser sign-in", []binding{link})
	if err != nil {
		return OAuthStart{}, BrowserOAuthLogin{}, err
	}
	flow := BrowserOAuthLogin{
		owner:        owner,
		providerID:   owner.Provider,
		legacyGitHub: legacyGitHub,
		relayToken:   started.FlowToken,
	}
	started.FlowToken = ""
	return started, flow, nil
}

func (m *Manager) StartBrowserGitHub(ctx context.Context) (GitHubStart, BrowserGitHubLogin, error) {
	owner := m.Session()
	if owner.Token == "" || owner.Provider != "github" {
		return GitHubStart{}, BrowserGitHubLogin{}, errBrowserLogin
	}
	return m.StartBrowserOAuth(ctx)
}

// VerifyBrowserOAuth checks the immutable relay account ID and key. External
// display names can change, and an unrelated account can acquire an old name.
func (m *Manager) VerifyBrowserOAuth(ctx context.Context, flow BrowserOAuthLogin) (string, error) {
	result, err := pollOAuth(ctx, flow.owner.Server, flow.providerID, flow.legacyGitHub, flow.relayToken)
	switch {
	case errors.Is(err, httpError(http.StatusForbidden)):
		if flow.providerID == "github" {
			return "", errors.New("the GitHub authorization was denied")
		}
		return "", errors.New("the authorization was denied")
	case errors.Is(err, httpError(http.StatusNotFound)):
		if flow.providerID == "github" {
			return "", errors.New("the GitHub sign-in has expired")
		}
		return "", errors.New("the sign-in has expired")
	case err != nil:
		return "", err
	case result.Status == "pending":
		return "", nil
	}
	session := result.Session
	session.Server = flow.owner.Server
	if result.Status != "complete" || !session.valid() || session.Provider != flow.providerID ||
		session.AccountID != flow.owner.AccountID || session.AccountKey != flow.owner.AccountKey {
		return "", errBrowserLogin
	}
	return m.activeBrowserOwner(ctx, flow.owner)
}

func (m *Manager) VerifyBrowserGitHub(ctx context.Context, flow BrowserGitHubLogin) (string, error) {
	return m.VerifyBrowserOAuth(ctx, flow)
}

func (flow BrowserOAuthLogin) Cancel(ctx context.Context) error {
	return cancelOAuth(ctx, flow.owner.Server, flow.providerID, flow.legacyGitHub, flow.relayToken)
}

func (m *Manager) activeBrowserOwner(ctx context.Context, owner Session) (string, error) {
	if err := request(ctx, owner.Server, owner.Token, http.MethodGet, "devices", nil, nil); err != nil {
		return "", err
	}
	if m.Session().DeviceID != owner.DeviceID {
		return "", errBrowserLogin
	}
	return owner.DeviceID, nil
}
