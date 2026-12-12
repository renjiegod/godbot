package app

import (
	"bytes"
	"io"
	"os"
	"path/filepath"
	"testing"
)

func TestSupervisorRelaunchesHealthyWorkerAtSameVersion(t *testing.T) {
	dir := t.TempDir()
	t.Setenv("GODBOT_HOME", dir)
	bin := filepath.Join(dir, "worker")
	script := `#!/bin/sh
set -eu
test "$GODBOT_MANAGED_HOST_RESTART_V1" = 1
echo '{"version":"1.0.0"}' >&3
if test ! -f "$GODBOT_HOME/owner-seed"; then
  dd bs=32 count=1 <&4 > "$GODBOT_HOME/owner-seed" 2>/dev/null
  exit 75
fi
dd bs=32 count=1 <&4 2>/dev/null | cmp - "$GODBOT_HOME/owner-seed"
touch "$GODBOT_HOME/relaunched"
`
	if err := os.WriteFile(bin, []byte(script), 0700); err != nil {
		t.Fatal(err)
	}
	var stderr bytes.Buffer
	if code := superviseMain([]string{"--bin", bin, "--listen", "127.0.0.1:3099"}, "1.0.0", io.Discard, &stderr); code != 0 {
		t.Fatalf("supervisor exit %d: %s", code, stderr.String())
	}
	if _, err := os.Stat(filepath.Join(dir, "relaunched")); err != nil {
		t.Fatal("the same-version worker was not relaunched with the original owner seed")
	}
}
