package memory

import (
	"bytes"
	"encoding/json"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"strings"
)

// UndoTidy restores a batch made by core/memory-tidy.js. A later review,
// manual edit or unrelated append to the retirement log must win.
func (s *Store) UndoTidy(scope Scope, batch string, check func() error) error {
	if !safeID.MatchString(batch) {
		return fail(CodeRefused, "Choose a valid tidy batch.")
	}
	return s.Settled(func() error {
		if err := check(); err != nil {
			return err
		}
		dir := s.Dir(scope)
		state := filepath.Join(dir, "tidied.json")
		data, err := os.ReadFile(state)
		var last Row
		if err != nil || json.Unmarshal(data, &last) != nil || last.str("batch") != batch {
			return fail(CodeNoMatch, "That tidy is not the latest one of this memory.")
		}
		var saved struct {
			Batch, Scope  string
			RetiredBefore *string
			Files         []struct {
				File          string
				Before, After json.RawMessage
			}
		}
		data, err = os.ReadFile(filepath.Join(dir, "tidy", batch+".json"))
		if err != nil || json.Unmarshal(data, &saved) != nil || saved.Batch != batch || saved.Scope != scope.Key() || saved.RetiredBefore == nil || len(saved.Files) == 0 {
			return fail(CodeUnreadable, "Could not read the saved tidy batch.")
		}
		invalid := fail(CodeUnreadable, "The saved tidy batch is invalid.")
		changed := fail(CodeNoMatch, "This memory has changed since that tidy, so it cannot be undone as a whole.")
		seen := map[string]bool{}
		var steps []step
		for _, item := range saved.Files {
			name := item.File
			if !strings.HasSuffix(name, ".md") || !filepath.IsLocal(name) || filepath.Base(name) != name || strings.ContainsAny(name, "\\:") || seen[name] {
				return invalid
			}
			seen[name] = true
			var before, after *string
			if json.Unmarshal(item.Before, &before) != nil || json.Unmarshal(item.After, &after) != nil {
				return invalid
			}
			path := filepath.Join(dir, name)
			content, err := os.ReadFile(path)
			if (after == nil && !errors.Is(err, fs.ErrNotExist)) || (after != nil && (err != nil || string(content) != *after)) {
				return changed
			}
			if before == nil {
				steps = append(steps, s.removeStep(path))
			} else {
				steps = append(steps, s.writeStep(path, *before))
			}
		}
		logPath := filepath.Join(dir, "retired.jsonl")
		log, err := ReadText(logPath)
		if err != nil {
			return err
		}
		extra, ok := strings.CutPrefix(log, *saved.RetiredBefore)
		if !ok {
			return changed
		}
		for _, line := range bytes.Split(bytes.TrimSpace([]byte(extra)), []byte("\n")) {
			if len(line) == 0 {
				continue
			}
			var retired Row
			if json.Unmarshal(line, &retired) != nil || retired.str("batch") != batch {
				return changed
			}
		}
		if *saved.RetiredBefore == "" {
			steps = append(steps, s.removeStep(logPath))
		} else {
			steps = append(steps, s.writeStep(logPath, *saved.RetiredBefore))
		}
		delete(last, "batch")
		delete(last, "items")
		last["undone"] = batch
		data, err = json.Marshal(last)
		if err != nil {
			return err
		}
		steps = append(steps, s.writeStep(state, string(data)))
		return s.publish("tidy-undo", scope, steps, actorRow(User, Row{"op": "tidy-undo", "scope": scope.Key(), "batch": batch}))
	})
}
