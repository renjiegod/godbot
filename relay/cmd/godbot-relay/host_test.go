package main

import (
	"bytes"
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

	"github.com/renjiegod/godbot/relay/internal/hostrelease"
)

func TestHostCLICommands(t *testing.T) {
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	pubB64 := base64.StdEncoding.EncodeToString(pub)
	tmp := t.TempDir()
	hostDir := filepath.Join(tmp, "host")
	if err := os.MkdirAll(hostDir, 0o755); err != nil {
		t.Fatal(err)
	}

	writeEntry := func(version string) (string, string, string) {
		tag := "v" + version
		assets := map[string]hostrelease.PlatformAsset{}
		var sums strings.Builder
		for i, platform := range hostrelease.RequiredPlatforms {
			name := "godbot-" + version + "-" + platform + ".tar.gz"
			sum := sha256.Sum256([]byte(name))
			d := hex.EncodeToString(sum[:])
			sums.WriteString(d + "  " + name + "\n")
			assets[platform] = hostrelease.PlatformAsset{
				Name:   name,
				URL:    "https://github.com/renjiegod/godbot/releases/download/" + tag + "/" + name,
				Size:   int64(2000 + i),
				SHA256: d,
			}
		}
		sumsPath := filepath.Join(tmp, "SHA256SUMS-"+version)
		sigPath := filepath.Join(tmp, "SHA256SUMS-"+version+".sig")
		entryPath := filepath.Join(tmp, "entry-"+version+".json")
		_ = os.WriteFile(sumsPath, []byte(sums.String()), 0o600)
		_ = os.WriteFile(sigPath, []byte(base64.StdEncoding.EncodeToString(ed25519.Sign(priv, []byte(sums.String())))+"\n"), 0o600)
		entry := hostrelease.ReleaseEntry{
			Version:    version,
			Tag:        tag,
			Prerelease: strings.Contains(version, "-"),
			Notes:      "Notes " + version,
			SumsURL:    "https://github.com/renjiegod/godbot/releases/download/" + tag + "/SHA256SUMS",
			SigURL:     "https://github.com/renjiegod/godbot/releases/download/" + tag + "/SHA256SUMS.sig",
			Assets:     assets,
		}
		raw, _ := json.Marshal(entry)
		_ = os.WriteFile(entryPath, raw, 0o600)
		return entryPath, sumsPath, sigPath
	}

	lookup := func(string) (string, bool) { return "", false }
	runCLI := func(args ...string) (int, map[string]any) {
		var out, errBuf bytes.Buffer
		code := hostCommand(args, lookup, &out, &errBuf)
		var parsed map[string]any
		if err := json.Unmarshal(out.Bytes(), &parsed); err != nil {
			t.Fatalf("CLI %v invalid JSON %q (stderr %q): %v", args, out.String(), errBuf.String(), err)
		}
		return code, parsed
	}

	entry1, sums1, sig1 := writeEntry("2.0.19")
	code, res := runCLI("publish", "--dir", hostDir, "--entry", entry1, "--sums", sums1, "--sig", sig1, "--publisher-key", pubB64)
	if code != 0 || res["ok"] != true {
		t.Fatalf("publish 2.0.19: code=%d res=%v", code, res)
	}
	entry2, sums2, sig2 := writeEntry("2.0.20")
	code, res = runCLI("publish", "--dir", hostDir, "--entry", entry2, "--sums", sums2, "--sig", sig2, "--publisher-key", pubB64)
	if code != 0 || res["ok"] != true {
		t.Fatalf("publish 2.0.20: code=%d res=%v", code, res)
	}
	code, res = runCLI("status", "--dir", hostDir, "--publisher-key", pubB64)
	if code != 0 || res["ok"] != true {
		t.Fatalf("status: code=%d res=%v", code, res)
	}
	code, res = runCLI("rollback", "--dir", hostDir, "--to-version", "2.0.19", "--publisher-key", pubB64)
	if code != 0 || res["ok"] != true {
		t.Fatalf("rollback: code=%d res=%v", code, res)
	}
	code, res = runCLI("publish", "--dir", hostDir)
	if code != 2 || res["code"] != hostrelease.CodeBadInput {
		t.Fatalf("missing --entry: code=%d res=%v", code, res)
	}
}
