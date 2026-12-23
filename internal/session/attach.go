// Attachment layout, publication and name rules adapted from
// @deepseek-ai/dsh-attachment-local 0.2.2-rc.5 (MIT). See THIRD_PARTY_NOTICES.

package session

import (
	"bytes"
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"fmt"
	"image/gif"
	"image/jpeg"
	"image/png"
	"io"
	"io/fs"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"strings"
	"unicode/utf16"
	"unicode/utf8"

	"github.com/renjiegod/godbot/internal/store"
)

// Attachments stores the bytes session events reference, under the home's files/
// directory in dsh's attachments/v1 layout (dsh-attachment-local store.ts,
// file-store.ts), so imported and new references resolve the same way:
//
//	files/objects/<2>/<sha256>               an image
//	files/file-objects/<2>/<sha256>          a file's bytes
//	files/files/<2>/<sha256>/<leaf name>     a file under its display name (hard link)
//
// An attachment ID is "sha256:" and the hex digest of the stored bytes. Objects are
// immutable: written to a staging file, synced, linked into place and made
// read-only; publishing the same bytes again verifies and reuses them. Every
// stored path is recorded in the files table, as the import records dsh's.
type Attachments struct {
	db  *sql.DB
	dir string // the home's files/ directory
}

// NewAttachments returns the attachment store of a home.
func NewAttachments(home *store.Home) *Attachments {
	return &Attachments{db: home.Main, dir: filepath.Join(home.Dir, store.FilesDir)}
}

// FileRef is a durable file reference (dsh-attachment FileAttachmentRef), as a
// file block's attachment stores it.
type FileRef struct {
	AttachmentID string `json:"attachmentId"`
	Name         string `json:"name"`
	Bytes        int64  `json:"bytes"`
}

// Dimensions are an image's pixel size.
type Dimensions struct {
	Width  int `json:"width"`
	Height int `json:"height"`
}

// ImageRef is a durable image reference (dsh-attachment ImageAttachmentRef), in the
// key order dsh writes it.
type ImageRef struct {
	AttachmentID       string      `json:"attachmentId"`
	MediaType          string      `json:"mediaType"`
	Width              int         `json:"width"`
	Height             int         `json:"height"`
	Bytes              int64       `json:"bytes"`
	Name               string      `json:"name,omitempty"`
	OriginalDimensions *Dimensions `json:"originalDimensions,omitempty"`
}

// Image admission limits (dsh-attachment-local index.ts defaults).
const (
	MaxImageBytes     = 50 * 1024 * 1024
	MaxImagePixels    = 64_000_000
	MaxImageDimension = 65_535
)

// ErrAttachment marks an attachment refused or failing verification.
var ErrAttachment = errors.New("attachment")

// ErrAttachmentTooLarge marks an attachment that exceeds the caller's byte limit.
var ErrAttachmentTooLarge = errors.New("attachment exceeds the configured byte limit")

// StagedFile is an immutable temporary file staged under files/.staging/,
// ready to be published into the attachment store without copying its bytes again.
type StagedFile struct {
	Path string
	Name string
	Sum  string
	Size int64
}

func attachmentError(format string, args ...any) error {
	return fmt.Errorf("%w: %s", ErrAttachment, fmt.Sprintf(format, args...))
}

var digestID = regexp.MustCompile(`^sha256:([a-f0-9]{64})$`)

// SaveFile stores a file verbatim and returns its reference (file-store.ts
// saveFileVerbatim).
func (a *Attachments) SaveFile(ctx context.Context, data []byte, name string) (FileRef, error) {
	return a.SaveFileStream(ctx, bytes.NewReader(data), name, int64(len(data)))
}

// SaveFileStream stores exactly size bytes under the normal file attachment
// layout. The source need not implement seek and stays open for the caller.
func (a *Attachments) SaveFileStream(ctx context.Context, src io.Reader, name string, size int64) (FileRef, error) {
	temp, sum, err := a.stage(ctx, src, size)
	if err != nil {
		return FileRef{}, err
	}
	defer os.Remove(temp)
	ref := FileRef{AttachmentID: "sha256:" + sum, Name: FileLeafName(name), Bytes: size}
	object := path.Join("file-objects", sum[:2], sum)
	if err := a.publish(ctx, temp, object, sum, size); err != nil {
		return FileRef{}, err
	}
	alias := path.Join("files", sum[:2], sum, ref.Name)
	if err := a.publish(ctx, filepath.Join(a.dir, filepath.FromSlash(object)), alias, sum, size); err != nil {
		return FileRef{}, err
	}
	return ref, nil
}

// StageFileStream streams src into an immutable temporary file under
// files/.staging/ while computing its SHA-256 digest, enforcing maxBytes
// without buffering the file in memory.
func (a *Attachments) StageFileStream(ctx context.Context, src io.Reader, name string, maxBytes int64) (StagedFile, error) {
	if src == nil || maxBytes < 0 {
		return StagedFile{}, attachmentError("file attachment size or source is invalid")
	}
	if err := ctx.Err(); err != nil {
		return StagedFile{}, err
	}
	file, err := a.createTemp("staged-")
	if err != nil {
		return StagedFile{}, err
	}
	ready := false
	defer func() {
		if !ready {
			_ = file.Close()
			RemoveStagedFile(file.Name())
		}
	}()
	hash := sha256.New()
	reader := attachmentReader{ctx, src}
	n, err := io.Copy(io.MultiWriter(file, hash), io.LimitReader(reader, maxBytes+1))
	if err != nil {
		return StagedFile{}, err
	}
	if n > maxBytes {
		return StagedFile{}, fmt.Errorf("%w: %w", ErrAttachment, ErrAttachmentTooLarge)
	}
	if err := ctx.Err(); err != nil {
		return StagedFile{}, err
	}
	if err := file.Chmod(0o400); err != nil {
		return StagedFile{}, err
	}
	if err := file.Sync(); err != nil {
		return StagedFile{}, err
	}
	if err := file.Close(); err != nil {
		return StagedFile{}, err
	}
	ready = true
	return StagedFile{
		Path: file.Name(),
		Name: FileLeafName(name),
		Sum:  hex.EncodeToString(hash.Sum(nil)),
		Size: n,
	}, nil
}

// PublishStagedFile links a previously staged temporary file into the durable
// attachment layout without copying its bytes again. The caller remains
// responsible for removing staged.Path once it is no longer needed.
func (a *Attachments) PublishStagedFile(ctx context.Context, staged StagedFile) (FileRef, error) {
	staging := filepath.Join(a.dir, ".staging")
	if staged.Path == "" || filepath.Dir(staged.Path) != staging || staged.Size < 0 ||
		staged.Name != FileLeafName(staged.Name) || !digestID.MatchString("sha256:"+staged.Sum) {
		return FileRef{}, attachmentError("staged file attachment is invalid")
	}
	ref := FileRef{AttachmentID: "sha256:" + staged.Sum, Name: staged.Name, Bytes: staged.Size}
	object := path.Join("file-objects", staged.Sum[:2], staged.Sum)
	if err := a.publish(ctx, staged.Path, object, staged.Sum, staged.Size); err != nil {
		return FileRef{}, err
	}
	alias := path.Join("files", staged.Sum[:2], staged.Sum, ref.Name)
	if err := a.publish(ctx, filepath.Join(a.dir, filepath.FromSlash(object)), alias, staged.Sum, staged.Size); err != nil {
		return FileRef{}, err
	}
	return ref, nil
}

// NewUploadTemp opens a writable temporary file inside files/.staging/ for an
// in-progress chunked upload.
func (a *Attachments) NewUploadTemp() (*os.File, error) {
	return a.createTemp("upload-")
}

func (a *Attachments) createTemp(prefix string) (*os.File, error) {
	staging := filepath.Join(a.dir, ".staging")
	if err := os.MkdirAll(staging, 0o700); err != nil {
		return nil, err
	}
	return os.CreateTemp(staging, prefix)
}

// RemoveStagedFile removes a staged temporary file, relaxing read-only mode
// first so removal works across POSIX and Windows.
func RemoveStagedFile(path string) {
	if path == "" {
		return
	}
	_ = os.Chmod(path, 0o600)
	_ = os.Remove(path)
}

// CleanStagedFiles removes abandoned chat staging and chunk-upload temporary
// files left behind in files/.staging/ by an earlier process.
func (a *Attachments) CleanStagedFiles() {
	staging := filepath.Join(a.dir, ".staging")
	entries, err := os.ReadDir(staging)
	if err != nil {
		return
	}
	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}
		name := entry.Name()
		if strings.HasPrefix(name, "staged-") || strings.HasPrefix(name, "upload-") {
			RemoveStagedFile(filepath.Join(staging, name))
		}
	}
}

// ReadFile returns a stored file's bytes after checking their size and digest.
func (a *Attachments) ReadFile(ref FileRef) ([]byte, error) {
	match := digestID.FindStringSubmatch(ref.AttachmentID)
	if match == nil || ref.Name != FileLeafName(ref.Name) {
		return nil, attachmentError("file attachment reference is invalid")
	}
	return a.verified(path.Join("files", match[1][:2], match[1], ref.Name), match[1], ref.Bytes)
}

// FilePath is where a file attachment lives on this host.
func (a *Attachments) FilePath(ref FileRef) (string, error) {
	match := digestID.FindStringSubmatch(ref.AttachmentID)
	if match == nil || ref.Name != FileLeafName(ref.Name) {
		return "", attachmentError("file attachment reference is invalid")
	}
	return filepath.Join(a.dir, "files", match[1][:2], match[1], ref.Name), nil
}

// ValidateImage applies the same type, byte and pixel limits to stored and
// transient images without writing anything to the attachment store.
func ValidateImage(data []byte, mediaType string) (Dimensions, error) {
	if len(data) == 0 {
		return Dimensions{}, attachmentError("image is empty")
	}
	if len(data) > MaxImageBytes {
		return Dimensions{}, attachmentError("image exceeds the configured byte limit")
	}
	detected, size, err := DetectImage(data)
	if err != nil {
		return Dimensions{}, err
	}
	if detected != mediaType {
		return Dimensions{}, attachmentError("declared image type does not match its bytes")
	}
	if size.Width <= 0 || size.Height <= 0 || size.Width > MaxImageDimension || size.Height > MaxImageDimension ||
		int64(size.Width)*int64(size.Height) > MaxImagePixels {
		return Dimensions{}, attachmentError("image dimensions exceed the configured limits")
	}
	return size, nil
}

// SaveImage stores validated bytes as they are. The request assembly sizes
// images per model.
func (a *Attachments) SaveImage(ctx context.Context, data []byte, mediaType, name string) (ImageRef, error) {
	size, err := ValidateImage(data, mediaType)
	if err != nil {
		return ImageRef{}, err
	}
	length := int64(len(data))
	temp, sum, err := a.stage(ctx, bytes.NewReader(data), length)
	if err != nil {
		return ImageRef{}, err
	}
	defer os.Remove(temp)
	ref := ImageRef{AttachmentID: "sha256:" + sum, MediaType: mediaType, Width: size.Width, Height: size.Height,
		Bytes: length, Name: imageDisplayName(name)}
	if err := a.publish(ctx, temp, path.Join("objects", sum[:2], sum), sum, length); err != nil {
		return ImageRef{}, err
	}
	return ref, nil
}

// ReadImage returns a stored image's bytes after checking their size, digest and
// dimensions.
func (a *Attachments) ReadImage(ref ImageRef) ([]byte, error) {
	match := digestID.FindStringSubmatch(ref.AttachmentID)
	if match == nil {
		return nil, attachmentError("attachment reference is invalid")
	}
	data, err := a.verified(path.Join("objects", match[1][:2], match[1]), match[1], ref.Bytes)
	if err != nil {
		return nil, err
	}
	mediaType, size, err := DetectImage(data)
	if err != nil || mediaType != ref.MediaType || size.Width != ref.Width || size.Height != ref.Height {
		return nil, attachmentError("stored image does not match its reference")
	}
	return data, nil
}

// ImagePath is where an image attachment lives on this host.
func (a *Attachments) ImagePath(ref ImageRef) (string, error) {
	match := digestID.FindStringSubmatch(ref.AttachmentID)
	if match == nil {
		return "", attachmentError("attachment reference is invalid")
	}
	return filepath.Join(a.dir, "objects", match[1][:2], match[1]), nil
}

func (a *Attachments) verified(rel, sum string, size int64) ([]byte, error) {
	data, err := os.ReadFile(filepath.Join(a.dir, filepath.FromSlash(rel)))
	if errors.Is(err, fs.ErrNotExist) {
		return nil, attachmentError("attachment object is missing")
	}
	if err != nil {
		return nil, fmt.Errorf("%w: %v", ErrAttachment, err)
	}
	if int64(len(data)) != size || digest(data) != sum {
		return nil, attachmentError("stored attachment failed integrity verification")
	}
	return data, nil
}

func digest(data []byte) string {
	sum := sha256.Sum256(data)
	return hex.EncodeToString(sum[:])
}

func (a *Attachments) stage(ctx context.Context, src io.Reader, size int64) (string, string, error) {
	if src == nil || size < 0 {
		return "", "", attachmentError("file attachment size or source is invalid")
	}
	if err := ctx.Err(); err != nil {
		return "", "", err
	}
	staging := filepath.Join(a.dir, ".staging")
	if err := os.MkdirAll(staging, 0o700); err != nil {
		return "", "", err
	}
	file, err := os.CreateTemp(staging, "attachment-")
	if err != nil {
		return "", "", err
	}
	ready := false
	defer func() {
		if !ready {
			file.Close()
			os.Remove(file.Name())
		}
	}()
	hash := sha256.New()
	if err := copyAttachment(ctx, io.MultiWriter(file, hash), src, size); err != nil {
		return "", "", err
	}
	if err := file.Chmod(0o400); err != nil {
		return "", "", err
	}
	if err := file.Sync(); err != nil {
		return "", "", err
	}
	if err := file.Close(); err != nil {
		return "", "", err
	}
	ready = true
	return file.Name(), hex.EncodeToString(hash.Sum(nil)), nil
}

// publish links a staged object or an existing immutable object into place. An
// existing destination is reused only after verifying its length and digest.
func (a *Attachments) publish(ctx context.Context, source, rel, sum string, size int64) error {
	if err := ctx.Err(); err != nil {
		return err
	}
	target := filepath.Join(a.dir, filepath.FromSlash(rel))
	if err := durableDir(filepath.Dir(target)); err != nil {
		return err
	}
	if err := os.Link(source, target); err != nil {
		if !errors.Is(err, fs.ErrExist) {
			return err
		}
		if err := verifyPublished(ctx, target, sum, size); err != nil {
			return err
		}
	}
	if err := syncDir(filepath.Dir(target)); err != nil {
		return err
	}
	return a.record(ctx, rel, sum, size)
}

func verifyPublished(ctx context.Context, target, sum string, size int64) error {
	corrupt := attachmentError("stored attachment failed integrity verification")
	info, err := os.Lstat(target)
	if err != nil || !info.Mode().IsRegular() || info.Size() != size {
		return corrupt
	}
	file, err := os.Open(target)
	if err != nil {
		return corrupt
	}
	defer file.Close()
	current, err := file.Stat()
	if err != nil || !os.SameFile(info, current) {
		return corrupt
	}
	hash := sha256.New()
	if err := copyAttachment(ctx, hash, file, size); err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return corrupt
	}
	if hex.EncodeToString(hash.Sum(nil)) != sum {
		return corrupt
	}
	return file.Chmod(0o400)
}

type attachmentReader struct {
	ctx context.Context
	src io.Reader
}

func (r attachmentReader) Read(p []byte) (int, error) {
	if err := r.ctx.Err(); err != nil {
		return 0, err
	}
	return r.src.Read(p)
}

func copyAttachment(ctx context.Context, dst io.Writer, src io.Reader, size int64) error {
	reader := attachmentReader{ctx, src}
	n, err := io.Copy(dst, io.LimitReader(reader, size))
	if err != nil {
		return err
	}
	if n != size {
		return attachmentError("file attachment length does not match its declared size")
	}
	var extra [1]byte
	if _, err := io.ReadFull(reader, extra[:]); err != io.EOF {
		if err != nil {
			return err
		}
		return attachmentError("file attachment length does not match its declared size")
	}
	return ctx.Err()
}

func (a *Attachments) record(ctx context.Context, rel, sum string, size int64) error {
	_, err := a.db.ExecContext(ctx, "INSERT INTO files(path, sha256, bytes) VALUES (?, ?, ?) ON CONFLICT(path) DO UPDATE SET sha256 = excluded.sha256, bytes = excluded.bytes", rel, sum, size)
	return err
}

func durableDir(dir string) error {
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	return syncDir(filepath.Dir(dir))
}

func syncDir(dir string) error {
	handle, err := os.Open(dir)
	if err != nil {
		return err
	}
	defer handle.Close()
	return handle.Sync()
}

// FileLeafName turns a caller's display name into a safe stored leaf name
// (file-store.ts fileLeafName).
func FileLeafName(value string) string {
	if value == "" {
		return "file"
	}
	leaf := value[max(strings.LastIndex(value, "/"), strings.LastIndex(value, "\\"))+1:]
	leaf = strings.Map(func(r rune) rune {
		switch {
		case r < 0x20 || r == 0x7f:
			return -1
		case strings.ContainsRune(`<>:"|?*`, r):
			return '_'
		}
		return r
	}, leaf)
	clean := strings.TrimRight(strings.TrimSpace(leaf), ". ")
	if windowsDevice(clean) {
		clean = "_" + clean
	}
	clean = strings.TrimRight(utf8Prefix(clean, 255), ". ")
	if clean == "" || clean == "." || clean == ".." {
		return "file"
	}
	return clean
}

var windowsDeviceName = regexp.MustCompile(`(?i)^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$`)

func windowsDevice(name string) bool {
	stem := name
	if dot := strings.IndexByte(name, '.'); dot >= 0 {
		stem = name[:dot]
	}
	return windowsDeviceName.MatchString(strings.TrimRight(stem, ". "))
}

func utf8Prefix(value string, maxBytes int) string {
	if len(value) <= maxBytes {
		return value
	}
	cut := 0
	for i, r := range value {
		if i+utf8.RuneLen(r) > maxBytes {
			break
		}
		cut = i + utf8.RuneLen(r)
	}
	return value[:cut]
}

// imageDisplayName is store.ts displayName: the leaf, control characters removed,
// trimmed, at most 255 UTF-16 code units (a split surrogate pair is dropped).
func imageDisplayName(value string) string {
	leaf := value[max(strings.LastIndex(value, "/"), strings.LastIndex(value, "\\"))+1:]
	leaf = strings.TrimSpace(strings.Map(func(r rune) rune {
		if r < 0x20 || r == 0x7f {
			return -1
		}
		return r
	}, leaf))
	if units := utf16.Encode([]rune(leaf)); len(units) > 255 {
		units = units[:255]
		if utf16.IsSurrogate(rune(units[254])) && units[254] < 0xdc00 {
			units = units[:254]
		}
		leaf = string(utf16.Decode(units))
	}
	return leaf
}

// DetectImage reads an image's media type and pixel size from its bytes: PNG,
// JPEG, GIF and WebP, the types dsh accepts.
func DetectImage(data []byte) (string, Dimensions, error) {
	switch {
	case bytes.HasPrefix(data, []byte("\x89PNG\r\n\x1a\n")):
		config, err := png.DecodeConfig(bytes.NewReader(data))
		return "image/png", Dimensions{config.Width, config.Height}, imageError(err)
	case bytes.HasPrefix(data, []byte{0xff, 0xd8, 0xff}):
		config, err := jpeg.DecodeConfig(bytes.NewReader(data))
		return "image/jpeg", Dimensions{config.Width, config.Height}, imageError(err)
	case bytes.HasPrefix(data, []byte("GIF87a")) || bytes.HasPrefix(data, []byte("GIF89a")):
		config, err := gif.DecodeConfig(bytes.NewReader(data))
		return "image/gif", Dimensions{config.Width, config.Height}, imageError(err)
	case len(data) >= 12 && string(data[:4]) == "RIFF" && string(data[8:12]) == "WEBP":
		size, err := webpSize(data)
		return "image/webp", size, err
	}
	return "", Dimensions{}, attachmentError("image type is not supported")
}

func imageError(err error) error {
	if err != nil {
		return attachmentError("image cannot be decoded: %v", err)
	}
	return nil
}

// webpSize reads the canvas size from a WebP's first chunk (VP8, VP8L or VP8X).
func webpSize(data []byte) (Dimensions, error) {
	bad := attachmentError("image cannot be decoded: malformed WebP")
	if len(data) < 30 {
		return Dimensions{}, bad
	}
	chunk := data[12:]
	switch string(chunk[:4]) {
	case "VP8 ":
		frame := chunk[8:]
		if len(frame) < 10 || frame[3] != 0x9d || frame[4] != 0x01 || frame[5] != 0x2a {
			return Dimensions{}, bad
		}
		return Dimensions{int(binary.LittleEndian.Uint16(frame[6:]) & 0x3fff), int(binary.LittleEndian.Uint16(frame[8:]) & 0x3fff)}, nil
	case "VP8L":
		frame := chunk[8:]
		if len(frame) < 5 || frame[0] != 0x2f {
			return Dimensions{}, bad
		}
		bits := binary.LittleEndian.Uint32(frame[1:])
		return Dimensions{int(bits&0x3fff) + 1, int(bits>>14&0x3fff) + 1}, nil
	case "VP8X":
		frame := chunk[8:]
		if len(frame) < 10 {
			return Dimensions{}, bad
		}
		width := int(frame[4]) | int(frame[5])<<8 | int(frame[6])<<16
		height := int(frame[7]) | int(frame[8])<<8 | int(frame[9])<<16
		return Dimensions{width + 1, height + 1}, nil
	}
	return Dimensions{}, bad
}
