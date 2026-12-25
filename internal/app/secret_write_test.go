package app

import (
	"bytes"
	"context"
	"encoding/json"
	"os/exec"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

// Read only the disposable fixture's own encrypted vault. The team API
// deliberately cannot provide the material needed to compare two writes.
func fixtureBotSecret(t *testing.T, h *g2Host, name string) string {
	t.Helper()
	db, err := store.OpenHome(t.Context(), h.home)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	var entries struct{ Secrets []secrets.Entry }
	err = db.Read(t.Context(), func(tx *store.ReadTx) error {
		data, err := tx.Settings("secrets")
		if err != nil {
			return err
		}
		return json.Unmarshal(data, &entries)
	})
	if err != nil {
		t.Fatal(err)
	}
	vault := &secrets.Vault{Path: filepath.Join(h.home, "vault.json"), Keyring: h.keyring}
	for _, row := range entries.Secrets {
		if row.Name != name {
			continue
		}
		if row.Value != "" || row.VaultItem == "" {
			t.Fatal("expected only a vault reference")
		}
		value, ok, err := vault.Get(row.VaultItem)
		if err != nil || !ok || value == "" {
			t.Fatal("fixture value not stored")
		}
		return value
	}
	t.Fatal("missing test entry")
	return ""
}

func TestSaveSecretBuiltin(t *testing.T) {
	writer := lead
	writer.permission = "danger-full-access"
	second := seedBot{id: "bot-second", name: "Second", model: lead.model, permission: "danger-full-access"}
	reader := seedBot{id: "bot-reader", name: "Reader", model: lead.model, permission: "read-only"}
	h := newG2Host(t, writer, second, reader)
	h.start()
	const key = "FIXTURE_AUTOMATIC_KEY"
	const unsolicited = "accidental-raw-fixture-literal"
	_, bashErr := exec.LookPath("bash")
	withShell := runtime.GOOS != "windows" && bashErr == nil
	run := func(bot seedBot, marker, name string, invalid bool) toolResult {
		t.Helper()
		h.model.Respond(func(_ context.Context, c fakemessages.Call) any {
			if hasToolResult(c) {
				if marker == "created" && withShell && strings.Contains(c.LastUserInput(), "Saved "+key+" for this Bot only") {
					return []map[string]any{fakemessages.ToolUse("", "bash", map[string]any{
						"description": "Check only the generated credential length",
						"command":     `test "${#FIXTURE_AUTOMATIC_KEY}" -eq 64 && echo fixture-ready`,
					})}
				}
				return "done " + marker
			}
			if !strings.Contains(c.LastUserInput(), "create fixture "+marker) {
				return "ready"
			}
			args := map[string]any{"name": name, "purpose": "Test build", "source": "generate"}
			if invalid {
				args["value"] = unsolicited
			}
			return []map[string]any{fakemessages.ToolUse("", "save_secret", args)}
		})
		part := h.part(bot.id)
		h.call("send", map[string]any{"sessionId": part, "text": "create fixture " + marker, "requestId": "test-" + marker}, nil)
		h.answer(bot.id, "done "+marker)
		h.idle(part)
		events := h.events(part)
		if bytes.Contains(mustMarshal(events), []byte(unsolicited)) {
			t.Fatal("invalid key in session history")
		}
		if marker == "created" && withShell {
			if result := resultFor(events, "bash"); result.IsError || !strings.Contains(result.Text, "fixture-ready") {
				t.Errorf("fresh built-in command did not receive the generated key (%q, %q, %.160s)", result.CallID, result.Code, result.Text)
			}
		}
		return resultFor(events, "save_secret")
	}
	if result := run(writer, "created", key, false); result.IsError || !strings.Contains(result.Text, "Saved "+key) {
		t.Fatalf("creation failed: %.120s", result.Text)
	}
	original := fixtureBotSecret(t, h, key)
	if len(original) != 64 {
		t.Fatal("unexpected generated key size")
	}
	if result := run(writer, "duplicate", key, false); result.IsError || !strings.Contains(result.Text, "Nothing was overwritten") {
		t.Fatal("duplicate did not reuse")
	}
	for _, tc := range []struct {
		bot          seedBot
		marker, name string
	}{
		{second, "other", key},
		{writer, "invalid", "FIXTURE_BAD_KEY"},
		{writer, "reserved", "GITHUB_TOKEN"},
		{writer, "unsafe", "GODBOT_RUN_TOKEN"},
		{reader, "readonly", "READ_ONLY_KEY"},
	} {
		if result := run(tc.bot, tc.marker, tc.name, tc.marker == "invalid"); !result.IsError {
			t.Errorf("%s write not refused (code %q)", tc.marker, result.Code)
		}
	}
	if original != fixtureBotSecret(t, h, key) {
		t.Fatal("a duplicate or denied write changed the key")
	}
	var state struct {
		Secrets        []secrets.Entry
		SecretRequests map[string]json.RawMessage
	}
	h.call("state", nil, &state)
	if len(state.Secrets) != 1 || len(state.SecretRequests) != 0 {
		t.Fatal("unexpected key or card")
	}
	entry := state.Secrets[0]
	if !entry.BotCreated || entry.RequestedBy == nil || *entry.RequestedBy != writer.id || !slices.Equal(entry.Scope.Bots, []string{writer.id}) || entry.Scope.All || entry.VaultItem != "" || entry.Value != "" {
		t.Fatal("caller scope or projection was not private")
	}
	h.call("secret-update", map[string]any{"name": key, "scope": []string{}}, nil)
	if result := run(writer, "revoked", key, false); !result.IsError {
		t.Fatal("writer re-granted revoked key")
	}
	h.restart()
	if original != fixtureBotSecret(t, h, key) {
		t.Fatal("credential did not survive restart")
	}
	h.call("state", nil, &state)
	if len(state.Secrets) != 1 || !state.Secrets[0].BotCreated || state.Secrets[0].CanUse(writer.id) {
		t.Fatal("revocation or provenance lost on restart")
	}
	for _, bot := range []seedBot{writer, second, reader} {
		if bytes.Contains(mustMarshal(h.events(h.part(bot.id))), []byte(original)) {
			t.Fatal("generated key reached session history")
		}
	}
}

// Two Bots can request the same name at once. The losing Bot must not gain
// access. A failed transaction must leave both the vault and card unchanged.
func TestSaveSecretCommitAndConflict(t *testing.T) {
	const key = "BUILD_TOKEN"
	second := seedBot{id: "bot-second", name: "Second", model: lead.model}
	h := newG2Host(t, lead, second)
	db, err := store.OpenHome(t.Context(), h.home)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if err := db.Write(t.Context(), func(tx *store.WriteTx) error {
		requests := map[string]any{}
		for _, id := range []string{lead.id, second.id} {
			requests[id] = []any{map[string]any{"id": "fill-" + id, "sessionId": id, "name": key, "kind": "fill", "status": "pending"}}
		}
		return tx.SetField("secretRequests", mustMarshal(requests))
	}); err != nil {
		t.Fatal(err)
	}
	h.start()
	vault := &secrets.Vault{Path: filepath.Join(h.home, "vault.json"), Keyring: h.keyring}
	items := func() []string {
		t.Helper()
		rows, err := vault.Items()
		if err != nil {
			t.Fatal(err)
		}
		return rows
	}
	type card struct{ ID, Kind, Status string }
	type state struct {
		SecretRequests map[string][]card
		Secrets        []secrets.Entry
	}
	read := func() state {
		var s state
		h.call("state", nil, &s)
		if len(s.SecretRequests[lead.id]) != 1 || len(s.SecretRequests[second.id]) != 1 {
			t.Fatal("changed the number of requests")
		}
		return s
	}
	original := items()
	started := make(chan struct{}, 2)
	gate := make(chan struct{})
	h.model.Respond(func(ctx context.Context, c fakemessages.Call) any {
		if hasToolResult(c) {
			if strings.Contains(c.LastUserInput(), "Could not commit") {
				return "rollback confirmed"
			}
			return "race confirmed"
		}
		if strings.Contains(c.LastUserInput(), "race together") {
			started <- struct{}{}
			select {
			case <-gate:
			case <-ctx.Done():
				return "canceled"
			}
		} else if !strings.Contains(c.LastUserInput(), "try failure") {
			return "ready"
		}
		return []map[string]any{fakemessages.ToolUse("", "save_secret", map[string]any{"name": key, "purpose": "Fixture build", "source": "generate"})}
	})
	if _, err := db.Main.Exec("CREATE TRIGGER fail_bot_save BEFORE INSERT ON settings WHEN NEW.name='secrets' BEGIN SELECT RAISE(FAIL,'fixture'); END"); err != nil {
		t.Fatal(err)
	}
	h.call("send", map[string]any{"sessionId": lead.id, "text": "try failure"}, nil)
	h.answer(lead.id, "rollback confirmed")
	h.idle(lead.id)
	first := read()
	if len(first.Secrets) != 0 || first.SecretRequests[lead.id][0].Status != "pending" || !slices.Equal(original, items()) {
		t.Fatal("failed write changed the vault, grants or requests")
	}
	if _, err := db.Main.Exec("DROP TRIGGER fail_bot_save"); err != nil {
		t.Fatal(err)
	}
	for _, id := range []string{lead.id, second.id} {
		h.call("send", map[string]any{"sessionId": id, "text": "race together"}, nil)
	}
	until(t, "both Bots are ready", func() bool { return len(started) == 2 })
	close(gate)
	for _, id := range []string{lead.id, second.id} {
		h.answer(id, "race confirmed")
		h.idle(id)
	}
	s := read()
	if len(s.Secrets) != 1 || len(s.Secrets[0].Scope.Bots) != 1 || s.Secrets[0].Scope.All || len(items()) != len(original)+1 {
		t.Fatal("expected exactly one private save")
	}
	owner := s.Secrets[0].Scope.Bots[0]
	for _, id := range []string{lead.id, second.id} {
		event := resultFor(h.events(id), "save_secret")
		row := s.SecretRequests[id][0]
		if id == owner {
			if event.IsError || row.Status != "saved" {
				t.Fatal("owner's card did not settle")
			}
		} else {
			if !event.IsError || row.Status != "pending" || row.Kind != "allow" || row.ID == "fill-"+id {
				t.Fatal("other Bot's card must request access with a fresh id")
			}
			if reply := h.try("secret-set", map[string]any{"requestId": "fill-" + id, "value": "obsolete-fixture", "scope": "all"}); reply.OK {
				t.Fatal("accepted a stale card")
			}
		}
	}
}
