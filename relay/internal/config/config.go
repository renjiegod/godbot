// Package config reads the relay's settings from GODBOT_RELAY_* environment
// variables (IMPLEMENTATION_PLAN.md §5.4).
package config

import (
	"fmt"
	"math"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"github.com/renjiegod/godbot/relay/internal/gateway"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
)

// Config is the relay configuration.
type Config struct {
	TURNCredentialsFile  string
	Host                 string
	Port                 int
	DataPath             string
	TrustProxy           bool
	MaxSockets           int
	MaxLinks             int
	MaxSocketsPerAddress int
	MaxNewDevicesPerHour      int
	MaxBytesPerHour           int64
	MaxBytesPerHourPerAccount int64
	AccountRequestsPerMinute  int
	DeviceTTL                 time.Duration
	Metrics                   bool
	FCMCredentials            string
	FCMEndpoint               string
	FCMTokenURL               string
	AppDir                    string
	HostDir                   string
	AppPackage                string
	AppCertSHA256             []string
	GitHub                    githublogin.Settings
	AuthProvidersFile         string
	AuthProvidersJSON         string
	AuthProviders             []authlogin.ProviderConfig
	DisablePasswordLogin      bool
	DisablePasswordRegister   bool
	RequireAccount            bool
	// AdminTokenSHA256 is the hex SHA-256 of the admin page's token; empty
	// turns the admin page off.
	AdminTokenSHA256 string
}

// Lookup is os.LookupEnv.
type Lookup func(string) (string, bool)

var (
	fingerprint = regexp.MustCompile(`^([0-9A-F]{2}:){31}[0-9A-F]{2}$`)
	sha256Hex   = regexp.MustCompile(`^[0-9a-f]{64}$`)
)

// FromEnv reads the configuration. An unset or empty variable takes its
// default; a malformed value is an error.
func FromEnv(lookup Lookup) (Config, error) {
	c := Config{
		Host:                     "0.0.0.0",
		Port:                     8787,
		MaxSockets:               gateway.DefaultMaxSockets,
		MaxLinks:                 gateway.DefaultMaxLinks,
		MaxSocketsPerAddress:     gateway.DefaultMaxSocketsPerAddress,
		MaxNewDevicesPerHour:     gateway.DefaultMaxNewDevicesPerHour,
		MaxBytesPerHour:          gateway.DefaultMaxBytesPerHour,
		AccountRequestsPerMinute: gateway.DefaultAccountRequestsPerMinute,
		Metrics:                  true,
	}
	get := func(name string) (string, bool) {
		v, ok := lookup(name)
		v = strings.TrimSpace(v)
		return v, ok && v != ""
	}
	var errs []string
	intVar := func(name string, dst *int, min, max int) {
		if v, ok := get(name); ok {
			n, err := strconv.Atoi(v)
			if err != nil || n < min || n > max {
				errs = append(errs, fmt.Sprintf("%s must be an integer from %d to %d, got %q", name, min, max, v))
				return
			}
			*dst = n
		}
	}
	boolVar := func(name string, dst *bool) {
		if v, ok := get(name); ok {
			switch strings.ToLower(v) {
			case "1", "true", "yes", "on":
				*dst = true
			case "0", "false", "no", "off":
				*dst = false
			default:
				errs = append(errs, fmt.Sprintf("%s must be 1 or 0, got %q", name, v))
			}
		}
	}
	c.TURNCredentialsFile, _ = get("GODBOT_RELAY_TURN_CONFIG")
	c.GitHub.ClientID, _ = get("GODBOT_RELAY_GITHUB_CLIENT_ID")
	c.GitHub.ClientSecret, _ = get("GODBOT_RELAY_GITHUB_CLIENT_SECRET")
	c.GitHub.CallbackURL, _ = get("GODBOT_RELAY_GITHUB_CALLBACK_URL")
	c.AuthProvidersFile, _ = get("GODBOT_RELAY_AUTH_PROVIDERS_FILE")
	c.AuthProvidersJSON, _ = get("GODBOT_RELAY_AUTH_PROVIDERS_JSON")
	boolVar("GODBOT_RELAY_DISABLE_PASSWORD_LOGIN", &c.DisablePasswordLogin)
	boolVar("GODBOT_RELAY_DISABLE_PASSWORD_REGISTER", &c.DisablePasswordRegister)
	boolVar("GODBOT_RELAY_REQUIRE_ACCOUNT", &c.RequireAccount)
	intVar("GODBOT_RELAY_ACCOUNT_REQUESTS_PER_MINUTE", &c.AccountRequestsPerMinute, 1, math.MaxInt32)
	if c.AuthProvidersFile != "" && c.AuthProvidersJSON != "" {
		errs = append(errs, "configure only one of GODBOT_RELAY_AUTH_PROVIDERS_FILE or GODBOT_RELAY_AUTH_PROVIDERS_JSON")
	} else if c.AuthProvidersFile != "" {
		parsed, err := authlogin.LoadConfigsFile(c.AuthProvidersFile)
		if err != nil {
			errs = append(errs, err.Error())
		} else {
			c.AuthProviders = parsed
		}
	} else if c.AuthProvidersJSON != "" {
		parsed, err := authlogin.ParseConfigsJSON([]byte(c.AuthProvidersJSON))
		if err != nil {
			errs = append(errs, err.Error())
		} else {
			c.AuthProviders = parsed
		}
	}
	if v, ok := get("GODBOT_RELAY_HOST"); ok {
		c.Host = v
	}
	intVar("GODBOT_RELAY_PORT", &c.Port, 0, 65535)
	if v, ok := get("GODBOT_RELAY_DATA"); ok {
		c.DataPath = v
	}
	boolVar("GODBOT_RELAY_TRUST_PROXY", &c.TrustProxy)
	intVar("GODBOT_RELAY_MAX_SOCKETS", &c.MaxSockets, 1, math.MaxInt32)
	intVar("GODBOT_RELAY_MAX_LINKS", &c.MaxLinks, 1, math.MaxInt32)
	intVar("GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS", &c.MaxSocketsPerAddress, 1, math.MaxInt32)
	intVar("GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR", &c.MaxNewDevicesPerHour, 1, math.MaxInt32)
	if v, ok := get("GODBOT_RELAY_MAX_BYTES_PER_HOUR"); ok {
		n, err := strconv.ParseInt(v, 10, 64)
		if err != nil || n < 1 {
			errs = append(errs, fmt.Sprintf("GODBOT_RELAY_MAX_BYTES_PER_HOUR must be a positive integer (bytes), got %q", v))
		} else {
			c.MaxBytesPerHour = n
		}
	}
	if v, ok := get("GODBOT_RELAY_MAX_BYTES_PER_HOUR_PER_ACCOUNT"); ok {
		n, err := strconv.ParseInt(v, 10, 64)
		if err != nil || n < 1 {
			errs = append(errs, fmt.Sprintf("GODBOT_RELAY_MAX_BYTES_PER_HOUR_PER_ACCOUNT must be a positive integer (bytes), got %q", v))
		} else {
			c.MaxBytesPerHourPerAccount = n
		}
	}
	if v, ok := get("GODBOT_RELAY_DEVICE_TTL_DAYS"); ok {
		days, err := strconv.ParseFloat(v, 64)
		if err != nil || days <= 0 || days > 36500 {
			errs = append(errs, fmt.Sprintf("GODBOT_RELAY_DEVICE_TTL_DAYS must be a positive number of days, got %q", v))
		} else {
			c.DeviceTTL = time.Duration(days * float64(24*time.Hour))
		}
	}
	boolVar("GODBOT_RELAY_METRICS", &c.Metrics)
	if v, ok := get("GODBOT_RELAY_FCM_CREDENTIALS"); ok {
		c.FCMCredentials = v
	}
	if v, ok := get("GODBOT_RELAY_FCM_ENDPOINT"); ok {
		c.FCMEndpoint = v
	}
	if v, ok := get("GODBOT_RELAY_FCM_TOKEN_URL"); ok {
		c.FCMTokenURL = v
	}
	if v, ok := get("GODBOT_RELAY_APP_DIR"); ok {
		c.AppDir = v
	}
	if v, ok := get("GODBOT_RELAY_HOST_DIR"); ok {
		c.HostDir = v
	} else if c.AppDir != "" {
		c.HostDir = filepath.Join(c.AppDir, "host")
	}
	if v, ok := get("GODBOT_RELAY_APP_PACKAGE"); ok {
		c.AppPackage = v
	}
	if v, ok := get("GODBOT_RELAY_APP_CERT_SHA256"); ok {
		for _, f := range strings.Split(v, ",") {
			f = strings.ToUpper(strings.TrimSpace(f))
			if !fingerprint.MatchString(f) {
				errs = append(errs, fmt.Sprintf("GODBOT_RELAY_APP_CERT_SHA256 needs SHA-256 fingerprints like AB:CD:…, got %q", f))
				continue
			}
			c.AppCertSHA256 = append(c.AppCertSHA256, f)
		}
	}
	if v, ok := get("GODBOT_RELAY_ADMIN_TOKEN_SHA256"); ok {
		if v = strings.ToLower(v); sha256Hex.MatchString(v) {
			c.AdminTokenSHA256 = v
		} else {
			errs = append(errs, "GODBOT_RELAY_ADMIN_TOKEN_SHA256 must be the 64 hex digits of the token's SHA-256 (see godbot-relay admin-token)")
		}
	}
	if (c.AppPackage == "") != (len(c.AppCertSHA256) == 0) {
		errs = append(errs, "GODBOT_RELAY_APP_PACKAGE and GODBOT_RELAY_APP_CERT_SHA256 go together")
	}
	if len(errs) > 0 {
		return Config{}, fmt.Errorf("config: %s", strings.Join(errs, "; "))
	}
	return c, nil
}
