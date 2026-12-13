package migrate

import (
	"bytes"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/secrets"
)

func TestVaultKeyCommandRefusesBusyProfiles(t *testing.T) {
	if runtime.GOOS != "darwin" {
		t.Skip("vault-key is a macOS migration command")
	}
	for _, tc := range []struct {
		lock string
		want string
	}{
		{"godbot.lock", "stop the running Godbot host"},
		{lockFile, "lock DSH import"},
	} {
		t.Run(tc.lock, func(t *testing.T) {
			home := t.TempDir()
			t.Setenv("GODBOT_HOME", home)
			release, err := lockHome(filepath.Join(home, tc.lock))
			if err != nil {
				t.Fatal(err)
			}
			defer release()
			var stdout, stderr bytes.Buffer
			if code := Main([]string{"vault-key"}, &stdout, &stderr); code != 2 || stdout.Len() != 0 || !strings.Contains(stderr.String(), tc.want) {
				t.Fatalf("vault-key exit %d, stdout %q, stderr %q", code, stdout.String(), stderr.String())
			}
			if tc.lock == lockFile {
				// A failed import lock must not hold the host lock open.
				releaseHost, err := lockHome(filepath.Join(home, "godbot.lock"))
				if err != nil {
					t.Fatal(err)
				}
				releaseHost()
			}
		})
	}
}

func TestVaultKeyCommandWithNoVault(t *testing.T) {
	if runtime.GOOS != "darwin" {
		t.Skip("vault-key is a macOS migration command")
	}
	home := t.TempDir()
	t.Setenv("GODBOT_TEST", "0")
	t.Setenv(secrets.VaultFileEnv, "")
	var stdout, stderr bytes.Buffer
	if code := Main([]string{"vault-key", "--home", home}, &stdout, &stderr); code != 0 {
		t.Fatalf("vault-key exit %d, stderr %q", code, stderr.String())
	}
	var result map[string]bool
	err := json.Unmarshal(stdout.Bytes(), &result)
	if imported, present := result["imported"]; err != nil || len(result) != 1 || !present || imported {
		t.Fatalf("unexpected vault-key output %q", stdout.String())
	}
	if _, err := os.Stat(filepath.Join(home, "vault.json.keys")); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("an empty profile should have no key directory, stat: %v", err)
	}
}
