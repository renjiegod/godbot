package main

import (
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/apk"
	"github.com/renjiegod/godbot/relay/internal/apprelease"
	"github.com/renjiegod/godbot/relay/internal/config"
)

const appUsage = `usage: godbot-relay app <command> [flags]

Check, publish or roll back the App release in GODBOT_RELAY_APP_DIR. Runs on
its own next to the relay: the relay reads latest.json on every request, so
nothing is restarted.

commands:
  status    check latest.json against the files it names
  publish   verify an APK and make it the release latest.json names
  rollback  point latest.json back at a saved earlier manifest

Every command prints progress on stderr and one line of JSON on stdout:
{"ok":true,"action":…,…} or {"ok":false,"code":…,"error":…}. The exit code is
0 on success, 1 on failure and 2 for a malformed command line.
Run "godbot-relay app <command> -h" for the command's flags.
`

// appCommand runs godbot-relay app and returns the exit code.
func appCommand(args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	if len(args) == 0 {
		fmt.Fprint(stderr, appUsage)
		return appUsageError(stdout, "", errors.New("missing command (use: status, publish, rollback)"))
	}
	host, _ := os.Hostname()
	rel := &apprelease.Releaser{Log: stderr, Host: host}
	switch action, args := args[0], args[1:]; action {
	case "status":
		return appStatus(rel, args, lookup, stdout, stderr)
	case "publish":
		return appPublish(rel, args, lookup, stdout, stderr)
	case "rollback":
		return appRollback(rel, args, lookup, stdout, stderr)
	case "help", "-h", "-help", "--help":
		fmt.Fprint(stderr, appUsage)
		return appUsageError(stdout, "", errors.New("help requested"))
	default:
		fmt.Fprint(stderr, appUsage)
		return appUsageError(stdout, "", fmt.Errorf("unknown command %q (use: status, publish, rollback)", action))
	}
}

// appFlags are the flags every app command takes.
type appFlags struct {
	*flag.FlagSet
	dir, envFile string
}

func newAppFlags(action, synopsis string, stderr io.Writer) *appFlags {
	f := &appFlags{FlagSet: flag.NewFlagSet("app "+action, flag.ContinueOnError)}
	f.SetOutput(stderr)
	f.Usage = func() {
		fmt.Fprintf(stderr, "usage: godbot-relay app %s %s\n\nflags:\n", action, synopsis)
		f.PrintDefaults()
	}
	f.StringVar(&f.dir, "dir", "", "the App `directory` (default: GODBOT_RELAY_APP_DIR)")
	f.StringVar(&f.envFile, "env-file", "", "read GODBOT_RELAY_APP_DIR and GODBOT_RELAY_APP_CERT_SHA256 from a systemd EnvironmentFile at `path`, such as /etc/godbot-relay/relay.env")
	return f
}

// parse reads the command line; a usage error has been reported when it
// fails.
func (f *appFlags) parse(args []string, stdout io.Writer) (int, bool) {
	if err := f.Parse(args); err != nil {
		return appUsageError(stdout, f.action(), err), false
	}
	if f.NArg() > 0 {
		f.Usage()
		return appUsageError(stdout, f.action(), fmt.Errorf("unexpected argument %q", f.Arg(0))), false
	}
	return 0, true
}

func (f *appFlags) action() string { return strings.TrimPrefix(f.Name(), "app ") }

// settings resolves --dir and the pins: flag, then --env-file, then the
// environment.
func (f *appFlags) settings(lookup config.Lookup) (apprelease.Settings, error) {
	var env map[string]string
	if f.envFile != "" {
		var err error
		if env, err = apprelease.LoadEnvFile(f.envFile); err != nil {
			return apprelease.Settings{}, err
		}
	}
	return apprelease.Resolve(f.dir, env, lookup)
}

// isSet reports whether the flag was given on the command line.
func (f *appFlags) isSet(name string) bool {
	set := false
	f.Visit(func(fl *flag.Flag) { set = set || fl.Name == name })
	return set
}

// pinFlag collects --cert-sha256 values, repeated or comma-separated.
type pinFlag struct{ pins [][32]byte }

func (p *pinFlag) String() string {
	if p == nil {
		return ""
	}
	s := make([]string, len(p.pins))
	for i, fp := range p.pins {
		s[i] = apk.FormatFingerprint(fp)
	}
	return strings.Join(s, ",")
}

func (p *pinFlag) Set(v string) error {
	pins, err := apprelease.ParsePins(v)
	if err != nil {
		return err
	}
	if len(pins) == 0 {
		return errors.New("no fingerprint given")
	}
	p.pins = append(p.pins, pins...)
	return nil
}

func appStatus(rel *apprelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newAppFlags("status", "[--dir DIR] [--env-file PATH] [--deep]", stderr)
	deep := f.Bool("deep", false, "also decompress the gzip copy and compare it with the APK")
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	s, err := f.settings(lookup)
	if err != nil {
		return appFailure(stdout, "status", err)
	}
	rep, err := rel.Status(apprelease.StatusOptions{Dir: s.Dir, Deep: *deep, Pins: s.Pins})
	if rep == nil {
		return appFailure(stdout, "status", err)
	}
	out := struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		Code   string `json:"code,omitempty"`
		Error  string `json:"error,omitempty"`
		*apprelease.StatusReport
	}{OK: err == nil, Action: "status", StatusReport: rep}
	if err != nil {
		out.Code, out.Error = apprelease.CodeOf(err), err.Error()
		writeJSONLine(stdout, out)
		return 1
	}
	writeJSONLine(stdout, out)
	return 0
}

func appPublish(rel *apprelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newAppFlags("publish", "[--apk FILE | --url HTTPS_URL] --version-name X.Y.Z --version-code N --sha256 HEX [flags]", stderr)
	var o apprelease.PublishOptions
	var pins pinFlag
	f.StringVar(&o.APK, "apk", "", "the APK `file` to publish (required unless --url is given)")
	f.StringVar(&o.Gzip, "gz", "", "the APK's gzip copy, a `file` made with gzip -9 -k -n (optional; not allowed with --url)")
	f.StringVar(&o.URL, "url", "", "external HTTPS download `URL` for latest.json, such as a GitHub Release asset; skips copying an APK into --dir (requires --size)")
	f.StringVar(&o.VersionName, "version-name", "", "the APK's versionName, such as 0.1.22 (required)")
	f.Int64Var(&o.VersionCode, "version-code", 0, "the APK's versionCode, 1 to 2100000000 (required)")
	f.StringVar(&o.SHA256, "sha256", "", "the APK's SHA-256, 64 hex digits (required)")
	f.Int64Var(&o.Size, "size", 0, "the APK's size in bytes; required with --url, checked when given with --apk")
	f.StringVar(&o.Notes, "notes", "", "release notes for latest.json, at most 2000 characters")
	f.Var(&pins, "cert-sha256", "an accepted signer certificate `fingerprint`, its SHA-256 as AB:CD:… or hex; repeat or separate with commas. Adds to GODBOT_RELAY_APP_CERT_SHA256")
	f.BoolVar(&o.AllowUnpinned, "allow-unpinned", false, "publish even though no certificate is pinned")
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	if f.isSet("size") && o.Size <= 0 {
		f.Usage()
		return appUsageError(stdout, "publish", fmt.Errorf("--size must be a positive number of bytes, got %d", o.Size))
	}
	if err := o.Validate(); err != nil {
		f.Usage()
		return appUsageError(stdout, "publish", err)
	}
	s, err := f.settings(lookup)
	if err != nil {
		return appFailure(stdout, "publish", err)
	}
	o.Dir, o.Pins = s.Dir, apprelease.UnionPins(pins.pins, s.Pins)
	res, err := rel.Publish(o)
	if err != nil {
		return appFailure(stdout, "publish", err)
	}
	writeJSONLine(stdout, struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		*apprelease.PublishResult
	}{true, "publish", res})
	return 0
}

func appRollback(rel *apprelease.Releaser, args []string, lookup config.Lookup, stdout, stderr io.Writer) int {
	f := newAppFlags("rollback", "[--to-version-code N] [--dir DIR] [--env-file PATH]", stderr)
	to := f.Int64("to-version-code", 0, "the versionCode to go back to (default: the newest saved manifest below the current one)")
	if code, ok := f.parse(args, stdout); !ok {
		return code
	}
	if f.isSet("to-version-code") && (*to < 1 || *to > 2100000000) {
		f.Usage()
		return appUsageError(stdout, "rollback", fmt.Errorf("--to-version-code must be from 1 to 2100000000, got %d", *to))
	}
	s, err := f.settings(lookup)
	if err != nil {
		return appFailure(stdout, "rollback", err)
	}
	res, err := rel.Rollback(apprelease.RollbackOptions{Dir: s.Dir, ToVersionCode: *to})
	if err != nil {
		return appFailure(stdout, "rollback", err)
	}
	writeJSONLine(stdout, struct {
		OK     bool   `json:"ok"`
		Action string `json:"action"`
		*apprelease.RollbackResult
	}{true, "rollback", res})
	return 0
}

type appError struct {
	OK     bool   `json:"ok"`
	Action string `json:"action,omitempty"`
	Code   string `json:"code"`
	Error  string `json:"error"`
}

// appFailure reports a failed command: exit code 1.
func appFailure(stdout io.Writer, action string, err error) int {
	writeJSONLine(stdout, appError{Action: action, Code: apprelease.CodeOf(err), Error: err.Error()})
	return 1
}

// appUsageError reports a malformed command line: exit code 2.
func appUsageError(stdout io.Writer, action string, err error) int {
	writeJSONLine(stdout, appError{Action: action, Code: apprelease.CodeBadInput, Error: err.Error()})
	return 2
}

// writeJSONLine writes v as a single line of JSON.
func writeJSONLine(w io.Writer, v any) {
	enc := json.NewEncoder(w)
	enc.SetEscapeHTML(false)
	_ = enc.Encode(v)
}
