package publishedimage

import (
	"bytes"
	"errors"
	"image"
	"image/color"
	"image/png"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"testing"
)

func makePNG(t *testing.T, value uint8) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, 1, 1))
	img.Set(0, 0, color.RGBA{R: value, A: 255})
	var out bytes.Buffer
	if err := png.Encode(&out, img); err != nil {
		t.Fatal(err)
	}
	return out.Bytes()
}

func put(t *testing.T, name string, content []byte) {
	t.Helper()
	if err := os.WriteFile(name, content, 0o600); err != nil {
		t.Fatal(err)
	}
}

func TestSnapshotOutlivesSourceAndConcurrentRepublish(t *testing.T) {
	home, temp := t.TempDir(), t.TempDir()
	t.Setenv("TMPDIR", temp)
	name := filepath.Join(temp, "屏幕 #1?.PNG")
	wantPath := "/tmp/屏幕 #1?.PNG"
	switch {
	case strings.HasPrefix(name, "/tmp/"):
		wantPath = name
	case runtime.GOOS == "darwin" && strings.HasPrefix(name, "/private/tmp/"):
		wantPath = strings.TrimPrefix(name, "/private")
	}
	original := makePNG(t, 18)
	put(t, name, original)
	if _, _, err := Open(home, wantPath); !errors.Is(err, fs.ErrNotExist) {
		t.Fatalf("expected an unregistered image to be missing: %v", err)
	}
	var workers sync.WaitGroup
	for range 6 {
		workers.Go(func() {
			got, err := Publish(home, name)
			if err != nil || got != wantPath {
				t.Errorf("publish returned %q, %v", got, err)
			}
		})
	}
	workers.Wait()
	put(t, name, makePNG(t, 42))
	if _, err := Publish(home, name); err == nil {
		t.Fatal("different bytes replaced the snapshot")
	}
	if err := os.Remove(name); err != nil {
		t.Fatal(err)
	}
	file, mime, err := Open(home, wantPath)
	if err != nil {
		t.Fatal(err)
	}
	defer file.Close()
	body, err := io.ReadAll(file)
	if err != nil || mime != "image/png" || !bytes.Equal(body, original) {
		t.Fatalf("got mime %q, %d bytes, err %v", mime, len(body), err)
	}
}

func TestOnlyExplicitRegularImages(t *testing.T) {
	home, temp := t.TempDir(), t.TempDir()
	t.Setenv("TMPDIR", temp)
	name := filepath.Join(temp, "evidence.png")
	put(t, name, []byte("<html>"))
	if _, err := Publish(home, name); err == nil {
		t.Fatal("accepted content that did not match its extension")
	}
	put(t, name, makePNG(t, 19))
	link := filepath.Join(temp, "link.png")
	if err := os.Symlink("evidence.png", link); err != nil {
		t.Fatal(err)
	}
	fifo := filepath.Join(temp, "fifo.png")
	if err := syscall.Mkfifo(fifo, 0o600); err != nil {
		t.Fatal(err)
	}
	large := filepath.Join(temp, "large.png")
	put(t, large, nil)
	if err := os.Truncate(large, limit+1); err != nil {
		t.Fatal(err)
	}
	for _, candidate := range []string{link, fifo, large, temp, "/etc/picture.png"} {
		if _, err := Publish(home, candidate); err == nil {
			t.Errorf("published %q", candidate)
		}
	}
	for _, urlPath := range []string{"/tmp/../a.png", "/tmp//a.png", "/tmp/./a.png", "/etc/a.png", "/tmp/a.svg", "/tmp/x\x00.png", `/tmp/foo\bar.png`} {
		if _, _, err := imageKey(urlPath); err == nil {
			t.Errorf("accepted invalid URL path %q", urlPath)
		}
	}
}

func TestOriginalTemporaryURL(t *testing.T) {
	const name = "/tmp/godbot-example-evidence/switch-zh.png"
	t.Setenv("TMPDIR", filepath.Dir(name))
	dir, relative, err := locateSource(name)
	if err != nil || filepath.Join(dir, relative) != name || "/tmp/"+relative != name {
		t.Fatalf("located %q and %q: %v", dir, relative, err)
	}
	if _, _, err := locateSource(strings.Replace(name, "/tmp/", "/tmp-other/", 1)); err == nil {
		t.Fatal("accepted a sibling of the temporary directory")
	}
}
