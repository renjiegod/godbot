package apprelease

import (
	"os"
	"reflect"
	"strings"
	"testing"
	"time"
)

// threeReleases publishes 0.1.1 to 0.1.3 (versionCodes 101 to 103).
func threeReleases(t *testing.T) (*fixture, []input) {
	f := newFixture(t)
	var ins []input
	for i, name := range []string{"0.1.1", "0.1.2", "0.1.3"} {
		in := f.signed(name)
		ins = append(ins, in)
		f.publish(f.opts(in, name, int64(101+i)))
		f.now = f.now.Add(time.Minute)
	}
	return f, ins
}

func TestRollbackDefault(t *testing.T) {
	f, ins := threeReleases(t)
	current := f.read("latest.json")
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	saved := "latest.json.prev-0.1.3-rolledback-1764200180"
	wantFiles := []File{{saved, "saved"}, {"latest.json", "written"}}
	if res.From != "latest.json.prev-0.1.3" || !reflect.DeepEqual(res.Files, wantFiles) || res.CertSHA256 != fingerprint(certA) || len(res.Warnings) != 0 {
		t.Fatalf("result %+v", res)
	}
	if res.Manifest.VersionCode != 102 || *res.Previous != (Ref{VersionName: "0.1.3", VersionCode: 103, SHA256: ins[2].sha}) {
		t.Fatalf("result %+v", res)
	}
	if !strings.Contains(res.Note, "0.1.3 (versionCode 103) keep it") || !strings.Contains(res.Note, "cannot downgrade") {
		t.Fatalf("note %q", res.Note)
	}
	if f.read("latest.json") != f.read("latest.json.prev-0.1.3") || f.read(saved) != current {
		t.Fatal("manifests not swapped byte for byte")
	}
	lines := f.logLines()
	last := lines[len(lines)-1]
	if len(lines) != 4 || last["action"] != "rollback" || last["versionName"] != "0.1.2" || last["sha256"] != ins[1].sha ||
		!reflect.DeepEqual(last["previous"], map[string]any{"versionName": "0.1.3", "versionCode": 103.0, "sha256": ins[2].sha}) {
		t.Fatalf("log %v", last)
	}

	// Again: the rolled-back 0.1.3 is saved too but is not older, so 0.1.1.
	res, err = f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	if res.From != "latest.json.prev-0.1.2" || res.Manifest.VersionCode != 101 || res.Files[0].Name != "latest.json.prev-0.1.2-rolledback-1764200180" {
		t.Fatalf("result %+v", res)
	}
	_, err = f.r.Rollback(RollbackOptions{Dir: f.dir})
	wantCode(t, err, CodeNotFound)

	// Publishing moves on from the rolled-back state.
	f.publish(f.opts(f.signed("0.1.4"), "0.1.4", 104))
}

func TestRollbackToVersionCode(t *testing.T) {
	f, _ := threeReleases(t)
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir, ToVersionCode: 101})
	if err != nil {
		t.Fatal(err)
	}
	if res.From != "latest.json.prev-0.1.2" || res.Manifest.VersionName != "0.1.1" {
		t.Fatalf("result %+v", res)
	}
	before := f.snapshot()
	_, err = f.r.Rollback(RollbackOptions{Dir: f.dir, ToVersionCode: 103})
	wantCode(t, err, CodeBadInput)
	_, err = f.r.Rollback(RollbackOptions{Dir: f.dir, ToVersionCode: 99})
	wantCode(t, err, CodeNotFound)
	if !reflect.DeepEqual(before, f.snapshot()) {
		t.Fatal("a refused rollback changed the App directory")
	}
}

func TestRollbackRefusals(t *testing.T) {
	tests := []struct {
		name string
		code string
		edit func(f *fixture, ins []input)
	}{
		{"APK missing", CodeMissingFile, func(f *fixture, ins []input) { _ = os.Remove(f.path("godbot-0.1.2.apk")) }},
		{"APK changed", CodeSHA256Mismatch, func(f *fixture, ins []input) {
			b := []byte(f.read("godbot-0.1.2.apk"))
			b[0] ^= 1
			f.write("godbot-0.1.2.apk", b)
		}},
		{"APK truncated", CodeSizeMismatch, func(f *fixture, ins []input) {
			f.write("godbot-0.1.2.apk", ins[1].data[:10])
		}},
		{"no latest.json", CodeNoManifest, func(f *fixture, ins []input) { _ = os.Remove(f.path("latest.json")) }},
		{"invalid latest.json", CodeBadManifest, func(f *fixture, ins []input) { f.write("latest.json", []byte("{")) }},
		{"saved manifest outside /download/", CodeBadManifest, func(f *fixture, ins []input) {
			f.write("latest.json.prev-0.1.3", []byte(`{"versionName":"0.1.2","versionCode":102,"url":"/static/godbot-0.1.2.apk","sha256":"`+ins[1].sha+`"}`))
		}},
		{"saved manifest without sha256", CodeBadManifest, func(f *fixture, ins []input) {
			f.write("latest.json.prev-0.1.3", []byte(`{"versionName":"0.1.2","versionCode":102,"url":"godbot-0.1.2.apk"}`))
		}},
		{"nothing older saved", CodeNotFound, func(f *fixture, ins []input) {
			_ = os.Remove(f.path("latest.json.prev-0.1.2"))
			_ = os.Remove(f.path("latest.json.prev-0.1.3"))
		}},
		{"no App directory", CodeBadInput, func(f *fixture, ins []input) { f.dir = "" }},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			f, ins := threeReleases(t)
			tt.edit(f, ins)
			var before map[string]string
			if f.dir != "" {
				before = f.snapshot()
			}
			res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
			wantCode(t, err, tt.code)
			if res != nil {
				t.Fatalf("result with an error: %+v", res)
			}
			if f.dir != "" && !reflect.DeepEqual(before, f.snapshot()) {
				t.Fatal("the App directory changed")
			}
		})
	}
}

func TestRollbackSkipsInvalidSavedManifests(t *testing.T) {
	f, _ := threeReleases(t)
	f.write("latest.json.prev-zzz", []byte("garbage"))
	f.write("latest.json.prev-big", []byte(`{"versionName":"9.9.9","versionCode":999}`))
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil || res.Manifest.VersionCode != 102 {
		t.Fatalf("%+v %v", res, err)
	}
	if !strings.Contains(f.log.String(), "skipping latest.json.prev-zzz") {
		t.Fatalf("log: %s", f.log)
	}
}

func TestRollbackPrefersTheNewestCopy(t *testing.T) {
	f, _ := threeReleases(t)
	// Two saved copies of 0.1.2; the newer file wins.
	f.write("latest.json.prev-0.1.3-copy", []byte(f.read("latest.json.prev-0.1.3")))
	old := time.Unix(1700000000, 0)
	if err := os.Chtimes(f.path("latest.json.prev-0.1.3"), old, old); err != nil {
		t.Fatal(err)
	}
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil || res.From != "latest.json.prev-0.1.3-copy" {
		t.Fatalf("%+v %v", res, err)
	}
}

func TestRollbackRemovesAStaleGzipCopy(t *testing.T) {
	f, ins := threeReleases(t)
	f.write("godbot-0.1.2.apk.gz", gzipped(ins[0].data))
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(res.Files[1], File{"godbot-0.1.2.apk.gz", "removed"}) {
		t.Fatalf("files %+v", res.Files)
	}
	if _, err := os.Stat(f.path("godbot-0.1.2.apk.gz")); !os.IsNotExist(err) {
		t.Fatal("stale copy still there")
	}
}

func TestRollbackToAnExternalURL(t *testing.T) {
	f := newFixture(t)
	f.publish(f.opts(f.signed("v1"), "0.1.1", 101))
	f.write("latest.json.prev-0.1.1", []byte(`{"versionName":"0.1.0","versionCode":100,"url":"https://cdn.example/godbot-0.1.0.apk","sha256":"00","size":5}`))
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	if res.Manifest.URL != "https://cdn.example/godbot-0.1.0.apk" || res.CertSHA256 != "" || len(res.Files) != 2 {
		t.Fatalf("result %+v", res)
	}
}

func TestRollbackSanitizesTheSavedName(t *testing.T) {
	f := newFixture(t)
	v1, v2 := f.signed("v1"), f.signed("v2")
	f.publish(f.opts(v1, "0.1.1", 101))
	f.publish(f.opts(v2, "0.1.2", 102))
	// A hand-edited manifest whose versionName is unfit for a file name.
	f.write("latest.json", []byte(`{"versionName":"../evil name","versionCode":102,"url":"/download/godbot-0.1.2.apk","sha256":"`+v2.sha+`"}`))
	res, err := f.r.Rollback(RollbackOptions{Dir: f.dir})
	if err != nil {
		t.Fatal(err)
	}
	if res.Files[0].Name != "latest.json.prev-.._evil_name-rolledback-1764200000" {
		t.Fatalf("files %+v", res.Files)
	}
}
