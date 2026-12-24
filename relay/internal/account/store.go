// Package account stores relay accounts and signed, per-device link identities.
package account

import (
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/base64"
	"errors"
	"os"
	"regexp"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/relay/internal/identity"
	_ "modernc.org/sqlite"
)

const (
	Capability  = "account.devices.v1"
	maxAccounts = 10000
	maxDevices  = 32
	maxLinks    = 16
	pendingTTL  = 15 * time.Minute
)

var (
	ErrInvalid            = errors.New("invalid account input")
	ErrUnauthorized       = errors.New("invalid account credential")
	ErrEnrollmentRequired = errors.New("account device has no verified link binding")
	ErrExists             = errors.New("username already registered")
	ErrLinkConflict       = errors.New("link identity already bound")
	ErrLimit              = errors.New("account capacity reached")
	ErrDeviceNotFound     = errors.New("account device not found")
	usernamePattern       = regexp.MustCompile(`^[a-z0-9][a-z0-9._-]{2,63}$`)
)

const schema = `
CREATE TABLE IF NOT EXISTS relay_accounts (
  account_id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  account_key TEXT NOT NULL,
  proof_salt BLOB NOT NULL,
  proof_hash BLOB NOT NULL
);
CREATE TABLE IF NOT EXISTS relay_account_github (
  github_id INTEGER PRIMARY KEY,
  account_id TEXT NOT NULL UNIQUE REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  signing_seed BLOB NOT NULL
);
CREATE TABLE IF NOT EXISTS relay_account_keys (
  account_id TEXT PRIMARY KEY REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  signing_seed BLOB NOT NULL
);
CREATE TABLE IF NOT EXISTS relay_account_identities (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,
  account_id TEXT NOT NULL REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  email_verified INTEGER NOT NULL DEFAULT 0,
  display_name TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (provider, subject)
);
CREATE INDEX IF NOT EXISTS relay_account_identities_account ON relay_account_identities(account_id);
CREATE INDEX IF NOT EXISTS relay_account_identities_email ON relay_account_identities(email) WHERE email != '' AND email_verified = 1;
CREATE TABLE IF NOT EXISTS relay_account_devices (
  device_id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  last_seen INTEGER NOT NULL,
  provider TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS relay_account_devices_account ON relay_account_devices(account_id);
CREATE TABLE IF NOT EXISTS relay_account_links (
  link_id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL REFERENCES relay_account_devices(device_id) ON DELETE CASCADE,
  identity_key TEXT NOT NULL,
  role TEXT NOT NULL,
  kind TEXT NOT NULL,
  signature TEXT NOT NULL,
  access_hash TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS relay_account_links_device ON relay_account_links(device_id);
`

// Store writes account and enrollment changes synchronously. It shares the
// configured relay database file but has its own connection and tables.
type Store struct {
	db                   *sql.DB
	transferBlobs        *os.Root
	temporaryTransferDir string
}

func Open(path string) (*Store, error) {
	dsn := ":memory:?_pragma=foreign_keys(ON)"
	if path != "" {
		file, err := os.OpenFile(path, os.O_CREATE|os.O_RDWR, 0o600)
		if err != nil {
			return nil, err
		}
		if err := file.Close(); err != nil {
			return nil, err
		}
		dsn = path + "?_pragma=busy_timeout(5000)&_pragma=journal_mode(WAL)&_pragma=synchronous(FULL)&_pragma=foreign_keys(ON)"
	}
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	if _, err := db.Exec(schema + transferSchema); err != nil {
		_ = db.Close()
		return nil, err
	}
	if err := migrateSchema(db); err != nil {
		_ = db.Close()
		return nil, err
	}
	blobs, temporary, err := openTransferBlobs(path)
	if err != nil {
		_ = db.Close()
		return nil, err
	}
	return &Store{db: db, transferBlobs: blobs, temporaryTransferDir: temporary}, nil
}

func (s *Store) Close() error {
	err := errors.Join(s.db.Close(), s.transferBlobs.Close())
	if s.temporaryTransferDir != "" {
		err = errors.Join(err, os.RemoveAll(s.temporaryTransferDir))
	}
	return err
}

type Login struct {
	Username   string `json:"username"`
	LoginProof string `json:"loginProof"`
	Name       string `json:"name"`
	AccountKey string `json:"accountKey"`
}

type Session struct {
	AccountID    string `json:"accountId"`
	Username     string `json:"username"`
	DisplayName  string `json:"displayName,omitempty"`
	Email        string `json:"email,omitempty"`
	DeviceID     string `json:"deviceId"`
	Token        string `json:"token,omitempty"`
	AccountKey   string `json:"accountKey"`
	Provider     string `json:"provider,omitempty"`
	ProviderName string `json:"providerName,omitempty"`
}

type Link struct {
	DeviceID    string `json:"deviceId"`
	IdentityKey string `json:"identityKey"`
	Role        string `json:"role"`
	Kind        string `json:"kind"`
	Signature   string `json:"signature"`
	Online      bool   `json:"online"`
}

type LinkInput struct {
	Link
	AccessToken string `json:"accessToken"`
}

type Device struct {
	DeviceID string `json:"deviceId"`
	Name     string `json:"name"`
	LastSeen int64  `json:"lastSeen"`
	Links    []Link `json:"links"`
}

// Membership represents an authenticated account socket. Tokens and hashes
// are kept out of the gateway's online device records.
type Membership struct {
	AccountID string
	DeviceID  string
	Kind      string
	Signature string
}

func proofHash(salt, proof []byte) []byte {
	digest := sha256.New()
	digest.Write(salt)
	digest.Write(proof)
	return digest.Sum(nil)
}

func fixedBytes(encoded string, size int) ([]byte, bool) {
	if len(encoded) != base64.RawURLEncoding.EncodedLen(size) {
		return nil, false
	}
	decoded, err := base64.RawURLEncoding.Strict().DecodeString(encoded)
	return decoded, err == nil && len(decoded) == size
}

func randBytes(size int) []byte {
	out := make([]byte, size)
	rand.Read(out)
	return out
}

func validDeviceName(name string) bool {
	return name != "" && len(name) <= 128 && utf8.ValidString(name) && strings.IndexFunc(name, unicode.IsControl) < 0
}

func validateLogin(in Login, register bool) ([]byte, error) {
	proof, valid := fixedBytes(in.LoginProof, 32)
	if !usernamePattern.MatchString(in.Username) || !valid || !validDeviceName(in.Name) {
		return nil, ErrInvalid
	}
	if register {
		if _, valid := fixedBytes(in.AccountKey, ed25519.PublicKeySize); !valid {
			return nil, ErrInvalid
		}
	}
	return proof, nil
}

// SignIn creates a new revocable device session. Registration and its first
// session are written together, and a failed login leaves no device behind.
func (s *Store) SignIn(ctx context.Context, in Login, register bool, now time.Time) (Session, error) {
	in.Name = strings.TrimSpace(in.Name)
	proof, err := validateLogin(in, register)
	if err != nil {
		return Session{}, err
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return Session{}, err
	}
	defer tx.Rollback()
	out := newDeviceSession(in.Username)
	if register {
		if err := registerAccount(ctx, tx, in, proof, &out); err != nil {
			return Session{}, err
		}
	} else {
		var salt, saved []byte
		err := tx.QueryRowContext(ctx, `SELECT account_id, account_key, proof_salt, proof_hash FROM relay_accounts WHERE username = ?`, in.Username).Scan(&out.AccountID, &out.AccountKey, &salt, &saved)
		if errors.Is(err, sql.ErrNoRows) || (err == nil && subtle.ConstantTimeCompare(saved, proofHash(salt, proof)) != 1) {
			return Session{}, ErrUnauthorized
		}
		if err != nil {
			return Session{}, err
		}
	}
	if err := createDevice(ctx, tx, out, in.Name, now); err != nil {
		return Session{}, err
	}
	if err := tx.Commit(); err != nil {
		return Session{}, err
	}
	return out, nil
}

func newDeviceSession(username string) Session {
	return Session{Username: username, DeviceID: uuid.NewString(), Token: identity.ToBase64URL(randBytes(32))}
}

func createDevice(ctx context.Context, tx *sql.Tx, out Session, name string, now time.Time) error {
	// Unfinished password logins expire and free their device slots.
	if _, err := tx.ExecContext(ctx, `DELETE FROM relay_account_devices WHERE account_id = ? AND last_seen <= ? AND NOT EXISTS(SELECT 1 FROM relay_account_links WHERE device_id = relay_account_devices.device_id)`, out.AccountID, now.Add(-pendingTTL).UnixMilli()); err != nil {
		return err
	}
	var count int
	if err := tx.QueryRowContext(ctx, `SELECT count(*) FROM relay_account_devices WHERE account_id = ?`, out.AccountID).Scan(&count); err != nil {
		return err
	}
	if count >= maxDevices {
		return ErrLimit
	}
	_, err := tx.ExecContext(ctx, `INSERT INTO relay_account_devices(device_id,account_id,name,token_hash,last_seen,provider) VALUES (?,?,?,?,?,?)`, out.DeviceID, out.AccountID, name, identity.TokenHash(out.Token), now.UnixMilli(), out.Provider)
	return err
}

func registerAccount(ctx context.Context, tx *sql.Tx, in Login, proof []byte, out *Session) error {
	var count int
	if err := tx.QueryRowContext(ctx, `SELECT count(*) FROM relay_accounts`).Scan(&count); err != nil {
		return err
	}
	if count >= maxAccounts {
		return ErrLimit
	}
	out.AccountID, out.AccountKey = uuid.NewString(), in.AccountKey
	salt := randBytes(16)
	result, err := tx.ExecContext(ctx, `INSERT INTO relay_accounts(account_id,username,account_key,proof_salt,proof_hash) VALUES (?,?,?,?,?) ON CONFLICT(username) DO NOTHING`, out.AccountID, in.Username, in.AccountKey, salt, proofHash(salt, proof))
	if err != nil {
		return err
	}
	return requireChange(result, ErrExists)
}

type queryer interface {
	QueryRowContext(context.Context, string, ...any) *sql.Row
}

func session(ctx context.Context, db queryer, token string) (Session, error) {
	if _, valid := fixedBytes(token, 32); !valid {
		return Session{}, ErrUnauthorized
	}
	var out Session
	err := db.QueryRowContext(ctx, `SELECT a.account_id, a.username, d.device_id, a.account_key,
	    CASE
	      WHEN d.provider != '' THEN d.provider
	      WHEN gh.github_id IS NOT NULL THEN 'github'
	      WHEN k.account_id IS NOT NULL THEN COALESCE((SELECT i.provider FROM relay_account_identities i WHERE i.account_id = a.account_id LIMIT 1), 'external')
	      ELSE ''
	    END
	FROM relay_account_devices d
	JOIN relay_accounts a ON a.account_id = d.account_id
	LEFT JOIN relay_account_github gh ON gh.account_id = a.account_id
	LEFT JOIN relay_account_keys k ON k.account_id = a.account_id
	WHERE d.token_hash = ?`, identity.TokenHash(token)).Scan(&out.AccountID, &out.Username, &out.DeviceID, &out.AccountKey, &out.Provider)
	if errors.Is(err, sql.ErrNoRows) {
		return Session{}, ErrUnauthorized
	}
	return out, err
}

func requireEnrollment(ctx context.Context, db queryer, deviceID string) error {
	var enrolled bool
	if err := db.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM relay_account_links WHERE device_id = ?)`, deviceID).Scan(&enrolled); err != nil {
		return err
	}
	if !enrolled {
		return ErrEnrollmentRequired
	}
	return nil
}

func requireChange(result sql.Result, missing error) error {
	rows, err := result.RowsAffected()
	if err == nil && rows == 0 {
		return missing
	}
	return err
}

func roleForKind(kind string) string {
	switch kind {
	case "team-host", "computer-host":
		return "host"
	case "team-client", "workbench-client", "computer-client":
		return "client"
	default:
		return ""
	}
}

// CompatibleKinds confines account access to the intended link type.
func CompatibleKinds(client, host string) bool {
	return host == "team-host" && (client == "team-client" || client == "workbench-client") ||
		host == "computer-host" && client == "computer-client"
}

func validLinkInput(in LinkInput) bool {
	id, err := identity.DeviceIDFor(in.IdentityKey)
	_, keyValid := fixedBytes(in.IdentityKey, 32)
	role := roleForKind(in.Kind)
	length := identity.UTF16Len(in.AccessToken)
	return err == nil && keyValid && id == in.DeviceID && role != "" && role == in.Role && length >= 32 && length <= 256
}

func linkMessage(owner Session, in LinkInput) []byte {
	return []byte(strings.Join([]string{"godbot-account-link-v1", owner.AccountID, owner.DeviceID, in.DeviceID, in.IdentityKey, in.Kind, in.Role}, "\x00"))
}

func validLink(owner Session, publicKey ed25519.PublicKey, in LinkInput) bool {
	signature, ok := fixedBytes(in.Signature, ed25519.SignatureSize)
	return ok && validLinkInput(in) && ed25519.Verify(publicKey, linkMessage(owner, in), signature)
}

// Bind verifies the entire batch before committing any identity. A fresh
// sign-in on the same account may reclaim an identity with its original link
// credentials, moving it off the former login session in the same transaction.
func (s *Store) Bind(ctx context.Context, token string, links []LinkInput, checkLegacy func(LinkInput) bool, now time.Time) ([]string, error) {
	if len(links) == 0 || len(links) > maxLinks {
		return nil, ErrInvalid
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	owner, err := session(ctx, tx, token)
	if err != nil {
		return nil, err
	}
	if owner.Provider != "" {
		return nil, ErrUnauthorized
	}
	var eligible bool
	err = tx.QueryRowContext(ctx, `SELECT last_seen > ? OR EXISTS(SELECT 1 FROM relay_account_links WHERE device_id = ?) FROM relay_account_devices WHERE device_id = ?`, now.Add(-pendingTTL).UnixMilli(), owner.DeviceID, owner.DeviceID).Scan(&eligible)
	if err != nil {
		return nil, err
	}
	if !eligible {
		return nil, ErrUnauthorized
	}
	publicKey, valid := fixedBytes(owner.AccountKey, ed25519.PublicKeySize)
	if !valid {
		return nil, ErrUnauthorized
	}
	var moved []string
	seen := make(map[string]bool, len(links))
	for _, link := range links {
		if seen[link.DeviceID] || !validLink(owner, publicKey, link) {
			return nil, ErrInvalid
		}
		seen[link.DeviceID] = true
		if checkLegacy != nil && !checkLegacy(link) {
			return nil, ErrLinkConflict
		}
		changedOwner, err := bindLink(ctx, tx, owner, link)
		if err != nil {
			return nil, err
		}
		if changedOwner {
			moved = append(moved, link.DeviceID)
		}
	}
	var count int
	if err := tx.QueryRowContext(ctx, `SELECT count(*) FROM relay_account_links WHERE device_id = ?`, owner.DeviceID).Scan(&count); err != nil {
		return nil, err
	}
	if count > maxLinks {
		return nil, ErrLimit
	}
	if err := tx.Commit(); err != nil {
		return nil, err
	}
	return moved, nil
}

func bindLink(ctx context.Context, tx *sql.Tx, owner Session, link LinkInput) (bool, error) {
	accessHash := identity.TokenHash(link.AccessToken)
	var priorDevice, priorAccount, priorKey, priorRole, priorKind, priorHash string
	err := tx.QueryRowContext(ctx, `SELECT l.device_id, d.account_id, l.identity_key, l.role, l.kind, l.access_hash FROM relay_account_links l JOIN relay_account_devices d ON d.device_id = l.device_id WHERE l.link_id = ?`, link.DeviceID).Scan(&priorDevice, &priorAccount, &priorKey, &priorRole, &priorKind, &priorHash)
	if errors.Is(err, sql.ErrNoRows) {
		_, err = tx.ExecContext(ctx, `INSERT INTO relay_account_links(link_id,device_id,identity_key,role,kind,signature,access_hash) VALUES (?,?,?,?,?,?,?)`, link.DeviceID, owner.DeviceID, link.IdentityKey, link.Role, link.Kind, link.Signature, accessHash)
		return false, err
	}
	if err != nil {
		return false, err
	}
	if priorAccount != owner.AccountID || priorKey != link.IdentityKey || priorRole != link.Role || priorKind != link.Kind || !identity.SameHash(priorHash, accessHash) {
		return false, ErrLinkConflict
	}
	if priorDevice == owner.DeviceID {
		return false, nil
	}
	_, err = tx.ExecContext(ctx, `UPDATE relay_account_links SET device_id = ?, signature = ? WHERE link_id = ?`, owner.DeviceID, link.Signature, link.DeviceID)
	return true, err
}

// AuthorizeLink verifies that the HTTP device credential and the transport
// credential reference the same enrolled identity.
func (s *Store) AuthorizeLink(ctx context.Context, token, id, role, key, accessToken string) (Membership, error) {
	if _, valid := fixedBytes(token, 32); !valid {
		return Membership{}, ErrUnauthorized
	}
	var out Membership
	var savedHash string
	err := s.db.QueryRowContext(ctx, `SELECT d.account_id, d.device_id, l.kind, l.signature, l.access_hash FROM relay_account_links l JOIN relay_account_devices d ON d.device_id = l.device_id WHERE l.link_id = ? AND l.role = ? AND l.identity_key = ? AND d.token_hash = ?`, id, role, key, identity.TokenHash(token)).Scan(&out.AccountID, &out.DeviceID, &out.Kind, &out.Signature, &savedHash)
	if errors.Is(err, sql.ErrNoRows) || (err == nil && !identity.SameHash(savedHash, identity.TokenHash(accessToken))) {
		return Membership{}, ErrUnauthorized
	}
	return out, err
}

// CheckLegacyBinding prevents an unrelated legacy connection from reserving
// a signed identity before that identity sends its first hello.
func (s *Store) CheckLegacyBinding(ctx context.Context, id, role, key, accessToken string) error {
	var savedRole, savedKey, savedHash string
	err := s.db.QueryRowContext(ctx, `SELECT role, identity_key, access_hash FROM relay_account_links WHERE link_id = ?`, id).Scan(&savedRole, &savedKey, &savedHash)
	if errors.Is(err, sql.ErrNoRows) {
		return nil
	}
	if err == nil && (savedRole != role || savedKey != key || !identity.SameHash(savedHash, identity.TokenHash(accessToken))) {
		return ErrUnauthorized
	}
	return err
}

func (s *Store) Touch(ctx context.Context, deviceID string, now time.Time) error {
	_, err := s.db.ExecContext(ctx, `UPDATE relay_account_devices SET last_seen = ? WHERE device_id = ? AND last_seen < ?`, now.UnixMilli(), deviceID, now.Add(-time.Minute).UnixMilli())
	return err
}

// Devices returns only the caller's current account sessions and signed links.
func (s *Store) Devices(ctx context.Context, token string) ([]Device, error) {
	owner, err := session(ctx, s.db, token)
	if err != nil {
		return nil, err
	}
	if err := requireEnrollment(ctx, s.db, owner.DeviceID); err != nil {
		return nil, err
	}
	rows, err := s.db.QueryContext(ctx, `SELECT d.device_id, d.name, d.last_seen, l.link_id, l.identity_key, l.role, l.kind, l.signature FROM relay_account_devices d LEFT JOIN relay_account_links l ON l.device_id = d.device_id WHERE d.account_id = ? ORDER BY d.last_seen DESC, d.device_id, l.kind, l.link_id`, owner.AccountID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out = []Device{}
	for rows.Next() {
		var d Device
		var fields [5]sql.NullString
		if err := rows.Scan(&d.DeviceID, &d.Name, &d.LastSeen, &fields[0], &fields[1], &fields[2], &fields[3], &fields[4]); err != nil {
			return nil, err
		}
		if len(out) == 0 || out[len(out)-1].DeviceID != d.DeviceID {
			d.Links = []Link{}
			out = append(out, d)
		}
		if fields[0].Valid {
			d := &out[len(out)-1]
			d.Links = append(d.Links, Link{DeviceID: fields[0].String, IdentityKey: fields[1].String, Role: fields[2].String, Kind: fields[3].String, Signature: fields[4].String})
		}
	}
	return out, rows.Err()
}

// Rename changes the directory name and leaves the session and its links intact.
func (s *Store) Rename(ctx context.Context, token, deviceID, name string) error {
	name = strings.TrimSpace(name)
	parsed, err := uuid.Parse(deviceID)
	if err != nil || parsed.Version() != 4 || parsed.String() != deviceID || !validDeviceName(name) {
		return ErrInvalid
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	owner, err := session(ctx, tx, token)
	if err != nil {
		return err
	}
	if err := requireEnrollment(ctx, tx, owner.DeviceID); err != nil {
		return err
	}
	result, err := tx.ExecContext(ctx, `UPDATE relay_account_devices SET name = ? WHERE device_id = ? AND account_id = ?`, name, deviceID, owner.AccountID)
	if err != nil {
		return err
	}
	if err := requireChange(result, ErrDeviceNotFound); err != nil {
		return err
	}
	return tx.Commit()
}

// Revoke deletes exactly one account session and all its signed link bindings.
func (s *Store) Revoke(ctx context.Context, token, deviceID string) error {
	if parsed, err := uuid.Parse(deviceID); err != nil || parsed.Version() != 4 || parsed.String() != deviceID {
		return ErrDeviceNotFound
	}
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	owner, err := session(ctx, tx, token)
	if err != nil {
		return err
	}
	if deviceID != owner.DeviceID {
		if err := requireEnrollment(ctx, tx, owner.DeviceID); err != nil {
			return err
		}
	}
	result, err := tx.ExecContext(ctx, `DELETE FROM relay_account_devices WHERE device_id = ? AND account_id = ?`, deviceID, owner.AccountID)
	if err != nil {
		return err
	}
	if err := requireChange(result, ErrDeviceNotFound); err != nil {
		return err
	}
	return tx.Commit()
}
