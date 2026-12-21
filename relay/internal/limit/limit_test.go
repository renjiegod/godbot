package limit

import (
	"testing"
	"time"
)

func TestWindows(t *testing.T) {
	t0 := time.Unix(1_000, 0)
	w := NewWindows(time.Hour)
	if w.Peek("a", t0) != 0 || w.Add("a", t0, 2) != 2 || w.Add("a", t0.Add(59*time.Minute), 1) != 3 {
		t.Fatal("counting inside the window")
	}
	if w.Peek("a", t0.Add(time.Hour)) != 0 {
		t.Fatal("window expires after one full period")
	}
	if w.Add("a", t0.Add(time.Hour), 1) != 1 {
		t.Fatal("a new window starts at the next event")
	}
	w.Add("b", t0, 1)
	w.Prune(t0.Add(time.Hour + time.Second))
	if w.Len() != 1 {
		t.Fatalf("prune kept %d windows", w.Len())
	}
}

func TestSecond(t *testing.T) {
	t0 := time.Unix(1_000, 0)
	s := NewSecond(t0)
	for i := 0; i < 3; i++ {
		if !s.Allow(t0, 10, 3, 1_000) {
			t.Fatalf("frame %d refused", i)
		}
	}
	if s.Allow(t0.Add(999*time.Millisecond), 10, 3, 1_000) {
		t.Fatal("fourth frame in the same second allowed")
	}
	if !s.Allow(t0.Add(time.Second), 10, 3, 1_000) {
		t.Fatal("window did not reset after one second")
	}
	s = NewSecond(t0)
	if !s.Allow(t0, 600, 10, 1_000) || s.Allow(t0, 600, 10, 1_000) {
		t.Fatal("byte limit")
	}
}
