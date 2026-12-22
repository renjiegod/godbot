package doctor

import (
	"context"
	"database/sql"
	"encoding/json"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"time"

	"golang.org/x/sys/unix"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

// Host checks an already open home. The CLI can supply read-only handles or
// nil when a database is missing. Do not run migrations or launch agents here.
func Host(ctx context.Context, home *store.Home, version, buildID string) Report {
	r := Report{V: 1, Kind: "host", At: time.Now().UnixMilli(), Version: Version(version), Platform: runtime.GOOS + "/" + runtime.GOARCH}
	if revisionPattern.MatchString(buildID) {
		r.BuildID = buildID
	}
	check := func(name, file string, db *sql.DB, schema func() ([]store.Migration, error)) {
		if info, err := os.Stat(filepath.Join(home.Dir, file)); os.IsNotExist(err) {
			r.Add(name, "error", "missing")
		} else if err != nil || !info.Mode().IsRegular() || db == nil {
			r.Add(name, "error", "unreadable")
		} else {
			steps, err := schema()
			probe, cancel := context.WithTimeout(ctx, time.Second)
			defer cancel()
			v, readErr := store.UserVersion(probe, db)
			switch {
			case readErr != nil || err != nil:
				r.Add(name, "error", "unreadable")
			case v != len(steps):
				r.Add(name, "warn", "schemaMismatch")
			default:
				r.Metric(name, "ok", int64(v))
			}
		}
	}
	check("database", store.MainDB, home.Main, store.MainMigrations)
	check("history", store.HistoryDB, home.History, store.HistoryMigrations)
	var fs unix.Statfs_t
	if err := unix.Statfs(home.Dir, &fs); err != nil {
		r.Add("diskFreeMiB", "warn", "unavailable")
	} else {
		free := int64(fs.Bavail) * int64(fs.Bsize) >> 20
		state := "ok"
		if free < 256 {
			state = "warn"
		}
		r.Metric("diskFreeMiB", state, max(0, free))
	}
	return r
}

func number(value any) int64 {
	switch n := value.(type) {
	case int:
		return int64(n)
	case int64:
		return n
	case float64:
		return int64(n)
	case json.Number:
		i, _ := n.Int64()
		return i
	}
	return 0
}

// Only copy bounded numbers and known categories. DiagnosticEntry can contain
// user content even after a credential redactor has processed it.
func (r *Report) Timeline(entries []team.DiagnosticEntry, extra []Event, limit int) {
	events := slices.Clone(extra)
	for _, row := range entries {
		at := number(row["time"])
		if at <= 0 || at > 8640000000000000 {
			continue
		}
		source, _ := row["source"].(string)
		if !slices.Contains(eventSources, source) {
			source = "host"
		}
		level, _ := row["level"].(string)
		if !validState(level) {
			level = "error"
		}
		code, _ := row["code"].(string)
		e := Event{At: at, Level: level, Source: source, Code: Code(code)}
		if status := number(row["status"]); status >= 100 && status <= 599 {
			e.Status = int(status)
		}
		if ms := max(number(row["elapsedMs"]), number(row["nativeDurationMs"])); ms > 0 && ms <= 86400000 {
			e.DurationMS = ms
		}
		if e.Code == "OTHER" {
			// Match only fixed categories, never echo the input.
			message, _ := row["text"].(string)
			switch text := strings.ToLower(message); {
			case strings.Contains(text, "deadline exceeded"), strings.Contains(text, "timed out"):
				e.Code = "TIMEOUT"
			case strings.Contains(text, "connection refused"), strings.Contains(text, "network is unreachable"):
				e.Code = "TRANSPORT"
			case strings.Contains(text, "database is locked"), strings.Contains(text, "disk i/o error"):
				e.Code = "STORE"
			case strings.Contains(text, "restart"):
				e.Code = "RESTART"
			}
		}
		events = append(events, e)
	}
	slices.SortStableFunc(events, func(a, b Event) int { return int(a.At - b.At) })
	var errors, warnings int64
	for _, e := range events {
		if age := r.At - e.At; age < 0 || age > time.Hour.Milliseconds() {
			continue
		}
		if e.Level == "warn" {
			warnings++
		}
		if e.Level == "error" {
			errors++
		}
	}
	for _, n := range []struct {
		name  string
		value int64
	}{{"recentErrors", errors}, {"recentWarnings", warnings}} {
		state := "ok"
		if n.value > 0 {
			state = "warn"
		}
		r.Metric(n.name, state, n.value)
	}
	if limit > 0 {
		r.Events = events[max(0, len(events)-min(limit, MaxEvents)):]
	}
}
