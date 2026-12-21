// Package githublogin verifies a GitHub OAuth authorization for the relay.
package githublogin

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/github"
)

// CallbackPath is the public URL path registered in the GitHub OAuth App.
const CallbackPath = "/v1/account/github/callback"

type Settings struct {
	ClientID     string
	ClientSecret string
	CallbackURL  string
}

type Profile struct {
	ID    int64  `json:"id"`
	Login string `json:"login"`
}

var clientIDPattern = regexp.MustCompile(`^[A-Za-z0-9_-]{1,128}$`)

type Provider struct {
	oauth  oauth2.Config
	client *http.Client
}

// New returns nil when GitHub login is unconfigured. A partial or invalid
// configuration fails startup. Tests may supply a transport for fixed upstream URLs.
func New(cfg Settings, transport http.RoundTripper) (*Provider, error) {
	if cfg == (Settings{}) {
		return nil, nil
	}
	if !clientIDPattern.MatchString(cfg.ClientID) || cfg.ClientSecret == "" || len(cfg.ClientSecret) > 512 || cfg.CallbackURL == "" {
		return nil, errors.New("configure GODBOT_RELAY_GITHUB_CLIENT_ID, GODBOT_RELAY_GITHUB_CLIENT_SECRET and GODBOT_RELAY_GITHUB_CALLBACK_URL together")
	}
	callback, err := url.Parse(cfg.CallbackURL)
	if err != nil || callback.Scheme != "https" || callback.Hostname() == "" || callback.User != nil ||
		callback.RawQuery != "" || callback.ForceQuery || callback.Fragment != "" || callback.RawFragment != "" ||
		callback.EscapedPath() != CallbackPath || len(cfg.CallbackURL) > 1024 {
		return nil, errors.New("GODBOT_RELAY_GITHUB_CALLBACK_URL must be an HTTPS URL ending in " + CallbackPath)
	}
	endpoint := github.Endpoint
	endpoint.AuthStyle = oauth2.AuthStyleInParams
	return &Provider{
		oauth: oauth2.Config{
			ClientID: cfg.ClientID, ClientSecret: cfg.ClientSecret, RedirectURL: cfg.CallbackURL,
			Endpoint: endpoint,
		},
		client: &http.Client{
			Transport: transport,
			Timeout:   8 * time.Second,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		},
	}, nil
}

func (p *Provider) AuthorizationURL(state, verifier string) string {
	return p.oauth.AuthCodeURL(state, oauth2.S256ChallengeOption(verifier))
}

// Identity uses the GitHub token only for the authenticated profile request.
// Return fixed errors so upstream payloads never reach relay logs or users.
func (p *Provider) Identity(ctx context.Context, code, verifier string) (Profile, error) {
	token, err := p.oauth.Exchange(context.WithValue(ctx, oauth2.HTTPClient, p.client), code, oauth2.VerifierOption(verifier))
	if err != nil || token == nil || token.AccessToken == "" {
		return Profile{}, errors.New("github authorization exchange failed")
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, "https://api.github.com/user", nil)
	if err != nil {
		return Profile{}, errors.New("github profile request could not be created")
	}
	req.Header.Set("Authorization", "Bearer "+token.AccessToken)
	req.Header.Set("Accept", "application/vnd.github+json")
	resp, err := p.client.Do(req)
	if err != nil {
		return Profile{}, errors.New("github profile request failed")
	}
	defer resp.Body.Close()
	var profile Profile
	if resp.StatusCode != http.StatusOK || json.NewDecoder(io.LimitReader(resp.Body, 64<<10)).Decode(&profile) != nil ||
		profile.ID <= 0 || profile.Login == "" {
		return Profile{}, errors.New("github profile response was invalid")
	}
	return profile, nil
}
