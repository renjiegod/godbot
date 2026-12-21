// Package events keeps the relay's recent log records in memory for the admin
// page. Tee wraps the process's slog handler: every record at Debug or above
// goes into the ring, and the records the wrapped handler wants still reach
// it. Connection events are logged at Debug, so they stay out of the journal
// while the admin page shows them.
package events

import (
	"context"
	"fmt"
	"log/slog"
	"sync"
	"time"
)

// Event is one log record. Time is in Unix milliseconds.
type Event struct {
	Seq   uint64         `json:"seq"`
	Time  int64          `json:"time"`
	Level string         `json:"level"`
	Msg   string         `json:"msg"`
	Attrs map[string]any `json:"attrs,omitempty"`
}

// Ring holds the most recent events. It is safe for concurrent use.
type Ring struct {
	mu   sync.Mutex
	buf  []Event
	next int
	full bool
	seq  uint64
}

// NewRing returns a ring that keeps the last size events.
func NewRing(size int) *Ring {
	if size < 1 {
		size = 1
	}
	return &Ring{buf: make([]Event, size)}
}

// Add stores an event and gives it the next sequence number.
func (r *Ring) Add(e Event) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.seq++
	e.Seq = r.seq
	r.buf[r.next] = e
	r.next++
	if r.next == len(r.buf) {
		r.next = 0
		r.full = true
	}
}

// Since returns the events after seq, oldest first. When more than limit are
// newer, it returns the newest limit of them.
func (r *Ring) Since(seq uint64, limit int) []Event {
	r.mu.Lock()
	defer r.mu.Unlock()
	ordered := r.buf[:r.next]
	if r.full {
		ordered = append(append([]Event(nil), r.buf[r.next:]...), r.buf[:r.next]...)
	}
	start := len(ordered)
	for start > 0 && ordered[start-1].Seq > seq {
		start--
	}
	if limit > 0 && len(ordered)-start > limit {
		start = len(ordered) - limit
	}
	return append([]Event(nil), ordered[start:]...)
}

// Last is the sequence number of the newest event (0 when there is none).
func (r *Ring) Last() uint64 {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.seq
}

// Tee returns a handler that records every record at Debug or above in ring
// and passes the ones next is enabled for on to next.
func Tee(next slog.Handler, ring *Ring) slog.Handler {
	return &tee{next: next, ring: ring}
}

type tee struct {
	next  slog.Handler
	ring  *Ring
	attrs map[string]any
	group string
}

func (t *tee) Enabled(ctx context.Context, level slog.Level) bool {
	return level >= slog.LevelDebug || t.next.Enabled(ctx, level)
}

func (t *tee) Handle(ctx context.Context, r slog.Record) error {
	attrs := make(map[string]any, len(t.attrs)+r.NumAttrs())
	for k, v := range t.attrs {
		attrs[k] = v
	}
	r.Attrs(func(a slog.Attr) bool {
		put(attrs, t.group, a)
		return true
	})
	at := r.Time
	if at.IsZero() {
		at = time.Now()
	}
	if len(attrs) == 0 {
		attrs = nil
	}
	t.ring.Add(Event{Time: at.UnixMilli(), Level: levelName(r.Level), Msg: r.Message, Attrs: attrs})
	if t.next.Enabled(ctx, r.Level) {
		return t.next.Handle(ctx, r)
	}
	return nil
}

func (t *tee) WithAttrs(as []slog.Attr) slog.Handler {
	c := *t
	c.next = t.next.WithAttrs(as)
	c.attrs = make(map[string]any, len(t.attrs)+len(as))
	for k, v := range t.attrs {
		c.attrs[k] = v
	}
	for _, a := range as {
		put(c.attrs, t.group, a)
	}
	return &c
}

func (t *tee) WithGroup(name string) slog.Handler {
	if name == "" {
		return t
	}
	c := *t
	c.next = t.next.WithGroup(name)
	if c.group != "" {
		c.group += "."
	}
	c.group += name
	return &c
}

// put flattens an attribute into m: groups become dotted keys.
func put(m map[string]any, prefix string, a slog.Attr) {
	v := a.Value.Resolve()
	if v.Kind() == slog.KindGroup {
		// A group with an empty key is inlined, as slog does.
		p := prefix
		if a.Key != "" {
			if p != "" {
				p += "."
			}
			p += a.Key
		}
		for _, member := range v.Group() {
			put(m, p, member)
		}
		return
	}
	if a.Key == "" {
		return
	}
	key := a.Key
	if prefix != "" {
		key = prefix + "." + key
	}
	switch v.Kind() {
	case slog.KindString:
		m[key] = v.String()
	case slog.KindInt64:
		m[key] = v.Int64()
	case slog.KindUint64:
		m[key] = v.Uint64()
	case slog.KindFloat64:
		m[key] = v.Float64()
	case slog.KindBool:
		m[key] = v.Bool()
	case slog.KindDuration:
		m[key] = v.Duration().String()
	case slog.KindTime:
		m[key] = v.Time().UnixMilli()
	default:
		switch x := v.Any().(type) {
		case error:
			m[key] = x.Error()
		case fmt.Stringer:
			m[key] = x.String()
		default:
			m[key] = fmt.Sprint(x)
		}
	}
}

func levelName(l slog.Level) string {
	switch {
	case l >= slog.LevelError:
		return "error"
	case l >= slog.LevelWarn:
		return "warn"
	case l >= slog.LevelInfo:
		return "info"
	default:
		return "debug"
	}
}
