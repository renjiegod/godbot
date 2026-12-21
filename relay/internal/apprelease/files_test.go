package apprelease

import (
	"encoding/binary"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestPlaceNewNeverReplaces(t *testing.T) {
	dir := t.TempDir()
	tmp, err := stageBytes(dir, []byte("new"))
	if err != nil {
		t.Fatal(err)
	}
	target := filepath.Join(dir, "godbot-1.0.0.apk")
	writeFile(t, target, []byte("published"))
	wantCode(t, placeNew(tmp, target), CodeFileConflict)
	if b, _ := os.ReadFile(target); string(b) != "published" {
		t.Fatal("placeNew replaced a file")
	}
	if err := os.Remove(target); err != nil {
		t.Fatal(err)
	}
	if err := placeNew(tmp, target); err != nil {
		t.Fatal(err)
	}
	info, err := os.Stat(target)
	if b, _ := os.ReadFile(target); string(b) != "new" || err != nil || info.Mode().Perm() != 0o644 {
		t.Fatalf("placed %q %v %v", b, info.Mode(), err)
	}
	if _, err := os.Stat(tmp); !os.IsNotExist(err) {
		t.Fatal("staged file left behind")
	}
}

func TestStageChecksTheCopy(t *testing.T) {
	dir := t.TempDir()
	if _, err := stage(dir, strings.NewReader("abc"), digest{size: 3}); !errors.Is(err, errChanged) {
		t.Fatalf("got %v", err)
	}
	if entries, _ := os.ReadDir(dir); len(entries) != 0 {
		t.Fatalf("left %v", entries)
	}
}

func TestGzipServedMirrorsTheRelay(t *testing.T) {
	dir := t.TempDir()
	data := []byte(strings.Repeat("godbot ", 100))
	gz := gzipped(data)
	check := func(name string, b []byte, size int64) bool {
		path := filepath.Join(dir, name)
		writeFile(t, path, b)
		f, err := os.Open(path)
		if err != nil {
			t.Fatal(err)
		}
		defer f.Close()
		return gzipServed(f, size)
	}
	if !check("ok.gz", gz, int64(len(data))) {
		t.Error("a good copy is not served")
	}
	// Lengths are compared mod 2^32, as the gzip trailer stores them.
	if !check("wrap.gz", gz, int64(len(data))+1<<32) {
		t.Error("length not compared mod 2^32")
	}
	if check("short.gz", gz[:17], int64(len(data))) || check("plain.gz", data, int64(len(data))) || check("size.gz", gz, int64(len(data))+1) {
		t.Error("a bad copy is served")
	}
	trailer := append([]byte{0x1f, 0x8b}, make([]byte, 20)...)
	binary.LittleEndian.PutUint32(trailer[len(trailer)-4:], 7)
	if !check("trailer.gz", trailer, 7) {
		t.Error("the shallow check looks past the header and trailer")
	}
}
