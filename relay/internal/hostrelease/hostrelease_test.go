package hostrelease

import (
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func makeSignedEntry(t *testing.T, priv ed25519.PrivateKey, version string) ReleaseEntry {
	t.Helper()
	tag := "v" + version
	assets := map[string]PlatformAsset{}
	var sums strings.Builder
	for i, platform := range RequiredPlatforms {
		name := "godbot-" + version + "-" + platform + ".tar.gz"
		sum := sha256.Sum256([]byte(name))
		digest := hex.EncodeToString(sum[:])
		sums.WriteString(digest + "  " + name + "\n")
		assets[platform] = PlatformAsset{
			Name:   name,
			URL:    "https://github.com/renjiegod/godbot/releases/download/" + tag + "/" + name,
			Size:   int64(1000 + i),
			SHA256: digest,
		}
	}
	sumsText := sums.String()
	sig := base64.StdEncoding.EncodeToString(ed25519.Sign(priv, []byte(sumsText)))
	return ReleaseEntry{
		Version:    version,
		Tag:        tag,
		Prerelease: strings.Contains(version, "-"),
		Notes:      "Release " + version,
		Sums:       sumsText,
		Sig:        sig,
		SumsURL:    "https://github.com/renjiegod/godbot/releases/download/" + tag + "/SHA256SUMS",
		SigURL:     "https://github.com/renjiegod/godbot/releases/download/" + tag + "/SHA256SUMS.sig",
		Assets:     assets,
	}
}

func TestPublishStatusRollbackFlow(t *testing.T) {
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	parent := t.TempDir()
	dir := filepath.Join(parent, "host")
	now := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	rel := &Releaser{Now: func() time.Time { return now }, Host: "test-relay"}

	e1 := makeSignedEntry(t, priv, "2.0.19")
	res, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e1, Keys: []ed25519.PublicKey{pub}})
	if err != nil {
		t.Fatalf("publish 2.0.19: %v", err)
	}
	if res.Unchanged || res.Manifest.Stable == nil || res.Manifest.Stable.Version != "2.0.19" || res.PublisherSHA256 == "" {
		t.Fatalf("unexpected publish result: %+v", res)
	}

	// Idempotent re-publish returns Unchanged=true.
	res2, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e1, Keys: []ed25519.PublicKey{pub}})
	if err != nil || !res2.Unchanged {
		t.Fatalf("idempotent publish: %+v %v", res2, err)
	}

	// Prerelease newer than stable coexists with stable.
	now = now.Add(time.Minute)
	pre := makeSignedEntry(t, priv, "2.0.20-rc.1")
	resPre, err := rel.Publish(PublishOptions{Dir: dir, Entry: &pre, Keys: []ed25519.PublicKey{pub}})
	if err != nil || resPre.Manifest.Stable.Version != "2.0.19" || resPre.Manifest.Prerelease == nil || resPre.Manifest.Prerelease.Version != "2.0.20-rc.1" {
		t.Fatalf("prerelease publish: %+v %v", resPre, err)
	}

	// Newer stable supersedes older prerelease.
	now = now.Add(time.Minute)
	e2 := makeSignedEntry(t, priv, "2.0.20")
	resStable, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e2, Keys: []ed25519.PublicKey{pub}})
	if err != nil || resStable.Manifest.Stable.Version != "2.0.20" || resStable.Manifest.Prerelease != nil {
		t.Fatalf("stable superseding prerelease: %+v %v", resStable, err)
	}

	// Downgrade is refused.
	if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e1, Keys: []ed25519.PublicKey{pub}}); CodeOf(err) != CodeVersionNotNewer {
		t.Fatalf("downgrade expected version-not-newer, got %v", err)
	}

	// Status verifies signatures and lists backups + log.
	st, err := rel.Status(StatusOptions{Dir: dir, Keys: []ed25519.PublicKey{pub}})
	if err != nil || st.Manifest.Stable.Version != "2.0.20" || len(st.Previous) < 2 || len(st.Log) != 3 {
		t.Fatalf("status: %+v %v", st, err)
	}

	// Rollback restores 2.0.19.
	now = now.Add(time.Minute)
	rb, err := rel.Rollback(RollbackOptions{Dir: dir, ToVersion: "2.0.19", Keys: []ed25519.PublicKey{pub}})
	if err != nil || rb.To.Stable == nil || rb.To.Stable.Version != "2.0.19" {
		t.Fatalf("rollback: %+v %v", rb, err)
	}
}

func TestPublishRefusesTamperedInputs(t *testing.T) {
	pub, priv, _ := ed25519.GenerateKey(rand.Reader)
	_, otherPriv, _ := ed25519.GenerateKey(rand.Reader)
	dir := t.TempDir()
	rel := &Releaser{}

	t.Run("unpinned", func(t *testing.T) {
		e := makeSignedEntry(t, priv, "2.0.20")
		if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e}); CodeOf(err) != CodeUnpinned {
			t.Fatalf("got %v", err)
		}
	})
	t.Run("wrong signer", func(t *testing.T) {
		e := makeSignedEntry(t, otherPriv, "2.0.20")
		if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e, Keys: []ed25519.PublicKey{pub}}); CodeOf(err) != CodeBadSignature {
			t.Fatalf("got %v", err)
		}
	})
	t.Run("sha256 mismatch", func(t *testing.T) {
		e := makeSignedEntry(t, priv, "2.0.20")
		a := e.Assets["darwin-arm64"]
		a.SHA256 = strings.Repeat("0", 64)
		e.Assets["darwin-arm64"] = a
		if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e, Keys: []ed25519.PublicKey{pub}}); CodeOf(err) != CodeSHA256Mismatch {
			t.Fatalf("got %v", err)
		}
	})
	t.Run("missing platform", func(t *testing.T) {
		e := makeSignedEntry(t, priv, "2.0.20")
		delete(e.Assets, "linux-amd64")
		if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e, Keys: []ed25519.PublicKey{pub}}); CodeOf(err) != CodeMissingAsset {
			t.Fatalf("got %v", err)
		}
	})
	t.Run("http url rejected", func(t *testing.T) {
		e := makeSignedEntry(t, priv, "2.0.20")
		a := e.Assets["darwin-arm64"]
		a.URL = "http://insecure.example/godbot.tar.gz"
		e.Assets["darwin-arm64"] = a
		if _, err := rel.Publish(PublishOptions{Dir: dir, Entry: &e, Keys: []ed25519.PublicKey{pub}}); CodeOf(err) != CodeBadInput {
			t.Fatalf("got %v", err)
		}
	})
	if _, err := os.Stat(filepath.Join(dir, manifestName)); !os.IsNotExist(err) {
		t.Fatalf("refused publishes must not create latest.json")
	}
}

func TestPublishFromFilesAndResolveEnv(t *testing.T) {
	pub, priv, _ := ed25519.GenerateKey(rand.Reader)
	pubB64 := base64.StdEncoding.EncodeToString(pub)
	tmp := t.TempDir()
	appDir := filepath.Join(tmp, "app")
	if err := os.MkdirAll(appDir, 0o755); err != nil {
		t.Fatal(err)
	}
	envPath := filepath.Join(tmp, "relay.env")
	if err := os.WriteFile(envPath, []byte("GODBOT_RELAY_APP_DIR="+appDir+"\nGODBOT_RELAY_HOST_PUBLISHER_KEY="+pubB64+"\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	envMap, err := LoadEnvFile(envPath)
	if err != nil {
		t.Fatal(err)
	}
	settings, err := Resolve("", envMap, nil)
	if err != nil || settings.Dir != filepath.Join(appDir, "host") || len(settings.Keys) != 1 {
		t.Fatalf("resolve: %+v %v", settings, err)
	}

	e := makeSignedEntry(t, priv, "2.0.21")
	sumsPath := filepath.Join(tmp, "SHA256SUMS")
	sigPath := filepath.Join(tmp, "SHA256SUMS.sig")
	entryPath := filepath.Join(tmp, "entry.json")
	_ = os.WriteFile(sumsPath, []byte(e.Sums), 0o600)
	_ = os.WriteFile(sigPath, []byte(e.Sig+"\n"), 0o600)
	e.Sums, e.Sig = "", ""
	raw, _ := json.Marshal(e)
	_ = os.WriteFile(entryPath, raw, 0o600)

	rel := &Releaser{}
	res, err := rel.Publish(PublishOptions{
		Dir:       settings.Dir,
		EntryFile: entryPath,
		SumsFile:  sumsPath,
		SigFile:   sigPath,
		Keys:      settings.Keys,
	})
	if err != nil || res.Manifest.Stable.Version != "2.0.21" {
		t.Fatalf("publish from files: %+v %v", res, err)
	}
}
