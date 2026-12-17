package memory

import (
	"os"
	"path/filepath"
	"testing"
)

func TestReviewWriteAndRestore(t *testing.T) {
	s := newStore(t)
	c := Change{Scope: Bot("anna"), Label: "Anna", Actor: User, Text: "用中文回复", Meta: []Pair{{"added", "2026-11-01"}}}
	add := func(text string, want bool) {
		t.Helper()
		c.Text = text
		if got, err := s.Add(c); err != nil || got.Changed != want {
			t.Fatalf("%s: %+v %v", text, got, err)
		}
	}
	add(c.Text, true)
	add("Please respond in Chinese.", false)
	add("仅在排查日志时用中文回复", true)
	add("C++", true)
	add("C", true)
	add("-10", true)
	add("10", true)
	v, err := s.Review(c.Scope)
	if err != nil || len(v.Notes) != 6 {
		t.Fatal(err, v)
	}
	id := v.Notes[0].ID
	c.Text = "Mandarin replies preferred"
	d := Decision{Retire: id, Keep: "new", Reason: "duplicate"}
	if res, err := s.CompareWrite(c, v, d); err != nil || res.Changed {
		t.Fatal(err, res)
	}
	c.Text = "从现在起请用英文回答"
	d.Reason = "superseded"
	if res, err := s.CompareWrite(c, v, d); err != nil || !res.Changed {
		t.Fatal(err, res)
	}
	changed, _ := s.Review(c.Scope)
	if n := changed.Notes[0]; n.ID != id || n.Text != c.Text {
		t.Fatal(n)
	}
	if _, err = s.CompareWrite(c, v, d); CodeOf(err) != CodeNoMatch {
		t.Fatal("stale replace", err)
	}
	history, _, err := s.History([]Scope{c.Scope}, "")
	if err != nil || history[0].Previous != "用中文回复" || history[0].Reason != "superseded" {
		t.Fatal(history, err)
	}
	if err = s.Restore([]Scope{c.Scope}, history[0].ID, func(Scope) string { return "Anna" }, func(string) string { return "" }, nil); err != nil {
		t.Fatal(err)
	}
	after, _ := s.Review(c.Scope)
	if n := after.Notes[0]; n.Text != "用中文回复" || !n.Protected {
		t.Fatal(n)
	}
}

func TestReviewRetirementGuards(t *testing.T) {
	s := newStore(t)
	who := Bot("test")
	if err := os.MkdirAll(s.Dir(who), 0700); err != nil {
		t.Fatal(err)
	}
	if err := WriteFile(filepath.Join(s.Dir(who), Main), `# Memory
- 用中文回复 [id: 1000; added: 2026-11-01]
- Reply in Chinese [id: 1001; added: 2026-11-02]
- old [id: 1002; added: 2026-10-01; until: 2026-11-10]
- deployed to A [id: 1003; added: 2026-11-12]
- deployed to B [id: 1004; added: 2026-11-15]
- pinned [id: 1005; added: 2026-11-12; pinned: user]
- neutral [id: 1006; added: 2026-11-12]
- 10 [id: 1007; added: 2026-11-20]
- -10 [id: 1008; added: 2026-11-20]
- undated [id: 1009; until: 2020-01-01]
- hand written
`); err != nil {
		t.Fatal(err)
	}
	v, err := s.Review(who)
	if err != nil {
		t.Fatal(err)
	}
	proposals := []Decision{
		{"1007", "1008", "duplicate"}, {"1005", "1004", "superseded"}, {"1004", "1003", "superseded"},
		{"1006", "9000", "duplicate"}, {"1008", "", "completed"}, {"1003", "1004", "superseded"},
		{"1006", "", "completed"},
	}
	if plan := v.Plan(proposals); len(plan) != 3 || plan[2].Retire != "1003" {
		t.Fatal(plan)
	}
	if count, err := s.ApplyReview(v, proposals, nil); err != nil || count != 3 {
		t.Fatal(count, err)
	}
	if count, err := s.ApplyReview(v, proposals, nil); CodeOf(err) != CodeNoMatch || count != 0 {
		t.Fatal("stale write", count, err)
	}
	scope := []Scope{who}
	rows, _, err := s.History(scope, "")
	if err != nil || len(rows) != 3 || rows[0].Kept != "1004" || rows[0].Reason != "superseded" || rows[1].Reason != "expired" || rows[2].Reason != "duplicate" {
		t.Fatal(err, rows)
	}
	for _, row := range rows {
		restore := func() error {
			return s.Restore(scope, row.ID, func(Scope) string { return "test" }, func(string) string { return "" }, nil)
		}
		if err := restore(); err != nil {
			t.Fatal(err)
		}
		if err := restore(); err == nil {
			t.Fatal("repeated restore")
		}
	}
	v, _ = s.Review(who)
	if len(v.Notes) != 11 || len(v.Plan(proposals)) != 0 {
		t.Fatal("undo did not persist", v)
	}
}

func TestReviewBoundaries(t *testing.T) {
	a := ReviewNote{ID: "1234", Text: "Task completed", Added: "2025-01-01"}
	b := ReviewNote{ID: "5678", Text: "new", Added: "2026-03-01"}
	v := Review{Day: "2026-12-17", Notes: []ReviewNote{a, b}}
	proposed := []Decision{{a.ID, b.ID, "superseded"}}
	if len(v.Plan(proposed)) != 0 {
		t.Fatal("too few core notes")
	}
	v.Notes[0].Topic = "project"
	if len(v.Plan(proposed)) != 0 {
		t.Fatal("cross-topic replacement")
	}
	v.Notes[1].Topic = "project"
	if len(v.Plan(proposed)) != 1 {
		t.Fatal("same topic")
	}
	v.Notes[0].Added = b.Added
	if len(v.Plan(proposed)) != 0 {
		t.Fatal("ambiguous date")
	}
	v.Notes[0].Added = a.Added
	v.Notes[0].Until = "2027-01-01"
	if len(v.Plan(proposed)) != 0 {
		t.Fatal("different durations")
	}
	v.Notes[0].Until = ""
	if len(v.Plan([]Decision{{a.ID, "", "completed"}})) != 1 {
		t.Fatal("stale task")
	}
}
