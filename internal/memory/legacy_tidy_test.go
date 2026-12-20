package memory

import (
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"testing"
)

func TestLegacyTidyUndoIsAtomicAndBoundToBatch(t *testing.T) {
	s := New(Config{Root: t.TempDir()})
	scope := Bot("test")
	dir := s.Dir(scope)
	write := func(name, body string) {
		t.Helper()
		if err := WriteFile(filepath.Join(dir, name), body); err != nil {
			t.Fatal(err)
		}
	}
	check := func() error { return nil }
	write(Main, "new")
	write("topic.md", "someone edited")
	write("tidied.json", `{"batch":"one","items":[]}`)
	write("tidy/one.json", `{"scope":"bot:test","batch":"one","files":[{"file":"MEMORY.md","before":"old","after":"new"},{"file":"topic.md","before":null,"after":"generated"},{"file":"deleted.md","before":"old entry","after":null}],"retiredBefore":""}`)
	write("retired.jsonl", `{"batch":"one"}`)
	for _, id := range []string{"../one", "two", "one"} {
		if err := s.UndoTidy(scope, id, check); err == nil {
			t.Fatal(id)
		}
	}
	if text, _ := ReadText(filepath.Join(dir, Main)); text != "new" {
		t.Fatal("partial restore")
	}
	write("topic.md", "generated")
	write("retired.jsonl", `{"batch":"other"}`)
	if err := s.UndoTidy(scope, "one", check); err == nil {
		t.Fatal("overwrote changed retirement log")
	}
	write("retired.jsonl", `{"batch":"one"}`)
	if err := s.UndoTidy(scope, "one", func() error { return errors.New("removed") }); err == nil {
		t.Fatal("missing authorization")
	}
	if err := s.UndoTidy(scope, "one", check); err != nil {
		t.Fatal(err)
	}
	if err := s.UndoTidy(scope, "one", check); err == nil {
		t.Fatal("repeated undo")
	}
	for name, want := range map[string]string{Main: "old", "deleted.md": "old entry"} {
		if got, err := ReadText(filepath.Join(dir, name)); err != nil || want != got {
			t.Fatal(name, got, err)
		}
	}
	for _, name := range []string{"topic.md", "retired.jsonl"} {
		if _, err := os.Stat(filepath.Join(dir, name)); !errors.Is(err, fs.ErrNotExist) {
			t.Fatal(name, err)
		}
	}
}
