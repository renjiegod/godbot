package session

import (
	"container/list"
	"context"
	"database/sql"
	"errors"
	"fmt"
	"maps"
	"slices"
	"sync"
	"sync/atomic"
	"time"

	"github.com/renjiegod/godbot/internal/store"
)

// DB is the session store over a Godbot home's main database: session rows in
// sessions, event lines in session_events, exactly where the import puts dsh's
// (contracts/semantics/session-log.md §1). Each append runs in one write
// transaction, so a batch commits whole or not at all and a failed append takes
// no seq (SEM-LOG-001). The surface of every session written to is kept in memory
// and checked against the stored last seq inside the transaction, so a writer in
// another process is noticed and the surface refolded.
type DB struct {
	db  *sql.DB
	now func() time.Time

	mu       sync.Mutex
	sessions map[string]*cached
	idle     list.List // least recently used at the back; protected by mu
}

const sessionCacheLimit = 128

type cached struct {
	mu    sync.Mutex
	fold  atomic.Pointer[fold] // last published, committed fold
	users int                  // includes writers waiting on mu; protected by DB.mu
	idle  *list.Element
}

// Option configures a DB.
type Option func(*DB)

// WithClock sets the clock events are stamped with.
func WithClock(now func() time.Time) Option { return func(d *DB) { d.now = now } }

// NewStore returns the store over a home's main database.
func NewStore(home *store.Home, options ...Option) *DB {
	d := &DB{db: home.Main, now: time.Now, sessions: map[string]*cached{}}
	for _, option := range options {
		option(d)
	}
	return d
}

var _ Store = (*DB)(nil)

func (d *DB) lockSession(id string) *cached {
	d.mu.Lock()
	c := d.sessions[id]
	if c == nil {
		c = &cached{}
		d.sessions[id] = c
	}
	if c.idle != nil {
		d.idle.Remove(c.idle)
		c.idle = nil
	}
	c.users++
	d.mu.Unlock()
	c.mu.Lock()
	return c
}

func (d *DB) unlockSession(id string, c *cached) {
	c.mu.Unlock()
	d.mu.Lock()
	defer d.mu.Unlock()
	c.users--
	if c.users == 0 {
		c.idle = d.idle.PushFront(id)
	}
	for len(d.sessions) > sessionCacheLimit && d.idle.Len() > 0 {
		delete(d.sessions, d.idle.Remove(d.idle.Back()).(string))
	}
}

// headerLine writes a v4 header line (format.ts HeaderLine, key order of
// codec.ts encodeHeader).
func headerLine(h Header) ([]byte, error) {
	type line struct {
		Type            string `json:"type"`
		Version         int    `json:"version"`
		ID              string `json:"id"`
		CreatedAt       int64  `json:"createdAt"`
		Cwd             string `json:"cwd,omitempty"`
		ParentSession   string `json:"parentSession,omitempty"`
		IsSeeded        bool   `json:"isSeeded"`
		Origin          string `json:"origin,omitempty"`
		DelegationDepth int    `json:"delegationDepth"`
		AgentPreset     string `json:"agentPreset,omitempty"`
	}
	return jsJSON(line{"session", 4, h.ID, h.CreatedAt, h.Cwd, h.ParentSession, false, h.Origin, h.DelegationDepth, h.AgentPreset})
}

// Create starts a new, empty session, marked origin 'go' (store schema 0003).
func (d *DB) Create(ctx context.Context, h Header) error {
	tx, err := d.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if err := d.create(ctx, tx, h); err != nil {
		return err
	}
	return tx.Commit()
}

// CreateInTeamWrite starts an empty session as part of a team change. The
// roster and its new session must become visible in the same commit.
func (d *DB) CreateInTeamWrite(ctx context.Context, w *store.WriteTx, h Header) error {
	return d.create(ctx, w.SessionTx(), h)
}

func (d *DB) create(ctx context.Context, tx *sql.Tx, h Header) error {
	if h.ID == "" {
		return fmt.Errorf("%w: a session needs an id", ErrInvalid)
	}
	if h.Origin != "" && h.Origin != "subagent" {
		return fmt.Errorf("%w: session origin must be \"subagent\" when set", ErrInvalid)
	}
	if h.DelegationDepth < 0 {
		return fmt.Errorf("%w: delegation depth must not be negative", ErrInvalid)
	}
	if h.CreatedAt == 0 {
		h.CreatedAt = d.now().UnixMilli()
	}
	line, err := headerLine(h)
	if err != nil {
		return err
	}
	var parent any
	if h.ParentSession != "" {
		parent = h.ParentSession
	}
	var exists int
	if err := tx.QueryRowContext(ctx, "SELECT count(*) FROM sessions WHERE id = ?", h.ID).Scan(&exists); err != nil {
		return err
	}
	if exists > 0 {
		return fmt.Errorf("%w: %s", ErrExists, h.ID)
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO sessions(id, parent_id, header, created_at, cwd, event_count, last_seq, origin, reason)
		VALUES (?, ?, ?, ?, ?, 0, NULL, 'go', 'created')`, h.ID, parent, string(line), h.CreatedAt, h.Cwd)
	return err
}

// Append validates the drafts against the log and commits them as one batch with
// consecutive seqs, continuing an imported session at its last seq + 1.
func (d *DB) Append(ctx context.Context, sessionID string, drafts ...Draft) ([]Event, error) {
	if len(drafts) == 0 {
		return nil, nil
	}
	c := d.lockSession(sessionID)
	defer d.unlockSession(sessionID, c)
	var events []Event
	err := d.write(ctx, sessionID, c, func(tx *sql.Tx, state **fold) error {
		var err error
		events, err = d.appendLocked(ctx, tx, sessionID, state, drafts)
		return err
	})
	return events, err
}

// RenameRoot keeps the original root session and records the owner's title as a
// log-only event. Archived sessions and subagents cannot be renamed here.
func (d *DB) RenameRoot(ctx context.Context, id, title string) error {
	c := d.lockSession(id)
	defer d.unlockSession(id, c)
	return d.write(ctx, id, c, func(tx *sql.Tx, state **fold) error {
		var root bool
		if err := tx.QueryRowContext(ctx, `SELECT archived=0 AND coalesce(parent_id,'')='' AND
			coalesce(json_extract(header,'$.origin'),'')<>'subagent' FROM sessions WHERE id=?`, id).Scan(&root); err != nil {
			return err
		}
		if !root {
			return ErrNotFound
		}
		_, err := d.appendLocked(ctx, tx, id, state, []Draft{{Type: TypeSessionTitle, Data: manualTitle{Title: title, MessageSeqs: []int64{}, Source: titleSource{Kind: "user"}}}})
		return err
	})
}

type manualTitle struct {
	Title       string      `json:"title"`
	MessageSeqs []int64     `json:"messageSeqs"`
	Source      titleSource `json:"source"`
}

type titleSource struct {
	Kind string `json:"kind"`
}

// AppendPermissions joins a session's permission change to a team write. The
// caller holds SQLite's write lock. Read the committed fold without taking a
// session mutex: an ordinary append may already hold it and wait for SQLite.
func (d *DB) AppendPermissions(ctx context.Context, w *store.WriteTx, sessionID string, plan func([]Event) ([]Draft, error)) error {
	tx := w.SessionTx()
	var exists bool
	err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM sessions WHERE id = ?)", sessionID).Scan(&exists)
	if err != nil || !exists {
		return err // A part whose log does not exist yet takes the new preset when created.
	}
	events, err := queryEvents(ctx, tx, sessionID, `SELECT seq, line FROM session_events
		WHERE session_id = ? AND type IN ('permission/preset', 'sandbox/mode', 'approval/policy') ORDER BY seq`, sessionID)
	if err != nil {
		return err
	}
	drafts, err := plan(events)
	if err != nil || len(drafts) == 0 {
		return err
	}
	d.mu.Lock()
	c := d.sessions[sessionID]
	d.mu.Unlock()
	var previous *fold
	if c != nil {
		previous = c.fold.Load()
	}
	state := previous
	if _, err := d.appendLocked(ctx, tx, sessionID, &state, drafts); err != nil {
		return err
	}
	if c != nil {
		w.AfterCommit(func() { c.fold.CompareAndSwap(previous, state) })
	}
	return nil
}

// write runs fn in a write transaction. The first statement writes the session
// row, which takes SQLite's write lock before anything is read, so the read state
// cannot go stale before the commit. An uncertain commit drops the cached fold.
func (d *DB) write(ctx context.Context, sessionID string, c *cached, fn func(*sql.Tx, **fold) error) error {
	tx, err := d.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	result, err := tx.ExecContext(ctx, "UPDATE sessions SET event_count = event_count WHERE id = ?", sessionID)
	if err != nil {
		return err
	}
	if n, err := result.RowsAffected(); err != nil {
		return err
	} else if n == 0 {
		return fmt.Errorf("%w: %s", ErrNotFound, sessionID)
	}
	previous := c.fold.Load()
	state := previous
	if err := fn(tx, &state); err != nil {
		return err
	}
	if err := tx.Commit(); err != nil {
		c.fold.CompareAndSwap(previous, nil)
		return err
	}
	c.fold.CompareAndSwap(previous, state)
	return nil
}

// appendLocked plans and inserts the drafts inside tx. Cached folds represent
// committed prefixes. Only publish the calculated fold after the commit.
func (d *DB) appendLocked(ctx context.Context, tx *sql.Tx, sessionID string, state **fold, drafts []Draft) ([]Event, error) {
	var lastSeq sql.NullInt64
	if err := tx.QueryRowContext(ctx, "SELECT last_seq FROM sessions WHERE id = ?", sessionID).Scan(&lastSeq); err != nil {
		return nil, err
	}
	last := int64(-1)
	if lastSeq.Valid {
		last = lastSeq.Int64
	}
	base := *state
	if base == nil || base.last != last {
		f, err := d.refold(ctx, tx, sessionID, last)
		if err != nil {
			return nil, err
		}
		base = f
	}
	next := *base
	nodesCopied, projectedCopied := false, false
	now := d.now().UnixMilli()
	events := make([]Event, 0, len(drafts))
	read := func(seq int64) (Event, bool, error) {
		if seq > last {
			if i := seq - last - 1; i < int64(len(events)) {
				return events[i], true, nil
			}
			return Event{}, false, nil
		}
		return readEvent(ctx, tx, sessionID, seq)
	}
	for _, draft := range drafts {
		event, err := draftEvent(draft, next.next(), now)
		if err != nil {
			return nil, err
		}
		p, err := next.plan(event, read, true)
		if err != nil {
			return nil, err
		}
		// Appending only writes past the committed slice length. Replacements
		// and projections may edit existing data, so copy those on first use.
		if p.kind == planReplace && !nodesCopied {
			next.nodes = slices.Clone(next.nodes)
			nodesCopied = true
		}
		if p.kind == planProject && !projectedCopied {
			next.projected = maps.Clone(next.projected)
			projectedCopied = true
		}
		next.apply(p)
		events = append(events, event)
	}
	insert, err := tx.PrepareContext(ctx, "INSERT INTO session_events(session_id, seq, type, time, line) VALUES (?, ?, ?, ?, ?)")
	if err != nil {
		return nil, err
	}
	defer insert.Close()
	for _, event := range events {
		if _, err := insert.ExecContext(ctx, sessionID, event.Seq, event.Type, event.Time, string(event.Raw)); err != nil {
			return nil, fmt.Errorf("session %s event %d: %w", sessionID, event.Seq, err)
		}
	}
	if _, err := tx.ExecContext(ctx, "UPDATE sessions SET event_count = event_count + ?, last_seq = ? WHERE id = ?",
		len(events), next.last, sessionID); err != nil {
		return nil, err
	}
	*state = &next
	return events, nil
}

// refold reads a session's whole log and folds its surface.
func (d *DB) refold(ctx context.Context, tx *sql.Tx, sessionID string, last int64) (*fold, error) {
	log, err := readEvents(ctx, tx, sessionID, 0)
	if err != nil {
		return nil, err
	}
	f, _, err := foldLog(log)
	if err != nil {
		return nil, fmt.Errorf("session %s: %w", sessionID, err)
	}
	if f.last != last {
		return nil, fmt.Errorf("%w: session %s records last seq %d, its log ends at %d", ErrUninterpretable, sessionID, last, f.last)
	}
	return f, nil
}

type querier interface {
	QueryContext(ctx context.Context, query string, args ...any) (*sql.Rows, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

func readEvents(ctx context.Context, q querier, sessionID string, from int64) ([]Event, error) {
	return queryEvents(ctx, q, sessionID, "SELECT seq, line FROM session_events WHERE session_id = ? AND seq >= ? ORDER BY seq", sessionID, from)
}

func queryEvents(ctx context.Context, q querier, sessionID, query string, args ...any) ([]Event, error) {
	var out []Event
	err := visitEvents(ctx, q, sessionID, func(event Event) {
		out = append(out, event)
	}, query, args...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func visitEvents(ctx context.Context, q querier, sessionID string, visit func(Event), query string, args ...any) error {
	rows, err := q.QueryContext(ctx, query, args...)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var seq int64
		var line string
		if err := rows.Scan(&seq, &line); err != nil {
			return err
		}
		event, err := decodeLine([]byte(line))
		if err != nil {
			return fmt.Errorf("session %s event %d: %w", sessionID, seq, err)
		}
		if event.Seq != seq {
			return fmt.Errorf("%w: session %s row %d holds event seq %d", ErrUninterpretable, sessionID, seq, event.Seq)
		}
		visit(event)
	}
	return rows.Err()
}

func readEvent(ctx context.Context, q querier, sessionID string, seq int64) (Event, bool, error) {
	var line string
	err := q.QueryRowContext(ctx, "SELECT line FROM session_events WHERE session_id = ? AND seq = ?", sessionID, seq).Scan(&line)
	if errors.Is(err, sql.ErrNoRows) {
		return Event{}, false, nil
	}
	if err != nil {
		return Event{}, false, err
	}
	event, err := decodeLine([]byte(line))
	if err != nil {
		return Event{}, false, fmt.Errorf("session %s event %d: %w", sessionID, seq, err)
	}
	return event, true, nil
}

// Read returns the events with seq >= from, in seq order.
func (d *DB) Read(ctx context.Context, sessionID string, from int64) ([]Event, error) {
	var events []Event
	err := d.Visit(ctx, sessionID, from, func(event Event) { events = append(events, event) })
	if err != nil {
		return nil, err
	}
	return events, nil
}

// Visit reads events in sequence from one snapshot, without retaining the log.
// The callback must not write to the store.
func (d *DB) Visit(ctx context.Context, sessionID string, from int64, visit func(Event)) error {
	tx, err := d.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var exists int
	if err := tx.QueryRowContext(ctx, "SELECT count(*) FROM sessions WHERE id = ?", sessionID).Scan(&exists); err != nil {
		return err
	}
	if exists == 0 {
		return fmt.Errorf("%w: %s", ErrNotFound, sessionID)
	}
	return visitEvents(ctx, tx, sessionID, visit, "SELECT seq, line FROM session_events WHERE session_id = ? AND seq >= ? ORDER BY seq", sessionID, from)
}

// MayContainChatInput probes the indexed input event types before a detached
// part is replayed. The receipt replay verifies exact request identity.
func (d *DB) MayContainChatInput(ctx context.Context, sessionID, requestID string) (bool, error) {
	var found bool
	err := d.db.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM session_events INDEXED BY session_events_type
		WHERE type IN ('agent/inbox/spliced', 'user/message') AND session_id = ? AND instr(line, ?) > 0)`,
		sessionID, requestID).Scan(&found)
	return found, err
}

// Open readies a session for a new turn: when its last turn has no turn/end it
// appends the closers Repair computes, in one batch, and returns them
// (SEM-LOG-007). Only the events from the last turn/start on are read.
func (d *DB) Open(ctx context.Context, sessionID string) ([]Event, error) {
	// A balanced session, the usual case, is settled by a read; the write
	// transaction below checks again under the lock.
	if state, err := d.LastTurn(ctx, sessionID); err != nil || !state.Open {
		return nil, err
	}
	c := d.lockSession(sessionID)
	defer d.unlockSession(sessionID, c)
	var closers []Event
	err := d.write(ctx, sessionID, c, func(tx *sql.Tx, state **fold) error {
		var start sql.NullInt64
		if err := tx.QueryRowContext(ctx, "SELECT max(seq) FROM session_events WHERE type = 'turn/start' AND session_id = ?", sessionID).Scan(&start); err != nil {
			return err
		}
		if !start.Valid {
			return nil
		}
		tail, err := readEvents(ctx, tx, sessionID, start.Int64)
		if err != nil {
			return err
		}
		drafts, err := Repair(tail)
		if err != nil || len(drafts) == 0 {
			return err
		}
		closers, err = d.appendLocked(ctx, tx, sessionID, state, drafts)
		return err
	})
	if err != nil {
		return nil, err
	}
	return closers, nil
}

// LastTurn reads the turn state at the end of a stored session (SEM-TURN-018)
// from its last turn/start on.
func (d *DB) LastTurn(ctx context.Context, sessionID string) (TurnState, error) {
	tx, err := d.db.BeginTx(ctx, &sql.TxOptions{ReadOnly: true})
	if err != nil {
		return TurnState{}, err
	}
	defer tx.Rollback()
	var exists int
	if err := tx.QueryRowContext(ctx, "SELECT count(*) FROM sessions WHERE id = ?", sessionID).Scan(&exists); err != nil {
		return TurnState{}, err
	}
	if exists == 0 {
		return TurnState{}, fmt.Errorf("%w: %s", ErrNotFound, sessionID)
	}
	var start sql.NullInt64
	if err := tx.QueryRowContext(ctx, "SELECT max(seq) FROM session_events WHERE type = 'turn/start' AND session_id = ?", sessionID).Scan(&start); err != nil {
		return TurnState{}, err
	}
	if !start.Valid {
		return TurnState{}, nil
	}
	tail, err := readEvents(ctx, tx, sessionID, start.Int64)
	if err != nil {
		return TurnState{}, err
	}
	return State(tail)
}

// ChatEvents reads only the events used by agent.PartLines. In particular, a
// history search does not need to load model headers, files or tool output.
func (d *DB) ChatEvents(ctx context.Context, id string, earliest int64) ([]Event, error) {
	// When the result window is full, avoid scanning older completed
	// sessions. Keep complete input/answer pairs in any part we do read.
	if earliest > 0 {
		var at int64
		err := d.db.QueryRowContext(ctx, "SELECT time FROM session_events WHERE session_id=? ORDER BY seq DESC LIMIT 1", id).Scan(&at)
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		if err != nil || at < earliest {
			return nil, err
		}
	}
	return queryEvents(ctx, d.db, id, `SELECT seq,line FROM session_events WHERE session_id=? AND
		(type IN ('user/message','assistant/message') OR
		 (type='tool/call' AND json_extract(line,'$.data.name')='ask_user')) ORDER BY seq`, id)
}
