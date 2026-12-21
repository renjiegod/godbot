package apprelease

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"sort"
)

// StatusOptions are the inputs of Status.
type StatusOptions struct {
	Dir string
	// Deep also decompresses the gzip copy and compares it with the APK.
	Deep bool
	// Pins, when set, must include the APK's signer.
	Pins [][32]byte
}

// StatusReport describes the release in the App directory.
type StatusReport struct {
	Dir      string      `json:"dir"`
	Manifest *Manifest   `json:"manifest"`
	APK      *APKStatus  `json:"apk,omitempty"`
	Gzip     *GzipStatus `json:"gz,omitempty"`
	// Previous lists the saved manifests, highest versionCode first.
	Previous []SavedStatus `json:"previous"`
	// Releases are the last lines of .releases.jsonl, oldest first.
	Releases []json.RawMessage `json:"releases"`
	// Problems lists every inconsistency; the first one is the error.
	Problems []Problem `json:"problems,omitempty"`
}

// APKStatus is the file latest.json names.
type APKStatus struct {
	// File is the name in the App directory, or the URL when External.
	File string `json:"file"`
	// External is set for an absolute URL: hosted elsewhere, not checked.
	External   bool   `json:"external,omitempty"`
	Exists     bool   `json:"exists"`
	Size       int64  `json:"size,omitempty"`
	SizeOK     bool   `json:"sizeOk"`
	SHA256OK   bool   `json:"sha256Ok"`
	CertSHA256 string `json:"certSha256,omitempty"`
	// Pinned tells whether the signer is pinned; absent without pins.
	Pinned *bool `json:"pinned,omitempty"`
}

// GzipStatus is the APK's gzip copy.
type GzipStatus struct {
	File   string `json:"file"`
	Exists bool   `json:"exists"`
	Size   int64  `json:"size,omitempty"`
	// Served tells whether the relay serves it: gzip, with a trailer that
	// records the APK's length.
	Served bool `json:"served"`
	// Verified tells whether it decompresses to the APK; only with Deep.
	Verified *bool `json:"verified,omitempty"`
}

// SavedStatus is one latest.json.prev-… file.
type SavedStatus struct {
	File        string `json:"file"`
	VersionName string `json:"versionName,omitempty"`
	VersionCode int64  `json:"versionCode,omitempty"`
	Invalid     bool   `json:"invalid,omitempty"`
}

// Problem is one inconsistency found by Status.
type Problem struct {
	Code  string `json:"code"`
	Error string `json:"error"`
}

// logTail is how many .releases.jsonl lines Status reports.
const logTail = 10

// Status checks latest.json against the files it names, without taking the
// lock. The report comes back even when the release is inconsistent; the
// error then carries the first problem's code.
func (r *Releaser) Status(o StatusOptions) (*StatusReport, error) {
	if err := checkDir(o.Dir); err != nil {
		return nil, err
	}
	p := &op{r: r, action: "status"}
	rep := &StatusReport{Dir: o.Dir, Previous: []SavedStatus{}, Releases: []json.RawMessage{}}
	problem := func(code, format string, args ...any) {
		rep.Problems = append(rep.Problems, Problem{Code: code, Error: fmt.Sprintf(format, args...)})
	}
	if cur, _, err := readManifest(filepath.Join(o.Dir, manifestName)); err != nil {
		problem(CodeOf(err), "%v", err)
	} else {
		rep.Manifest = cur
		p.checkFiles(rep, o, problem)
	}

	saved, err := listSaved(o.Dir)
	if err != nil {
		problem(CodeOf(err), "%v", err)
	}
	for _, s := range saved {
		st := SavedStatus{File: s.file, Invalid: s.err != nil}
		if s.m != nil {
			st.VersionName, st.VersionCode = s.m.VersionName, s.m.VersionCode
		}
		rep.Previous = append(rep.Previous, st)
	}
	sort.SliceStable(rep.Previous, func(i, j int) bool {
		a, b := rep.Previous[i], rep.Previous[j]
		if a.Invalid != b.Invalid {
			return b.Invalid
		}
		return a.VersionCode > b.VersionCode
	})
	if rep.Releases, err = tailLog(filepath.Join(o.Dir, logName), logTail); err != nil {
		rep.Releases = []json.RawMessage{}
		problem(CodeIO, "read %s: %v", logName, err)
	}

	if len(rep.Problems) > 0 {
		for _, pr := range rep.Problems {
			p.logf("%s: %s", pr.Code, pr.Error)
		}
		return rep, &Error{Code: rep.Problems[0].Code, Err: errors.New(rep.Problems[0].Error)}
	}
	p.logf("consistent")
	return rep, nil
}

func (p *op) checkFiles(rep *StatusReport, o StatusOptions, problem func(code, format string, args ...any)) {
	cur := rep.Manifest
	name, external, err := localFile(cur.URL)
	if err != nil {
		problem(CodeBadManifest, "latest.json: %v", err)
		return
	}
	if external {
		rep.APK = &APKStatus{File: cur.URL, External: true}
		p.logf("%s is hosted elsewhere; not checking it", cur.URL)
		return
	}
	want, shaOK := parseSHA256(cur.SHA256)
	if !shaOK {
		problem(CodeBadManifest, "latest.json: sha256 is not 64 hex digits")
	}
	st := &APKStatus{File: name}
	rep.APK = st
	f, err := os.Open(filepath.Join(o.Dir, name))
	if errors.Is(err, fs.ErrNotExist) {
		problem(CodeMissingFile, "%s, named by latest.json, does not exist", name)
		return
	}
	if err != nil {
		problem(CodeIO, "read %s: %v", name, err)
		return
	}
	defer f.Close()
	p.logf("hashing %s", name)
	got, err := hashReader(f)
	if err != nil {
		problem(CodeIO, "read %s: %v", name, err)
		return
	}
	st.Exists, st.Size = true, got.size
	st.SizeOK = cur.Size == 0 || cur.Size == got.size
	st.SHA256OK = shaOK && got.sum == want
	if !st.SizeOK {
		problem(CodeSizeMismatch, "%s is %d bytes; latest.json says %d", name, got.size, cur.Size)
	}
	if shaOK && !st.SHA256OK {
		problem(CodeSHA256Mismatch, "%s has SHA-256 %x; latest.json says %s", name, got.sum, cur.SHA256)
	}
	if fps, cert, _, err := signers(f, got.size); err != nil {
		// Damaged or unsigned: either way phones cannot install it.
		problem(CodeNoSignature, "%v", err)
	} else {
		st.CertSHA256 = cert
		if len(o.Pins) > 0 {
			pinned := allPinned(fps, o.Pins)
			st.Pinned = &pinned
			if !pinned {
				problem(CodeCertMismatch, "%s is signed by %s, which is not pinned (pinned: %s)", name, cert, formatFingerprints(o.Pins))
			}
		}
	}

	gzName := name + ".gz"
	gs := &GzipStatus{File: gzName}
	rep.Gzip = gs
	gz, err := os.Open(filepath.Join(o.Dir, gzName))
	if errors.Is(err, fs.ErrNotExist) {
		return
	}
	if err != nil {
		problem(CodeIO, "read %s: %v", gzName, err)
		return
	}
	defer gz.Close()
	gs.Exists = true
	if info, err := gz.Stat(); err == nil {
		gs.Size = info.Size()
	}
	gs.Served = gzipServed(gz, got.size)
	if !gs.Served {
		problem(CodeGzipMismatch, "the relay does not serve %s: it is not gzip, or its trailer does not record the length of %s", gzName, name)
	}
	if o.Deep {
		p.logf("decompressing %s", gzName)
		content, _, err := gunzip(gz)
		verified := err == nil && content == got
		gs.Verified = &verified
		if !verified && gs.Served {
			problem(CodeGzipMismatch, "%s does not decompress to %s", gzName, name)
		}
	}
}

// tailLog returns the last n lines of a JSON-lines file, skipping lines
// that are not JSON. A missing file has no lines.
func tailLog(path string, n int) ([]json.RawMessage, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return []json.RawMessage{}, nil
	}
	if err != nil {
		return nil, err
	}
	defer f.Close()
	info, err := f.Stat()
	if err != nil {
		return nil, err
	}
	const window = 256 << 10 // far more than n lines
	off := max(info.Size()-window, 0)
	buf := make([]byte, info.Size()-off)
	if _, err := io.ReadFull(io.NewSectionReader(f, off, int64(len(buf))), buf); err != nil {
		return nil, err
	}
	if off > 0 {
		// Drop the line the window starts inside.
		_, buf, _ = bytes.Cut(buf, []byte("\n"))
	}
	out := []json.RawMessage{}
	for _, line := range bytes.Split(buf, []byte("\n")) {
		if line = bytes.TrimSpace(line); len(line) > 0 && json.Valid(line) {
			out = append(out, json.RawMessage(line))
		}
	}
	if len(out) > n {
		out = out[len(out)-n:]
	}
	return out, nil
}
