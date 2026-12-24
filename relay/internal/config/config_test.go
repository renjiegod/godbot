package config

import (
	"strings"
	"testing"
	"time"
)

func env(m map[string]string) Lookup {
	return func(k string) (string, bool) { v, ok := m[k]; return v, ok }
}

func TestDefaults(t *testing.T) {
	c, err := FromEnv(env(nil))
	if err != nil {
		t.Fatal(err)
	}
	if c.Host != "0.0.0.0" || c.Port != 8787 || c.MaxSockets != 1024 || c.MaxLinks != 1024 || c.MaxSocketsPerAddress != 256 ||
		c.MaxNewDevicesPerHour != 20 || c.MaxBytesPerHour != 512<<20 || !c.Metrics || c.TrustProxy || c.DeviceTTL != 0 || c.DataPath != "" {
		t.Fatalf("defaults %+v", c)
	}
}

func TestValues(t *testing.T) {
	fp := strings.TrimSuffix(strings.Repeat("ab:", 32), ":")
	c, err := FromEnv(env(map[string]string{
		"GODBOT_RELAY_HOST": "127.0.0.1", "GODBOT_RELAY_PORT": "0", "GODBOT_RELAY_DATA": "/data/relay.db",
		"GODBOT_RELAY_TRUST_PROXY": "1", "GODBOT_RELAY_MAX_SOCKETS": "10", "GODBOT_RELAY_MAX_LINKS": "5",
		"GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS": "2", "GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR": "3",
		"GODBOT_RELAY_MAX_BYTES_PER_HOUR": "450", "GODBOT_RELAY_DEVICE_TTL_DAYS": "1.5", "GODBOT_RELAY_METRICS": "0",
		"GODBOT_RELAY_FCM_CREDENTIALS": "/run/sa.json", "GODBOT_RELAY_APP_DIR": "/srv/app",
		"GODBOT_RELAY_APP_PACKAGE": "io.github.renjiegod.godbot", "GODBOT_RELAY_APP_CERT_SHA256": fp,
		"GODBOT_RELAY_MAX_LINKS_UNKNOWN": "ignored",
	}))
	if err != nil {
		t.Fatal(err)
	}
	if c.Host != "127.0.0.1" || c.Port != 0 || !c.TrustProxy || c.MaxSockets != 10 || c.MaxLinks != 5 || c.MaxSocketsPerAddress != 2 ||
		c.MaxNewDevicesPerHour != 3 || c.MaxBytesPerHour != 450 || c.DeviceTTL != 36*time.Hour || c.Metrics ||
		c.AppCertSHA256[0] != strings.ToUpper(fp) || c.HostDir != "/srv/app/host" {
		t.Fatalf("values %+v", c)
	}
	customHost, err := FromEnv(env(map[string]string{"GODBOT_RELAY_APP_DIR": "/srv/app", "GODBOT_RELAY_HOST_DIR": "/srv/host"}))
	if err != nil || customHost.HostDir != "/srv/host" {
		t.Fatalf("custom host dir %+v %v", customHost, err)
	}
}

func TestEmptyMeansDefault(t *testing.T) {
	c, err := FromEnv(env(map[string]string{"GODBOT_RELAY_PORT": "", "GODBOT_RELAY_DATA": " "}))
	if err != nil || c.Port != 8787 || c.DataPath != "" {
		t.Fatalf("%+v %v", c, err)
	}
}

func TestErrors(t *testing.T) {
	for k, v := range map[string]string{
		"GODBOT_RELAY_PORT":               "70000",
		"GODBOT_RELAY_MAX_SOCKETS":        "0",
		"GODBOT_RELAY_MAX_BYTES_PER_HOUR": "1.5",
		"GODBOT_RELAY_DEVICE_TTL_DAYS":    "-1",
		"GODBOT_RELAY_TRUST_PROXY":        "maybe",
		"GODBOT_RELAY_APP_CERT_SHA256":    "AB:CD",
		"GODBOT_RELAY_APP_PACKAGE":        "io.example.only",
	} {
		if _, err := FromEnv(env(map[string]string{k: v})); err == nil {
			t.Errorf("%s=%s accepted", k, v)
		}
	}
}

func TestAdminTokenHash(t *testing.T) {
	hash := strings.Repeat("Ab", 32)
	c, err := FromEnv(env(map[string]string{"GODBOT_RELAY_ADMIN_TOKEN_SHA256": hash}))
	if err != nil || c.AdminTokenSHA256 != strings.ToLower(hash) {
		t.Fatalf("%v %q", err, c.AdminTokenSHA256)
	}
	if c, _ := FromEnv(env(nil)); c.AdminTokenSHA256 != "" {
		t.Fatal("admin page on by default")
	}
	for _, bad := range []string{"abc", strings.Repeat("g", 64), strings.Repeat("a", 65)} {
		if _, err := FromEnv(env(map[string]string{"GODBOT_RELAY_ADMIN_TOKEN_SHA256": bad})); err == nil {
			t.Errorf("%q accepted", bad)
		}
	}
}

func TestEnterpriseAuthConfig(t *testing.T) {
	c, err := FromEnv(env(map[string]string{
		"GODBOT_RELAY_DISABLE_PASSWORD_LOGIN":         "1",
		"GODBOT_RELAY_DISABLE_PASSWORD_REGISTER":      "true",
		"GODBOT_RELAY_REQUIRE_ACCOUNT":                "1",
		"GODBOT_RELAY_ACCOUNT_REQUESTS_PER_MINUTE":    "1200",
		"GODBOT_RELAY_MAX_BYTES_PER_HOUR_PER_ACCOUNT": "1048576",
		"GODBOT_RELAY_AUTH_PROVIDERS_JSON":            `[{"id":"corp","type":"oidc","name":"Corp","clientId":"cid","clientSecret":"sec","callbackUrl":"https://relay.example.com/v1/account/auth/corp/callback","issuer":"https://idp.example.com"}]`,
	}))
	if err != nil {
		t.Fatal(err)
	}
	if !c.DisablePasswordLogin || !c.DisablePasswordRegister || !c.RequireAccount ||
		c.AccountRequestsPerMinute != 1200 || c.MaxBytesPerHourPerAccount != 1048576 ||
		len(c.AuthProviders) != 1 || c.AuthProviders[0].ID != "corp" {
		t.Fatalf("unexpected enterprise config: %+v", c)
	}
	if _, err := FromEnv(env(map[string]string{
		"GODBOT_RELAY_AUTH_PROVIDERS_FILE": "/tmp/a.json",
		"GODBOT_RELAY_AUTH_PROVIDERS_JSON": `[]`,
	})); err == nil {
		t.Fatal("expected error when both file and json auth providers are set")
	}
}
