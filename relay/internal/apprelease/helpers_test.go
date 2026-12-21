package apprelease

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/relay/internal/apk"
	"github.com/renjiegod/godbot/relay/internal/apk/apktest"
)

var (
	certA = []byte("release certificate A")
	certB = []byte("some other certificate B")
	pinA  = sha256.Sum256(certA)
	pinB  = sha256.Sum256(certB)
)

// fixture is an App directory, a separate directory for the files to
// publish, and a Releaser with a fixed clock.
type fixture struct {
	t   *testing.T
	dir string
	src string
	r   *Releaser
	log *bytes.Buffer
	now time.Time
}

func newFixture(t *testing.T) *fixture {
	t.Helper()
	root := t.TempDir()
	f := &fixture{t: t, dir: filepath.Join(root, "app"), src: filepath.Join(root, "src"), log: &bytes.Buffer{}, now: time.Unix(1764200000, 0)}
	for _, d := range []string{f.dir, f.src} {
		if err := os.Mkdir(d, 0o755); err != nil {
			t.Fatal(err)
		}
	}
	f.r = &Releaser{Log: f.log, Now: func() time.Time { return f.now }, Host: "test-host"}
	return f
}

// input is an APK to publish, with its gzip copy.
type input struct {
	apk, gz string
	sha     string
	size    int64
	data    []byte
}

// input writes data and its gzip copy to the source directory.
func (f *fixture) input(name string, data []byte) input {
	f.t.Helper()
	in := input{apk: filepath.Join(f.src, name+".apk"), data: data, size: int64(len(data))}
	in.gz = in.apk + ".gz"
	writeFile(f.t, in.apk, data)
	writeFile(f.t, in.gz, gzipped(data))
	sum := sha256.Sum256(data)
	in.sha = hex.EncodeToString(sum[:])
	return in
}

// signed is an input signed with certificate A whose bytes depend on name.
func (f *fixture) signed(name string) input {
	return f.input(name, apktest.Signed(certA, "contents of "+name))
}

func (f *fixture) opts(in input, versionName string, versionCode int64) PublishOptions {
	return PublishOptions{
		Dir: f.dir, APK: in.apk, Gzip: in.gz, VersionName: versionName, VersionCode: versionCode,
		SHA256: in.sha, Size: in.size, Pins: [][32]byte{pinA},
	}
}

// publish publishes or fails the test.
func (f *fixture) publish(o PublishOptions) *PublishResult {
	f.t.Helper()
	res, err := f.r.Publish(o)
	if err != nil {
		f.t.Fatalf("publish %s: %v (%s)", o.VersionName, err, CodeOf(err))
	}
	return res
}

func (f *fixture) path(name string) string { return filepath.Join(f.dir, name) }

func (f *fixture) read(name string) string {
	f.t.Helper()
	b, err := os.ReadFile(f.path(name))
	if err != nil {
		f.t.Fatal(err)
	}
	return string(b)
}

func (f *fixture) write(name string, data []byte) { writeFile(f.t, f.path(name), data) }

// snapshot is every file of the App directory but the lock: name, mode and
// contents.
func (f *fixture) snapshot() map[string]string {
	f.t.Helper()
	entries, err := os.ReadDir(f.dir)
	if err != nil {
		f.t.Fatal(err)
	}
	m := map[string]string{}
	for _, e := range entries {
		if e.Name() == lockName {
			continue
		}
		info, err := e.Info()
		if err != nil {
			f.t.Fatal(err)
		}
		b, _ := os.ReadFile(f.path(e.Name()))
		m[e.Name()] = fmt.Sprintf("%v %x", info.Mode(), sha256.Sum256(b))
	}
	return m
}

func (f *fixture) names() []string {
	var names []string
	for n := range f.snapshot() {
		names = append(names, n)
	}
	sort.Strings(names)
	return names
}

// logLines parses .releases.jsonl.
func (f *fixture) logLines() []map[string]any {
	f.t.Helper()
	b, err := os.ReadFile(f.path(logName))
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		f.t.Fatal(err)
	}
	var out []map[string]any
	for _, line := range strings.Split(strings.TrimSuffix(string(b), "\n"), "\n") {
		var m map[string]any
		if err := json.Unmarshal([]byte(line), &m); err != nil {
			f.t.Fatalf(".releases.jsonl line %q: %v", line, err)
		}
		out = append(out, m)
	}
	return out
}

func writeFile(t *testing.T, path string, data []byte) {
	t.Helper()
	if err := os.WriteFile(path, data, 0o644); err != nil {
		t.Fatal(err)
	}
}

func gzipped(data []byte) []byte {
	var buf bytes.Buffer
	zw, _ := gzip.NewWriterLevel(&buf, gzip.BestCompression)
	_, _ = zw.Write(data)
	_ = zw.Close()
	return buf.Bytes()
}

// wantCode fails unless err carries code.
func wantCode(t *testing.T, err error, code string) {
	t.Helper()
	if err == nil {
		t.Fatalf("no error, want %s", code)
	}
	if got := CodeOf(err); got != code {
		t.Fatalf("code %s (%v), want %s", got, err, code)
	}
}

func fingerprint(cert []byte) string { return apk.FormatFingerprint(sha256.Sum256(cert)) }
