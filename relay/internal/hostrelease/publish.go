package hostrelease

import (
	"crypto/ed25519"
	"encoding/json"
	"errors"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

// PublishOptions are the inputs to Releaser.Publish.
type PublishOptions struct {
	Dir           string
	Repo          string
	EntryFile     string
	SumsFile      string
	SigFile       string
	Entry         *ReleaseEntry
	Keys          []ed25519.PublicKey
	AllowUnpinned bool
}

// PublishResult describes what Publish changed.
type PublishResult struct {
	Unchanged       bool     `json:"unchanged"`
	Manifest        Manifest `json:"manifest"`
	Previous        *Ref     `json:"previous,omitempty"`
	PublisherSHA256 string   `json:"publisherSha256,omitempty"`
	Files           []File   `json:"files"`
	Warnings        []string `json:"warnings,omitempty"`
}

func readSmallFile(path, flag string) ([]byte, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, fail(CodeBadInput, "%s %s does not exist", flag, path)
	}
	if err != nil {
		return nil, fail(CodeIO, "%s: %v", flag, err)
	}
	defer f.Close()
	info, err := f.Stat()
	if err != nil || !info.Mode().IsRegular() {
		return nil, fail(CodeBadInput, "%s %s is not a regular file", flag, path)
	}
	data, err := io.ReadAll(io.LimitReader(f, maxSmallFile+1))
	if err != nil {
		return nil, fail(CodeIO, "read %s: %v", path, err)
	}
	if len(data) > maxSmallFile {
		return nil, fail(CodeBadInput, "%s %s is larger than %d bytes", flag, path, maxSmallFile)
	}
	return data, nil
}

// Publish verifies a signed Go host release entry and atomically updates latest.json.
func (r *Releaser) Publish(o PublishOptions) (*PublishResult, error) {
	repo := strings.TrimSpace(o.Repo)
	if repo == "" {
		repo = DefaultRepo
	}
	if !repoPattern.MatchString(repo) {
		return nil, fail(CodeBadInput, "--repo must be owner/repo, got %q", repo)
	}
	var entry ReleaseEntry
	switch {
	case o.Entry != nil:
		entry = *o.Entry
	case o.EntryFile != "":
		raw, err := readSmallFile(o.EntryFile, "--entry")
		if err != nil {
			return nil, err
		}
		if err := json.Unmarshal(raw, &entry); err != nil {
			return nil, fail(CodeBadInput, "--entry %s: %v", o.EntryFile, err)
		}
	default:
		return nil, fail(CodeBadInput, "--entry is required")
	}
	if o.SumsFile != "" {
		sums, err := readSmallFile(o.SumsFile, "--sums")
		if err != nil {
			return nil, err
		}
		entry.Sums = string(sums)
	}
	if o.SigFile != "" {
		sig, err := readSmallFile(o.SigFile, "--sig")
		if err != nil {
			return nil, err
		}
		entry.Sig = strings.TrimSpace(string(sig))
	}
	entry.Sig = strings.TrimSpace(entry.Sig)
	for platform, asset := range entry.Assets {
		asset.SHA256 = strings.ToLower(strings.TrimSpace(asset.SHA256))
		entry.Assets[platform] = asset
	}

	publisherSHA256, err := VerifyEntry(entry, o.Keys, o.AllowUnpinned)
	if err != nil {
		return nil, err
	}
	if err := checkDir(o.Dir, true); err != nil {
		return nil, err
	}
	unlock, err := lockDir(o.Dir)
	if err != nil {
		return nil, err
	}
	defer unlock()

	p := &op{r: r, action: "publish"}
	res, err := p.publish(o.Dir, repo, entry, publisherSHA256)
	if res != nil {
		res.Warnings = p.warnings
	}
	return res, err
}

func (p *op) publish(dir, repo string, entry ReleaseEntry, publisherSHA256 string) (*PublishResult, error) {
	if publisherSHA256 == "" {
		p.warnf("no publisher key is pinned (--allow-unpinned); Ed25519 signature was not verified against a pinned key")
	}
	cur, curRaw, err := readManifest(filepath.Join(dir, manifestName))
	if err != nil && CodeOf(err) != CodeNoManifest {
		return nil, err
	}
	if cur != nil && cur.Repo != repo {
		return nil, fail(CodeBadManifest, "latest.json belongs to %s, not %s", cur.Repo, repo)
	}

	next := Manifest{
		Schema:    Schema,
		Repo:      repo,
		UpdatedAt: p.r.now().UTC().Format(time.RFC3339),
	}
	if cur != nil {
		next.Stable = cur.Stable
		next.Prerelease = cur.Prerelease
	}

	var prevRef *Ref
	unchanged := false
	if !entry.Prerelease {
		if cur != nil && cur.Stable != nil {
			prevRef = cur.Stable.ref()
			if cur.Stable.Version == entry.Version {
				if cur.Stable.equal(&entry) {
					unchanged = true
				} else {
					return nil, fail(CodeVersionNotNewer, "latest.json already has stable %s with different contents", entry.Version)
				}
			} else if !Newer(entry.Version, cur.Stable.Version) {
				return nil, fail(CodeVersionNotNewer, "latest.json has stable %s; a new stable release must be newer, got %s", cur.Stable.Version, entry.Version)
			}
		}
		if !unchanged {
			cp := entry
			next.Stable = &cp
			if next.Prerelease != nil && !Newer(next.Prerelease.Version, entry.Version) {
				next.Prerelease = nil
			}
		}
	} else {
		if cur != nil && cur.Stable != nil && !Newer(entry.Version, cur.Stable.Version) {
			return nil, fail(CodeVersionNotNewer, "prerelease %s is not newer than current stable %s", entry.Version, cur.Stable.Version)
		}
		if cur != nil && cur.Prerelease != nil {
			prevRef = cur.Prerelease.ref()
			if cur.Prerelease.Version == entry.Version {
				if cur.Prerelease.equal(&entry) {
					unchanged = true
				} else {
					return nil, fail(CodeVersionNotNewer, "latest.json already has prerelease %s with different contents", entry.Version)
				}
			} else if !Newer(entry.Version, cur.Prerelease.Version) {
				return nil, fail(CodeVersionNotNewer, "latest.json has prerelease %s; a new prerelease must be newer, got %s", cur.Prerelease.Version, entry.Version)
			}
		}
		if !unchanged {
			cp := entry
			next.Prerelease = &cp
		}
	}

	if unchanged {
		p.logf("latest.json already names %s", entry.Tag)
		return &PublishResult{
			Unchanged:       true,
			Manifest:        *cur,
			PublisherSHA256: publisherSHA256,
			Files:           []File{},
		}, nil
	}

	var staged []string
	defer func() {
		for _, s := range staged {
			_ = os.Remove(s)
		}
	}()

	latestTmp, err := stageBytes(dir, encodeManifest(next))
	if err != nil {
		return nil, err
	}
	staged = append(staged, latestTmp)

	var prevTmp, prevName string
	if cur != nil {
		if prevTmp, err = stageBytes(dir, curRaw); err != nil {
			return nil, err
		}
		staged = append(staged, prevTmp)
		base := prevPrefix + safeName(entry.Version)
		if prevName, err = freeName(dir, base, base+"-"+strconv.FormatInt(p.r.now().Unix(), 10)); err != nil {
			return nil, err
		}
	}

	files := []File{}
	var added []string
	undo := func() {
		for _, a := range added {
			_ = os.Remove(a)
		}
	}
	if prevTmp != "" {
		prevPath := filepath.Join(dir, prevName)
		if err := placeNew(prevTmp, prevPath); err != nil {
			return nil, err
		}
		added = append(added, prevPath)
		files = append(files, File{Name: prevName, Status: "saved"})
		p.logf("saved previous manifest as %s", prevName)
	}
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	if err := os.Rename(latestTmp, filepath.Join(dir, manifestName)); err != nil {
		undo()
		return nil, fail(CodeIO, "replace latest.json: %v", err)
	}
	files = append(files, File{Name: manifestName, Status: "written"})
	p.logf("latest.json now names %s", entry.Tag)
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	if err := p.appendLog(dir, &next, publisherSHA256, cur); err != nil {
		p.warnf("latest.json is switched, but %s was not updated: %v", logName, err)
	}
	return &PublishResult{
		Manifest:        next,
		Previous:        prevRef,
		PublisherSHA256: publisherSHA256,
		Files:           files,
	}, nil
}
