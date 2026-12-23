package migrate

import (
	"context"
	"encoding/json"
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

// ErrHomeBusy reports that another process holds the Godbot home lock.
var ErrHomeBusy = errors.New("another operation is running on this home")

const migrateUsage = `Usage: godbot migrate <command> [flags]

Commands:
  vault-key  Import a macOS Keychain vault key into local storage (--home DIR)`

// Main runs `godbot migrate ...` and returns the exit code.
func Main(args []string, stdout, stderr io.Writer) int {
	if len(args) == 0 || args[0] == "--help" || args[0] == "-h" || args[0] == "help" {
		fmt.Fprintln(stdout, migrateUsage)
		return 0
	}
	if args[0] == "vault-key" {
		return vaultKeyMain(args[1:], stdout, stderr)
	}
	fmt.Fprintf(stderr, "godbot migrate: unknown command %q\n%s\n", args[0], migrateUsage)
	return 2
}

func emit(w io.Writer, value any, code int) int {
	data, err := json.MarshalIndent(value, "", "  ")
	if err != nil {
		return 2
	}
	fmt.Fprintln(w, string(data))
	return code
}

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
	releaseHost, err := lockHome(filepath.Join(home, "godbot.lock"))
	if errors.Is(err, ErrHomeBusy) {
		return false, errors.New("stop the running Godbot host before importing its vault key")
	}
	if err != nil {
		return false, fmt.Errorf("lock Godbot home: %w", err)
	}
	defer releaseHost()
	return secrets.ImportRuntimeKeychain(ctx, home)
}
