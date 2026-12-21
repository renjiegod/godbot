package apprelease

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"reflect"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/apk/apktest"
)

func TestStatusConsistent(t *testing.T) {
	f := newFixture(t)
	v1, v2 := f.signed("v1"), f.signed("v2")
	f.publish(f.opts(v1, "0.1.1", 101))
	f.publish(f.opts(v2, "0.1.2", 102))

	rep, err := f.r.Status(StatusOptions{Dir: f.dir, Deep: true, Pins: [][32]byte{pinA}})
	if err != nil {
		t.Fatalf("%v: %+v", err, rep.Problems)
	}
	pinned, verified := true, true
	wantAPK := &APKStatus{File: "godbot-0.1.2.apk", Exists: true, Size: v2.size, SizeOK: true, SHA256OK: true, CertSHA256: fingerprint(certA), Pinned: &pinned}
	wantGz := &GzipStatus{File: "godbot-0.1.2.apk.gz", Exists: true, Size: int64(len(gzipped(v2.data))), Served: true, Verified: &verified}
	if rep.Manifest.VersionCode != 102 || !reflect.DeepEqual(rep.APK, wantAPK) || !reflect.DeepEqual(rep.Gzip, wantGz) || len(rep.Problems) != 0 {
		t.Fatalf("report %+v %+v %+v", rep, rep.APK, rep.Gzip)
	}
	if !reflect.DeepEqual(rep.Previous, []SavedStatus{{File: "latest.json.prev-0.1.2", VersionName: "0.1.1", VersionCode: 101}}) || len(rep.Releases) != 2 {
		t.Fatalf("previous %+v, %d releases", rep.Previous, len(rep.Releases))
	}

	// Without pins there is no verdict on the signer; without Deep none on
	// the gzip body.
	rep, err = f.r.Status(StatusOptions{Dir: f.dir})
	if err != nil || rep.APK.Pinned != nil || rep.Gzip.Verified != nil || rep.APK.CertSHA256 != fingerprint(certA) {
		t.Fatalf("%v %+v %+v", err, rep.APK, rep.Gzip)
	}
	// Status does not take the lock or write anything.
	before := f.snapshot()
	if _, err := f.r.Status(StatusOptions{Dir: f.dir, Deep: true}); err != nil || !reflect.DeepEqual(before, f.snapshot()) {
		t.Fatal(err)
	}
}

func TestStatusProblems(t *testing.T) {
	tests := []struct {
		name  string
		deep  bool
		pins  [][32]byte
		edit  func(f *fixture, in input)
		codes []string
	}{
		{"no manifest", false, nil, func(f *fixture, in input) { _ = os.Remove(f.path("latest.json")) }, []string{CodeNoManifest}},
		{"invalid manifest", false, nil, func(f *fixture, in input) { f.write("latest.json", []byte("[1]")) }, []string{CodeBadManifest}},
		{"url outside /download/", false, nil, func(f *fixture, in input) {
			f.write("latest.json", []byte(`{"versionCode":101,"url":"/elsewhere/godbot-0.1.1.apk","sha256":"`+in.sha+`"}`))
		}, []string{CodeBadManifest}},
		{"sha256 missing", false, nil, func(f *fixture, in input) {
			f.write("latest.json", []byte(`{"versionCode":101,"url":"godbot-0.1.1.apk"}`))
		}, []string{CodeBadManifest}},
		{"APK missing", false, nil, func(f *fixture, in input) { _ = os.Remove(f.path("godbot-0.1.1.apk")) }, []string{CodeMissingFile}},
		{"APK changed", false, nil, func(f *fixture, in input) {
			b := bytes.Clone(in.data)
			b[0] ^= 1
			f.write("godbot-0.1.1.apk", b)
		}, []string{CodeSHA256Mismatch}},
		{"APK of another size", false, nil, func(f *fixture, in input) {
			// The extra byte also hides the ZIP end record from the parser.
			f.write("godbot-0.1.1.apk", append(bytes.Clone(in.data), 0))
		}, []string{CodeSizeMismatch, CodeSHA256Mismatch, CodeNoSignature, CodeGzipMismatch}},
		{"APK unsigned", false, nil, func(f *fixture, in input) {
			un := apktest.Unsigned("u")
			sum := sha256.Sum256(un)
			f.write("godbot-0.1.1.apk", un)
			f.write("godbot-0.1.1.apk.gz", gzipped(un))
			f.write("latest.json", []byte(`{"versionCode":101,"url":"godbot-0.1.1.apk","sha256":"`+hex.EncodeToString(sum[:])+`"}`))
		}, []string{CodeNoSignature}},
		{"signer not pinned", false, [][32]byte{pinB}, func(f *fixture, in input) {}, []string{CodeCertMismatch}},
		{"gzip copy not served", false, nil, func(f *fixture, in input) {
			f.write("godbot-0.1.1.apk.gz", gzipped(in.data)[:40])
		}, []string{CodeGzipMismatch}},
		{"gzip body damaged, deep", true, nil, func(f *fixture, in input) {
			gz := gzipped(in.data)
			gz[len(gz)/2] ^= 0xff
			f.write("godbot-0.1.1.apk.gz", gz)
		}, []string{CodeGzipMismatch}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			f := newFixture(t)
			in := f.signed("v1")
			f.publish(f.opts(in, "0.1.1", 101))
			tt.edit(f, in)
			rep, err := f.r.Status(StatusOptions{Dir: f.dir, Deep: tt.deep, Pins: tt.pins})
			wantCode(t, err, tt.codes[0])
			if rep == nil {
				t.Fatal("no report with the problem")
			}
			var codes []string
			for _, p := range rep.Problems {
				codes = append(codes, p.Code)
			}
			if !reflect.DeepEqual(codes, tt.codes) {
				t.Fatalf("problems %+v", rep.Problems)
			}
		})
	}
}

func TestStatusDeepCatchesWhatTheTrailerMisses(t *testing.T) {
	f := newFixture(t)
	in := f.signed("v1")
	f.publish(f.opts(in, "0.1.1", 101))
	gz := gzipped(in.data)
	gz[len(gz)/2] ^= 0xff
	f.write("godbot-0.1.1.apk.gz", gz)
	if rep, err := f.r.Status(StatusOptions{Dir: f.dir}); err != nil || !rep.Gzip.Served {
		t.Fatalf("shallow: %v %+v", err, rep.Gzip)
	}
	rep, err := f.r.Status(StatusOptions{Dir: f.dir, Deep: true})
	wantCode(t, err, CodeGzipMismatch)
	if !rep.Gzip.Served || rep.Gzip.Verified == nil || *rep.Gzip.Verified {
		t.Fatalf("deep: %+v", rep.Gzip)
	}
}

func TestStatusURLForms(t *testing.T) {
	f := newFixture(t)
	in := f.signed("v1")
	f.publish(f.opts(in, "0.1.1", 101))
	for _, url := range []string{"godbot-0.1.1.apk", "./godbot-0.1.1.apk", "/download/godbot-0.1.1.apk", "/download/godbot-0.1.1.apk?v=1"} {
		f.write("latest.json", []byte(`{"versionName":"0.1.1","versionCode":101,"url":"`+url+`","sha256":"`+in.sha+`","size":`+fmt.Sprint(in.size)+`}`))
		rep, err := f.r.Status(StatusOptions{Dir: f.dir, Deep: true})
		if err != nil || rep.APK.File != "godbot-0.1.1.apk" || !rep.APK.SHA256OK || !*rep.Gzip.Verified {
			t.Errorf("url %q: %v %+v", url, err, rep.APK)
		}
	}
	f.write("latest.json", []byte(`{"versionName":"0.1.1","versionCode":101,"url":"https://cdn.example/godbot.apk"}`))
	rep, err := f.r.Status(StatusOptions{Dir: f.dir})
	if err != nil || !reflect.DeepEqual(rep.APK, &APKStatus{File: "https://cdn.example/godbot.apk", External: true}) || rep.Gzip != nil {
		t.Fatalf("external: %v %+v", err, rep.APK)
	}
}

func TestStatusListsSavedManifestsAndTheLogTail(t *testing.T) {
	f := newFixture(t)
	for i := 1; i <= 12; i++ {
		name := fmt.Sprintf("0.1.%d", i)
		f.publish(f.opts(f.signed(name), name, int64(100+i)))
	}
	f.write("latest.json.prev-junk", []byte("junk"))
	rep, err := f.r.Status(StatusOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	if len(rep.Previous) != 12 || rep.Previous[0].VersionCode != 111 || rep.Previous[10].VersionCode != 101 ||
		rep.Previous[11] != (SavedStatus{File: "latest.json.prev-junk", Invalid: true}) {
		t.Fatalf("previous %+v", rep.Previous)
	}
	if len(rep.Releases) != 10 {
		t.Fatalf("%d releases", len(rep.Releases))
	}
	var first, last map[string]any
	_ = json.Unmarshal(rep.Releases[0], &first)
	_ = json.Unmarshal(rep.Releases[9], &last)
	if first["versionName"] != "0.1.3" || last["versionName"] != "0.1.12" {
		t.Fatalf("tail from %v to %v", first["versionName"], last["versionName"])
	}
}

func TestTailLog(t *testing.T) {
	dir := t.TempDir()
	path := dir + "/log.jsonl"
	if lines, err := tailLog(path, 3); err != nil || len(lines) != 0 {
		t.Fatalf("missing file: %v %v", lines, err)
	}
	// A long log: only the window at the end is read, and the line it
	// starts inside is dropped.
	var b strings.Builder
	for i := 0; i < 5000; i++ {
		fmt.Fprintf(&b, "{\"n\":%d,\"pad\":%q}\n", i, strings.Repeat("x", 100))
	}
	b.WriteString("not json\n\n")
	writeFile(t, path, []byte(b.String()))
	lines, err := tailLog(path, 3)
	if err != nil || len(lines) != 3 || !strings.HasPrefix(string(lines[2]), `{"n":4999,`) || !strings.HasPrefix(string(lines[0]), `{"n":4997,`) {
		t.Fatalf("%d lines %v", len(lines), err)
	}
}

func TestLocalFile(t *testing.T) {
	tests := []struct {
		url, name string
		external  bool
		ok        bool
	}{
		{"godbot-0.1.1.apk", "godbot-0.1.1.apk", false, true},
		{"./godbot-0.1.1.apk", "godbot-0.1.1.apk", false, true},
		{"/download/godbot-0.1.1.apk", "godbot-0.1.1.apk", false, true},
		{" /download/godbot%2D0.1.1.apk ", "godbot-0.1.1.apk", false, true},
		{"https://cdn.example/godbot.apk", "", true, true},
		{"//cdn.example/godbot.apk", "", true, true},
		{"", "", false, false},
		{"/godbot-0.1.1.apk", "", false, false},
		{"/download/", "", false, false},
		{"/download/sub/x.apk", "", false, false},
		{"/download/.hidden", "", false, false},
		{"/download/latest.json", "", false, false},
		{"../x.apk", "", false, false},
		{"%2e%2e", "", false, false},
		{"download/x.apk", "", false, false},
		{"http://[::1", "", false, false},
	}
	for _, tt := range tests {
		name, external, err := localFile(tt.url)
		if name != tt.name || external != tt.external || (err == nil) != tt.ok {
			t.Errorf("localFile(%q) = %q, %v, %v", tt.url, name, external, err)
		}
	}
}
