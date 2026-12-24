package account

import (
	"context"
	"regexp"
	"strconv"
	"time"
)

const GitHubProvider = "github"

var githubLoginPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_-]{0,38}$`)

// ValidateGitHubEnrollment checks unsigned, locally generated link inputs
// before the relay opens a pending OAuth flow.
func ValidateGitHubEnrollment(name string, links []LinkInput) error {
	return ValidateExternalEnrollment(name, links)
}

// SignInGitHub enrolls the links declared before a verified OAuth grant. Only
// the immutable GitHub numeric ID selects the account. Relay session tokens
// alone cannot add links to this type of account.
func (s *Store) SignInGitHub(ctx context.Context, githubID int64, login, name string, links []LinkInput, checkLegacy func(LinkInput) bool, now time.Time) (Session, []string, error) {
	if githubID <= 0 || !githubLoginPattern.MatchString(login) {
		return Session{}, nil, ErrInvalid
	}
	return s.SignInExternal(ctx, ExternalIdentity{
		Provider: GitHubProvider,
		Subject:  strconv.FormatInt(githubID, 10),
		Username: login,
	}, name, links, checkLegacy, now)
}
