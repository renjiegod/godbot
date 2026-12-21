package apprelease

import (
	"encoding/hex"
	"errors"
	"io"
	"io/fs"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"unicode/utf8"
)

var versionNamePattern = regexp.MustCompile(`^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$`)

const (
	maxVersionCode = 2100000000 // Android's limit
	maxNotes       = 2000
	maxURL         = 2048
)

// PublishOptions are the inputs of Publish; the godbot-relay app publish
// flags map onto them one to one.
type PublishOptions struct {
	Dir         string
	APK         string // the APK to publish (required unless URL is set)
	Gzip        string // its gzip copy; optional (not allowed with URL)
	URL         string // external HTTPS download URL; when set, no APK is copied into Dir
	VersionName string
	VersionCode int64
	SHA256      string // the APK's expected SHA-256, 64 hex digits
	Size        int64  // the APK's expected size; required with URL when APK is omitted, checked when given with APK
	Notes       string
	// Pins are the accepted signer certificates. Without any, Publish
	// refuses when verifying a local APK unless AllowUnpinned is set.
	// Either way a local APK needs a v2 or v3 signature.
	Pins          [][32]byte
	AllowUnpinned bool
}

// Validate checks the options that need no files.
func (o *PublishOptions) Validate() error {
	if o.URL != "" {
		if len(o.URL) > maxURL || strings.TrimSpace(o.URL) != o.URL {
			return fail(CodeBadInput, "--url must be a valid https URL of at most %d characters", maxURL)
		}
		u, err := url.Parse(o.URL)
		if err != nil || !strings.EqualFold(u.Scheme, "https") || u.Host == "" || u.User != nil {
			return fail(CodeBadInput, "--url must be an absolute https URL, got %q", o.URL)
		}
		if o.Gzip != "" {
			return fail(CodeBadInput, "--gz cannot be used with --url")
		}
		if o.APK == "" && o.Size <= 0 {
			return fail(CodeBadInput, "--size is required with --url")
		}
	}
	switch {
	case o.APK == "" && o.URL == "":
		return fail(CodeBadInput, "--apk is required")
	case o.VersionName == "":
		return fail(CodeBadInput, "--version-name is required")
	case !versionNamePattern.MatchString(o.VersionName):
		return fail(CodeBadInput, "--version-name must look like 1.2.3 or 1.2.3-rc.1, got %q", o.VersionName)
	case o.VersionCode == 0:
		return fail(CodeBadInput, "--version-code is required")
	case o.VersionCode < 1 || o.VersionCode > maxVersionCode:
		return fail(CodeBadInput, "--version-code must be from 1 to %d, got %d", maxVersionCode, o.VersionCode)
	case o.SHA256 == "":
		return fail(CodeBadInput, "--sha256 is required")
	}
	if _, ok := parseSHA256(o.SHA256); !ok {
		return fail(CodeBadInput, "--sha256 must be 64 hex digits, got %q", o.SHA256)
	}
	if o.Size < 0 {
		return fail(CodeBadInput, "--size must be a positive number of bytes, got %d", o.Size)
	}
	if !utf8.ValidString(o.Notes) || utf8.RuneCountInString(o.Notes) > maxNotes {
		return fail(CodeBadInput, "--notes must be UTF-8 text of at most %d characters", maxNotes)
	}
	return nil
}

// PublishResult is what Publish did.
type PublishResult struct {
	// Unchanged is set when latest.json already named this APK under this
	// versionCode; then only missing files were put in place.
	Unchanged bool `json:"unchanged"`
	// Manifest is latest.json after the command.
	Manifest Manifest `json:"manifest"`
	// Previous is the release whose manifest was replaced; nil for the
	// first release and when nothing was replaced.
	Previous   *Ref     `json:"previous"`
	Files      []File   `json:"files"`
	CertSHA256 string   `json:"certSha256"`
	Warnings   []string `json:"warnings,omitempty"`
}

// Publish makes an APK the release latest.json names. It checks the APK's
// SHA-256, size and signer and the gzip copy, and requires a versionCode
// above the current one, before it changes anything; then it places
// godbot-<versionName>.apk (and .apk.gz), keeps the old manifest as
// latest.json.prev-<versionName>, switches latest.json and logs the release.
// Publishing the release latest.json already names again succeeds with
// Unchanged set.
func (r *Releaser) Publish(o PublishOptions) (*PublishResult, error) {
	if err := o.Validate(); err != nil {
		return nil, err
	}
	if o.APK != "" && len(o.Pins) == 0 && !o.AllowUnpinned {
		return nil, fail(CodeUnpinned, "no signing certificate is pinned: pass --cert-sha256 or set %s (--allow-unpinned skips the check)", EnvAppCertSHA256)
	}
	if err := checkDir(o.Dir); err != nil {
		return nil, err
	}
	unlock, err := lockDir(o.Dir)
	if err != nil {
		return nil, err
	}
	defer unlock()
	p := &op{r: r, action: "publish"}
	res, err := p.publish(o)
	if res != nil {
		res.Warnings = p.warnings
	}
	return res, err
}

func (p *op) publish(o PublishOptions) (*PublishResult, error) {
	dir := o.Dir
	want, _ := parseSHA256(o.SHA256)
	external := o.URL != ""

	var src *os.File
	var got digest
	var cert string
	size := o.Size
	if o.APK != "" {
		// The APK: its bytes, then its signer.
		var err error
		src, err = openInput(o.APK, "--apk")
		if err != nil {
			return nil, err
		}
		defer src.Close()
		p.logf("hashing %s", o.APK)
		got, err = hashReader(src)
		if err != nil {
			return nil, fail(CodeIO, "read %s: %v", o.APK, err)
		}
		if o.Size > 0 && got.size != o.Size {
			return nil, fail(CodeSizeMismatch, "%s is %d bytes, not the %d of --size", o.APK, got.size, o.Size)
		}
		if got.sum != want {
			return nil, fail(CodeSHA256Mismatch, "%s has SHA-256 %x, not the %s of --sha256", o.APK, got.sum, strings.ToLower(o.SHA256))
		}
		fps, c, scheme, err := signers(src, got.size)
		if err != nil {
			return nil, err
		}
		cert = c
		if len(o.Pins) == 0 {
			p.warnf("no certificate is pinned (--allow-unpinned); the signer %s was not checked", cert)
		} else if !allPinned(fps, o.Pins) {
			return nil, fail(CodeCertMismatch, "%s is signed by %s, which is not pinned (pinned: %s)", o.APK, cert, formatFingerprints(o.Pins))
		}
		size = got.size
		p.logf("%d bytes, SHA-256 %x, signed (v%d) by %s", got.size, got.sum, scheme, cert)
	} else {
		p.logf("external URL %s (%d bytes, SHA-256 %x)", o.URL, size, want)
	}

	// The gzip copy: the relay must serve it, and it must decompress to
	// the APK.
	var gzSrc *os.File
	var gzDigest digest
	if o.Gzip != "" {
		var err error
		if gzSrc, err = openInput(o.Gzip, "--gz"); err != nil {
			return nil, err
		}
		defer gzSrc.Close()
		p.logf("decompressing %s", o.Gzip)
		if !gzipServed(gzSrc, got.size) {
			return nil, fail(CodeGzipMismatch, "%s is not gzip with a trailer that records the APK's length, so the relay would not serve it", o.Gzip)
		}
		content, compressed, err := gunzip(gzSrc)
		if err != nil {
			return nil, fail(CodeGzipMismatch, "%s does not decompress: %v", o.Gzip, err)
		}
		if content != got {
			return nil, fail(CodeGzipMismatch, "%s decompresses to %d bytes with SHA-256 %x, not to the APK", o.Gzip, content.size, content.sum)
		}
		gzDigest = compressed
	}

	apkName := "godbot-" + o.VersionName + ".apk"
	targetURL := "/download/" + apkName
	if external {
		targetURL = o.URL
	}

	// The current release.
	cur, curRaw, err := readManifest(filepath.Join(dir, manifestName))
	if err != nil && CodeOf(err) != CodeNoManifest {
		return nil, err
	}
	unchanged := false
	if cur != nil {
		p.logf("latest.json has %s (versionCode %d)", cur.VersionName, cur.VersionCode)
		if cur.VersionCode >= o.VersionCode {
			if cur.VersionCode != o.VersionCode || !strings.EqualFold(cur.SHA256, o.SHA256) {
				return nil, fail(CodeVersionNotNewer, "latest.json has %s (versionCode %d); a new release needs a higher versionCode than that, got %d", cur.VersionName, cur.VersionCode, o.VersionCode)
			}
			if cur.VersionName != o.VersionName {
				return nil, fail(CodeVersionNotNewer, "latest.json already has this APK as %s (versionCode %d), not as %s", cur.VersionName, cur.VersionCode, o.VersionName)
			}
			if cur.Size > 0 && cur.Size != size {
				return nil, fail(CodeSizeMismatch, "latest.json already has this APK as %d bytes, not %d", cur.Size, size)
			}
			if cur.URL == targetURL {
				unchanged = true
				if external {
					p.logf("latest.json already names %s", targetURL)
				} else {
					p.logf("latest.json already names this APK; making sure its files are in place")
				}
			} else {
				p.logf("latest.json already names this APK at %s; switching url to %s", cur.URL, targetURL)
			}
		}
	}

	// What becomes of each file: decided before anything changes.
	gzName := apkName + ".gz"
	apkPath, gzPath := filepath.Join(dir, apkName), filepath.Join(dir, gzName)
	apkKept := false
	gzState := gzipAbsent
	if !external {
		apkKept, err = existingAPK(apkPath, got)
		if err != nil {
			return nil, err
		}
		gzState, err = checkGzipCopy(gzPath, got)
		if err != nil {
			return nil, err
		}
	}
	m := Manifest{
		VersionName: o.VersionName, VersionCode: o.VersionCode, URL: targetURL,
		SHA256: hex.EncodeToString(want[:]), Size: size, Notes: o.Notes,
	}
	if unchanged {
		m = *cur
	}

	// Stage the new files under hidden names; the deferred cleanup drops
	// whatever was not moved into place.
	var staged []string
	defer func() {
		for _, s := range staged {
			_ = os.Remove(s)
		}
	}()
	stageCopy := func(r io.Reader, d digest, code, path string) (string, error) {
		s, err := stage(dir, r, d)
		if errors.Is(err, errChanged) {
			return "", fail(code, "%s changed while it was being copied", path)
		}
		if err == nil {
			staged = append(staged, s)
		}
		return s, err
	}
	stageData := func(b []byte) (string, error) {
		s, err := stageBytes(dir, b)
		if err == nil {
			staged = append(staged, s)
		}
		return s, err
	}
	var apkTmp, gzTmp, prevTmp, latestTmp, prevName string
	if !external && !apkKept {
		if apkTmp, err = stageCopy(io.NewSectionReader(src, 0, got.size), got, CodeSHA256Mismatch, o.APK); err != nil {
			return nil, err
		}
	}
	if !external && gzSrc != nil && gzState != gzipMatches {
		if _, err := gzSrc.Seek(0, io.SeekStart); err != nil {
			return nil, fail(CodeIO, "read %s: %v", o.Gzip, err)
		}
		if gzTmp, err = stageCopy(gzSrc, gzDigest, CodeGzipMismatch, o.Gzip); err != nil {
			return nil, err
		}
	}
	if !unchanged {
		if latestTmp, err = stageData(encodeManifest(m)); err != nil {
			return nil, err
		}
		if cur != nil {
			if prevTmp, err = stageData(curRaw); err != nil {
				return nil, err
			}
			base := prevPrefix + o.VersionName
			if prevName, err = freeName(dir, base, base+"-"+strconv.FormatInt(p.r.now().Unix(), 10)); err != nil {
				return nil, err
			}
		}
	}

	// Move everything into place, latest.json last. Until latest.json is
	// switched, a failure removes the files this run added. (A stale gzip
	// copy that was replaced or removed is not brought back.)
	files := []File{}
	var added []string
	undo := func() {
		for _, a := range added {
			_ = os.Remove(a)
		}
	}
	if !external {
		if apkTmp != "" {
			if err := placeNew(apkTmp, apkPath); err != nil {
				return nil, err
			}
			added = append(added, apkPath)
			files = append(files, File{Name: apkName, Status: "placed"})
			p.logf("placed %s", apkName)
		} else {
			files = append(files, File{Name: apkName, Status: "kept"})
		}
		switch {
		case gzTmp != "":
			if err := os.Rename(gzTmp, gzPath); err != nil {
				undo()
				return nil, fail(CodeIO, "move %s into place: %v", gzName, err)
			}
			status := "replaced"
			if gzState == gzipAbsent {
				status = "placed"
				added = append(added, gzPath)
			}
			files = append(files, File{Name: gzName, Status: status})
			p.logf("%s %s", status, gzName)
		case gzState == gzipMatches:
			files = append(files, File{Name: gzName, Status: "kept"})
		case gzState == gzipStale:
			// No --gz: the relay must not serve a copy of some other APK.
			if err := os.Remove(gzPath); err != nil {
				undo()
				return nil, fail(CodeIO, "remove the stale %s: %v", gzName, err)
			}
			files = append(files, File{Name: gzName, Status: "removed"})
			p.logf("removed %s, which was not a copy of this APK", gzName)
		}
	}
	if prevTmp != "" {
		if err := placeNew(prevTmp, filepath.Join(dir, prevName)); err != nil {
			undo()
			return nil, err
		}
		added = append(added, filepath.Join(dir, prevName))
		files = append(files, File{Name: prevName, Status: "saved"})
		p.logf("saved the old manifest as %s", prevName)
	}
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	res := &PublishResult{Unchanged: unchanged, Manifest: m, Files: files, CertSHA256: cert}
	if unchanged {
		return res, nil
	}
	if err := os.Rename(latestTmp, filepath.Join(dir, manifestName)); err != nil {
		undo()
		return nil, fail(CodeIO, "replace latest.json: %v", err)
	}
	res.Files = append(res.Files, File{Name: manifestName, Status: "written"})
	res.Previous = cur.ref()
	p.logf("latest.json now names %s (versionCode %d)", m.URL, m.VersionCode)
	if err := syncDir(dir); err != nil {
		p.warnf("sync %s: %v", dir, err)
	}
	if err := p.appendLog(dir, &m, cert, res.Previous); err != nil {
		p.warnf("latest.json is switched, but %s was not updated: %v", logName, err)
	}
	return res, nil
}

// existingAPK reports whether path already holds the APK with digest d. Any
// other file there is a conflict: a published APK is never overwritten.
func existingAPK(path string, d digest) (bool, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		if _, lerr := os.Lstat(path); lerr == nil {
			return false, fail(CodeFileConflict, "%s exists as a dangling link", path)
		}
		return false, nil
	}
	if err != nil {
		return false, fail(CodeIO, "read %s: %v", path, err)
	}
	defer f.Close()
	if info, err := f.Stat(); err != nil || !info.Mode().IsRegular() {
		return false, fail(CodeFileConflict, "%s exists and is not a regular file", path)
	}
	have, err := hashReader(f)
	if err != nil {
		return false, fail(CodeIO, "read %s: %v", path, err)
	}
	if have != d {
		return false, fail(CodeFileConflict, "%s already exists with other content (%d bytes, SHA-256 %x); a published APK is never overwritten", path, have.size, have.sum)
	}
	return true, nil
}
