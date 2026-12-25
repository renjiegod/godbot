package host

import (
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/team"
)

func TestSecretWriterGuardAndGlobalIsolation(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	bot, err := r.createBot(ctx, botOptions{name: "Fixture"})
	if err != nil {
		t.Fatal(err)
	}
	id := str(bot["id"])
	const name = "SERVICE_TOKEN"
	scope := secrets.IntakeScope{Bot: id, Session: id, Turn: 77, Name: name, Purpose: "Build"}
	before, err := r.cfg.Vault.Items()
	if err != nil {
		t.Fatal(err)
	}
	if result, notes, created := r.createPrivateSecret(ctx, scope, "generate", ""); created || !result.IsError || len(notes) != 0 {
		t.Fatal("a stale turn wrote a key")
	}
	after, err := r.cfg.Vault.Items()
	if err != nil || !slices.Equal(before, after) {
		t.Fatal("stale turn left a staged credential")
	}
	if _, ok := r.secretValue(name); ok {
		t.Fatal("stale value survived rollback")
	}

	// Seed a private entry to exercise the workspace connector boundary,
	// including a round trip through the passphrase-protected storage layout.
	e := secrets.Entry{Name: name, Purpose: scope.Purpose, RequestedBy: &id, BotCreated: true, Scope: secrets.Scope{Bots: []string{id}}, CreatedAt: r.now(), UpdatedAt: r.now()}
	c := &r.secretStore
	c.mu.Lock()
	_, err = r.storeEntryLocked(ctx, e, -1, "private-fixture", false, true, nil)
	c.mu.Unlock()
	if err != nil {
		t.Fatal(err)
	}
	check := func() {
		t.Helper()
		if _, ok := r.secretValue(name); ok {
			t.Fatal("a global connector inherited a Bot-only key")
		}
		if err := r.setSecret(ctx, name, "replacement-fixture", "Connector"); err == nil {
			t.Fatal("a connector replaced a private entry")
		}
		values, err := (hostSecrets{r}).Usable(ctx, id)
		if err != nil || len(values) != 1 || values[0].Name != name || values[0].Value != "private-fixture" {
			t.Fatal("private grant or value changed")
		}
	}
	check()
	for _, encrypt := range []bool{true, false} {
		if reply := r.changeTeamSecretMode(ctx, team.BrowserOwner, encrypt, layoutTestPassphrase); !reply.OK {
			t.Fatalf("storage conversion failed: %+v", reply.Error)
		}
		check()
	}
}

func TestSecretWriterNamesAndCommands(t *testing.T) {
	for _, name := range []string{"BASH_ENV", "PATH", "LD_PRELOAD", "NODE_OPTIONS", "GODBOT_API_KEY", "CONNECTOR_DEV_TOKEN", "GITHUB_TOKEN", "MAIL_LOGIN_PASSWORD", "IM_WORK_TOKEN", "NO_SUFFIX"} {
		if botKeyName(name) {
			t.Errorf("allowed reserved name %s", name)
		}
	}
	for _, name := range []string{"SERVICE_TOKEN", "AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "DB_PASSWORD", "LOGIN_PASSPHRASE", "PROJECT_SECRET"} {
		if !botKeyName(name) {
			t.Errorf("rejected credential name %s", name)
		}
	}
	if !strings.Contains(stageInstructions("/a/b's dir/godbot", "ticket", false), `'/a/b'\''s dir/godbot' secret stage ticket`) ||
		!strings.Contains(stageInstructions(`C:\a's dir\godbot.exe`, "ticket", true), `& 'C:\a''s dir\godbot.exe' secret stage ticket`) {
		t.Fatal("invalid quoting for helper path")
	}
}
