package hostrelease

import (
	"crypto/ed25519"
	"path/filepath"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/apprelease"
)

const (
	EnvHostDir          = "GODBOT_RELAY_HOST_DIR"
	EnvAppDir           = "GODBOT_RELAY_APP_DIR"
	EnvHostPublisherKey = "GODBOT_RELAY_HOST_PUBLISHER_KEY"
)

// Settings are what the host commands take from the relay's configuration.
type Settings struct {
	Dir  string
	Keys []ed25519.PublicKey
}

// LoadEnvFile reads an env file such as /etc/godbot-relay/relay.env.
func LoadEnvFile(path string) (map[string]string, error) {
	env, err := apprelease.LoadEnvFile(path)
	if err != nil {
		return nil, fail(apprelease.CodeOf(err), "%v", err)
	}
	return env, nil
}

// Resolve picks the host manifest directory and pinned publisher keys.
// --dir wins over GODBOT_RELAY_HOST_DIR, which defaults to <GODBOT_RELAY_APP_DIR>/host.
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
		s.Dir = get(EnvHostDir)
	}
	if s.Dir == "" {
		if appDir := get(EnvAppDir); appDir != "" {
			s.Dir = filepath.Join(appDir, "host")
		}
	}
	if raw := get(EnvHostPublisherKey); raw != "" {
		keys, err := ParsePublisherKeys(raw)
		if err != nil {
			return Settings{}, err
		}
		s.Keys = keys
	}
	return s, nil
}
