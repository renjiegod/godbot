// Package apprelease checks, publishes and rolls back the Android App release
// that the relay serves from GODBOT_RELAY_APP_DIR: latest.json, the APKs and
// their gzip copies (docs/operations.zh-CN.md, "App 下载").
//
// It runs as a separate one-off process on the relay's machine and never
// talks to the running relay. The relay reads latest.json again on every
// request, so atomically replacing that file is the channel switch; nothing
// is restarted.
//
// Invariants: a publish or rollback holds an exclusive flock on
// <dir>/.app-release.lock; a failed command leaves the directory as it was
// (apart from that lock file); a published APK is never overwritten; the
// manifest that latest.json replaces is kept as latest.json.prev-…; every
// change appends one line to <dir>/.releases.jsonl.
package apprelease

import (
	"bytes"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// Error codes. They are part of the godbot-relay app output contract.
const (
	CodeLocked          = "locked"
	CodeBadInput        = "bad-input"
	CodeSHA256Mismatch  = "sha256-mismatch"
	CodeSizeMismatch    = "size-mismatch"
	CodeGzipMismatch    = "gzip-mismatch"
	CodeCertMismatch    = "cert-mismatch"
	CodeNoSignature     = "no-signature"
	CodeUnpinned        = "unpinned"
	CodeVersionNotNewer = "version-not-newer"
	CodeFileConflict    = "file-conflict"
	CodeNoManifest      = "no-manifest"
	CodeBadManifest     = "bad-manifest"
	CodeMissingFile     = "missing-file"
	CodeNotFound        = "not-found"
	CodeIO              = "io"
)

// Error is a failure with one of the codes above.
type Error struct {
	Code string
	Err  error
}

func (e *Error) Error() string { return e.Err.Error() }
func (e *Error) Unwrap() error { return e.Err }

func fail(code, format string, args ...any) *Error {
	return &Error{Code: code, Err: fmt.Errorf(format, args...)}
}

// CodeOf returns the code of err; errors without one are CodeIO.
func CodeOf(err error) string {
	var e *Error
	if errors.As(err, &e) {
		return e.Code
	}
	return CodeIO
}

// Names in the App directory. The relay does not serve names starting with
// a dot, so the lock and the staged files are never downloadable.
const (
	manifestName = "latest.json"
	prevPrefix   = "latest.json.prev-"
	logName      = ".releases.jsonl"
	lockName     = ".app-release.lock"
	stagePattern = ".app-release-*"
)

// Manifest is latest.json. Publish writes the fields in this order.
type Manifest struct {
	VersionName string `json:"versionName"`
	VersionCode int64  `json:"versionCode"`
	URL         string `json:"url"`
	SHA256      string `json:"sha256"`
	Size        int64  `json:"size"`
	Notes       string `json:"notes,omitempty"`
}

// Ref names a release in results and in .releases.jsonl.
type Ref struct {
	VersionName string `json:"versionName"`
	VersionCode int64  `json:"versionCode"`
	SHA256      string `json:"sha256"`
}

func (m *Manifest) ref() *Ref {
	if m == nil {
		return nil
	}
	return &Ref{VersionName: m.VersionName, VersionCode: m.VersionCode, SHA256: m.SHA256}
}

// File reports what a command did with one file of the App directory:
// placed, kept, replaced, removed, saved or written.
type File struct {
	Name   string `json:"name"`
	Status string `json:"status"`
}

// maxManifestSize bounds what is read as a manifest; real ones are tiny.
const maxManifestSize = 1 << 20

// readManifest reads and parses a manifest file. A missing file is
// CodeNoManifest, an unreadable or invalid one CodeBadManifest.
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

func parseManifest(raw []byte) (*Manifest, error) {
	if b := bytes.TrimSpace(raw); len(b) == 0 || b[0] != '{' {
		return nil, errors.New("not a JSON object")
	}
	var m Manifest
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, err
	}
	if m.VersionCode < 1 {
		return nil, errors.New("versionCode is not a positive integer")
	}
	return &m, nil
}

// encodeManifest renders m as one line of JSON.
func encodeManifest(m Manifest) []byte {
	var buf bytes.Buffer
	enc := json.NewEncoder(&buf)
	enc.SetEscapeHTML(false)
	_ = enc.Encode(m) // a struct of strings and integers always encodes
	return buf.Bytes()
}

// localFile resolves a manifest url to the file the relay serves for it
// from the App directory, as httpapi does: "godbot-x.apk", "./godbot-x.apk"
// and "/download/godbot-x.apk" all name godbot-x.apk. An absolute URL is
// hosted elsewhere: external is true and there is nothing to check here.
func localFile(rawURL string) (name string, external bool, err error) {
	s := strings.TrimSpace(rawURL)
	if s == "" {
		return "", false, errors.New("url is missing")
	}
	u, err := url.Parse(s)
	if err != nil {
		return "", false, fmt.Errorf("url %q: %v", s, err)
	}
	if u.IsAbs() || u.Host != "" {
		return "", true, nil
	}
	switch p := u.Path; {
	case strings.HasPrefix(p, "/download/"):
		name = strings.TrimPrefix(p, "/download/")
	case strings.HasPrefix(p, "/"):
		return "", false, fmt.Errorf("url %q is outside /download/, so the relay does not serve it", s)
	default:
		name = strings.TrimPrefix(p, "./")
	}
	if name == "" || strings.ContainsAny(name, `/\`) || strings.HasPrefix(name, ".") || name == manifestName {
		return "", false, fmt.Errorf("url %q does not name a file the relay serves from the App directory", s)
	}
	return name, false, nil
}

// parseSHA256 decodes 64 hex digits.
func parseSHA256(s string) ([32]byte, bool) {
	var sum [32]byte
	b, err := hex.DecodeString(s)
	if err != nil || len(b) != len(sum) {
		return sum, false
	}
	copy(sum[:], b)
	return sum, true
}

// safeName keeps a versionName read from a manifest usable in a file name.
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

// Releaser runs the commands.
type Releaser struct {
	// Log receives progress for people; nil discards it.
	Log io.Writer
	// Now is the clock; nil means time.Now.
	Now func() time.Time
	// Host is recorded in .releases.jsonl; empty means os.Hostname.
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

// op is one command's progress log and warnings.
type op struct {
	r        *Releaser
	action   string
	warnings []string
}

func (o *op) logf(format string, args ...any) {
	if o.r.Log != nil {
		fmt.Fprintf(o.r.Log, "app %s: %s\n", o.action, fmt.Sprintf(format, args...))
	}
}

// warnf records a problem that did not stop the command, such as a failed
// write after latest.json was already switched.
func (o *op) warnf(format string, args ...any) {
	msg := fmt.Sprintf(format, args...)
	o.warnings = append(o.warnings, msg)
	o.logf("warning: %s", msg)
}

// checkDir requires dir to be an existing directory.
func checkDir(dir string) error {
	if dir == "" {
		return fail(CodeBadInput, "no App directory: pass --dir or set GODBOT_RELAY_APP_DIR (in the environment or the --env-file)")
	}
	info, err := os.Stat(dir)
	switch {
	case errors.Is(err, fs.ErrNotExist):
		return fail(CodeBadInput, "the App directory %s does not exist", dir)
	case err != nil:
		return fail(CodeIO, "the App directory: %v", err)
	case !info.IsDir():
		return fail(CodeBadInput, "%s is not a directory", dir)
	}
	return nil
}

// logRecord is one line of .releases.jsonl.
type logRecord struct {
	Time        string `json:"time"`
	Action      string `json:"action"`
	VersionName string `json:"versionName"`
	VersionCode int64  `json:"versionCode"`
	SHA256      string `json:"sha256"`
	Size        int64  `json:"size"`
	CertSHA256  string `json:"certSha256"`
	Previous    *Ref   `json:"previous"`
	Host        string `json:"host"`
}

// appendLog adds a line to .releases.jsonl. The leading dot keeps it off
// /download/ (the relay serves no file whose name starts with one), and the
// file is created 0600 because it names the machine.
func (o *op) appendLog(dir string, m *Manifest, cert string, previous *Ref) error {
	rec := logRecord{
		Time: o.r.now().UTC().Format(time.RFC3339), Action: o.action,
		VersionName: m.VersionName, VersionCode: m.VersionCode, SHA256: m.SHA256, Size: m.Size,
		CertSHA256: cert, Previous: previous, Host: o.r.host(),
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
