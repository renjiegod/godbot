package migrate

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"os/signal"
	"path/filepath"
	"runtime"
	"syscall"

	"github.com/renjiegod/godbot/internal/secrets"
)

func vaultKeyMain(args []string, stdout, stderr io.Writer) int {
	flags := flag.NewFlagSet("godbot migrate vault-key", flag.ContinueOnError)
	flags.SetOutput(stderr)
	home := flags.String("home", os.Getenv("GODBOT_HOME"), "Godbot home (defaults to GODBOT_HOME or ~/.godbot)")
	if err := flags.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	fail := func(err error) int {
		fmt.Fprintln(stderr, "godbot migrate vault-key:", err)
		return 2
	}
	if flags.NArg() != 0 {
		return fail(errors.New("expected only an optional --home DIR"))
	}
	if runtime.GOOS != "darwin" {
		return fail(errors.New("vault-key migration is available on macOS"))
	}
	if *home == "" {
		userHome, err := os.UserHomeDir()
		if err != nil {
			return fail(err)
		}
		*home = filepath.Join(userHome, ".godbot")
	}
	absHome, err := filepath.Abs(*home)
	if err != nil {
		return fail(err)
	}
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	imported, err := importVaultKey(ctx, absHome)
	if err != nil {
		return fail(err)
	}
	return emit(stdout, map[string]bool{"imported": imported}, 0)
}

func importVaultKey(ctx context.Context, home string) (bool, error) {
	// The host and workspace commands share godbot.lock. The DSH importer
	// separately holds import.lock while it populates the same vault.
	releaseHost, err := lockHome(filepath.Join(home, "godbot.lock"))
	if errors.Is(err, ErrHomeBusy) {
		return false, errors.New("stop the running Godbot host before importing its vault key")
	}
	if err != nil {
		return false, fmt.Errorf("lock Godbot home: %w", err)
	}
	defer releaseHost()
	releaseImport, err := lockHome(filepath.Join(home, lockFile))
	if err != nil {
		return false, fmt.Errorf("lock DSH import: %w", err)
	}
	defer releaseImport()
	return secrets.ImportRuntimeKeychain(ctx, home)
}
