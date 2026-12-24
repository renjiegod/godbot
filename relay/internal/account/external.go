package account

import (
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"database/sql"
	"errors"
	"regexp"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

var providerPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9_-]{0,31}$`)

// ExternalIdentity describes an identity verified by an external OAuth2/OIDC provider.
type ExternalIdentity struct {
	Provider              string
	ProviderName          string
	Subject               string
	Username              string
	DisplayName           string
	Email                 string
	EmailVerified         bool
	AutoLinkVerifiedEmail bool
}

// IdentityRecord is returned by GET /v1/account/identities.
type IdentityRecord struct {
	Provider    string `json:"provider"`
	Subject     string `json:"subject"`
	Username    string `json:"username"`
	Email       string `json:"email,omitempty"`
	DisplayName string `json:"displayName,omitempty"`
}

func migrateSchema(db *sql.DB) error {
	var hasProvider int
	if err := db.QueryRow(`SELECT count(*) FROM pragma_table_info('relay_account_devices') WHERE name = 'provider'`).Scan(&hasProvider); err != nil {
		return err
	}
	if hasProvider == 0 {
		if _, err := db.Exec(`ALTER TABLE relay_account_devices ADD COLUMN provider TEXT NOT NULL DEFAULT ''`); err != nil {
			return err
		}
	}
	// Backfill legacy relay_account_github rows into the generic identity and key tables.
	if _, err := db.Exec(`INSERT OR IGNORE INTO relay_account_keys(account_id, signing_seed)
		SELECT account_id, signing_seed FROM relay_account_github`); err != nil {
		return err
	}
	if _, err := db.Exec(`INSERT OR IGNORE INTO relay_account_identities(provider, subject, account_id, username)
		SELECT 'github', CAST(gh.github_id AS TEXT), gh.account_id, a.username
		FROM relay_account_github gh JOIN relay_accounts a ON a.account_id = gh.account_id`); err != nil {
		return err
	}
	return nil
}

// ValidateExternalEnrollment checks unsigned, locally generated link inputs
// before the relay opens a pending OAuth/OIDC flow.
func ValidateExternalEnrollment(name string, links []LinkInput) error {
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

func validDisplayText(value string, maxBytes int) bool {
	return len(value) > 0 && len(value) <= maxBytes && utf8.ValidString(value) && !strings.ContainsFunc(value, unicode.IsControl)
}

// SignInExternal enrolls the links declared before a verified OAuth2/OIDC grant.
// Accounts are keyed by (provider, subject), or optionally by a verified email
// when explicitly enabled by provider configuration.
func (s *Store) SignInExternal(ctx context.Context, ext ExternalIdentity, name string, links []LinkInput, checkLegacy func(LinkInput) bool, now time.Time) (Session, []string, error) {
	ext.Provider = strings.ToLower(strings.TrimSpace(ext.Provider))
	ext.Subject = strings.TrimSpace(ext.Subject)
	ext.Username = strings.TrimSpace(ext.Username)
	ext.DisplayName = strings.TrimSpace(ext.DisplayName)
	ext.Email = strings.ToLower(strings.TrimSpace(ext.Email))
	ext.ProviderName = strings.TrimSpace(ext.ProviderName)

	if !providerPattern.MatchString(ext.Provider) || !validDisplayText(ext.Subject, 256) || !validDisplayText(ext.Username, 128) {
		return Session{}, nil, ErrInvalid
	}
	if ext.DisplayName != "" && !validDisplayText(ext.DisplayName, 128) {
		ext.DisplayName = ""
	}
	if ext.Email != "" && !validDisplayText(ext.Email, 254) {
		ext.Email = ""
		ext.EmailVerified = false
	}
	if err := ValidateExternalEnrollment(name, links); err != nil {
		return Session{}, nil, err
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return Session{}, nil, err
	}
	defer tx.Rollback()

	out := newDeviceSession(ext.Username)
	out.Provider = ext.Provider
	out.ProviderName = ext.ProviderName
	out.DisplayName = ext.DisplayName
	out.Email = ext.Email

	signer, err := externalSigner(ctx, tx, ext, &out)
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

func externalSigner(ctx context.Context, tx *sql.Tx, ext ExternalIdentity, out *Session) (ed25519.PrivateKey, error) {
	emailVerifiedInt := 0
	if ext.EmailVerified && ext.Email != "" {
		emailVerifiedInt = 1
	}

	var seed []byte
	err := tx.QueryRowContext(ctx, `SELECT i.account_id, a.account_key, k.signing_seed
		FROM relay_account_identities i
		JOIN relay_accounts a ON a.account_id = i.account_id
		JOIN relay_account_keys k ON k.account_id = i.account_id
		WHERE i.provider = ? AND i.subject = ?`, ext.Provider, ext.Subject).Scan(&out.AccountID, &out.AccountKey, &seed)
	if err == nil {
		defer clear(seed)
		if len(seed) != ed25519.SeedSize {
			return nil, errors.New("invalid stored external account key")
		}
		if _, err := tx.ExecContext(ctx, `UPDATE relay_account_identities
			SET username = ?, email = ?, email_verified = ?, display_name = ?
			WHERE provider = ? AND subject = ?`,
			ext.Username, ext.Email, emailVerifiedInt, ext.DisplayName, ext.Provider, ext.Subject); err != nil {
			return nil, err
		}
		return ed25519.NewKeyFromSeed(seed), nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return nil, err
	}

	// Optional verified-email identity linking when explicitly configured on the provider.
	if ext.AutoLinkVerifiedEmail && ext.EmailVerified && ext.Email != "" {
		err = tx.QueryRowContext(ctx, `SELECT i.account_id, a.account_key, k.signing_seed
			FROM relay_account_identities i
			JOIN relay_accounts a ON a.account_id = i.account_id
			JOIN relay_account_keys k ON k.account_id = i.account_id
			WHERE i.email = ? AND i.email_verified = 1
			LIMIT 1`, ext.Email).Scan(&out.AccountID, &out.AccountKey, &seed)
		if err == nil {
			defer clear(seed)
			if len(seed) != ed25519.SeedSize {
				return nil, errors.New("invalid stored external account key")
			}
			if _, err := tx.ExecContext(ctx, `INSERT INTO relay_account_identities(provider,subject,account_id,username,email,email_verified,display_name)
				VALUES (?,?,?,?,?,?,?)`, ext.Provider, ext.Subject, out.AccountID, ext.Username, ext.Email, emailVerifiedInt, ext.DisplayName); err != nil {
				return nil, err
			}
			return ed25519.NewKeyFromSeed(seed), nil
		}
		if !errors.Is(err, sql.ErrNoRows) {
			return nil, err
		}
	}

	public, signer, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return nil, err
	}
	// Password account names cannot contain ":". Keep external provider namespaces
	// separate from all user-chosen password usernames.
	internalUsername := ext.Provider + ":" + ext.Subject
	if err := registerAccount(ctx, tx, Login{Username: internalUsername, AccountKey: identity.ToBase64URL(public)}, randBytes(32), out); err != nil {
		clear(signer)
		return nil, err
	}
	seed = signer.Seed()
	defer clear(seed)
	if _, err := tx.ExecContext(ctx, `INSERT INTO relay_account_keys(account_id, signing_seed) VALUES (?,?)`, out.AccountID, seed); err != nil {
		clear(signer)
		return nil, err
	}
	if _, err := tx.ExecContext(ctx, `INSERT INTO relay_account_identities(provider,subject,account_id,username,email,email_verified,display_name)
		VALUES (?,?,?,?,?,?,?)`, ext.Provider, ext.Subject, out.AccountID, ext.Username, ext.Email, emailVerifiedInt, ext.DisplayName); err != nil {
		clear(signer)
		return nil, err
	}
	return signer, nil
}

// Identities lists the external identities linked to the authenticated account.
func (s *Store) Identities(ctx context.Context, token string) ([]IdentityRecord, error) {
	owner, err := session(ctx, s.db, token)
	if err != nil {
		return nil, err
	}
	if err := requireEnrollment(ctx, s.db, owner.DeviceID); err != nil {
		return nil, err
	}
	rows, err := s.db.QueryContext(ctx, `SELECT provider, subject, username, email, display_name
		FROM relay_account_identities WHERE account_id = ? ORDER BY provider, subject`, owner.AccountID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := []IdentityRecord{}
	for rows.Next() {
		var rec IdentityRecord
		if err := rows.Scan(&rec.Provider, &rec.Subject, &rec.Username, &rec.Email, &rec.DisplayName); err != nil {
			return nil, err
		}
		out = append(out, rec)
	}
	return out, rows.Err()
}

// AccountIDForToken resolves the account ID for a device bearer token without
// returning secrets. Used for per-account rate limiting on shared enterprise NATs.
func (s *Store) AccountIDForToken(ctx context.Context, token string) (string, bool) {
	if _, valid := fixedBytes(token, 32); !valid {
		return "", false
	}
	var accountID string
	err := s.db.QueryRowContext(ctx, `SELECT account_id FROM relay_account_devices WHERE token_hash = ?`, identity.TokenHash(token)).Scan(&accountID)
	if err != nil || accountID == "" {
		return "", false
	}
	return accountID, true
}
