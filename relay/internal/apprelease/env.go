package apprelease

import (
	"bufio"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/apk"
)

// The relay settings the commands read.
const (
	EnvAppDir        = "GODBOT_RELAY_APP_DIR"
	EnvAppCertSHA256 = "GODBOT_RELAY_APP_CERT_SHA256"
)

// ParseEnvFile reads KEY=VALUE lines the way a systemd EnvironmentFile is
// usually written: blank lines and lines starting with # or ; are skipped,
// spaces around the key and the value are dropped, and one pair of matching
// single or double quotes around the value is removed. Escapes and line
// continuations are not interpreted.
func ParseEnvFile(r io.Reader) (map[string]string, error) {
	env := map[string]string{}
	sc := bufio.NewScanner(r)
	for n := 1; sc.Scan(); n++ {
		line := strings.TrimSpace(sc.Text())
		if line == "" || line[0] == '#' || line[0] == ';' {
			continue
		}
		key, value, ok := strings.Cut(line, "=")
		key = strings.TrimSpace(key)
		if !ok || key == "" || strings.ContainsAny(key, " \t") {
			return nil, fmt.Errorf("line %d is not KEY=VALUE", n)
		}
		value = strings.TrimSpace(value)
		if len(value) >= 2 && (value[0] == '"' || value[0] == '\'') && value[len(value)-1] == value[0] {
			value = value[1 : len(value)-1]
		}
		env[key] = value
	}
	if err := sc.Err(); err != nil {
		return nil, err
	}
	return env, nil
}

// LoadEnvFile reads an env file, such as /etc/godbot-relay/relay.env.
func LoadEnvFile(path string) (map[string]string, error) {
	f, err := os.Open(path)
	if errors.Is(err, fs.ErrNotExist) {
		return nil, fail(CodeBadInput, "--env-file %s does not exist", path)
	}
	if err != nil {
		return nil, fail(CodeIO, "--env-file: %v", err)
	}
	defer f.Close()
	env, err := ParseEnvFile(f)
	if err != nil {
		return nil, fail(CodeBadInput, "--env-file %s: %v", path, err)
	}
	return env, nil
}

// Settings are what the commands take from the relay's configuration.
type Settings struct {
	Dir string
	// Pins are the certificates in GODBOT_RELAY_APP_CERT_SHA256.
	Pins [][32]byte
}

// Resolve picks the App directory and the pinned certificates. dir, from
// the --dir flag, wins over envFile, which wins over lookup (the process
// environment). An empty value counts as unset, as it does for the relay.
func Resolve(dir string, envFile map[string]string, lookup func(string) (string, bool)) (Settings, error) {
	get := func(key string) string {
		if v := strings.TrimSpace(envFile[key]); v != "" {
			return v
		}
		if lookup != nil {
			v, _ := lookup(key)
			return strings.TrimSpace(v)
		}
		return ""
	}
	s := Settings{Dir: strings.TrimSpace(dir)}
	if s.Dir == "" {
		s.Dir = get(EnvAppDir)
	}
	pins, err := ParsePins(get(EnvAppCertSHA256))
	if err != nil {
		return Settings{}, fail(CodeBadInput, "%s: %v", EnvAppCertSHA256, err)
	}
	s.Pins = pins
	return s, nil
}

// ParsePins reads a comma-separated list of certificate fingerprints, each
// AB:CD:… or 64 hex digits.
func ParsePins(list string) ([][32]byte, error) {
	var pins [][32]byte
	for _, s := range strings.Split(list, ",") {
		if s = strings.TrimSpace(s); s == "" {
			continue
		}
		fp, err := apk.ParseFingerprint(s)
		if err != nil {
			return nil, err
		}
		pins = append(pins, fp)
	}
	return pins, nil
}

// UnionPins merges pin lists, dropping duplicates.
func UnionPins(lists ...[][32]byte) [][32]byte {
	var out [][32]byte
	seen := map[[32]byte]bool{}
	for _, l := range lists {
		for _, p := range l {
			if !seen[p] {
				seen[p] = true
				out = append(out, p)
			}
		}
	}
	return out
}
