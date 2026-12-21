package events

import (
	"bytes"
	"errors"
	"log/slog"
	"strings"
	"testing"
	"time"
)

func TestRingKeepsTheNewestEvents(t *testing.T) {
	r := NewRing(3)
	if got := r.Since(0, 0); len(got) != 0 || r.Last() != 0 {
		t.Fatalf("empty ring: %v %d", got, r.Last())
	}
	for i := 0; i < 5; i++ {
		r.Add(Event{Msg: string(rune('a' + i))})
	}
	got := r.Since(0, 0)
	if len(got) != 3 || got[0].Msg != "c" || got[2].Msg != "e" || got[0].Seq != 3 || got[2].Seq != 5 {
		t.Fatalf("wrapped ring: %+v", got)
	}
	if got := r.Since(4, 0); len(got) != 1 || got[0].Msg != "e" {
		t.Fatalf("since 4: %+v", got)
	}
	if got := r.Since(5, 0); len(got) != 0 {
		t.Fatalf("since the last: %+v", got)
	}
	if got := r.Since(0, 2); len(got) != 2 || got[0].Msg != "d" || got[1].Msg != "e" {
		t.Fatalf("limited: %+v", got)
	}
	if r.Last() != 5 {
		t.Fatalf("last: %d", r.Last())
	}
	// Since returns copies.
	got[0].Msg = "changed"
	if r.Since(3, 1)[0].Msg != "e" {
		t.Fatal("ring changed through a returned slice")
	}
}

func TestTeeRecordsDebugButForwardsOnlyWhatTheJournalWants(t *testing.T) {
	var journal bytes.Buffer
	ring := NewRing(10)
	log := slog.New(Tee(slog.NewJSONHandler(&journal, nil), ring))

	log.Debug("device online", "device", "d-1", "push", true, "n", 3)
	log.Info("godbot-relay started", "version", "0.2.0")
	log.With("component", "store").WithGroup("db").Error("flush failed", "err", errors.New("disk full"), "wait", 2*time.Second)
	log.Info("inline", slog.Group("", slog.String("a", "1")), slog.Group("g", slog.Int("b", 2)), slog.String("", "dropped"))

	events := ring.Since(0, 0)
	if len(events) != 4 {
		t.Fatalf("ring: %+v", events)
	}
	e := events[0]
	if e.Level != "debug" || e.Msg != "device online" || e.Attrs["device"] != "d-1" || e.Attrs["push"] != true || e.Attrs["n"] != int64(3) || e.Time == 0 {
		t.Fatalf("debug event: %+v", e)
	}
	e = events[2]
	if e.Level != "error" || e.Attrs["component"] != "store" || e.Attrs["db.err"] != "disk full" || e.Attrs["db.wait"] != "2s" {
		t.Fatalf("grouped event: %+v", e)
	}
	e = events[3]
	if e.Attrs["a"] != "1" || e.Attrs["g.b"] != int64(2) || len(e.Attrs) != 2 {
		t.Fatalf("inline group: %+v", e)
	}
	lines := strings.Split(strings.TrimSpace(journal.String()), "\n")
	if len(lines) != 3 || strings.Contains(journal.String(), "device online") || !strings.Contains(lines[0], "godbot-relay started") {
		t.Fatalf("journal:\n%s", journal.String())
	}
}
