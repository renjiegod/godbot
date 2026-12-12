// Package publishedimage stores explicit snapshots of temporary chat images.
package publishedimage

import (
	"bytes"
	"crypto/sha256"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"runtime"
	"strings"
	"syscall"
	"unicode"

	"github.com/google/uuid"
)

const limit = 8 << 20
const directory = "published-images"

var types = map[string]string{
	".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
	".gif": "image/gif", ".webp": "image/webp",
}

// Publish snapshots the selected file and returns its decoded owner-UI URL path.
// Reusing a path for different bytes would change an existing conversation.
func Publish(homeDir, sourcePath string) (string, error) {
	rootPath, relative, err := locateSource(sourcePath)
	if err != nil {
		return "", err
	}
	urlPath := "/tmp/" + filepath.ToSlash(relative)
	key, mime, err := imageKey(urlPath)
	if err != nil {
		return "", err
	}
	source, err := os.OpenRoot(rootPath)
	if err != nil {
		return "", err
	}
	defer source.Close()
	file, err := regularFile(source, relative)
	if err != nil {
		return "", err
	}
	defer file.Close()
	data, err := io.ReadAll(io.LimitReader(file, limit+1))
	if err != nil {
		return "", err
	}
	if len(data) > limit || http.DetectContentType(data) != mime {
		return "", errors.New("expected a matching raster image of at most 8 MiB")
	}

	root, err := openStore(homeDir, true)
	if err != nil {
		return "", err
	}
	defer root.Close()
	stage := ".stage-" + uuid.NewString()
	out, err := root.OpenFile(stage, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o600)
	if err != nil {
		return "", err
	}
	defer root.Remove(stage)
	_, writeErr := out.Write(data)
	if err := errors.Join(writeErr, out.Sync(), out.Close()); err != nil {
		return "", err
	}
	if err := root.Link(stage, key); err != nil {
		if !errors.Is(err, fs.ErrExist) {
			return "", err
		}
		existing, err := regularFile(root, key)
		if err != nil {
			return "", err
		}
		defer existing.Close()
		previous, err := io.ReadAll(io.LimitReader(existing, limit+1))
		if err != nil {
			return "", err
		}
		if !bytes.Equal(previous, data) {
			return "", errors.New("different image already published at this path")
		}
	}
	return urlPath, nil
}

// Open looks up an explicit publication. The request never resolves against
// the machine's temporary directory. The caller must close the returned file.
func Open(homeDir, urlPath string) (*os.File, string, error) {
	key, mime, err := imageKey(urlPath)
	if err != nil {
		return nil, "", err
	}
	root, err := openStore(homeDir, false)
	if err != nil {
		return nil, "", err
	}
	defer root.Close()
	file, err := regularFile(root, key)
	if err != nil {
		return nil, "", err
	}
	var header [512]byte
	n, err := file.ReadAt(header[:], 0)
	if err != nil && !errors.Is(err, io.EOF) {
		file.Close()
		return nil, "", err
	}
	if http.DetectContentType(header[:n]) != mime {
		file.Close()
		return nil, "", errors.New("stored content does not match the image type")
	}
	return file, mime, nil
}

func locateSource(name string) (string, string, error) {
	absolute, err := filepath.Abs(name)
	if err != nil {
		return "", "", err
	}
	// Preserve an existing /tmp/... link even when TMPDIR names a subtree.
	roots := []string{"/tmp"}
	if runtime.GOOS == "darwin" {
		roots = append(roots, "/private/tmp")
	}
	roots = append(roots, os.TempDir())
	if real, err := filepath.EvalSymlinks(os.TempDir()); err == nil {
		roots = append(roots, real)
	}
	for _, dir := range roots {
		relative, err := filepath.Rel(dir, absolute)
		if err == nil && relative != "." && filepath.IsLocal(relative) {
			return dir, relative, nil
		}
	}
	return "", "", errors.New("image must be under a temporary directory")
}

func imageKey(urlPath string) (string, string, error) {
	relative, ok := strings.CutPrefix(urlPath, "/tmp/")
	mime := types[strings.ToLower(path.Ext(relative))]
	if !ok || !fs.ValidPath(relative) || strings.Contains(relative, `\`) ||
		strings.ContainsFunc(relative, unicode.IsControl) || mime == "" {
		return "", "", errors.New("expected a /tmp/ path to a PNG, JPEG, GIF or WebP image")
	}
	return fmt.Sprintf("%x", sha256.Sum256([]byte(urlPath))), mime, nil
}

func openStore(homeDir string, create bool) (*os.Root, error) {
	dir := filepath.Join(homeDir, directory)
	if create {
		if err := os.MkdirAll(dir, 0o700); err != nil {
			return nil, err
		}
	}
	info, err := os.Lstat(dir)
	if err != nil {
		return nil, err
	}
	owner, ok := info.Sys().(*syscall.Stat_t)
	if !ok || int(owner.Uid) != os.Geteuid() || !info.IsDir() || info.Mode().Perm()&0o077 != 0 {
		return nil, errors.New("expected a private published-images directory")
	}
	root, err := os.OpenRoot(dir)
	if err != nil {
		return nil, err
	}
	opened, err := root.Stat(".")
	if err != nil || !os.SameFile(info, opened) {
		root.Close()
		return nil, errors.New("published-images directory changed while opening")
	}
	return root, nil
}

func regularFile(root *os.Root, name string) (*os.File, error) {
	before, err := root.Lstat(name)
	if err != nil {
		return nil, err
	}
	if !before.Mode().IsRegular() || before.Size() > limit {
		return nil, errors.New("expected a regular image file of at most 8 MiB")
	}
	file, err := root.OpenFile(name, os.O_RDONLY|syscall.O_NONBLOCK, 0)
	if err != nil {
		return nil, err
	}
	info, err := file.Stat()
	if err != nil || !os.SameFile(before, info) || info.Size() > limit {
		file.Close()
		return nil, errors.New("image changed while opening")
	}
	return file, nil
}
