// Package hostrelease checks, publishes and rolls back the signed Go host
// release manifest served by the relay at /host/latest.json.
//
// Like apprelease, it runs as a separate one-off process on the relay's
// machine and never talks to the running relay: the relay reads latest.json on
// every request and computes an ETag over its exact bytes.
//
// Invariants: publish and rollback hold an exclusive flock on
// <dir>/.host-release.lock; a failed command leaves latest.json unchanged;
// every published entry carries an Ed25519-signed SHA256SUMS matching all four
// platform archives; replaced manifests are kept as latest.json.prev-…; every
// change appends one line to <dir>/.host-releases.jsonl.
package hostrelease

import (
	"bufio"
	"bytes"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"net/url"
	"os"
	"path/filepath"
	"reflect"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"
)

const (
	Schema      = "godbot.host-manifest.v1"
	DefaultRepo = "renjiegod/godbot"

	manifestName    = "latest.json"
	prevPrefix      = "latest.json.prev-"
	logName         = ".host-releases.jsonl"
	lockName        = ".host-release.lock"
	stagePattern    = ".host-release-*"
	maxManifestSize = 1 << 20
	maxSmallFile    = 1 << 20
	maxNotes        = 8192
	maxURL          = 2048
)

// RequiredPlatforms are the four platform archives every Go host release carries.
var RequiredPlatforms = []string{"darwin-arm64", "darwin-amd64", "linux-arm64", "linux-amd64"}

// Error codes for the godbot-relay host CLI output contract.
const (
	CodeLocked          = "locked"
	CodeBadInput        = "bad-input"
	CodeBadSignature    = "bad-signature"
	CodeUnpinned        = "unpinned"
	CodeSHA256Mismatch  = "sha256-mismatch"
	CodeMissingAsset    = "missing-asset"
	CodeVersionNotNewer = "version-not-newer"
	CodeFileConflict    = "file-conflict"
	CodeNoManifest      = "no-manifest"
	CodeBadManifest     = "bad-manifest"
	CodeNotFound        = "not-found"
	CodeIO              = "io"
)

// Error is a failure with one of the contract error codes above.
type Error struct {
	Code string
	Err  error
}

func (e *Error) Error() string { return e.Err.Error() }
func (e *Error) Unwrap() error { return e.Err }

func fail(code, format string, args ...any) *Error {
	return &Error{Code: code, Err: fmt.Errorf(format, args...)}
}

// CodeOf returns the error code of err; errors without one map to CodeIO.
func CodeOf(err error) string {
	var e *Error
	if errors.As(err, &e) {
		return e.Code
	}
	return CodeIO
}

var (
	versionPattern = regexp.MustCompile(`^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$`)
	sha256Pattern  = regexp.MustCompile(`^[0-9a-f]{64}$`)
	repoPattern    = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9][A-Za-z0-9._-]*$`)
)

// PlatformAsset describes one platform archive in a host release.
type PlatformAsset struct {
	Name   string `json:"name"`
	URL    string `json:"url"`
	Size   int64  `json:"size"`
	SHA256 string `json:"sha256"`
}

// ReleaseEntry describes one signed Go host release (stable or prerelease).
type ReleaseEntry struct {
	Version    string                   `json:"version"`
	Tag        string                   `json:"tag"`
	Prerelease bool                     `json:"prerelease"`
	Notes      string                   `json:"notes,omitempty"`
	Sums       string                   `json:"sums"`
	Sig        string                   `json:"sig"`
	SumsURL    string                   `json:"sumsUrl"`
	SigURL     string                   `json:"sigUrl"`
	Assets     map[string]PlatformAsset `json:"assets"`
}

// Manifest is the JSON document served at /host/latest.json.
type Manifest struct {
	Schema     string        `json:"schema"`
	Repo       string        `json:"repo"`
	UpdatedAt  string        `json:"updatedAt"`
	Stable     *ReleaseEntry `json:"stable,omitempty"`
	Prerelease *ReleaseEntry `json:"prerelease,omitempty"`
}

// Ref identifies a release version and its SHA256SUMS digest in results and logs.
type Ref struct {
	Version    string `json:"version"`
	Tag        string `json:"tag"`
	Prerelease bool   `json:"prerelease"`
	SumsSHA256 string `json:"sumsSha256"`
}

func (e *ReleaseEntry) ref() *Ref {
	if e == nil {
		return nil
	}
	sum := sha256.Sum256([]byte(e.Sums))
	return &Ref{Version: e.Version, Tag: e.Tag, Prerelease: e.Prerelease, SumsSHA256: hex.EncodeToString(sum[:])}
}

func (e *ReleaseEntry) equal(other *ReleaseEntry) bool {
	if e == nil || other == nil {
		return e == other
	}
	return reflect.DeepEqual(*e, *other)
}

// File reports what a command did with one file in the host manifest directory.
type File struct {
	Name   string `json:"name"`
	Status string `json:"status"`
}

// Releaser runs status, publish and rollback commands.
type Releaser struct {
	Log  io.Writer
	Now  func() time.Time
	Host string
}

func (r *Releaser) now() time.Time {
	if r.Now != nil {
		return r.Now()
	}
	return time.Now()
}

func (r *Releaser) host() string {
	if r.Host != "" {
		return r.Host
	}
	h, _ := os.Hostname()
	return h
}

type op struct {
	r        *Releaser
	action   string
	warnings []string
}

func (o *op) logf(format string, args ...any) {
	if o.r.Log != nil {
		fmt.Fprintf(o.r.Log, "host %s: %s\n", o.action, fmt.Sprintf(format, args...))
	}
}

func (o *op) warnf(format string, args ...any) {
	msg := fmt.Sprintf(format, args...)
	o.warnings = append(o.warnings, msg)
	o.logf("warning: %s", msg)
}

// Newer reports whether semver a is strictly greater than semver b.
func Newer(a, b string) bool {
	pa, pb := versionPattern.FindStringSubmatch(a), versionPattern.FindStringSubmatch(b)
	if pa == nil {
		return false
	}
	if pb == nil {
		return true
	}
	for i := 1; i <= 3; i++ {
		x, _ := strconv.Atoi(pa[i])
		y, _ := strconv.Atoi(pb[i])
		if x != y {
			return x > y
		}
	}
	if pa[4] == pb[4] {
		return false
	}
	if pa[4] == "" {
		return true
	}
	if pb[4] == "" {
		return false
	}
	return comparePre(pa[4], pb[4]) > 0
}

func comparePre(a, b string) int {
	as, bs := strings.Split(a, "."), strings.Split(b, ".")
	for i := 0; i < len(as) && i < len(bs); i++ {
		x, xerr := strconv.Atoi(as[i])
		y, yerr := strconv.Atoi(bs[i])
		switch {
		case xerr == nil && yerr == nil && x != y:
			if x > y {
				return 1
			}
			return -1
		case xerr == nil && yerr != nil:
			return -1
		case xerr != nil && yerr == nil:
			return 1
		case as[i] != bs[i]:
			return strings.Compare(as[i], bs[i])
		}
	}
	return len(as) - len(bs)
}

func checkHTTPSURL(raw, field string) error {
	if len(raw) == 0 || len(raw) > maxURL || strings.TrimSpace(raw) != raw {
		return fail(CodeBadInput, "%s must be an https URL of at most %d characters", field, maxURL)
	}
	u, err := url.Parse(raw)
	if err != nil || !strings.EqualFold(u.Scheme, "https") || u.Host == "" || u.User != nil {
		return fail(CodeBadInput, "%s must be an absolute https URL, got %q", field, raw)
	}
	return nil
}

// ParsePublisherKeys parses comma-separated standard base64 Ed25519 public keys.
func ParsePublisherKeys(list string) ([]ed25519.PublicKey, error) {
	var keys []ed25519.PublicKey
	for _, field := range strings.Split(list, ",") {
		field = strings.TrimSpace(field)
		if field == "" {
			continue
		}
		raw, err := base64.StdEncoding.DecodeString(field)
		if err != nil || len(raw) != ed25519.PublicKeySize {
			return nil, fail(CodeBadInput, "invalid Ed25519 publisher key %q", field)
		}
		keys = append(keys, ed25519.PublicKey(raw))
	}
	return keys, nil
}

// UnionKeys merges key lists, dropping duplicates.
func UnionKeys(lists ...[]ed25519.PublicKey) []ed25519.PublicKey {
	var out []ed25519.PublicKey
	seen := map[[ed25519.PublicKeySize]byte]bool{}
	for _, l := range lists {
		for _, k := range l {
			if len(k) != ed25519.PublicKeySize {
				continue
			}
			var fixed [ed25519.PublicKeySize]byte
			copy(fixed[:], k)
			if !seen[fixed] {
				seen[fixed] = true
				out = append(out, k)
			}
		}
	}
	return out
}

// KeyFingerprints formats the SHA-256 hex fingerprints of Ed25519 public keys.
func KeyFingerprints(keys []ed25519.PublicKey) []string {
	out := make([]string, 0, len(keys))
	for _, k := range keys {
		sum := sha256.Sum256(k)
		out = append(out, hex.EncodeToString(sum[:]))
	}
	return out
}

// VerifyEntry validates every field of entry, verifies its Ed25519 signature over
// Sums against keys, and verifies all four required platform archives match Sums.
// Returns the matching publisher key SHA-256 hex fingerprint (empty if unpinned).
func VerifyEntry(entry ReleaseEntry, keys []ed25519.PublicKey, allowUnpinned bool) (string, error) {
	if !versionPattern.MatchString(entry.Version) {
		return "", fail(CodeBadInput, "version must be semver like 2.0.20, got %q", entry.Version)
	}
	if entry.Tag != "v"+entry.Version {
		return "", fail(CodeBadInput, "tag %q does not match version %q", entry.Tag, entry.Version)
	}
	if entry.Prerelease != strings.Contains(entry.Version, "-") {
		return "", fail(CodeBadInput, "prerelease=%t disagrees with version %q", entry.Prerelease, entry.Version)
	}
	if !utf8.ValidString(entry.Notes) || utf8.RuneCountInString(entry.Notes) > maxNotes {
		return "", fail(CodeBadInput, "notes must be UTF-8 text of at most %d characters", maxNotes)
	}
	if err := checkHTTPSURL(entry.SumsURL, "sumsUrl"); err != nil {
		return "", err
	}
	if err := checkHTTPSURL(entry.SigURL, "sigUrl"); err != nil {
		return "", err
	}
	if strings.TrimSpace(entry.Sums) == "" {
		return "", fail(CodeBadInput, "SHA256SUMS content is empty")
	}
	sigBytes, err := base64.StdEncoding.DecodeString(strings.TrimSpace(entry.Sig))
	if err != nil || len(sigBytes) != ed25519.SignatureSize {
		return "", fail(CodeBadSignature, "SHA256SUMS.sig is not a valid base64 Ed25519 signature")
	}
	var matchedKey string
	if len(keys) == 0 {
		if !allowUnpinned {
			return "", fail(CodeUnpinned, "no publisher key is pinned: pass --publisher-key or set %s (--allow-unpinned skips key pinning)", EnvHostPublisherKey)
		}
	} else {
		for _, k := range keys {
			if ed25519.Verify(k, []byte(entry.Sums), sigBytes) {
				sum := sha256.Sum256(k)
				matchedKey = hex.EncodeToString(sum[:])
				break
			}
		}
		if matchedKey == "" {
			return "", fail(CodeBadSignature, "SHA256SUMS.sig was not signed by any pinned publisher key")
		}
	}
	sums := map[string]string{}
	sc := bufio.NewScanner(strings.NewReader(entry.Sums))
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" {
			continue
		}
		fields := strings.Fields(line)
		if len(fields) != 2 || !sha256Pattern.MatchString(fields[0]) {
			return "", fail(CodeBadInput, "malformed SHA256SUMS line %q", line)
		}
		name := strings.TrimPrefix(fields[1], "*")
		if _, dup := sums[name]; dup {
			return "", fail(CodeBadInput, "duplicate SHA256SUMS entry for %s", name)
		}
		sums[name] = fields[0]
	}
	if len(entry.Assets) == 0 {
		return "", fail(CodeMissingAsset, "entry has no platform assets")
	}
	for _, platform := range RequiredPlatforms {
		asset, ok := entry.Assets[platform]
		if !ok {
			return "", fail(CodeMissingAsset, "entry is missing required platform %s", platform)
		}
		wantName := "godbot-" + entry.Version + "-" + platform + ".tar.gz"
		if asset.Name != wantName {
			return "", fail(CodeBadInput, "platform %s asset name %q must be %q", platform, asset.Name, wantName)
		}
		if asset.Size <= 0 {
			return "", fail(CodeBadInput, "platform %s asset size must be positive, got %d", platform, asset.Size)
		}
		if err := checkHTTPSURL(asset.URL, "assets."+platform+".url"); err != nil {
			return "", err
		}
		digest := strings.ToLower(strings.TrimSpace(asset.SHA256))
		if !sha256Pattern.MatchString(digest) {
			return "", fail(CodeBadInput, "platform %s sha256 must be 64 hex digits, got %q", platform, asset.SHA256)
		}
		wantDigest, listed := sums[asset.Name]
		if !listed {
			return "", fail(CodeMissingAsset, "SHA256SUMS lists no digest for %s", asset.Name)
		}
		if digest != wantDigest {
			return "", fail(CodeSHA256Mismatch, "platform %s sha256 %s disagrees with signed SHA256SUMS %s", platform, digest, wantDigest)
		}
	}
	for platform, asset := range entry.Assets {
		if wantDigest, ok := sums[asset.Name]; !ok || strings.ToLower(asset.SHA256) != wantDigest {
			return "", fail(CodeSHA256Mismatch, "platform %s asset %s does not match signed SHA256SUMS", platform, asset.Name)
		}
	}
	return matchedKey, nil
}

func parseManifest(raw []byte) (*Manifest, error) {
	if b := bytes.TrimSpace(raw); len(b) == 0 || b[0] != '{' {
		return nil, errors.New("not a JSON object")
	}
	var m Manifest
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, err
	}
	if m.Schema != Schema {
		return nil, fmt.Errorf("unsupported schema %q", m.Schema)
	}
	if !repoPattern.MatchString(m.Repo) {
		return nil, fmt.Errorf("invalid repo %q", m.Repo)
	}
	if m.Stable == nil && m.Prerelease == nil {
		return nil, errors.New("manifest has neither stable nor prerelease entry")
	}
	return &m, nil
}

func readManifest(path string) (*Manifest, []byte, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, nil, fail(CodeNoManifest, "%s does not exist", path)
	}
	if err != nil {
		return nil, nil, fail(CodeIO, "read %s: %v", path, err)
	}
	defer f.Close()
	raw, err := io.ReadAll(io.LimitReader(f, maxManifestSize+1))
	if err != nil {
		return nil, nil, fail(CodeIO, "read %s: %v", path, err)
	}
	if len(raw) > maxManifestSize {
		return nil, nil, fail(CodeBadManifest, "%s is larger than %d bytes", path, maxManifestSize)
	}
	m, err := parseManifest(raw)
	if err != nil {
		return nil, nil, fail(CodeBadManifest, "%s: %v", path, err)
	}
	return m, raw, nil
}

func encodeManifest(m Manifest) []byte {
	var buf bytes.Buffer
	enc := json.NewEncoder(&buf)
	enc.SetEscapeHTML(false)
	_ = enc.Encode(m)
	return buf.Bytes()
}

func safeName(s string) string {
	b := []byte(s)
	for i, c := range b {
		if !(c >= '0' && c <= '9' || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c == '.' || c == '-' || c == '_') {
			b[i] = '_'
		}
	}
	if len(b) == 0 {
		return "unknown"
	}
	return string(b)
}

func checkDir(dir string, createIfParentExists bool) error {
	if dir == "" {
		return fail(CodeBadInput, "no host manifest directory: pass --dir or set %s / %s", EnvHostDir, EnvAppDir)
	}
	info, err := os.Stat(dir)
	if errors.Is(err, fs.ErrNotExist) && createIfParentExists {
		parent := filepath.Dir(dir)
		pinfo, perr := os.Stat(parent)
		if perr == nil && pinfo.IsDir() {
			if merr := os.Mkdir(dir, 0o755); merr != nil {
				return fail(CodeIO, "create host manifest directory %s: %v", dir, merr)
			}
			return nil
		}
	}
	switch {
	case errors.Is(err, fs.ErrNotExist):
		return fail(CodeBadInput, "the host manifest directory %s does not exist", dir)
	case err != nil:
		return fail(CodeIO, "the host manifest directory: %v", err)
	case !info.IsDir():
		return fail(CodeBadInput, "%s is not a directory", dir)
	}
	return nil
}

func stageBytes(dir string, b []byte) (string, error) {
	f, err := os.CreateTemp(dir, stagePattern)
	if err != nil {
		return "", fail(CodeIO, "stage a file in %s: %v", dir, err)
	}
	_, err = f.Write(b)
	if err == nil {
		err = f.Sync()
	}
	if err == nil {
		err = f.Chmod(0o644)
	}
	if cerr := f.Close(); err == nil {
		err = cerr
	}
	if err != nil {
		_ = os.Remove(f.Name())
		return "", fail(CodeIO, "write %s: %v", f.Name(), err)
	}
	return f.Name(), nil
}

func placeNew(tmp, target string) error {
	err := os.Link(tmp, target)
	if err == nil {
		_ = os.Remove(tmp)
		return nil
	}
	if errors.Is(err, fs.ErrExist) {
		return fail(CodeFileConflict, "%s already exists", target)
	}
	if _, serr := os.Lstat(target); serr == nil {
		return fail(CodeFileConflict, "%s already exists", target)
	}
	if err := os.Rename(tmp, target); err != nil {
		return fail(CodeIO, "move %s into place: %v", filepath.Base(target), err)
	}
	return nil
}

func syncDir(dir string) error {
	d, err := os.Open(dir)
	if err != nil {
		return err
	}
	defer d.Close()
	return d.Sync()
}

func freeName(dir string, candidates ...string) (string, error) {
	last := candidates[len(candidates)-1]
	for i := 2; i < 100; i++ {
		candidates = append(candidates, fmt.Sprintf("%s-%d", last, i))
	}
	for _, name := range candidates {
		_, err := os.Lstat(filepath.Join(dir, name))
		if errors.Is(err, fs.ErrNotExist) {
			return name, nil
		}
		if err != nil {
			return "", fail(CodeIO, "check %s: %v", name, err)
		}
	}
	return "", fail(CodeIO, "no free file name like %s", last)
}

type logRecord struct {
	Time            string `json:"time"`
	Action          string `json:"action"`
	Repo            string `json:"repo"`
	Stable          *Ref   `json:"stable,omitempty"`
	Prerelease      *Ref   `json:"prerelease,omitempty"`
	PublisherSHA256 string `json:"publisherSha256,omitempty"`
	PreviousStable  *Ref   `json:"previousStable,omitempty"`
	PreviousPre     *Ref   `json:"previousPrerelease,omitempty"`
	Host            string `json:"host"`
}

func (o *op) appendLog(dir string, m *Manifest, publisherSHA256 string, prev *Manifest) error {
	rec := logRecord{
		Time:            o.r.now().UTC().Format(time.RFC3339),
		Action:          o.action,
		Repo:            m.Repo,
		Stable:          m.Stable.ref(),
		Prerelease:      m.Prerelease.ref(),
		PublisherSHA256: publisherSHA256,
		Host:            o.r.host(),
	}
	if prev != nil {
		rec.PreviousStable = prev.Stable.ref()
		rec.PreviousPre = prev.Prerelease.ref()
	}
	var line bytes.Buffer
	enc := json.NewEncoder(&line)
	enc.SetEscapeHTML(false)
	if err := enc.Encode(rec); err != nil {
		return err
	}
	f, err := os.OpenFile(filepath.Join(dir, logName), os.O_WRONLY|os.O_APPEND|os.O_CREATE, 0o600)
	if err != nil {
		return err
	}
	_, err = f.Write(line.Bytes())
	if err == nil {
		err = f.Sync()
	}
	if cerr := f.Close(); err == nil {
		err = cerr
	}
	return err
}
