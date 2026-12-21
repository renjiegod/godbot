// Package store keeps the devices the relay has seen, the phones' push
// registrations and the devices the administrator blocked. Everything lives in
// memory, as in the link Server; when a
// database path is configured, changes are written to SQLite one second after
// they happen (and on Close), so a restart keeps device ids and tokens.
package store

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"os"
	"path/filepath"
	"sync"
	"time"

	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/identity"

	_ "modernc.org/sqlite" // registers the "sqlite" driver
)

var (
	// ErrAuthInvalid: a known device id came with another role, key or token.
	ErrAuthInvalid = errors.New("AUTH_INVALID")
	// ErrServerFull: the device table is full.
	ErrServerFull = errors.New("SERVER_FULL")
	// ErrBlocked: the administrator blocked this device id.
	ErrBlocked = errors.New("BLOCKED")
)

// DefaultMaxDevices is the link Server's device table size.
const DefaultMaxDevices = 100_000

// Device is one device record. Times are Unix milliseconds.
type Device struct {
	Role        string `json:"role"`
	IdentityKey string `json:"identityKey"`
	TokenHash   string `json:"tokenHash"`
	FirstSeen   int64  `json:"firstSeen"`
	LastSeen    int64  `json:"lastSeen"`
}

// PushRegistration is a phone's FCM token and the computers that may push to it.
type PushRegistration struct {
	Token     string
	Hosts     []string
	UpdatedAt int64
}

// Options configures a Store.
type Options struct {
	// Path is the SQLite file. Empty keeps everything in memory.
	Path       string
	Clock      clock.Clock
	MaxDevices int
	// FlushDelay is how long a change may wait before it is written (default 1s).
	FlushDelay time.Duration
	Logger     *slog.Logger
}

// Store is safe for concurrent use.
type Store struct {
	opts Options
	db   *sql.DB

	flushMu sync.Mutex

	mu         sync.Mutex
	devices    map[string]*Device
	push       map[string]*PushRegistration
	blocked    map[string]int64
	dirtyDev   map[string]bool
	dirtyPush  map[string]bool
	dirtyBlock map[string]bool
	flushTimer clock.Timer
}

const schema = `
CREATE TABLE IF NOT EXISTS devices (
  device_id    TEXT PRIMARY KEY,
  role         TEXT NOT NULL,
  identity_key TEXT NOT NULL,
  token_hash   TEXT NOT NULL,
  first_seen   INTEGER NOT NULL,
  last_seen    INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS push_tokens (
  device_id  TEXT PRIMARY KEY,
  token      TEXT NOT NULL,
  hosts      TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS blocked_devices (
  device_id  TEXT PRIMARY KEY,
  blocked_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT OR IGNORE INTO meta (key, value) VALUES ('schema', '1');
`

// Open loads the store. Any error reading an existing database aborts, as the
// link Server refuses to start with an unreadable device file.
func Open(opts Options) (*Store, error) {
	if opts.Clock == nil {
		opts.Clock = clock.Real{}
	}
	if opts.MaxDevices <= 0 {
		opts.MaxDevices = DefaultMaxDevices
	}
	if opts.FlushDelay <= 0 {
		opts.FlushDelay = time.Second
	}
	if opts.Logger == nil {
		opts.Logger = slog.New(slog.DiscardHandler)
	}
	s := &Store{
		opts:       opts,
		devices:    map[string]*Device{},
		push:       map[string]*PushRegistration{},
		blocked:    map[string]int64{},
		dirtyDev:   map[string]bool{},
		dirtyPush:  map[string]bool{},
		dirtyBlock: map[string]bool{},
	}
	if opts.Path == "" {
		return s, nil
	}
	if err := os.MkdirAll(filepath.Dir(opts.Path), 0o700); err != nil {
		return nil, fmt.Errorf("store: create directory: %w", err)
	}
	// Create the file ourselves so SQLite (and its WAL files) get mode 0600.
	f, err := os.OpenFile(opts.Path, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return nil, fmt.Errorf("store: open %s: %w", opts.Path, err)
	}
	_ = f.Close()
	db, err := sql.Open("sqlite", opts.Path+"?_pragma=busy_timeout(5000)&_pragma=journal_mode(WAL)&_pragma=synchronous(NORMAL)")
	if err != nil {
		return nil, fmt.Errorf("store: open %s: %w", opts.Path, err)
	}
	db.SetMaxOpenConns(1)
	if _, err := db.Exec(schema); err != nil {
		_ = db.Close()
		return nil, fmt.Errorf("store: create schema: %w", err)
	}
	if err := s.load(db); err != nil {
		_ = db.Close()
		return nil, err
	}
	s.db = db
	return s, nil
}

func (s *Store) load(db *sql.DB) error {
	rows, err := db.Query(`SELECT device_id, role, identity_key, token_hash, first_seen, last_seen FROM devices`)
	if err != nil {
		return fmt.Errorf("store: read devices: %w", err)
	}
	for rows.Next() {
		var id string
		d := &Device{}
		if err := rows.Scan(&id, &d.Role, &d.IdentityKey, &d.TokenHash, &d.FirstSeen, &d.LastSeen); err != nil {
			_ = rows.Close()
			return fmt.Errorf("store: read devices: %w", err)
		}
		s.devices[id] = d
	}
	if err := rows.Close(); err != nil {
		return fmt.Errorf("store: read devices: %w", err)
	}
	rows, err = db.Query(`SELECT device_id, token, hosts, updated_at FROM push_tokens`)
	if err != nil {
		return fmt.Errorf("store: read push tokens: %w", err)
	}
	for rows.Next() {
		var id, hosts string
		p := &PushRegistration{}
		if err := rows.Scan(&id, &p.Token, &hosts, &p.UpdatedAt); err != nil {
			_ = rows.Close()
			return fmt.Errorf("store: read push tokens: %w", err)
		}
		if err := json.Unmarshal([]byte(hosts), &p.Hosts); err != nil {
			_ = rows.Close()
			return fmt.Errorf("store: push token of %s: %w", id, err)
		}
		s.push[id] = p
	}
	if err := rows.Close(); err != nil {
		return fmt.Errorf("store: read push tokens: %w", err)
	}
	rows, err = db.Query(`SELECT device_id, blocked_at FROM blocked_devices`)
	if err != nil {
		return fmt.Errorf("store: read blocked devices: %w", err)
	}
	defer rows.Close()
	for rows.Next() {
		var id string
		var at int64
		if err := rows.Scan(&id, &at); err != nil {
			return fmt.Errorf("store: read blocked devices: %w", err)
		}
		s.blocked[id] = at
	}
	return rows.Err()
}

// Get returns a device record.
func (s *Store) Get(id string) (Device, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	d, ok := s.devices[id]
	if !ok {
		return Device{}, false
	}
	return *d, true
}

// Len is the number of devices.
func (s *Store) Len() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	return len(s.devices)
}

// Admit checks a hello against the stored record and records a new device on
// first sight. The first token claims the id for good.
func (s *Store) Admit(id, role, identityKey, accessToken string, now time.Time) error {
	hash := identity.TokenHash(accessToken)
	ms := now.UnixMilli()
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, blocked := s.blocked[id]; blocked {
		return ErrBlocked
	}
	if known, ok := s.devices[id]; ok {
		if known.Role != role || known.IdentityKey != identityKey || !identity.SameHash(known.TokenHash, hash) {
			return ErrAuthInvalid
		}
		known.LastSeen = ms
		s.markDevice(id)
		return nil
	}
	if len(s.devices) >= s.opts.MaxDevices {
		return ErrServerFull
	}
	s.devices[id] = &Device{Role: role, IdentityKey: identityKey, TokenHash: hash, FirstSeen: ms, LastSeen: ms}
	s.markDevice(id)
	return nil
}

// Prune forgets devices not seen for longer than maxAge, with their push
// registrations, and returns how many devices it removed.
func (s *Store) Prune(maxAge time.Duration, now time.Time) int {
	cutoff := maxAge.Milliseconds()
	ms := now.UnixMilli()
	s.mu.Lock()
	defer s.mu.Unlock()
	removed := 0
	for id, d := range s.devices {
		if ms-d.LastSeen > cutoff {
			delete(s.devices, id)
			s.markDevice(id)
			if _, ok := s.push[id]; ok {
				delete(s.push, id)
				s.markPush(id)
			}
			removed++
		}
	}
	return removed
}

// Delete forgets a device and its push registration. It reports whether there
// was a record. A blocked device stays blocked.
func (s *Store) Delete(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	_, known := s.devices[id]
	if known {
		delete(s.devices, id)
		s.markDevice(id)
	}
	if _, ok := s.push[id]; ok {
		delete(s.push, id)
		s.markPush(id)
	}
	return known
}

// Block refuses the device id from now on (see Admit). Blocking twice keeps
// the first time.
func (s *Store) Block(id string, now time.Time) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.blocked[id]; ok {
		return
	}
	s.blocked[id] = now.UnixMilli()
	s.markBlock(id)
}

// Unblock lets the device id in again and reports whether it was blocked.
func (s *Store) Unblock(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.blocked[id]; !ok {
		return false
	}
	delete(s.blocked, id)
	s.markBlock(id)
	return true
}

// IsBlocked reports whether the device id is blocked.
func (s *Store) IsBlocked(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	_, ok := s.blocked[id]
	return ok
}

// Record is one device as the admin page lists it. Known is false for a
// blocked id without a device record. Times are Unix milliseconds.
type Record struct {
	ID            string
	Known         bool
	Device        Device
	HasPush       bool
	PushHosts     []string
	PushUpdatedAt int64
	BlockedAt     int64
}

// Records lists every device record and every blocked id, in no order.
func (s *Store) Records() []Record {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make([]Record, 0, len(s.devices)+len(s.blocked))
	for id, d := range s.devices {
		r := Record{ID: id, Known: true, Device: *d, BlockedAt: s.blocked[id]}
		if p, ok := s.push[id]; ok {
			r.HasPush = true
			r.PushHosts = append([]string(nil), p.Hosts...)
			r.PushUpdatedAt = p.UpdatedAt
		}
		out = append(out, r)
	}
	for id, at := range s.blocked {
		if _, known := s.devices[id]; !known {
			out = append(out, Record{ID: id, BlockedAt: at})
		}
	}
	return out
}

// GetPush returns a phone's push registration.
func (s *Store) GetPush(id string) (PushRegistration, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	p, ok := s.push[id]
	if !ok {
		return PushRegistration{}, false
	}
	out := *p
	out.Hosts = append([]string(nil), p.Hosts...)
	return out, true
}

// SetPush replaces a phone's push registration.
func (s *Store) SetPush(id, token string, hosts []string, now time.Time) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.push[id] = &PushRegistration{Token: token, Hosts: append([]string{}, hosts...), UpdatedAt: now.UnixMilli()}
	s.markPush(id)
}

// DeletePush removes a phone's push registration.
func (s *Store) DeletePush(id string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.push[id]; ok {
		delete(s.push, id)
		s.markPush(id)
	}
}

// DeletePushIfToken removes the registration only while it still holds token,
// so a token FCM rejected does not remove one the phone registered since.
func (s *Store) DeletePushIfToken(id, token string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if p, ok := s.push[id]; ok && p.Token == token {
		delete(s.push, id)
		s.markPush(id)
		return true
	}
	return false
}

// PushLen is the number of push registrations.
func (s *Store) PushLen() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	return len(s.push)
}

func (s *Store) markDevice(id string) {
	s.dirtyDev[id] = true
	s.scheduleFlush()
}

func (s *Store) markPush(id string) {
	s.dirtyPush[id] = true
	s.scheduleFlush()
}

func (s *Store) markBlock(id string) {
	s.dirtyBlock[id] = true
	s.scheduleFlush()
}

func (s *Store) scheduleFlush() {
	if s.db == nil || s.flushTimer != nil {
		return
	}
	s.flushTimer = s.opts.Clock.AfterFunc(s.opts.FlushDelay, func() {
		if err := s.Flush(); err != nil {
			s.opts.Logger.Error("store flush failed", "err", err)
		}
	})
}

type devRow struct {
	id string
	d  *Device
}

type pushRow struct {
	id string
	p  *PushRegistration
}

// blockRow is a blocked id; at 0 means it was unblocked.
type blockRow struct {
	id string
	at int64
}

// Flush writes pending changes now.
func (s *Store) Flush() error {
	s.flushMu.Lock()
	defer s.flushMu.Unlock()
	s.mu.Lock()
	if s.flushTimer != nil {
		s.flushTimer.Stop()
		s.flushTimer = nil
	}
	devs := make([]devRow, 0, len(s.dirtyDev))
	for id := range s.dirtyDev {
		var copied *Device
		if d, ok := s.devices[id]; ok {
			c := *d
			copied = &c
		}
		devs = append(devs, devRow{id, copied})
	}
	pushes := make([]pushRow, 0, len(s.dirtyPush))
	for id := range s.dirtyPush {
		var copied *PushRegistration
		if p, ok := s.push[id]; ok {
			c := *p
			c.Hosts = append([]string(nil), p.Hosts...)
			copied = &c
		}
		pushes = append(pushes, pushRow{id, copied})
	}
	blocks := make([]blockRow, 0, len(s.dirtyBlock))
	for id := range s.dirtyBlock {
		blocks = append(blocks, blockRow{id, s.blocked[id]})
	}
	s.dirtyDev = map[string]bool{}
	s.dirtyPush = map[string]bool{}
	s.dirtyBlock = map[string]bool{}
	db := s.db
	s.mu.Unlock()
	if db == nil || (len(devs) == 0 && len(pushes) == 0 && len(blocks) == 0) {
		return nil
	}
	if err := writeRows(db, devs, pushes, blocks); err != nil {
		// Keep the rows pending so the next flush tries again.
		s.mu.Lock()
		for _, r := range devs {
			s.dirtyDev[r.id] = true
		}
		for _, r := range pushes {
			s.dirtyPush[r.id] = true
		}
		for _, r := range blocks {
			s.dirtyBlock[r.id] = true
		}
		s.scheduleFlush()
		s.mu.Unlock()
		return err
	}
	return nil
}

func writeRows(db *sql.DB, devs []devRow, pushes []pushRow, blocks []blockRow) error {
	tx, err := db.Begin()
	if err != nil {
		return fmt.Errorf("store: begin: %w", err)
	}
	defer func() { _ = tx.Rollback() }()
	for _, r := range devs {
		if r.d == nil {
			if _, err := tx.Exec(`DELETE FROM devices WHERE device_id = ?`, r.id); err != nil {
				return fmt.Errorf("store: delete device: %w", err)
			}
			continue
		}
		if _, err := tx.Exec(`INSERT INTO devices (device_id, role, identity_key, token_hash, first_seen, last_seen)
VALUES (?, ?, ?, ?, ?, ?)
ON CONFLICT(device_id) DO UPDATE SET role = excluded.role, identity_key = excluded.identity_key,
  token_hash = excluded.token_hash, first_seen = excluded.first_seen, last_seen = excluded.last_seen`,
			r.id, r.d.Role, r.d.IdentityKey, r.d.TokenHash, r.d.FirstSeen, r.d.LastSeen); err != nil {
			return fmt.Errorf("store: write device: %w", err)
		}
	}
	for _, r := range pushes {
		if r.p == nil {
			if _, err := tx.Exec(`DELETE FROM push_tokens WHERE device_id = ?`, r.id); err != nil {
				return fmt.Errorf("store: delete push token: %w", err)
			}
			continue
		}
		hosts, _ := json.Marshal(r.p.Hosts)
		if _, err := tx.Exec(`INSERT INTO push_tokens (device_id, token, hosts, updated_at) VALUES (?, ?, ?, ?)
ON CONFLICT(device_id) DO UPDATE SET token = excluded.token, hosts = excluded.hosts, updated_at = excluded.updated_at`,
			r.id, r.p.Token, string(hosts), r.p.UpdatedAt); err != nil {
			return fmt.Errorf("store: write push token: %w", err)
		}
	}
	for _, r := range blocks {
		if r.at == 0 {
			if _, err := tx.Exec(`DELETE FROM blocked_devices WHERE device_id = ?`, r.id); err != nil {
				return fmt.Errorf("store: unblock device: %w", err)
			}
			continue
		}
		if _, err := tx.Exec(`INSERT INTO blocked_devices (device_id, blocked_at) VALUES (?, ?)
ON CONFLICT(device_id) DO UPDATE SET blocked_at = excluded.blocked_at`, r.id, r.at); err != nil {
			return fmt.Errorf("store: block device: %w", err)
		}
	}
	if err := tx.Commit(); err != nil {
		return fmt.Errorf("store: commit: %w", err)
	}
	return nil
}

// Close writes pending changes and closes the database.
func (s *Store) Close() error {
	err := s.Flush()
	s.mu.Lock()
	db := s.db
	s.db = nil
	s.mu.Unlock()
	if db != nil {
		if cerr := db.Close(); err == nil {
			err = cerr
		}
	}
	return err
}
