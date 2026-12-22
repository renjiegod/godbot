package hostrelease

import (
	"bufio"
	"crypto/ed25519"
	"encoding/json"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"sort"
	"strings"
)

// StatusOptions are the inputs to Releaser.Status.
type StatusOptions struct {
	Dir  string
	Keys []ed25519.PublicKey
}

// SavedManifest summarizes one latest.json.prev-* file.
type SavedManifest struct {
	File       string `json:"file"`
	Stable     string `json:"stable,omitempty"`
	Prerelease string `json:"prerelease,omitempty"`
	Error      string `json:"error,omitempty"`
}

// StatusReport summarizes latest.json, saved backups and recent log entries.
type StatusReport struct {
	Manifest        *Manifest       `json:"manifest,omitempty"`
	PublisherSHA256 string          `json:"publisherSha256,omitempty"`
	Previous        []SavedManifest `json:"previous"`
	Log             []json.RawMessage `json:"log"`
}

// Status checks latest.json against its schema, checksums and any pinned keys.
func (r *Releaser) Status(o StatusOptions) (*StatusReport, error) {
	if err := checkDir(o.Dir, false); err != nil {
		return nil, err
	}
	rep := &StatusReport{
		Previous: listPrevious(o.Dir),
		Log:      tailLog(filepath.Join(o.Dir, logName), 10),
	}
	m, _, err := readManifest(filepath.Join(o.Dir, manifestName))
	if err != nil {
		return rep, err
	}
	rep.Manifest = m
	allowUnpinned := len(o.Keys) == 0
	if m.Stable != nil {
		fp, err := VerifyEntry(*m.Stable, o.Keys, allowUnpinned)
		if err != nil {
			return rep, err
		}
		if fp != "" {
			rep.PublisherSHA256 = fp
		}
	}
	if m.Prerelease != nil {
		fp, err := VerifyEntry(*m.Prerelease, o.Keys, allowUnpinned)
		if err != nil {
			return rep, err
		}
		if rep.PublisherSHA256 == "" && fp != "" {
			rep.PublisherSHA256 = fp
		}
	}
	return rep, nil
}

func listPrevious(dir string) []SavedManifest {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return []SavedManifest{}
	}
	out := []SavedManifest{}
	for _, entry := range entries {
		if !strings.HasPrefix(entry.Name(), prevPrefix) || entry.IsDir() {
			continue
		}
		item := SavedManifest{File: entry.Name()}
		m, _, err := readManifest(filepath.Join(dir, entry.Name()))
		if err != nil {
			item.Error = err.Error()
		} else {
			if m.Stable != nil {
				item.Stable = m.Stable.Version
			}
			if m.Prerelease != nil {
				item.Prerelease = m.Prerelease.Version
			}
		}
		out = append(out, item)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].File < out[j].File })
	return out
}

func tailLog(path string, maxLines int) []json.RawMessage {
	f, err := os.Open(path)
	if err != nil {
		if !errors.Is(err, fs.ErrNotExist) {
			return []json.RawMessage{}
		}
		return []json.RawMessage{}
	}
	defer f.Close()
	lines := []json.RawMessage{}
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" {
			continue
		}
		if json.Valid([]byte(line)) {
			lines = append(lines, json.RawMessage(line))
		}
	}
	if len(lines) > maxLines {
		lines = lines[len(lines)-maxLines:]
	}
	return lines
}
