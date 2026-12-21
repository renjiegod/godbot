package apprelease

import (
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// RollbackOptions are the inputs of Rollback.
type RollbackOptions struct {
	Dir string
	// ToVersionCode picks the saved manifest to restore. 0 means the
	// newest saved manifest whose versionCode is below the current one.
	ToVersionCode int64
}

// RollbackResult is what Rollback did.
type RollbackResult struct {
	// Manifest is latest.json after the rollback.
	Manifest Manifest `json:"manifest"`
	// Previous is the release that was rolled back.
	Previous *Ref `json:"previous"`
	// From is the latest.json.prev-… file that was restored.
	From  string `json:"from"`
	Files []File `json:"files"`
	// CertSHA256 is the restored APK's signer, when it could be read.
	CertSHA256 string   `json:"certSha256"`
	Note       string   `json:"note"`
	Warnings   []string `json:"warnings,omitempty"`
}

// Rollback points latest.json back at a saved manifest (latest.json.prev-…)
// after checking that the APK it names is still there, unchanged. The
// manifest it replaces is kept as latest.json.prev-<versionName>-rolledback-
// <unix seconds>.
func (r *Releaser) Rollback(o RollbackOptions) (*RollbackResult, error) {
	if o.ToVersionCode < 0 || o.ToVersionCode > maxVersionCode {
		return nil, fail(CodeBadInput, "--to-version-code must be from 1 to %d, got %d", maxVersionCode, o.ToVersionCode)
	}
	if err := checkDir(o.Dir); err != nil {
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
	dir := o.Dir
	cur, curRaw, err := readManifest(filepath.Join(dir, manifestName))
	if err != nil {
		return nil, err
	}
	if o.ToVersionCode >= cur.VersionCode {
		return nil, fail(CodeBadInput, "--to-version-code %d is not below the current versionCode %d; publish moves a release forward", o.ToVersionCode, cur.VersionCode)
	}
	saved, err := listSaved(dir)
	if err != nil {
		return nil, err
	}
	var target *savedManifest
	for i := range saved {
		s := &saved[i]
		if s.err != nil {
			p.logf("skipping %s: %v", s.file, s.err)
			continue
		}
		code := s.m.VersionCode
		if code >= cur.VersionCode || o.ToVersionCode > 0 && code != o.ToVersionCode {
			continue
		}
		if target == nil || code > target.m.VersionCode || code == target.m.VersionCode && s.after(target) {
			target = s
		}
	}
	if target == nil {
		if o.ToVersionCode > 0 {
			return nil, fail(CodeNotFound, "no saved manifest (%s*) has versionCode %d", prevPrefix, o.ToVersionCode)
		}
		return nil, fail(CodeNotFound, "no saved manifest (%s*) has a versionCode below the current %d", prevPrefix, cur.VersionCode)
	}
	t := target.m
	p.logf("rolling back from %s (versionCode %d) to %s (versionCode %d) in %s", cur.VersionName, cur.VersionCode, t.VersionName, t.VersionCode, target.file)

	// The APK it names must still be there, unchanged.
	name, external, err := localFile(t.URL)
	if err != nil {
		return nil, fail(CodeBadManifest, "%s: %v", target.file, err)
	}
	var cert, gzName string
	gzState := gzipAbsent
	if external {
		p.logf("%s is hosted elsewhere; not checking it", t.URL)
	} else {
		want, ok := parseSHA256(t.SHA256)
		if !ok {
			return nil, fail(CodeBadManifest, "%s: sha256 is not 64 hex digits", target.file)
		}
		f, err := os.Open(filepath.Join(dir, name))
		if errors.Is(err, fs.ErrNotExist) {
			return nil, fail(CodeMissingFile, "%s, named by %s, does not exist", name, target.file)
		}
		if err != nil {
			return nil, fail(CodeIO, "read %s: %v", name, err)
		}
		defer f.Close()
		p.logf("hashing %s", name)
		got, err := hashReader(f)
		if err != nil {
			return nil, fail(CodeIO, "read %s: %v", name, err)
		}
		if t.Size > 0 && got.size != t.Size {
			return nil, fail(CodeSizeMismatch, "%s is %d bytes; %s says %d", name, got.size, target.file, t.Size)
		}
		if got.sum != want {
			return nil, fail(CodeSHA256Mismatch, "%s has SHA-256 %x; %s says %s", name, got.sum, target.file, strings.ToLower(t.SHA256))
		}
		if _, c, _, err := signers(f, got.size); err != nil {
			p.warnf("could not read the signer of %s: %v", name, err)
		} else {
			cert = c
		}
		gzName = name + ".gz"
		if gzState, err = checkGzipCopy(filepath.Join(dir, gzName), got); err != nil {
			return nil, err
		}
	}

	// Stage both manifests, then switch.
	var staged []string
	defer func() {
		for _, s := range staged {
			_ = os.Remove(s)
		}
	}()
	prevTmp, err := stageBytes(dir, curRaw)
	if err != nil {
		return nil, err
	}
	staged = append(staged, prevTmp)
	latestTmp, err := stageBytes(dir, target.raw)
	if err != nil {
		return nil, err
	}
	staged = append(staged, latestTmp)
	prevName, err := freeName(dir, fmt.Sprintf("%s%s-rolledback-%d", prevPrefix, safeName(cur.VersionName), p.r.now().Unix()))
	if err != nil {
		return nil, err
	}
	prevPath := filepath.Join(dir, prevName)
	if err := placeNew(prevTmp, prevPath); err != nil {
		return nil, err
	}
	files := []File{{Name: prevName, Status: "saved"}}
	p.logf("saved the current manifest as %s", prevName)
	if gzState == gzipStale {
		// The relay must not serve a copy of some other APK.
		if err := os.Remove(filepath.Join(dir, gzName)); err != nil {
			_ = os.Remove(prevPath)
			return nil, fail(CodeIO, "remove the stale %s: %v", gzName, err)
		}
		files = append(files, File{Name: gzName, Status: "removed"})
		p.logf("removed %s, which was not a copy of %s", gzName, name)
	}
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	if err := os.Rename(latestTmp, filepath.Join(dir, manifestName)); err != nil {
		_ = os.Remove(prevPath)
		return nil, fail(CodeIO, "replace latest.json: %v", err)
	}
	files = append(files, File{Name: manifestName, Status: "written"})
	p.logf("latest.json now names %s (versionCode %d)", t.URL, t.VersionCode)
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	if err := p.appendLog(dir, t, cert, cur.ref()); err != nil {
		p.warnf("latest.json is switched, but %s was not updated: %v", logName, err)
	}
	return &RollbackResult{
		Manifest: *t, Previous: cur.ref(), From: target.file, Files: files, CertSHA256: cert,
		Note: fmt.Sprintf("Phones that already installed %s (versionCode %d) keep it: Android cannot downgrade an app in place. "+
			"They update again only when a release with a versionCode above %d is published.", cur.VersionName, cur.VersionCode, cur.VersionCode),
	}, nil
}

// savedManifest is a latest.json.prev-… file.
type savedManifest struct {
	file string
	raw  []byte
	m    *Manifest
	err  error // why it is not a valid manifest
	mod  time.Time
}

// after orders saved manifests with the same versionCode: the newer file,
// then the later name.
func (s *savedManifest) after(o *savedManifest) bool {
	if !s.mod.Equal(o.mod) {
		return s.mod.After(o.mod)
	}
	return s.file > o.file
}

// listSaved reads every latest.json.prev-… file in dir, in name order.
func listSaved(dir string) ([]savedManifest, error) {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil, fail(CodeIO, "list %s: %v", dir, err)
	}
	var out []savedManifest
	for _, e := range entries {
		if !strings.HasPrefix(e.Name(), prevPrefix) {
			continue
		}
		info, err := e.Info()
		if err != nil || !info.Mode().IsRegular() {
			continue
		}
		s := savedManifest{file: e.Name(), mod: info.ModTime()}
		s.m, s.raw, s.err = readManifest(filepath.Join(dir, e.Name()))
		out = append(out, s)
	}
	return out, nil
}
