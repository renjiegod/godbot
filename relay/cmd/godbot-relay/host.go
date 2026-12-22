package main

import (
	"crypto/ed25519"
	"encoding/base64"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/config"
	"github.com/renjiegod/godbot/relay/internal/hostrelease"
)

const hostUsage = `usage: godbot-relay host <command> [flags]

Check, publish or roll back the signed Go host release manifest served at
/host/latest.json. Runs next to the relay: the relay reads latest.json on
every request, so nothing is restarted.

commands:
  status    check latest.json against its schema, checksums and publisher keys
  publish   verify an Ed25519-signed Go host release and update latest.json
  rollback  restore a saved earlier host manifest

Every command prints progress on stderr and one line of JSON on stdout:
{"ok":true,"action":…,…} or {"ok":false,"code":…,"error":…}. The exit code is
0 on success, 1 on failure and 2 for a malformed command line.
Run "godbot-relay host <command> -h" for the command's flags.
`

func hostCommand(args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	if len(args) == 0 {
		fmt.Fprint(stderr, hostUsage)
		return hostUsageError(stdout, "", errors.New("missing command (use: status, publish, rollback)"))
	}
	hostname, _ := os.Hostname()
	rel := &hostrelease.Releaser{Log: stderr, Host: hostname}
	switch action, rest := args[0], args[1:]; action {
	case "status":
		return hostStatus(rel, rest, lookup, stdout, stderr)
	case "publish":
		return hostPublish(rel, rest, lookup, stdout, stderr)
	case "rollback":
		return hostRollback(rel, rest, lookup, stdout, stderr)
	case "help", "-h", "-help", "--help":
		fmt.Fprint(stderr, hostUsage)
		return hostUsageError(stdout, "", errors.New("help requested"))
	default:
		fmt.Fprint(stderr, hostUsage)
		return hostUsageError(stdout, "", fmt.Errorf("unknown command %q (use: status, publish, rollback)", action))
	}
}

type hostFlags struct {
	*flag.FlagSet
	dir, envFile string
	keys         hostKeyFlag
}

type hostKeyFlag struct{ keys []ed25519.PublicKey }

func (k *hostKeyFlag) String() string {
	if k == nil {
		return ""
	}
	parts := make([]string, len(k.keys))
	for i, key := range k.keys {
		parts[i] = base64.StdEncoding.EncodeToString(key)
	}
	return strings.Join(parts, ",")
}

func (k *hostKeyFlag) Set(v string) error {
	keys, err := hostrelease.ParsePublisherKeys(v)
	if err != nil {
		return err
	}
	if len(keys) == 0 {
		return errors.New("no publisher key given")
	}
	k.keys = append(k.keys, keys...)
	return nil
}

func newHostFlags(action, synopsis string, stderr io.Writer) *hostFlags {
	f := &hostFlags{FlagSet: flag.NewFlagSet("host "+action, flag.ContinueOnError)}
	f.SetOutput(stderr)
	f.Usage = func() {
		fmt.Fprintf(stderr, "usage: godbot-relay host %s %s\n\nflags:\n", action, synopsis)
		f.PrintDefaults()
	}
	f.StringVar(&f.dir, "dir", "", "the host manifest `directory` (default: GODBOT_RELAY_HOST_DIR or <GODBOT_RELAY_APP_DIR>/host)")
	f.StringVar(&f.envFile, "env-file", "", "read GODBOT_RELAY_HOST_DIR / GODBOT_RELAY_APP_DIR / GODBOT_RELAY_HOST_PUBLISHER_KEY from a systemd EnvironmentFile at `path`")
	f.Var(&f.keys, "publisher-key", "trusted base64 Ed25519 publisher public `key` (repeatable or comma-separated); merges with GODBOT_RELAY_HOST_PUBLISHER_KEY")
	return f
}

func (f *hostFlags) action() string { return strings.TrimPrefix(f.Name(), "host ") }

func (f *hostFlags) parse(args []string, stdout io.Writer) (int, bool) {
	if err := f.Parse(args); err != nil {
		return hostUsageError(stdout, f.action(), err), false
	}
	if f.NArg() > 0 {
		f.Usage()
		return hostUsageError(stdout, f.action(), fmt.Errorf("unexpected argument %q", f.Arg(0))), false
	}
	return 0, true
}

func (f *hostFlags) settings(lookup config.Lookup) (hostrelease.Settings, error) {
	var env map[string]string
	if f.envFile != "" {
		var err error
		if env, err = hostrelease.LoadEnvFile(f.envFile); err != nil {
			return hostrelease.Settings{}, err
		}
	}
	s, err := hostrelease.Resolve(f.dir, env, lookup)
	if err != nil {
		return hostrelease.Settings{}, err
	}
	s.Keys = hostrelease.UnionKeys(f.keys.keys, s.Keys)
	return s, nil
}

func hostStatus(rel *hostrelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newHostFlags("status", "[--dir DIR] [--env-file PATH] [--publisher-key BASE64]", stderr)
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	s, err := f.settings(lookup)
	if err != nil {
		return hostFailure(stdout, "status", err)
	}
	rep, err := rel.Status(hostrelease.StatusOptions(s))
	if rep == nil {
		return hostFailure(stdout, "status", err)
	}
	out := struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		Code   string `json:"code,omitempty"`
		Error  string `json:"error,omitempty"`
		*hostrelease.StatusReport
	}{OK: err == nil, Action: "status", StatusReport: rep}
	if err != nil {
		out.Code, out.Error = hostrelease.CodeOf(err), err.Error()
		writeJSONLine(stdout, out)
		return 1
	}
	writeJSONLine(stdout, out)
	return 0
}

func hostPublish(rel *hostrelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newHostFlags("publish", "--entry FILE [--sums FILE] [--sig FILE] [--publisher-key BASE64] [flags]", stderr)
	var o hostrelease.PublishOptions
	f.StringVar(&o.EntryFile, "entry", "", "JSON file describing the release entry (required)")
	f.StringVar(&o.SumsFile, "sums", "", "SHA256SUMS file to embed and verify (optional if already inside --entry)")
	f.StringVar(&o.SigFile, "sig", "", "SHA256SUMS.sig file to embed and verify (optional if already inside --entry)")
	f.StringVar(&o.Repo, "repo", hostrelease.DefaultRepo, "GitHub release repository owner/name")
	f.BoolVar(&o.AllowUnpinned, "allow-unpinned", false, "publish without pinning a publisher key")
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	if o.EntryFile == "" {
		f.Usage()
		return hostUsageError(stdout, "publish", errors.New("--entry is required"))
	}
	s, err := f.settings(lookup)
	if err != nil {
		return hostFailure(stdout, "publish", err)
	}
	o.Dir, o.Keys = s.Dir, s.Keys
	res, err := rel.Publish(o)
	if err != nil {
		return hostFailure(stdout, "publish", err)
	}
	writeJSONLine(stdout, struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		*hostrelease.PublishResult
	}{true, "publish", res})
	return 0
}

func hostRollback(rel *hostrelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newHostFlags("rollback", "[--to-version X.Y.Z] [--dir DIR] [--env-file PATH] [--publisher-key BASE64]", stderr)
	to := f.String("to-version", "", "the host version to restore (default: newest saved older manifest)")
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	s, err := f.settings(lookup)
	if err != nil {
		return hostFailure(stdout, "rollback", err)
	}
	res, err := rel.Rollback(hostrelease.RollbackOptions{Dir: s.Dir, ToVersion: *to, Keys: s.Keys})
	if err != nil {
		return hostFailure(stdout, "rollback", err)
	}
	writeJSONLine(stdout, struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		*hostrelease.RollbackResult
	}{true, "rollback", res})
	return 0
}

func hostFailure(stdout io.Writer, action string, err error) int {
	writeJSONLine(stdout, appError{Action: action, Code: hostrelease.CodeOf(err), Error: err.Error()})
	return 1
}

func hostUsageError(stdout io.Writer, action string, err error) int {
	writeJSONLine(stdout, appError{Action: action, Code: hostrelease.CodeBadInput, Error: err.Error()})
	return 2
}
