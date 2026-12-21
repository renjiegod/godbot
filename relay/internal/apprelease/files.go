package apprelease

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/binary"
	"errors"
	"fmt"
	"hash"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/apk"
)

// digest is the SHA-256 and length of some bytes.
type digest struct {
	sum  [32]byte
	size int64
}

type hasher struct {
	h hash.Hash
	n int64
}

func newHasher() *hasher { return &hasher{h: sha256.New()} }

func (w *hasher) Write(p []byte) (int, error) {
	w.n += int64(len(p))
	return w.h.Write(p)
}

func (w *hasher) digest() digest {
	var d digest
	copy(d.sum[:], w.h.Sum(nil))
	d.size = w.n
	return d
}

func hashReader(r io.Reader) (digest, error) {
	w := newHasher()
	if _, err := io.Copy(w, r); err != nil {
		return digest{}, err
	}
	return w.digest(), nil
}

// gunzip decompresses a gzip stream (all of its members) and returns the
// digests of the contents and of the compressed bytes.
func gunzip(r io.Reader) (content, compressed digest, err error) {
	cw := newHasher()
	tee := io.TeeReader(r, cw)
	zr, err := gzip.NewReader(tee)
	if err != nil {
		return digest{}, digest{}, err
	}
	content, err = hashReader(zr)
	if err != nil {
		return digest{}, digest{}, err
	}
	if _, err := io.Copy(io.Discard, tee); err != nil {
		return digest{}, digest{}, err
	}
	return content, cw.digest(), nil
}

// gzipServed reports whether the relay would serve f as the gzip copy of an
// APK of apkSize bytes. It mirrors httpapi's gzipCopyMatches: a gzip header,
// and a trailer that records the APK's length mod 2^32.
func gzipServed(f *os.File, apkSize int64) bool {
	info, err := f.Stat()
	if err != nil || !info.Mode().IsRegular() || info.Size() < 18 {
		return false
	}
	var head [2]byte
	if _, err := f.ReadAt(head[:], 0); err != nil || head != [2]byte{0x1f, 0x8b} {
		return false
	}
	var isize [4]byte
	if _, err := f.ReadAt(isize[:], info.Size()-4); err != nil {
		return false
	}
	return binary.LittleEndian.Uint32(isize[:]) == uint32(apkSize)
}

type gzipState int

const (
	gzipAbsent  gzipState = iota
	gzipMatches           // the relay serves it and it decompresses to the APK
	gzipStale             // anything else
)

// checkGzipCopy compares the gzip copy at path with the APK it sits next to.
func checkGzipCopy(path string, apkDigest digest) (gzipState, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return gzipAbsent, nil
	}
	if err != nil {
		return 0, fail(CodeIO, "read %s: %v", path, err)
	}
	defer f.Close()
	if !gzipServed(f, apkDigest.size) {
		return gzipStale, nil
	}
	content, _, err := gunzip(f)
	if err != nil || content != apkDigest {
		return gzipStale, nil
	}
	return gzipMatches, nil
}

// openInput opens a file named on the command line.
func openInput(path, flag string) (*os.File, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, fail(CodeBadInput, "%s %s does not exist", flag, path)
	}
	if err != nil {
		return nil, fail(CodeIO, "%s: %v", flag, err)
	}
	if info, err := f.Stat(); err != nil || !info.Mode().IsRegular() {
		f.Close()
		return nil, fail(CodeBadInput, "%s %s is not a regular file", flag, path)
	}
	return f, nil
}

// errChanged means a staged copy does not hash like the bytes checked
// earlier: the source changed while the command ran.
var errChanged = errors.New("the file changed while it was being copied")

// stage copies r into a new hidden file in dir, synced and mode 0644, and
// checks that the copy has the digest want.
func stage(dir string, r io.Reader, want digest) (string, error) {
	f, err := os.CreateTemp(dir, stagePattern)
	if err != nil {
		return "", fail(CodeIO, "stage a file in %s: %v", dir, err)
	}
	w := newHasher()
	_, err = io.Copy(io.MultiWriter(f, w), r)
	if err == nil {
		err = f.Sync()
	}
	if err == nil {
		err = f.Chmod(0o644)
	}
	if cerr := f.Close(); err == nil {
		err = cerr
	}
	if err == nil && w.digest() != want {
		err = errChanged
	}
	if err != nil {
		_ = os.Remove(f.Name())
		if errors.Is(err, errChanged) {
			return "", err
		}
		return "", fail(CodeIO, "write %s: %v", f.Name(), err)
	}
	return f.Name(), nil
}

func stageBytes(dir string, b []byte) (string, error) {
	w := newHasher()
	_, _ = w.Write(b)
	return stage(dir, bytes.NewReader(b), w.digest())
}

// placeNew moves a staged file to target, which must not exist. A hard link
// fails instead of replacing, so even a racing writer cannot make this
// overwrite a published file.
func placeNew(tmp, target string) error {
	err := os.Link(tmp, target)
	if err == nil {
		_ = os.Remove(tmp)
		return nil
	}
	if errors.Is(err, fs.ErrExist) {
		return fail(CodeFileConflict, "%s already exists", target)
	}
	// Some file systems have no hard links.
	if _, serr := os.Lstat(target); serr == nil {
		return fail(CodeFileConflict, "%s already exists", target)
	}
	if err := os.Rename(tmp, target); err != nil {
		return fail(CodeIO, "move %s into place: %v", filepath.Base(target), err)
	}
	return nil
}

// syncDir makes the renames in dir durable.
func syncDir(dir string) error {
	d, err := os.Open(dir)
	if err != nil {
		return err
	}
	defer d.Close()
	return d.Sync()
}

// freeName returns the first name of candidates that is not taken in dir,
// trying the last one with -2, -3, … appended after that.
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

// signers returns the APK's signer fingerprints in the AB:CD:… form, joined
// by commas when there are several.
func signers(f *os.File, size int64) ([][32]byte, string, int, error) {
	fps, scheme, err := apk.SignerCertSHA256(f, size)
	if errors.Is(err, apk.ErrNoSignature) {
		return nil, "", 0, fail(CodeNoSignature, "%s: %v", f.Name(), err)
	}
	if err != nil {
		return nil, "", 0, fail(CodeBadInput, "%s is not a valid APK: %v", f.Name(), err)
	}
	return fps, formatFingerprints(fps), scheme, nil
}

func formatFingerprints(fps [][32]byte) string {
	s := make([]string, len(fps))
	for i, fp := range fps {
		s[i] = apk.FormatFingerprint(fp)
	}
	return strings.Join(s, ",")
}

// allPinned reports whether every signer is one of the pins.
func allPinned(fps, pins [][32]byte) bool {
	for _, fp := range fps {
		found := false
		for _, p := range pins {
			found = found || p == fp
		}
		if !found {
			return false
		}
	}
	return len(fps) > 0
}
