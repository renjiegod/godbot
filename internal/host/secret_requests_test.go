package host

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"net/url"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

func TestSecretApprovalCommitsItsCardAndScopeTogether(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	if err := r.bootstrap(ctx); err != nil {
		t.Fatal(err)
	}
	other, err := r.createBot(ctx, botOptions{name: "Separate Bot"})
	if err != nil {
		t.Fatal(err)
	}
	const name = "TEST_APPROVAL"
	const credential = "fixture-value-for-approval-only"
	if err := r.setSecret(ctx, name, credential, "Fixture"); err != nil {
		t.Fatal(err)
	}
	var owner, part string
	otherID := str(other["id"])
	if err := r.change(ctx, func(st *teamState) error {
		owner = st.mainBotIDs()[0]
		part = currentPart(st.bot(owner))
		st.fields["secretRequests"] = object{
			owner:   []object{{"id": "wanted", "name": name, "status": "pending", "sessionId": part}},
			otherID: []object{{"id": "other", "name": name, "status": "pending"}},
		}
		st.touch("secretRequests")
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	checkScope := func(session string, allowed bool) {
		t.Helper()
		values, err := (hostSecrets{r}).Usable(ctx, session)
		if err != nil || len(values) > 1 ||
			(allowed && (len(values) != 1 || values[0].Name != name || values[0].Value != credential)) ||
			(!allowed && len(values) != 0) {
			t.Fatalf("unexpected credential visibility for the fixture session (allowed=%v): %v", allowed, err)
		}
	}
	call := func(caller team.Caller, fault string) team.Reply {
		t.Helper()
		got, handled := r.Write(ctx, caller, "secret-allow", object{"requestId": "wanted", "botId": otherID})
		if !handled || (fault == "" && !got.OK) || (fault != "" && (got.Error == nil || got.Error.Code != fault)) {
			t.Fatalf("secret approval: %+v, expected error %q", got, fault)
		}
		return got
	}
	persistedCard := func(id string) secretCard {
		t.Helper()
		state, err := loadState(ctx, r.home)
		if err != nil {
			t.Fatal(err)
		}
		for _, item := range secretCards(state.fields["secretRequests"]) {
			if item.id == id {
				return item
			}
		}
		t.Fatalf("request %s missing", id)
		return secretCard{}
	}
	var unlocked json.RawMessage
	if err := r.home.Write(ctx, func(tx *store.WriteTx) error {
		var err error
		unlocked, err = tx.Settings("secrets")
		if err != nil {
			return err
		}
		return tx.PutSettings("secrets", json.RawMessage(`{"version":2,"encrypted":true}`))
	}); err != nil {
		t.Fatal(err)
	}
	if got := call(team.BrowserOwner, "bot/refused"); got.Error.Message != errSecretsLocked.Error() {
		t.Fatal("a locked vault did not give its explicit refusal")
	}
	if status := persistedCard("wanted").row["status"]; status != "pending" {
		t.Fatalf("the locked vault settled the card: %s", status)
	}
	if err := r.home.Write(ctx, func(tx *store.WriteTx) error { return tx.PutSettings("secrets", unlocked) }); err != nil {
		t.Fatal(err)
	}
	if _, err := r.home.Main.Exec(`CREATE TRIGGER fail_secret_approval BEFORE UPDATE ON settings
		WHEN OLD.name = 'secrets' BEGIN SELECT RAISE(FAIL, 'fixture refused credential scope'); END`); err != nil {
		t.Fatal(err)
	}
	call(team.RemotePeer, "bot/refused")
	call(team.BrowserOwner, "bot/internal")
	checkScope(part, false)
	if status := persistedCard("wanted").row["status"]; status != "pending" {
		t.Fatalf("a failed scope write still settled the card: %s", status)
	}
	if _, err := r.home.Main.Exec("DROP TRIGGER fail_secret_approval"); err != nil {
		t.Fatal(err)
	}

	approved := call(team.PhoneOwner, "")
	value, err := json.Marshal(approved.Value)
	if err != nil || bytes.Contains(value, []byte(credential)) {
		t.Fatal("secret approval returned credential data")
	}
	metadata := obj(*approved.Value)
	if scope, valid := metadata["scope"].(secrets.Scope); !valid || scope.All || len(scope.Bots) != 1 || scope.Bots[0] != owner {
		t.Fatal("approval added a Bot other than the one on the request")
	}
	checkScope(part, true)
	checkScope(currentPart(other), false)
	if status := persistedCard("wanted").row["status"]; status != "allowed" {
		t.Fatalf("saved approval status = %s", status)
	}
	if status := persistedCard("other").row["status"]; status != "pending" {
		t.Fatalf("another Bot's card changed status: %s", status)
	}
	call(team.BrowserOwner, "bot/refused")
	checkScope(part, true)
	var raw string
	if err := r.home.Main.QueryRow("SELECT data FROM settings WHERE name = 'secrets'").Scan(&raw); err != nil ||
		bytes.Contains([]byte(raw), []byte(credential)) {
		t.Fatal("credential left its vault during approval")
	}
}

func TestPrivateSecretCardsFollowTheirConversations(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	create := func(name string) string {
		bot, err := r.createBot(ctx, botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	owner, other := create("Requester"), create("Observer")
	background, err := (teamView{r}).NewBackgroundConversation(ctx, owner, "Original")
	if err != nil {
		t.Fatal(err)
	}
	request := func(part string) string {
		t.Helper()
		call := agent.ToolCall{SessionID: part, Name: "request_secret", CallID: "same-id", Arguments: mustJSON(object{"name": "PRIVATE_KEY", "purpose": "Fixture"})}
		result, err := (teamTools{r}).RunTeamTool(ctx, call)
		if err != nil || !result.ConcludesTurn {
			t.Fatal("missing pending request")
		}
		st, err := loadState(ctx, r.home)
		if err != nil {
			t.Fatal(err)
		}
		for _, card := range secretCards(st.fields["secretRequests"]) {
			if card.row["sessionId"] == part && card.row["status"] == "pending" {
				return card.id
			}
		}
		t.Fatal("no persisted card")
		return ""
	}
	first := request(background)
	id := request(background)
	request(owner)
	second := request(other)
	const value = "unique-secret-fixture-3018"
	save := func(caller team.Caller, id string, ok bool) {
		t.Helper()
		got, handled := r.Write(ctx, caller, "secret-set", object{"requestId": id, "name": "SPOOF", "botId": other, "value": value})
		if !handled || got.OK != ok || bytes.Contains(mustJSON(got), []byte(value)) {
			t.Fatal("invalid card response")
		}
	}
	save(team.RemotePeer, id, false)
	save(team.BrowserOwner, first, false)
	if _, err := r.home.Main.Exec("CREATE TRIGGER fail_save BEFORE INSERT ON settings WHEN NEW.name='secrets' BEGIN SELECT RAISE(FAIL,'fixture'); END"); err != nil {
		t.Fatal(err)
	}
	save(team.BrowserOwner, id, false)
	if _, ok := r.secretValue("PRIVATE_KEY"); ok {
		t.Fatal("uncommitted credential visible")
	}
	if _, err := r.home.Main.Exec("DROP TRIGGER fail_save"); err != nil {
		t.Fatal(err)
	}
	entry, notes, err := r.commitSecretRequest(ctx, id, value, false)
	if err != nil || len(notes) != 2 || !entry.CanUse(owner) || entry.CanUse(other) || entry.Name != "PRIVATE_KEY" || entry.Value != "" {
		t.Fatal("incorrect scope or note count", err)
	}
	parts := map[string]bool{}
	for _, note := range notes {
		if note.botID != owner || strings.Contains(note.text, value) {
			t.Fatal("invalid note")
		}
		parts[note.part] = true
	}
	if !parts[background] || !parts[owner] {
		t.Fatal("notes went to the wrong conversations")
	}
	save(team.BrowserOwner, id, false)
	st, err := loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	card, err := pendingSecretCard(secretCards(st.fields["secretRequests"]), second)
	if err != nil || card.row["kind"] != "allow" || card.note(st, "cancel").part != other {
		t.Fatal("unrelated request did not become an approval")
	}
	entry, notes, err = r.commitSecretRequest(ctx, second, "", false)
	if err != nil || !entry.CanUse(owner) || !entry.CanUse(other) || len(notes) != 1 || notes[0].part != other {
		t.Fatal("approval lost its original recipient")
	}
}

func TestSecretStaysOutOfCrossMachineMail(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	target, _ := openConnectorRuntime(t)
	ctx := t.Context()
	sender, err := source.createBot(ctx, botOptions{name: "Sender"})
	if err != nil {
		t.Fatal(err)
	}
	receiver, err := target.createBot(ctx, botOptions{name: "Receiver"})
	if err != nil {
		t.Fatal(err)
	}
	transport := &testBotLink{receiver: target, machine: workbench.BotMachine{ID: "d-aaaaaaaaaaaaaaaaaaaaaa", Name: "Test", Grant: "pair:original"}}
	source.remoteBots.links = transport
	const marker = "synthetic-cross-machine-key-179"
	if err := source.setSecret(ctx, "FIXTURE", marker, "Fixture"); err != nil {
		t.Fatal(err)
	}
	args := turns.MessageBotArgs{To: botAddress(transport.machine.ID, str(receiver["id"])), Message: "body " + marker, Title: "title " + marker, ReplyTo: "user"}
	_, err = source.messageBot(ctx, agent.ToolCall{SessionID: str(sender["id"]), Name: "message_bot", Arguments: mustJSON(args)})
	if err != nil || len(transport.delivered) != 1 || bytes.Contains(mustJSON(transport.delivered), []byte(marker)) || bytes.Contains(mustJSON(target.engine.InboxRows()), []byte(marker)) {
		t.Fatal("unexpected cross-machine delivery", err)
	}
	if transport.delivered[0].Message != "body [REDACTED]" {
		t.Fatal("message was not redacted")
	}
}

func TestSecretLogMaskFollowsVaultChanges(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	const name = "LOG_ACCESS_KEY"
	redact := r.LogRedactor()
	for _, value := range []string{"initial-test+key /1", "rotated-test+key /2"} {
		if err := r.setSecret(t.Context(), name, value, "log"); err != nil {
			t.Fatal(err)
		}
		for _, form := range []string{value, base64.StdEncoding.EncodeToString([]byte(value)), url.QueryEscape(value)} {
			if redact("log "+form) != "log [REDACTED]" {
				t.Fatal("saved credential reached a host log")
			}
		}
	}
}
