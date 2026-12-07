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
	case session.Provider == "github":
		return "github"
	default:
		return "password"
	}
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

// BrowserGitHubLogin holds a transient OAuth flow. Its unused transport
// identity is independent of every paired device on the workbench.
type BrowserGitHubLogin struct {
	owner      Session
	relayToken string
}

func (m *Manager) StartBrowserGitHub(ctx context.Context) (GitHubStart, BrowserGitHubLogin, error) {
	owner := m.Session()
	if owner.Token == "" || owner.Provider != "github" {
		return GitHubStart{}, BrowserGitHubLogin{}, errBrowserLogin
	}
	credentials, err := newCredentials()
	if err != nil {
		return GitHubStart{}, BrowserGitHubLogin{}, err
	}
	link := binding{
		Link:        Link{DeviceID: credentials.DeviceID, IdentityKey: credentials.PublicKey, Role: "client", Kind: WorkbenchClient},
		AccessToken: credentials.AccessToken,
	}
	started, err := startGitHub(ctx, owner.Server, "Godbot browser sign-in", []binding{link})
	if err != nil {
		return GitHubStart{}, BrowserGitHubLogin{}, err
	}
	flow := BrowserGitHubLogin{owner: owner, relayToken: started.FlowToken}
	started.FlowToken = ""
	return started, flow, nil
}

// VerifyBrowserGitHub checks the immutable relay account ID and key. GitHub
// display names can change, and an unrelated account can acquire an old name.
func (m *Manager) VerifyBrowserGitHub(ctx context.Context, flow BrowserGitHubLogin) (string, error) {
	result, err := pollGitHub(ctx, flow.owner.Server, flow.relayToken)
	switch {
	case errors.Is(err, httpError(http.StatusForbidden)):
		return "", errors.New("the GitHub authorization was denied")
	case errors.Is(err, httpError(http.StatusNotFound)):
		return "", errors.New("the GitHub sign-in has expired")
	case err != nil:
		return "", err
	case result.Status == "pending":
		return "", nil
	}
	session := result.Session
	session.Server = flow.owner.Server
	if result.Status != "complete" || !session.valid() || session.Provider != "github" ||
		session.AccountID != flow.owner.AccountID || session.AccountKey != flow.owner.AccountKey {
		return "", errBrowserLogin
	}
	return m.activeBrowserOwner(ctx, flow.owner)
}

func (flow BrowserGitHubLogin) Cancel(ctx context.Context) error {
	return cancelGitHub(ctx, flow.owner.Server, flow.relayToken)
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
