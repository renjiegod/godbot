package apprelease

import (
	"path/filepath"
	"reflect"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/apk"
)

func TestParseEnvFile(t *testing.T) {
	fpA := apk.FormatFingerprint(pinA)
	env, err := ParseEnvFile(strings.NewReader(`
# Admin page at /admin/: put the second line of godbot-relay admin-token here.
; also a comment
GODBOT_RELAY_HOST=127.0.0.1
  GODBOT_RELAY_APP_DIR = /var/lib/godbot-relay/app
GODBOT_RELAY_APP_CERT_SHA256="` + fpA + `"
SINGLE='a b'
EMPTY=
MISMATCHED="x'
EQUALS=a=b
`))
	if err != nil {
		t.Fatal(err)
	}
	want := map[string]string{
		"GODBOT_RELAY_HOST": "127.0.0.1", "GODBOT_RELAY_APP_DIR": "/var/lib/godbot-relay/app",
		"GODBOT_RELAY_APP_CERT_SHA256": fpA, "SINGLE": "a b", "EMPTY": "", "MISMATCHED": `"x'`, "EQUALS": "a=b",
	}
	if !reflect.DeepEqual(env, want) {
		t.Fatalf("env %v", env)
	}
	for _, bad := range []string{"JUSTAWORD\n", "=value\n", "TWO WORDS=x\n"} {
		if _, err := ParseEnvFile(strings.NewReader(bad)); err == nil || !strings.Contains(err.Error(), "line 1") {
			t.Errorf("%q: %v", bad, err)
		}
	}
}

func TestLoadEnvFile(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "relay.env")
	writeFile(t, path, []byte("GODBOT_RELAY_APP_DIR=/srv/app\n"))
	if env, err := LoadEnvFile(path); err != nil || env[EnvAppDir] != "/srv/app" {
		t.Fatalf("%v %v", env, err)
	}
	_, err := LoadEnvFile(path + ".missing")
	wantCode(t, err, CodeBadInput)
	writeFile(t, path, []byte("not an assignment\n"))
	_, err = LoadEnvFile(path)
	wantCode(t, err, CodeBadInput)
}

func TestResolvePrecedence(t *testing.T) {
	fpA, fpB := apk.FormatFingerprint(pinA), apk.FormatFingerprint(pinB)
	process := map[string]string{EnvAppDir: "/from/process", EnvAppCertSHA256: fpB}
	lookup := func(k string) (string, bool) { v, ok := process[k]; return v, ok }
	file := map[string]string{EnvAppDir: "/from/file", EnvAppCertSHA256: fpA}

	tests := []struct {
		name string
		flag string
		file map[string]string
		dir  string
		pins [][32]byte
	}{
		{"flag wins", "/from/flag", file, "/from/flag", [][32]byte{pinA}},
		{"env file next", "", file, "/from/file", [][32]byte{pinA}},
		{"process environment last", "", nil, "/from/process", [][32]byte{pinB}},
		{"empty in the env file counts as unset", "", map[string]string{EnvAppDir: " ", EnvAppCertSHA256: ""}, "/from/process", [][32]byte{pinB}},
	}
	for _, tt := range tests {
		s, err := Resolve(tt.flag, tt.file, lookup)
		if err != nil || s.Dir != tt.dir || !reflect.DeepEqual(s.Pins, tt.pins) {
			t.Errorf("%s: %+v %v", tt.name, s, err)
		}
	}
	if s, err := Resolve("", nil, nil); err != nil || s.Dir != "" || s.Pins != nil {
		t.Fatalf("nothing set: %+v %v", s, err)
	}
	_, err := Resolve("", map[string]string{EnvAppCertSHA256: "AB:CD"}, nil)
	wantCode(t, err, CodeBadInput)
}

func TestPins(t *testing.T) {
	hexA := strings.ToLower(strings.ReplaceAll(apk.FormatFingerprint(pinA), ":", ""))
	pins, err := ParsePins(" " + apk.FormatFingerprint(pinA) + " , ," + hexA + "," + apk.FormatFingerprint(pinB))
	if err != nil || !reflect.DeepEqual(pins, [][32]byte{pinA, pinA, pinB}) {
		t.Fatalf("%x %v", pins, err)
	}
	if got := UnionPins(pins, [][32]byte{pinB, pinA}, nil); !reflect.DeepEqual(got, [][32]byte{pinA, pinB}) {
		t.Fatalf("union %x", got)
	}
	if _, err := ParsePins("AB:CD"); err == nil {
		t.Fatal("short fingerprint accepted")
	}
}
