package app

import (
	"bytes"
	"log/slog"
	"strings"
	"testing"

	"encoding/base64"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/team"
)

func TestHostWarningsReachDiagnostics(t *testing.T) {
	var processLog bytes.Buffer
	diagnostics := team.OpenDiagnostics("")
	logger := slog.New(diagnosticsHandler{
		Handler:     slog.NewTextHandler(&processLog, nil),
		diagnostics: diagnostics,
	}).With("code", "fixture")
	logger.Info("Host started")
	logger.Warn("Browser unavailable", "attempt", 1)
	logger.Error("Request failed")

	for _, message := range []string{"Host started", "Browser unavailable", "Request failed"} {
		if !strings.Contains(processLog.String(), message) {
			t.Errorf("process log missing %q", message)
		}
	}
	export := diagnostics.LogText()
	if len(diagnostics.Entries()) != 2 ||
		!strings.Contains(export, "WARN host [fixture] Browser unavailable: attempt=1") ||
		!strings.Contains(export, "ERROR host [fixture] Request failed") {
		t.Errorf("unexpected diagnostics export: %q", export)
	}
}

func TestSavedSecretsMaskedInBothLogs(t *testing.T) {
	var process bytes.Buffer
	d := team.OpenDiagnostics("")
	defer d.Close()
	const token = "log-fixture-01234567"
	encoded := base64.StdEncoding.EncodeToString([]byte(token))
	log := slog.New(diagnosticsHandler{Handler: slog.NewJSONHandler(&process, nil), diagnostics: d}).With("attached", encoded)
	d.SetRedactor(secrets.Redactor([]secrets.Named{{Name: "LOG_KEY", Value: token}}))
	log.Warn("example "+token, "nested", slog.GroupValue(slog.String("data", encoded)))
	for _, text := range []string{process.String(), d.LogText()} {
		if strings.Contains(text, token) || strings.Contains(text, encoded) || !strings.Contains(text, secrets.Redacted) {
			t.Fatal("process or diagnostic log failed to mask saved values")
		}
	}
}
