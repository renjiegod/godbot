package host

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"unicode"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/mailbox"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/tools"
)

var errMailFile = errors.New("use ordinary files in this conversation's workspace, without links, hidden paths or stored credentials")

func (h *connectorHub) mailWritable(ctx context.Context, sid string) bool {
	if h.r.set == nil {
		return false
	}
	mode, _, err := h.r.set.Presets().Effective(ctx, sid)
	return err == nil && mode != tools.ReadOnly
}

func (h *connectorHub) mailWorkspace(ctx context.Context, sid string) (string, error) {
	r := h.r
	if r.sandboxConversation(sid) || !h.mailWritable(ctx, sid) {
		return "", errMailFile
	}
	cwd := r.cwdFor(sid)
	if !filepath.IsAbs(cwd) {
		return "", errMailFile
	}
	if resolvedFolder(cwd) == r.defaultWorkspaceFolder() {
		if err := os.MkdirAll(cwd, 0700); err != nil {
			return "", errMailFile
		}
	}
	dir, err := filepath.EvalSymlinks(cwd)
	if err != nil || dir == filepath.Dir(dir) {
		return "", errMailFile
	}
	if !folderWithin(dir, r.defaultWorkspaceFolder()) {
		for _, root := range r.folderDataRoots() {
			if folderWithin(dir, root) || folderWithin(root, dir) {
				return "", errMailFile
			}
		}
	}
	return dir, nil
}

// Inbound names never select directories or overwrite existing files. A new
// private folder also prevents a mailbox from creating a workspace config file.
func saveMailFiles(dir string, messages []mailbox.ReadMessage, redact func(string) string) ([]string, error) {
	var files []mailbox.Attachment
	total := 0
	for _, m := range messages {
		if m.MoreAttachments {
			return nil, mailbox.ErrLimit
		}
		for _, a := range m.Attachments {
			total += len(a.Data)
			if len(files) >= mailbox.MaxFiles || total > mailbox.MaxAttachmentBytes {
				return nil, mailbox.ErrLimit
			}
			if raw := string(a.Data); redact(raw) != raw {
				return nil, errMailFile
			}
			files = append(files, a)
		}
	}
	if len(files) == 0 {
		return nil, nil
	}
	root, err := os.OpenRoot(dir)
	if err != nil {
		return nil, err
	}
	defer root.Close()
	dest := "mail-attachments-" + uuid.NewString()
	if err := root.Mkdir(dest, 0700); err != nil {
		return nil, err
	}
	folder, err := root.OpenRoot(dest)
	if err != nil {
		return nil, err
	}
	defer folder.Close()
	var saved []string
	for i, a := range files {
		base := filepath.Base(strings.ReplaceAll(a.Filename, "\\", "/"))
		base = strings.Trim(strings.Map(func(r rune) rune {
			if unicode.IsControl(r) || unicode.Is(unicode.Cf, r) || strings.ContainsRune("/\\:*?\"<>|", r) {
				return '_'
			}
			return r
		}, base), " .")
		if base == "" || len(base) > 180 || redact(base) != base {
			base = "attachment"
		}
		name := fmt.Sprintf("%02d-%s", i+1, base)
		f, err := folder.OpenFile(name, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0600)
		if err != nil {
			return nil, err
		}
		_, err = f.Write(a.Data)
		if err = errors.Join(err, f.Close()); err != nil {
			_ = folder.Remove(name)
			return nil, err
		}
		saved = append(saved, filepath.ToSlash(filepath.Join(dest, name)))
	}
	return saved, nil
}

type mailStamp struct {
	Name   string `json:"name"`
	Size   int    `json:"size"`
	Digest string `json:"sha256"`
}

// Only bounded bytes from ordinary, workspace-relative files are approved.
// Re-read once at approval, compare the digest, then build MIME from those
// same in-memory bytes. No file contents or absolute paths enter the card.
func readMailFiles(dir string, paths []string, redact func(string) string) ([]mailbox.File, []mailStamp, error) {
	if len(paths) > mailbox.MaxFiles {
		return nil, nil, mailbox.ErrLimit
	}
	root, err := os.OpenRoot(dir)
	if err != nil {
		return nil, nil, errMailFile
	}
	defer root.Close()
	var files []mailbox.File
	var stamps []mailStamp
	left := mailbox.MaxAttachmentBytes
	for _, path := range paths {
		if !filepath.IsLocal(path) || path != filepath.ToSlash(filepath.Clean(path)) || len(path) > 512 || strings.ContainsAny(path, ":\\") ||
			strings.ContainsFunc(path, func(r rune) bool { return unicode.IsControl(r) || unicode.Is(unicode.Cf, r) }) || redact(path) != path {
			return nil, nil, errMailFile
		}
		var rel string
		for _, part := range strings.Split(path, "/") {
			if strings.HasPrefix(part, ".") || part == "" || strings.TrimSpace(part) != part {
				return nil, nil, errMailFile
			}
			rel = filepath.Join(rel, part)
			info, err := root.Lstat(rel)
			if err != nil || info.Mode()&os.ModeSymlink != 0 {
				return nil, nil, errMailFile
			}
		}
		base := filepath.Base(path)
		if slices.Contains([]string{"vault.json", "godbot.db", "history.db", "credentials", "id_rsa", "id_ed25519"}, strings.ToLower(base)) || slices.Contains([]string{".key", ".pem", ".p12", ".pfx"}, strings.ToLower(filepath.Ext(base))) {
			return nil, nil, errMailFile
		}
		info, err := root.Lstat(path)
		if err != nil || !info.Mode().IsRegular() || info.Size() > int64(left) {
			return nil, nil, errMailFile
		}
		f, err := root.Open(path)
		if err != nil {
			return nil, nil, errMailFile
		}
		stat, err := f.Stat()
		if err != nil || !os.SameFile(info, stat) || !mailSingleLink(f, stat) {
			f.Close()
			return nil, nil, errMailFile
		}
		data, err := io.ReadAll(io.LimitReader(f, int64(left)+1))
		f.Close()
		if err != nil || len(data) > left || int64(len(data)) != stat.Size() {
			return nil, nil, errMailFile
		}
		if raw := string(data); redact(raw) != raw {
			return nil, nil, errMailFile
		}
		left -= len(data)
		hash := sha256.Sum256(data)
		files = append(files, mailbox.File{Name: base, Data: data})
		stamps = append(stamps, mailStamp{Name: path, Size: len(data), Digest: hex.EncodeToString(hash[:])})
	}
	return files, stamps, nil
}

// OAuth credentials are kept in a separate private vault generation, outside
// the Bot secret list. Check them before queuing a card and again on approval.
func (h *connectorHub) mailRedactor() func(string) string {
	redact := h.r.storedSecretRedactor()
	values := map[string]string{}
	if h.mailGoogle != nil {
		values["client"] = h.mailGoogle.client.Secret
	}
	for _, account := range configuredMail(h.saved()) {
		if account.Auth == "google" {
			access, refresh, ok := h.mailGoogleCredentials(account)
			if ok {
				values["access/"+account.ID] = access
				values["refresh/"+account.ID] = refresh
			}
		}
	}
	mask := secrets.MaskValues(values)
	return func(s string) string { return mask.Command(redact(s)) }
}
