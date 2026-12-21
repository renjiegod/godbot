package account

import (
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"database/sql"
	"errors"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

const GitHubProvider = "github"

var githubLoginPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_-]{0,38}$`)

// ValidateGitHubEnrollment checks unsigned, locally generated link inputs
// before the relay opens a pending OAuth flow.
func ValidateGitHubEnrollment(name string, links []LinkInput) error {
	if !validDeviceName(strings.TrimSpace(name)) || len(links) == 0 || len(links) > maxLinks {
		return ErrInvalid
	}
	seen := make(map[string]bool, len(links))
	for _, link := range links {
		if link.Signature != "" || !validLinkInput(link) || seen[link.DeviceID] {
			return ErrInvalid
		}
		seen[link.DeviceID] = true
	}
	return nil
}

// SignInGitHub enrolls the links declared before a verified OAuth grant. Only
// the immutable GitHub numeric ID selects the account. Relay session tokens
// alone cannot add links to this type of account.
func (s *Store) SignInGitHub(ctx context.Context, githubID int64, login, name string, links []LinkInput, checkLegacy func(LinkInput) bool, now time.Time) (Session, []string, error) {
	if githubID <= 0 || !githubLoginPattern.MatchString(login) {
		return Session{}, nil, ErrInvalid
	}
	if err := ValidateGitHubEnrollment(name, links); err != nil {
		return Session{}, nil, err
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return Session{}, nil, err
	}
	defer tx.Rollback()
	out := newDeviceSession(login)
	out.Provider = GitHubProvider
	signer, err := githubSigner(ctx, tx, githubID, &out)
	if err != nil {
		return Session{}, nil, err
	}
	defer clear(signer)
	if err := createDevice(ctx, tx, out, strings.TrimSpace(name), now); err != nil {
		return Session{}, nil, err
	}
	var moved []string
	for _, link := range links {
		if checkLegacy != nil && !checkLegacy(link) {
			return Session{}, nil, ErrLinkConflict
		}
		link.Signature = identity.ToBase64URL(ed25519.Sign(signer, linkMessage(out, link)))
		changedOwner, err := bindLink(ctx, tx, out, link)
		if err != nil {
			return Session{}, nil, err
		}
		if changedOwner {
			moved = append(moved, link.DeviceID)
		}
	}
	if err := tx.Commit(); err != nil {
		return Session{}, nil, err
	}
	return out, moved, nil
}

func githubSigner(ctx context.Context, tx *sql.Tx, githubID int64, out *Session) (ed25519.PrivateKey, error) {
	var seed []byte
	err := tx.QueryRowContext(ctx, `SELECT gh.account_id, a.account_key, gh.signing_seed
	FROM relay_account_github gh JOIN relay_accounts a ON a.account_id = gh.account_id
	WHERE gh.github_id = ?`, githubID).Scan(&out.AccountID, &out.AccountKey, &seed)
	if err == nil {
		defer clear(seed)
		if len(seed) != ed25519.SeedSize {
			return nil, errors.New("invalid stored github account key")
		}
		return ed25519.NewKeyFromSeed(seed), nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return nil, err
	}

	public, signer, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return nil, err
	}
	// Password account names cannot contain ":". Keep the provider namespace
	// separate from all user-chosen names, including a matching GitHub login.
	username := GitHubProvider + ":" + strconv.FormatInt(githubID, 10)
	if err := registerAccount(ctx, tx, Login{Username: username, AccountKey: identity.ToBase64URL(public)}, randBytes(32), out); err != nil {
		clear(signer)
		return nil, err
	}
	seed = signer.Seed()
	defer clear(seed)
	if _, err := tx.ExecContext(ctx, `INSERT INTO relay_account_github(github_id,account_id,signing_seed) VALUES (?,?,?)`, githubID, out.AccountID, seed); err != nil {
		clear(signer)
		return nil, err
	}
	return signer, nil
}
