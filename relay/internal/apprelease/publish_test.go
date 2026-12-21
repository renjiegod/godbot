package apprelease

import (
	"bytes"
	"compress/gzip"
	"encoding/binary"
	"io"
	"os"
	"reflect"
	"strconv"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/apk/apktest"
)

func TestPublishFirstRelease(t *testing.T) {
	f := newFixture(t)
	in := f.signed("v1")
	res := f.publish(f.opts(in, "0.1.1", 101))

	wantFiles := []File{{"godbot-0.1.1.apk", "placed"}, {"godbot-0.1.1.apk.gz", "placed"}, {"latest.json", "written"}}
	if res.Unchanged || res.Previous != nil || !reflect.DeepEqual(res.Files, wantFiles) || res.CertSHA256 != fingerprint(certA) || len(res.Warnings) != 0 {
		t.Fatalf("result %+v", res)
	}
	want := `{"versionName":"0.1.1","versionCode":101,"url":"/download/godbot-0.1.1.apk","sha256":"` + in.sha + `","size":` + strconv.FormatInt(in.size, 10) + "}\n"
	if got := f.read("latest.json"); got != want {
		t.Fatalf("latest.json\n got %s\nwant %s", got, want)
	}
	if res.Manifest.URL != "/download/godbot-0.1.1.apk" || res.Manifest.SHA256 != in.sha || res.Manifest.Size != in.size {
		t.Fatalf("manifest %+v", res.Manifest)
	}
	if f.read("godbot-0.1.1.apk") != string(in.data) {
		t.Fatal("APK contents differ")
	}
	zr, err := gzip.NewReader(strings.NewReader(f.read("godbot-0.1.1.apk.gz")))
	if err != nil {
		t.Fatal(err)
	}
	if b, _ := io.ReadAll(zr); !bytes.Equal(b, in.data) {
		t.Fatal("gzip copy does not decompress to the APK")
	}
	for name, mode := range map[string]os.FileMode{"godbot-0.1.1.apk": 0o644, "godbot-0.1.1.apk.gz": 0o644, "latest.json": 0o644, ".releases.jsonl": 0o600, lockName: 0o600} {
		if info, err := os.Stat(f.path(name)); err != nil || info.Mode().Perm() != mode {
			t.Errorf("%s: %v %v, want mode %v", name, info.Mode(), err, mode)
		}
	}
	if names := f.names(); !reflect.DeepEqual(names, []string{".releases.jsonl", "godbot-0.1.1.apk", "godbot-0.1.1.apk.gz", "latest.json"}) {
		t.Fatalf("files left: %v", names)
	}
	lines := f.logLines()
	if len(lines) != 1 {
		t.Fatalf("log %v", lines)
	}
	wantLine := map[string]any{
		"time": "2025-11-26T23:33:20Z", "action": "publish", "versionName": "0.1.1", "versionCode": 101.0,
		"sha256": in.sha, "size": float64(in.size), "certSha256": fingerprint(certA), "previous": nil, "host": "test-host",
	}
	if !reflect.DeepEqual(lines[0], wantLine) {
		t.Fatalf("log line\n got %v\nwant %v", lines[0], wantLine)
	}
}

func TestPublishNewerRelease(t *testing.T) {
	f := newFixture(t)
	v1, v2 := f.signed("v1"), f.signed("v2")
	f.publish(f.opts(v1, "0.1.1", 101))
	old := f.read("latest.json")

	o := f.opts(v2, "0.1.2-rc.1", 102)
	o.Notes = "Fixes <the> \"bug\" & more\n第二行"
	res := f.publish(o)
	if res.Previous == nil || *res.Previous != (Ref{VersionName: "0.1.1", VersionCode: 101, SHA256: v1.sha}) {
		t.Fatalf("previous %+v", res.Previous)
	}
	wantFiles := []File{{"godbot-0.1.2-rc.1.apk", "placed"}, {"godbot-0.1.2-rc.1.apk.gz", "placed"}, {"latest.json.prev-0.1.2-rc.1", "saved"}, {"latest.json", "written"}}
	if !reflect.DeepEqual(res.Files, wantFiles) {
		t.Fatalf("files %+v", res.Files)
	}
	if f.read("latest.json.prev-0.1.2-rc.1") != old {
		t.Fatal("the old manifest was not kept byte for byte")
	}
	if got := f.read("latest.json"); !strings.Contains(got, `"notes":"Fixes <the> \"bug\" & more\n第二行"}`) {
		t.Fatalf("notes: %s", got)
	}
	if f.read("godbot-0.1.1.apk") != string(v1.data) {
		t.Fatal("the old APK changed")
	}
	lines := f.logLines()
	if len(lines) != 2 || !reflect.DeepEqual(lines[1]["previous"], map[string]any{"versionName": "0.1.1", "versionCode": 101.0, "sha256": v1.sha}) {
		t.Fatalf("log %v", lines)
	}
}

func TestPublishSameReleaseAgain(t *testing.T) {
	f := newFixture(t)
	in := f.signed("v1")
	o := f.opts(in, "0.1.1", 101)
	o.Gzip = ""
	f.publish(o)
	before := f.read("latest.json")

	// Again, this time with the gzip copy: only the copy is added.
	res := f.publish(f.opts(in, "0.1.1", 101))
	want := []File{{"godbot-0.1.1.apk", "kept"}, {"godbot-0.1.1.apk.gz", "placed"}}
	if !res.Unchanged || res.Previous != nil || !reflect.DeepEqual(res.Files, want) || res.Manifest.VersionCode != 101 {
		t.Fatalf("result %+v", res)
	}
	// Once more after the APK went missing.
	if err := os.Remove(f.path("godbot-0.1.1.apk")); err != nil {
		t.Fatal(err)
	}
	res = f.publish(f.opts(in, "0.1.1", 101))
	want = []File{{"godbot-0.1.1.apk", "placed"}, {"godbot-0.1.1.apk.gz", "kept"}}
	if !res.Unchanged || !reflect.DeepEqual(res.Files, want) {
		t.Fatalf("result %+v", res)
	}
	if f.read("latest.json") != before || len(f.logLines()) != 1 {
		t.Fatal("an unchanged publish rewrote latest.json or logged")
	}
	if names := f.names(); !reflect.DeepEqual(names, []string{".releases.jsonl", "godbot-0.1.1.apk", "godbot-0.1.1.apk.gz", "latest.json"}) {
		t.Fatalf("files: %v", names)
	}
}

func TestPublishPreviousManifestNameTaken(t *testing.T) {
	f := newFixture(t)
	f.publish(f.opts(f.signed("v1"), "0.1.1", 101))
	f.write("latest.json.prev-0.1.2", []byte(`{"versionCode":1}`))
	res := f.publish(f.opts(f.signed("v2"), "0.1.2", 102))
	if res.Files[2] != (File{"latest.json.prev-0.1.2-1764200000", "saved"}) {
		t.Fatalf("files %+v", res.Files)
	}
	if f.read("latest.json.prev-0.1.2") != `{"versionCode":1}` {
		t.Fatal("an existing saved manifest was overwritten")
	}
}

func TestPublishGzipCopies(t *testing.T) {
	f := newFixture(t)
	in, other := f.signed("v1"), f.signed("other")
	gz := "godbot-0.1.1.apk.gz"

	// A stale copy is replaced by the one given.
	f.write(gz, gzipped(other.data))
	res := f.publish(f.opts(in, "0.1.1", 101))
	if res.Files[1] != (File{gz, "replaced"}) || f.read(gz) != string(gzipped(in.data)) {
		t.Fatalf("files %+v", res.Files)
	}

	// Without --gz a matching copy stays and a stale one goes.
	o := f.opts(in, "0.1.1", 101)
	o.Gzip = ""
	if res := f.publish(o); res.Files[1] != (File{gz, "kept"}) {
		t.Fatalf("files %+v", res.Files)
	}
	f.write(gz, gzipped(other.data))
	if res := f.publish(o); res.Files[1] != (File{gz, "removed"}) {
		t.Fatalf("files %+v", res.Files)
	}
	if _, err := os.Stat(f.path(gz)); !os.IsNotExist(err) {
		t.Fatal("stale copy still there")
	}
}

func TestPublishKeepsAnIdenticalAPK(t *testing.T) {
	f := newFixture(t)
	in := f.signed("v1")
	f.write("godbot-0.1.1.apk", in.data)
	res := f.publish(f.opts(in, "0.1.1", 101))
	if res.Unchanged || res.Files[0] != (File{"godbot-0.1.1.apk", "kept"}) || res.Files[2] != (File{"latest.json", "written"}) {
		t.Fatalf("result %+v", res)
	}
}

func TestPublishAllowUnpinned(t *testing.T) {
	f := newFixture(t)
	in := f.input("v1", apktest.Signed(certB, "v1"))
	o := f.opts(in, "0.1.1", 101)
	o.Pins = nil
	_, err := f.r.Publish(o)
	wantCode(t, err, CodeUnpinned)
	if len(f.names()) != 0 {
		t.Fatalf("files: %v", f.names())
	}

	o.AllowUnpinned = true
	res := f.publish(o)
	if res.CertSHA256 != fingerprint(certB) || len(res.Warnings) != 1 || !strings.Contains(res.Warnings[0], "not checked") {
		t.Fatalf("result %+v", res)
	}
	// Pins win over --allow-unpinned.
	o = f.opts(f.input("v2", apktest.Signed(certB, "v2")), "0.1.2", 102)
	o.AllowUnpinned = true
	_, err = f.r.Publish(o)
	wantCode(t, err, CodeCertMismatch)
}

func TestPublishRefusals(t *testing.T) {
	type setup struct {
		f      *fixture
		v1, v2 input
	}
	corruptMiddle := func(b []byte) []byte {
		b = bytes.Clone(b)
		b[len(b)/2] ^= 0xff
		return b
	}
	tests := []struct {
		name string
		code string
		edit func(s setup, o *PublishOptions)
	}{
		{"older versionCode", CodeVersionNotNewer, func(s setup, o *PublishOptions) { o.VersionName, o.VersionCode = "0.1.0", 100 }},
		{"same versionCode, other APK", CodeVersionNotNewer, func(s setup, o *PublishOptions) { o.VersionCode = 101 }},
		{"same APK, other versionName", CodeVersionNotNewer, func(s setup, o *PublishOptions) {
			*o = s.f.opts(s.v1, "0.1.9", 101)
		}},
		{"sha256 mismatch", CodeSHA256Mismatch, func(s setup, o *PublishOptions) { o.SHA256 = s.v1.sha }},
		{"size mismatch", CodeSizeMismatch, func(s setup, o *PublishOptions) { o.Size++ }},
		{"gzip of another APK", CodeGzipMismatch, func(s setup, o *PublishOptions) { o.Gzip = s.v1.gz }},
		{"gzip that is not gzip", CodeGzipMismatch, func(s setup, o *PublishOptions) { o.Gzip = o.APK }},
		{"truncated gzip", CodeGzipMismatch, func(s setup, o *PublishOptions) {
			writeFile(s.f.t, o.Gzip, gzipped(s.v2.data)[:100])
		}},
		{"gzip with a damaged body", CodeGzipMismatch, func(s setup, o *PublishOptions) {
			writeFile(s.f.t, o.Gzip, corruptMiddle(gzipped(s.v2.data)))
		}},
		{"signed by another certificate", CodeCertMismatch, func(s setup, o *PublishOptions) {
			*o = s.f.opts(s.f.input("b", apktest.Signed(certB, "b")), "0.1.2", 102)
		}},
		{"unsigned", CodeNoSignature, func(s setup, o *PublishOptions) {
			*o = s.f.opts(s.f.input("u", apktest.Unsigned("u")), "0.1.2", 102)
		}},
		{"damaged signing block", CodeBadInput, func(s setup, o *PublishOptions) {
			b := apktest.Signed(certA, "d")
			i := bytes.Index(b, []byte("APK Sig Block 42"))
			binary.LittleEndian.PutUint64(b[i-8:], 1<<20)
			*o = s.f.opts(s.f.input("d", b), "0.1.2", 102)
		}},
		{"not an APK", CodeBadInput, func(s setup, o *PublishOptions) {
			*o = s.f.opts(s.f.input("x", []byte("plain text, not a ZIP archive")), "0.1.2", 102)
		}},
		{"unpinned", CodeUnpinned, func(s setup, o *PublishOptions) { o.Pins = nil }},
		{"published APK with other content", CodeFileConflict, func(s setup, o *PublishOptions) {
			s.f.write("godbot-0.1.2.apk", []byte("an older build of 0.1.2"))
		}},
		{"published APK is a directory", CodeFileConflict, func(s setup, o *PublishOptions) {
			if err := os.Mkdir(s.f.path("godbot-0.1.2.apk"), 0o755); err != nil {
				s.f.t.Fatal(err)
			}
		}},
		{"missing APK", CodeBadInput, func(s setup, o *PublishOptions) { o.APK += ".missing" }},
		{"missing gzip copy", CodeBadInput, func(s setup, o *PublishOptions) { o.Gzip += ".missing" }},
		{"invalid latest.json", CodeBadManifest, func(s setup, o *PublishOptions) { s.f.write("latest.json", []byte("not json")) }},
		{"latest.json without versionCode", CodeBadManifest, func(s setup, o *PublishOptions) {
			s.f.write("latest.json", []byte(`{"versionName":"0.1.1"}`))
		}},
		{"no App directory", CodeBadInput, func(s setup, o *PublishOptions) { o.Dir = "" }},
		{"App directory missing", CodeBadInput, func(s setup, o *PublishOptions) { o.Dir += "-missing" }},
		{"App directory is a file", CodeBadInput, func(s setup, o *PublishOptions) { o.Dir = s.v1.apk }},
		{"bad versionName", CodeBadInput, func(s setup, o *PublishOptions) { o.VersionName = "0.1" }},
		{"versionName with a path", CodeBadInput, func(s setup, o *PublishOptions) { o.VersionName = "0.1.2-../../x" }},
		{"versionCode too large", CodeBadInput, func(s setup, o *PublishOptions) { o.VersionCode = 2100000001 }},
		{"sha256 not hex", CodeBadInput, func(s setup, o *PublishOptions) { o.SHA256 = strings.Repeat("g", 64) }},
		{"notes too long", CodeBadInput, func(s setup, o *PublishOptions) { o.Notes = strings.Repeat("长", 2001) }},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			f := newFixture(t)
			s := setup{f: f, v1: f.signed("v1"), v2: f.signed("v2")}
			f.publish(f.opts(s.v1, "0.1.1", 101))
			o := f.opts(s.v2, "0.1.2", 102)
			tt.edit(s, &o)
			before := f.snapshot()
			res, err := f.r.Publish(o)
			wantCode(t, err, tt.code)
			if res != nil {
				t.Fatalf("result with an error: %+v", res)
			}
			if after := f.snapshot(); !reflect.DeepEqual(before, after) {
				t.Fatalf("the App directory changed\nbefore %v\nafter  %v", before, after)
			}
		})
	}
}

func TestPublishNotesLimitCountsCharacters(t *testing.T) {
	f := newFixture(t)
	o := f.opts(f.signed("v1"), "0.1.1", 101)
	o.Notes = strings.Repeat("长", 2000)
	f.publish(o)
}

func TestEncodeManifest(t *testing.T) {
	m := Manifest{VersionName: "1.2.3", VersionCode: 7, URL: "/download/godbot-1.2.3.apk", SHA256: "ab", Size: 9}
	if got := string(encodeManifest(m)); got != `{"versionName":"1.2.3","versionCode":7,"url":"/download/godbot-1.2.3.apk","sha256":"ab","size":9}`+"\n" {
		t.Fatal(got)
	}
	m.Notes = "<b>&"
	if got := string(encodeManifest(m)); !strings.HasSuffix(got, `,"size":9,"notes":"<b>&"}`+"\n") {
		t.Fatal(got)
	}
}

func TestPublishExternalURL(t *testing.T) {
	f := newFixture(t)
	sha1 := strings.Repeat("a", 64)
	url1 := "https://github.com/renjiegod/godbot-app/releases/download/v0.1.1/godbot-0.1.1.apk"

	// First release hosted on GitHub: no local APK or pins required.
	res := f.publish(PublishOptions{
		Dir: f.dir, URL: url1, VersionName: "0.1.1", VersionCode: 101,
		SHA256: sha1, Size: 12345, Notes: "GitHub release",
	})
	if res.Unchanged || res.Previous != nil || res.CertSHA256 != "" || !reflect.DeepEqual(res.Files, []File{{"latest.json", "written"}}) {
		t.Fatalf("result %+v", res)
	}
	if res.Manifest.URL != url1 || res.Manifest.Size != 12345 || res.Manifest.SHA256 != sha1 {
		t.Fatalf("manifest %+v", res.Manifest)
	}
	if names := f.names(); !reflect.DeepEqual(names, []string{".releases.jsonl", "latest.json"}) {
		t.Fatalf("files: %v", names)
	}

	// Repeating the same external release is unchanged and does not rewrite latest.json.
	before := f.read("latest.json")
	res = f.publish(PublishOptions{
		Dir: f.dir, URL: url1, VersionName: "0.1.1", VersionCode: 101,
		SHA256: sha1, Size: 12345, Notes: "GitHub release",
	})
	if !res.Unchanged || res.Previous != nil || len(res.Files) != 0 || f.read("latest.json") != before || len(f.logLines()) != 1 {
		t.Fatalf("repeat result %+v, logs %d", res, len(f.logLines()))
	}

	// Status reports the release as external and consistent.
	rep, err := f.r.Status(StatusOptions{Dir: f.dir, Pins: [][32]byte{pinA}})
	if err != nil || rep.APK == nil || !rep.APK.External || rep.APK.File != url1 {
		t.Fatalf("status %+v, err %v", rep, err)
	}

	// Publishing a newer release with --apk and --url verifies the APK locally without copying it into dir.
	v2 := f.signed("v2")
	url2 := "https://github.com/renjiegod/godbot/releases/download/android-v0.1.2/godbot-0.1.2.apk"
	o2 := f.opts(v2, "0.1.2", 102)
	o2.Gzip = ""
	o2.URL = url2
	res = f.publish(o2)
	if res.Unchanged || res.CertSHA256 != fingerprint(certA) || res.Manifest.URL != url2 ||
		!reflect.DeepEqual(res.Files, []File{{"latest.json.prev-0.1.2", "saved"}, {"latest.json", "written"}}) {
		t.Fatalf("result %+v", res)
	}
	if names := f.names(); !reflect.DeepEqual(names, []string{".releases.jsonl", "latest.json", "latest.json.prev-0.1.2"}) {
		t.Fatalf("files: %v", names)
	}
}

func TestPublishSwitchCurrentReleaseToExternalURL(t *testing.T) {
	f := newFixture(t)
	v1 := f.signed("v1")
	f.publish(f.opts(v1, "0.1.1", 101))
	old := f.read("latest.json")

	// Switching the exact same APK from local /download/ to GitHub updates latest.json and saves the old manifest.
	ghURL := "https://github.com/renjiegod/godbot-app/releases/download/v0.1.1/godbot-0.1.1.apk"
	res := f.publish(PublishOptions{
		Dir: f.dir, URL: ghURL, VersionName: "0.1.1", VersionCode: 101,
		SHA256: v1.sha, Size: v1.size, Notes: "GitHub",
	})
	if res.Unchanged || res.Manifest.URL != ghURL || res.Previous == nil || res.Previous.VersionCode != 101 ||
		!reflect.DeepEqual(res.Files, []File{{"latest.json.prev-0.1.1", "saved"}, {"latest.json", "written"}}) {
		t.Fatalf("result %+v", res)
	}
	if f.read("latest.json.prev-0.1.1") != old {
		t.Fatal("old manifest not preserved")
	}

	// Mismatched size for the same release is refused.
	_, err := f.r.Publish(PublishOptions{
		Dir: f.dir, URL: "https://example.com/other.apk", VersionName: "0.1.1", VersionCode: 101,
		SHA256: v1.sha, Size: v1.size + 1,
	})
	wantCode(t, err, CodeSizeMismatch)
}

func TestPublishExternalURLRefusals(t *testing.T) {
	f := newFixture(t)
	v1 := f.signed("v1")
	base := PublishOptions{
		Dir: f.dir, URL: "https://github.com/renjiegod/godbot-app/releases/download/v0.1.1/godbot-0.1.1.apk",
		VersionName: "0.1.1", VersionCode: 101, SHA256: v1.sha, Size: v1.size,
	}
	cases := []struct {
		name string
		edit func(*PublishOptions)
	}{
		{"http scheme", func(o *PublishOptions) { o.URL = "http://github.com/a.apk" }},
		{"relative url", func(o *PublishOptions) { o.URL = "/download/a.apk" }},
		{"embedded userinfo", func(o *PublishOptions) { o.URL = "https://user:pass@github.com/a.apk" }},
		{"surrounding whitespace", func(o *PublishOptions) { o.URL = " " + o.URL }},
		{"too long", func(o *PublishOptions) { o.URL = "https://github.com/" + strings.Repeat("a", 2040) }},
		{"missing size without apk", func(o *PublishOptions) { o.Size = 0 }},
		{"gzip with url", func(o *PublishOptions) { o.APK, o.Gzip = v1.apk, v1.gz }},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			o := base
			tc.edit(&o)
			_, err := f.r.Publish(o)
			wantCode(t, err, CodeBadInput)
		})
	}
}
