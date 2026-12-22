package hostrelease

import (
	"crypto/ed25519"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
)

// RollbackOptions are the inputs to Releaser.Rollback.
type RollbackOptions struct {
	Dir       string
	ToVersion string
	Keys      []ed25519.PublicKey
}

// RollbackResult describes what Rollback restored.
type RollbackResult struct {
	From     Manifest `json:"from"`
	To       Manifest `json:"to"`
	Source   string   `json:"source"`
	SavedAs  string   `json:"savedAs"`
	Warnings []string `json:"warnings,omitempty"`
}

// Rollback restores a saved latest.json.prev-* manifest as latest.json.
func (r *Releaser) Rollback(o RollbackOptions) (*RollbackResult, error) {
	if o.ToVersion != "" && !versionPattern.MatchString(o.ToVersion) {
		return nil, fail(CodeBadInput, "--to-version must be semver like 2.0.19, got %q", o.ToVersion)
	}
	if err := checkDir(o.Dir, false); err != nil {
		return nil, err
	}
	unlock, err := lockDir(o.Dir)
	if err != nil {
		return nil, err
	}
	defer unlock()
	p := &op{r: r, action: "rollback"}
	res, err := p.rollback(o)
	if res != nil {
		res.Warnings = p.warnings
	}
	return res, err
}

func (p *op) rollback(o RollbackOptions) (*RollbackResult, error) {
	cur, curRaw, err := readManifest(filepath.Join(o.Dir, manifestName))
	if err != nil {
		return nil, err
	}
	entries, err := os.ReadDir(o.Dir)
	if err != nil {
		return nil, fail(CodeIO, "list %s: %v", o.Dir, err)
	}
	type candidate struct {
		name     string
		manifest *Manifest
		raw      []byte
		modTime  int64
	}
	var candidates []candidate
	for _, entry := range entries {
		if !strings.HasPrefix(entry.Name(), prevPrefix) || entry.IsDir() {
			continue
		}
		full := filepath.Join(o.Dir, entry.Name())
		m, raw, err := readManifest(full)
		if err != nil {
			continue
		}
		info, err := entry.Info()
		if err != nil {
			continue
		}
		if o.ToVersion != "" {
			matchStable := m.Stable != nil && m.Stable.Version == o.ToVersion
			matchPre := m.Prerelease != nil && m.Prerelease.Version == o.ToVersion
			if !matchStable && !matchPre {
				continue
			}
		} else if cur.Stable != nil && m.Stable != nil && !Newer(cur.Stable.Version, m.Stable.Version) {
			continue
		}
		candidates = append(candidates, candidate{name: entry.Name(), manifest: m, raw: raw, modTime: info.ModTime().UnixNano()})
	}
	if len(candidates) == 0 {
		return nil, fail(CodeNotFound, "no saved host manifest matches rollback target")
	}
	sort.Slice(candidates, func(i, j int) bool {
		if candidates[i].modTime != candidates[j].modTime {
			return candidates[i].modTime > candidates[j].modTime
		}
		return candidates[i].name > candidates[j].name
	})
	chosen := candidates[0]
	allowUnpinned := len(o.Keys) == 0
	var publisherSHA256 string
	if chosen.manifest.Stable != nil {
		fp, err := VerifyEntry(*chosen.manifest.Stable, o.Keys, allowUnpinned)
		if err != nil {
			return nil, err
		}
		publisherSHA256 = fp
	}
	if chosen.manifest.Prerelease != nil {
		fp, err := VerifyEntry(*chosen.manifest.Prerelease, o.Keys, allowUnpinned)
		if err != nil {
			return nil, err
		}
		if publisherSHA256 == "" {
			publisherSHA256 = fp
		}
	}

	var staged []string
	defer func() {
		for _, s := range staged {
			_ = os.Remove(s)
		}
	}()
	latestTmp, err := stageBytes(o.Dir, chosen.raw)
	if err != nil {
		return nil, err
	}
	staged = append(staged, latestTmp)
	curVer := "unknown"
	if cur.Stable != nil {
		curVer = cur.Stable.Version
	} else if cur.Prerelease != nil {
		curVer = cur.Prerelease.Version
	}
	savedTmp, err := stageBytes(o.Dir, curRaw)
	if err != nil {
		return nil, err
	}
	staged = append(staged, savedTmp)
	savedName, err := freeName(o.Dir, prevPrefix+safeName(curVer)+"-rolledback-"+strconv.FormatInt(p.r.now().Unix(), 10))
	if err != nil {
		return nil, err
	}
	savedPath := filepath.Join(o.Dir, savedName)
	if err := placeNew(savedTmp, savedPath); err != nil {
		return nil, err
	}
	if err := syncDir(o.Dir); err != nil {
		p.warnf("sync %s: %v", o.Dir, err)
	}
	if err := os.Rename(latestTmp, filepath.Join(o.Dir, manifestName)); err != nil {
		_ = os.Remove(savedPath)
		return nil, fail(CodeIO, "restore latest.json: %v", err)
	}
	p.logf("restored %s from %s", manifestName, chosen.name)
	if err := syncDir(o.Dir); err != nil {
		p.warnf("sync %s: %v", o.Dir, err)
	}
	if err := p.appendLog(o.Dir, chosen.manifest, publisherSHA256, cur); err != nil {
		p.warnf("latest.json is restored, but %s was not updated: %v", logName, err)
	}
	return &RollbackResult{
		From:    *cur,
		To:      *chosen.manifest,
		Source:  chosen.name,
		SavedAs: savedName,
	}, nil
}
