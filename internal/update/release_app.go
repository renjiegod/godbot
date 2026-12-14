package update

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"

	"github.com/renjiegod/godbot/internal/macosapp"
)

const (
	appInfo    = "Contents/Info.plist"
	appSeal    = "Contents/_CodeSignature/CodeResources"
	appIcon    = "Contents/Resources/Godbot.icns"
	maxAppIcon = 2 << 20
)

var appFiles = []string{appInfo, macosapp.Executable, appSeal, appIcon}

type releaseFiles struct {
	binary []byte
	app    map[string][]byte
}

func (f releaseFiles) executable() []byte {
	if f.app != nil {
		return f.app[macosapp.Executable]
	}
	return f.binary
}

func (f releaseFiles) appDigest() [sha256.Size]byte {
	if f.app == nil {
		return [sha256.Size]byte{}
	}
	members := make([]byte, 0, len(appFiles)*sha256.Size)
	for _, name := range appFiles {
		content, found := f.app[name]
		if !found {
			continue // Keep the recorded fingerprint of bundles from older releases.
		}
		digest := sha256.Sum256(content)
		members = append(members, digest[:]...)
	}
	return sha256.Sum256(members)
}

func releaseFilesFrom(archive []byte, allowApp bool) (releaseFiles, error) {
	if !allowApp {
		binary, err := binaryFrom(archive)
		return releaseFiles{binary: binary}, err
	}
	z, err := gzip.NewReader(bytes.NewReader(archive))
	if err != nil {
		return releaseFiles{}, err
	}
	defer z.Close()
	var files releaseFiles
	entries := tar.NewReader(z)
	for {
		header, err := entries.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			return releaseFiles{}, err
		}
		switch {
		case strings.TrimPrefix(header.Name, "./") == "godbot":
			if files.binary != nil {
				return releaseFiles{}, fmt.Errorf("%w: duplicate godbot executable", ErrRefused)
			}
			files.binary, err = readReleaseMember(entries, header, maxBinary)
		case allowApp && strings.HasPrefix(header.Name, macosapp.Name+"/"):
			name := strings.TrimPrefix(header.Name, macosapp.Name+"/")
			if files.app == nil {
				files.app = make(map[string][]byte)
			}
			if _, found := files.app[name]; found {
				return releaseFiles{}, fmt.Errorf("%w: duplicate Godbot.app member %s", ErrRefused, name)
			}
			limit := int64(maxSmallAsset)
			switch name {
			case appInfo, appSeal:
			case appIcon:
				limit = maxAppIcon
			case macosapp.Executable:
				limit = maxBinary
			default:
				return releaseFiles{}, fmt.Errorf("%w: unexpected Godbot.app member %s", ErrRefused, name)
			}
			files.app[name], err = readReleaseMember(entries, header, limit)
		}
		if err != nil {
			return releaseFiles{}, err
		}
	}
	if len(files.binary) == 0 {
		return releaseFiles{}, fmt.Errorf("%w: incomplete Godbot release archive", ErrRefused)
	}
	if files.app != nil {
		for _, name := range appFiles {
			if _, found := files.app[name]; !found && name != appIcon {
				return releaseFiles{}, fmt.Errorf("%w: incomplete Godbot release archive: missing %s", ErrRefused, name)
			}
		}
	}
	return files, nil
}

func readReleaseMember(entries *tar.Reader, header *tar.Header, limit int64) ([]byte, error) {
	if header.Typeflag != tar.TypeReg || header.Size <= 0 || header.Size > limit {
		return nil, fmt.Errorf("%w: invalid release member %s", ErrRefused, header.Name)
	}
	return io.ReadAll(entries)
}

func writeApp(dir string, files map[string][]byte) error {
	for _, name := range appFiles {
		content, found := files[name]
		if name == appIcon && !found {
			continue
		}
		path := filepath.Join(dir, name)
		if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
			return err
		}
		if name == macosapp.Executable {
			if err := writeExecutable(path, content); err != nil {
				return err
			}
		} else if err := os.WriteFile(path, content, 0o644); err != nil {
			return err
		}
	}
	return nil
}

func readApp(dir string) (map[string][]byte, error) {
	info, err := os.Lstat(dir)
	if err != nil {
		return nil, err
	}
	if !info.IsDir() {
		return nil, fmt.Errorf("%w: %s is not an app directory", ErrRefused, dir)
	}
	files := make(map[string][]byte, len(appFiles))
	for _, name := range appFiles {
		content, err := os.ReadFile(filepath.Join(dir, name))
		if name == appIcon && errors.Is(err, os.ErrNotExist) {
			continue
		}
		if err != nil {
			return nil, err
		}
		files[name] = content
	}
	return files, nil
}

func (c Config) publishedApp() string {
	if c.GOOS != "darwin" || filepath.Base(c.Bin) != "godbot" || macosapp.Bundle(c.Bin) != "" {
		return ""
	}
	return macosapp.ForCLI(c.Bin)
}

func (c Config) appActive(bundle string) bool {
	actual, err := filepath.EvalSymlinks(c.Bin)
	if err != nil {
		return false
	}
	expected, err := filepath.EvalSymlinks(filepath.Join(bundle, macosapp.Executable))
	return err == nil && actual == expected
}

// InstallMacApp adopts the app from the exact signed release already installed
// by a bootstrap or updater that only understands the flat executable.
func (c Config) InstallMacApp(ctx context.Context) (string, error) {
	bundle := c.publishedApp()
	if bundle == "" || CleanVersion(c.Current) == "" {
		return "", nil
	}
	if c.appActive(bundle) {
		return bundle, nil
	}
	cand, err := c.installVersion(ctx, c.Current)
	if err != nil {
		return "", err
	}
	archive, err := c.fetchArchive(ctx, *cand)
	if err != nil {
		return "", err
	}
	files, err := releaseFilesFrom(archive, true)
	if err != nil || files.app == nil {
		return "", err
	}
	lock, err := c.lockVersions()
	if err != nil {
		return "", err
	}
	defer lock.Close()
	if c.appActive(bundle) {
		return bundle, nil
	}
	data, err := os.ReadFile(c.Bin)
	if err != nil {
		return "", err
	}
	if !bytes.Equal(data, files.binary) {
		return "", fmt.Errorf("%w: the installed CLI is different from the verified release", ErrRefused)
	}
	state := c.ReadState()
	if state.Current != c.Current {
		return "", fmt.Errorf("%w: the current Godbot version changed", ErrRefused)
	}
	if err := c.writeState(state); err != nil {
		return "", err
	}
	keep := filepath.Join(c.versions(), c.Current, "godbot")
	if err := os.MkdirAll(filepath.Dir(keep), 0o700); err != nil {
		return "", err
	}
	if err := writeExecutable(keep, files.binary); err != nil {
		return "", err
	}
	if err := c.publishApp(ctx, bundle, files, c.Current); err != nil {
		return "", err
	}
	return bundle, nil
}

func (c Config) publishApp(ctx context.Context, bundle string, files releaseFiles, version string) error {
	dir := filepath.Dir(bundle)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	stage, err := os.MkdirTemp(dir, ".godbot-app-")
	if err != nil {
		return err
	}
	defer discardPublishedStage(stage)
	prepared := filepath.Join(stage, macosapp.Name)
	if err := writeApp(prepared, files.app); err != nil {
		return err
	}
	if err := verifyApp(ctx, prepared); err != nil {
		return err
	}
	if err := checkVersion(ctx, filepath.Join(prepared, macosapp.Executable), version); err != nil {
		return err
	}
	active := c.appActive(bundle)
	existing, err := readApp(bundle)
	var previous string
	if err == nil {
		previous = appFingerprint(releaseFiles{app: existing})
	} else if _, statErr := os.Lstat(bundle); !errors.Is(statErr, os.ErrNotExist) {
		return fmt.Errorf("could not use %s: %w", bundle, err)
	}
	next := appFingerprint(files)
	record := filepath.Join(c.versions(), "managed-app.json")
	if previous != "" && previous != next && !active {
		var saved managedApp
		data, err := os.ReadFile(record)
		if err != nil || json.Unmarshal(data, &saved) != nil || saved.Bundle != bundle ||
			(previous != saved.Previous && previous != saved.Next) {
			return fmt.Errorf("%w: %s already contains a different application", ErrRefused, bundle)
		}
	}
	if previous == next {
		if err := verifyApp(ctx, bundle); err != nil {
			return err
		}
	}
	// Record both possible owners before the swap. An interrupted rollback
	// or migration can then safely replace its own orphaned bundle.
	if err := writeUpdateJSON(record, managedApp{Bundle: bundle, Previous: previous, Next: next}); err != nil {
		return err
	}
	if active {
		return swapApp(prepared, bundle, true)
	}

	target := filepath.Join(bundle, macosapp.Executable)

	// Prepare the link before publishing the app. The link rename commits the
	// change. A retry can adopt a byte-identical app left by interruption.
	links, err := os.MkdirTemp(filepath.Dir(c.Bin), ".godbot-cli-")
	if err != nil {
		return err
	}
	defer os.RemoveAll(links)
	link := filepath.Join(links, "godbot")
	if err := os.Symlink(target, link); err != nil {
		return err
	}
	if previous != next {
		if err := swapApp(prepared, bundle, previous != ""); err != nil {
			return fmt.Errorf("could not install Godbot.app at %s: %w", bundle, err)
		}
	}
	return os.Rename(link, c.Bin)
}

type managedApp struct {
	Bundle   string
	Previous string
	Next     string
}

func appFingerprint(files releaseFiles) string {
	digest := files.appDigest()
	return hex.EncodeToString(digest[:])
}

func storeApp(bundle string, files map[string][]byte, check func(string) error) error {
	stage, err := os.MkdirTemp(filepath.Dir(bundle), ".godbot-app-")
	if err != nil {
		return err
	}
	defer os.RemoveAll(stage)
	prepared := filepath.Join(stage, macosapp.Name)
	if err := writeApp(prepared, files); err != nil {
		return err
	}
	if check != nil {
		if err := check(prepared); err != nil {
			return err
		}
	}
	_, err = os.Lstat(bundle)
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	return swapApp(prepared, bundle, err == nil)
}

func retireApp(bundle string) error {
	stage, err := os.MkdirTemp(filepath.Dir(bundle), ".godbot-app-")
	if err != nil {
		return err
	}
	defer discardPublishedStage(stage)
	return swapApp(bundle, filepath.Join(stage, macosapp.Name), false)
}

func readReleaseFiles(dir string, allowApp bool) (releaseFiles, error) {
	data, err := os.ReadFile(filepath.Join(dir, "godbot"))
	if err != nil {
		return releaseFiles{}, err
	}
	files := releaseFiles{binary: data}
	if allowApp {
		bundle := filepath.Join(dir, macosapp.Name)
		if _, err := os.Lstat(bundle); !errors.Is(err, os.ErrNotExist) {
			files.app, err = readApp(bundle)
			if err != nil {
				return releaseFiles{}, err
			}
		}
	}
	return files, nil
}
