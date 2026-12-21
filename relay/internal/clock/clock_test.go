package clock

import (
	"testing"
	"time"
)

func TestFakeRunsTimersInOrder(t *testing.T) {
	start := time.Unix(100, 0)
	f := NewFake(start)
	var got []string
	f.AfterFunc(2*time.Second, func() { got = append(got, "b") })
	f.AfterFunc(time.Second, func() {
		got = append(got, "a")
		// A timer scheduled by a callback runs when it falls inside the window.
		f.AfterFunc(500*time.Millisecond, func() { got = append(got, "a2") })
	})
	stopped := f.AfterFunc(1500*time.Millisecond, func() { got = append(got, "never") })
	if !stopped.Stop() || stopped.Stop() {
		t.Fatal("Stop should report true once")
	}
	f.AfterFunc(10*time.Second, func() { got = append(got, "late") })
	f.Advance(2 * time.Second)
	if want := "a a2 b"; joined(got) != want {
		t.Fatalf("order %q, want %q", joined(got), want)
	}
	if !f.Now().Equal(start.Add(2*time.Second)) || f.Pending() != 1 {
		t.Fatalf("now %v pending %d", f.Now(), f.Pending())
	}
}

func joined(s []string) string {
	out := ""
	for i, v := range s {
		if i > 0 {
			out += " "
		}
		out += v
	}
	return out
}
