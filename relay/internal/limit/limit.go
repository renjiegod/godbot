// Package limit holds the relay's fixed-window counters. The windows behave
// like the link Server's: a window starts at the key's first event and is
// replaced by a new one at the first event a full period later. Counters are
// not safe for concurrent use; the gateway calls them under its lock.
package limit

import "time"

// Windows counts events per key in fixed windows of one period.
type Windows struct {
	period time.Duration
	m      map[string]*window
}

type window struct {
	start time.Time
	n     int64
}

// NewWindows returns counters with the given period.
func NewWindows(period time.Duration) *Windows {
	return &Windows{period: period, m: map[string]*window{}}
}

// Peek returns the count of the key's current window (0 when it has expired).
func (w *Windows) Peek(key string, now time.Time) int64 {
	cur := w.m[key]
	if cur == nil || now.Sub(cur.start) >= w.period {
		return 0
	}
	return cur.n
}

// Add adds delta to the key's window, starting a new window when the old one
// has expired, and returns the new count.
func (w *Windows) Add(key string, now time.Time, delta int64) int64 {
	cur := w.m[key]
	if cur == nil || now.Sub(cur.start) >= w.period {
		cur = &window{start: now}
		w.m[key] = cur
	}
	cur.n += delta
	return cur.n
}

// Prune forgets expired windows.
func (w *Windows) Prune(now time.Time) {
	for key, cur := range w.m {
		if now.Sub(cur.start) >= w.period {
			delete(w.m, key)
		}
	}
}

// Len is the number of windows held.
func (w *Windows) Len() int { return len(w.m) }

// Second is the per-socket window: frames and bytes in the current second.
// The window starts when the socket is accepted and is replaced at the first
// message at least one second after it started.
type Second struct {
	start  time.Time
	frames int
	bytes  int
}

// NewSecond starts the window at now.
func NewSecond(now time.Time) Second { return Second{start: now} }

// Allow counts one message of size bytes and reports whether it stays within
// maxFrames and maxBytes. Like the link Server, a message over the frame limit
// is not added to the byte count.
func (s *Second) Allow(now time.Time, size, maxFrames, maxBytes int) bool {
	if now.Sub(s.start) >= time.Second {
		s.start, s.frames, s.bytes = now, 0, 0
	}
	s.frames++
	if s.frames > maxFrames {
		return false
	}
	s.bytes += size
	return s.bytes <= maxBytes
}
