package host

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"net/url"
	"os"
	"runtime"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

func TestSecretChecksDoNotInterruptOrExtendAccess(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	bot, err := r.createBot(ctx, botOptions{name: "Requester"})
	if err != nil {
		t.Fatal(err)
	}
	id := str(bot["id"])
	const private, allowed = "synthetic-private-101", "synthetic-allowed-102"
	if err := r.setSecret(ctx, "PRIVATE_KEY", private, "Private"); err != nil {
		t.Fatal(err)
	}
	if _, err := r.storeSecret(ctx, "NATIVE_KEY", allowed, nil, &secrets.Scope{Bots: []string{id}}, false, false); err != nil {
		t.Fatal(err)
	}
	check := func(args object, want string, ends bool) {
		t.Helper()
		got, err := r.secretTool(ctx, agent.ToolCall{SessionID: id, Name: "request_secret", Arguments: mustJSON(args)})
		if err != nil || got.ConcludesTurn != ends || len(got.Content) != 1 || !strings.Contains(got.Content[0].Text, want) ||
			strings.Contains(got.Content[0].Text, private) || strings.Contains(got.Content[0].Text, allowed) {
			t.Fatalf("unexpected secret check for %s, wanted %q with ends=%v", args["name"], want, ends)
		}
	}
	check(object{"name": "MISSING", "purpose": "Optional"}, "No card shown", false)
	check(object{"name": "PRIVATE_KEY", "prompt": false}, "needs permission", false)
	check(object{"name": "NATIVE_KEY"}, "NATIVE_KEY is already saved", false)
	check(object{"name": "missing", "prompt": true}, "short purpose", false)
	check(object{"name": "missing", "purpose": "Unexpected type", "prompt": "true"}, "boolean", false)
	check(object{"name": "missing", "purpose": "Reserved", "prompt": true, "alternatives": []string{"PATH"}}, "reserved", false)
	check(object{"name": "private-key", "alternatives": []string{"OTHER", "$native_key"}, "prompt": true, "purpose": "SDK"}, "NATIVE_KEY is already saved", false)
	st, err := loadState(ctx, r.home)
	if err != nil || len(secretCards(st.fields["secretRequests"])) != 0 {
		t.Fatal("a lookup or invalid request created a card")
	}
	check(object{"name": "MISSING", "alternatives": []string{"PRIVATE_KEY"}, "prompt": true, "purpose": "Use " + allowed}, "secure card for PRIVATE_KEY", true)
	st, err = loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	cards := secretCards(st.fields["secretRequests"])
	if len(cards) != 1 || cards[0].row["kind"] != "allow" || cards[0].row["purpose"] != "Use [REDACTED]" {
		t.Fatal("expected a redacted approval for the saved alternative")
	}
	grants, err := (hostSecrets{r}).Usable(ctx, id)
	if err != nil || len(grants) != 1 || grants[0].Name != "NATIVE_KEY" || grants[0].Value != allowed {
		t.Fatal("lookup or request changed the granted environment")
	}
}

func TestSecretSettingsAndPendingCardsCommitTogether(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	bot, err := r.createBot(ctx, botOptions{name: "Requester"})
	if err != nil {
		t.Fatal(err)
	}
	id := str(bot["id"])
	const name = "SETTINGS_KEY"
	request := func() {
		t.Helper()
		got, err := r.secretTool(ctx, agent.ToolCall{SessionID: id, Name: "request_secret",
			Arguments: mustJSON(object{"name": name, "purpose": "Build", "prompt": true})})
		if err != nil || !got.ConcludesTurn {
			t.Fatal("expected a new card")
		}
	}
	last := func(status, kind string) string {
		t.Helper()
		st, err := loadState(ctx, r.home)
		if err != nil {
			t.Fatal(err)
		}
		list := objects(obj(st.fields["secretRequests"])[id])
		if len(list) == 0 || list[len(list)-1]["status"] != status || list[len(list)-1]["kind"] != kind {
			t.Fatalf("expected %s %s card", status, kind)
		}
		return str(list[len(list)-1]["id"])
	}
	write := func(endpoint string, body object, ok bool) {
		t.Helper()
		reply, handled := r.Write(ctx, team.BrowserOwner, endpoint, body)
		if !handled || reply.OK != ok || bytes.Contains(mustJSON(reply), []byte("fixture-key-")) {
			t.Fatalf("unexpected response for %s", endpoint)
		}
	}
	request()
	fill := last("pending", "fill")
	write("secret-set", object{"name": name, "value": "fixture-key-initial", "scope": []any{}}, true)
	allow := last("pending", "allow")
	if fill == allow {
		t.Fatal("a stale fill could overwrite the new key")
	}
	write("secret-set", object{"requestId": fill, "value": "fixture-key-stale"}, false)
	if _, err := r.home.Main.Exec("CREATE TRIGGER fail_settings BEFORE UPDATE ON settings WHEN NEW.name='secrets' BEGIN SELECT RAISE(FAIL,'fixture'); END"); err != nil {
		t.Fatal(err)
	}
	write("secret-set", object{"name": name, "value": "fixture-key-replacement", "scope": []any{id}}, false)
	if value, ok := r.secretValue(name); !ok || value != "fixture-key-initial" || last("pending", "allow") != allow {
		t.Fatal("failed settings edit changed the saved value or approval")
	}
	if grants, err := (hostSecrets{r}).Usable(ctx, id); err != nil || len(grants) != 0 {
		t.Fatal("scope changed after rollback")
	}
	if _, err := r.home.Main.Exec("DROP TRIGGER fail_settings"); err != nil {
		t.Fatal(err)
	}
	write("secret-delete", object{"name": name}, true)
	if last("pending", "fill") == allow {
		t.Fatal("old approval survived deletion")
	}
	write("secret-allow", object{"requestId": allow}, false)
	write("secret-set", object{"name": name, "value": "fixture-key-new", "scope": []any{id}}, true)
	last("saved", "fill")
	write("secret-update", object{"name": name, "scope": []any{}}, true)
	request()
	allow = last("pending", "allow")
	write("secret-update", object{"name": name, "scope": []any{id}}, true)
	if last("allowed", "allow") != allow {
		t.Fatal("scope edit did not settle the original request")
	}
	write("secret-allow", object{"requestId": allow}, false)
}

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
	request := func(part string, retry bool) string {
		t.Helper()
		call := agent.ToolCall{SessionID: part, Name: "request_secret", CallID: "same-id", Arguments: mustJSON(object{"name": "PRIVATE_KEY", "purpose": "Fixture", "prompt": true})}
		if retry {
			call.CallID = "retry"
		}
		result, err := (teamTools{r}).RunTeamTool(ctx, call)
		if err != nil || result.ConcludesTurn == retry {
			t.Fatal("only a new card should end a turn")
		}
		st, err := loadState(ctx, r.home)
		if err != nil {
			t.Fatal(err)
		}
		for _, card := range secretCards(st.fields["secretRequests"]) {
			if card.row["sessionId"] == part && card.row["status"] == "pending" {
				if card.row["callId"] != "same-id" {
					t.Fatal("retry moved the original card")
				}
				return card.id
			}
		}
		t.Fatal("no persisted card")
		return ""
	}
	id := request(background, false)
	if request(background, true) != id {
		t.Fatal("retry discarded the pending card")
	}
	request(owner, false)
	second := request(other, false)
	const value = "unique-secret-fixture-3018"
	save := func(caller team.Caller, id string, ok bool) {
		t.Helper()
		got, handled := r.Write(ctx, caller, "secret-set", object{"requestId": id, "name": "SPOOF", "botId": other, "value": value})
		if !handled || got.OK != ok || bytes.Contains(mustJSON(got), []byte(value)) {
			t.Fatal("invalid card response")
		}
	}
	save(team.RemotePeer, id, false)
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
	save(team.BrowserOwner, second, false)
	promoted := objects(obj(st.fields["secretRequests"])[other])
	if len(promoted) != 1 {
		t.Fatal("second Bot lost its card")
	}
	card, err := pendingSecretCard(secretCards(st.fields["secretRequests"]), str(promoted[0]["id"]))
	if err != nil || card.id == second || card.row["kind"] != "allow" || card.note(st, "cancel").part != other {
		t.Fatal("unrelated request did not become an approval")
	}
	entry, notes, err = r.commitSecretRequest(ctx, card.id, "", false)
	if err != nil || !entry.CanUse(owner) || !entry.CanUse(other) || len(notes) != 1 || notes[0].part != other {
		t.Fatal("approval lost its original recipient")
	}
}

func TestAllBotsSecretRetryAfterLocalKeyRecovery(t *testing.T) {
	if runtime.GOOS != "darwin" {
		t.Skip("macOS runtime vault")
	}
	r, dir := openConnectorRuntime(t)
	ctx := t.Context()
	t.Setenv("GODBOT_TEST", "0")
	t.Setenv(secrets.VaultFileEnv, "")
	vault := secrets.RuntimeVault(dir)
	r.cfg.Vault = vault
	if err := vault.Put("unrelated", "original-fixture"); err != nil {
		t.Fatal(err)
	}
	keys := vault.LocalKeyDirectory()
	if err := os.Rename(keys, keys+".offline"); err != nil {
		t.Fatal(err)
	}
	requests := object{}
	for _, name := range []string{"Requester", "Observer"} {
		bot, err := r.createBot(ctx, botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		requests[str(bot["id"])] = []object{{"id": name, "kind": "fill", "name": "SHARED_FIXTURE", "status": "pending"}}
	}
	if err := r.change(ctx, func(st *teamState) error {
		st.fields["secretRequests"] = requests
		st.touch("secretRequests")
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	cards := func() []secretCard {
		t.Helper()
		st, err := loadState(ctx, r.home)
		if err != nil {
			t.Fatal(err)
		}
		return secretCards(st.fields["secretRequests"])
	}
	const value = "retry-fixture-value"
	const id = "Requester"
	for _, scope := range []string{"all", "bot"} {
		got, ok := r.Write(ctx, team.BrowserOwner, "secret-set", object{"requestId": id, "scope": scope, "value": value})
		if !ok || got.Error == nil || got.Error.Code != "bot/refused" || !strings.Contains(got.Error.Message, "godbot migrate vault-key") ||
			strings.Contains(got.Error.Message, dir) || bytes.Contains(mustJSON(got), []byte(value)) {
			t.Fatal("expected safe migration instructions for scope", scope)
		}
	}
	for _, card := range cards() {
		if card.row["status"] != "pending" || card.row["scope"] != nil {
			t.Fatal("failed save changed a request")
		}
	}
	if err := os.Rename(keys+".offline", keys); err != nil {
		t.Fatal(err)
	}
	got, ok := r.Write(ctx, team.BrowserOwner, "secret-set", object{"requestId": id, "scope": "all", "value": value})
	if !ok || !got.OK || bytes.Contains(mustJSON(got), []byte(value)) {
		t.Fatal("could not retry the original request")
	}
	saved := cards()
	if len(saved) != 2 {
		t.Fatal("expected both requests")
	}
	for _, card := range saved {
		if card.row["status"] != "saved" || card.row["scope"] != "all" {
			t.Fatal("all Bots scope was not persisted")
		}
	}
	if old, ok, err := vault.Get("unrelated"); err != nil || !ok || old != "original-fixture" {
		t.Fatal("lost the original vault item")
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

func TestWorkbenchSecretCardsEndToEnd(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	create := func(name string) string {
		bot, err := r.createBot(ctx, botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	firstBot, secondBot := create("Requester"), create("Second")
	bgPart, err := (teamView{r}).NewBackgroundConversation(ctx, firstBot, "Background task")
	if err != nil {
		t.Fatal(err)
	}
	s := team.NewService(team.NewRepository(r.home, nil), team.Config{Context: r.ctx, Writer: r})
	r.SetTeam(s)
	wb := func(endpoint string, fields object) team.Reply {
		t.Helper()
		return team.ServeWorkbench(ctx, s.Call, team.Request{Endpoint: endpoint, Payload: mustJSON(fields)})
	}
	readState := func() object {
		t.Helper()
		reply := wb("state", object{"liveStatus": true, "display": true, "controls": true})
		if !reply.OK || reply.Value == nil {
			t.Fatalf("workbench state failed: %+v", reply.Error)
		}
		var view object
		if err := decode(mustJSON(reply.Value), &view); err != nil {
			t.Fatal(err)
		}
		return view
	}
	ask := func(part, name, purpose string) {
		t.Helper()
		res, err := (teamTools{r}).RunTeamTool(ctx, agent.ToolCall{
			SessionID: part,
			Name:      "request_secret",
			CallID:    "call-" + name,
			Arguments: mustJSON(object{"name": name, "purpose": purpose, "prompt": true}),
		})
		if err != nil || !res.ConcludesTurn {
			t.Fatalf("request_secret %s failed: %v", name, err)
		}
	}

	// Background conversation asks for a new key.
	ask(bgPart, "WB_DEPLOY_TOKEN", "Deploy release")
	view := readState()
	if view["secrets"] != nil {
		t.Fatal("workbench state exposed raw secrets list")
	}
	firstCards := objects(obj(view["secretRequests"])[firstBot])
	if len(firstCards) != 1 || firstCards[0]["name"] != "WB_DEPLOY_TOKEN" || firstCards[0]["kind"] != "fill" || firstCards[0]["sessionId"] != bgPart {
		t.Fatalf("unexpected pending fill card: %+v", firstCards)
	}
	cardID := str(firstCards[0]["id"])
	const secretVal = "workbench-fixture-value-9981"
	setReply := wb("secret-set", object{"requestId": cardID, "value": secretVal, "scope": "bot"})
	if !setReply.OK || setReply.Value == nil || *setReply.Value != true {
		t.Fatalf("secret-set failed or returned unexpected receipt: %+v", setReply)
	}
	if bytes.Contains(mustJSON(setReply), []byte(secretVal)) {
		t.Fatal("secret-set echoed secret value")
	}
	if values, err := (hostSecrets{r}).Usable(ctx, bgPart); err != nil || len(values) != 1 || values[0].Value != secretVal {
		t.Fatalf("first Bot did not receive saved secret: %+v, %v", values, err)
	}
	if len(objects(obj(readState()["secretRequests"])[firstBot])) != 0 {
		t.Fatal("settled fill card remained in workbench state")
	}

	// Second Bot asks for the same key -> kind=allow with savedScope=[firstBot].
	ask(secondBot, "WB_DEPLOY_TOKEN", "Reuse token containing "+secretVal)
	view = readState()
	secondCards := objects(obj(view["secretRequests"])[secondBot])
	if len(secondCards) != 1 || secondCards[0]["kind"] != "allow" || secondCards[0]["purpose"] != "Reuse token containing [REDACTED]" {
		t.Fatalf("unexpected pending allow card: %+v", secondCards)
	}
	if gotScope, ok := secondCards[0]["savedScope"].([]any); !ok || len(gotScope) != 1 || gotScope[0] != firstBot {
		t.Fatalf("unexpected savedScope on allow card: %+v", secondCards[0]["savedScope"])
	}
	allowID := str(secondCards[0]["id"])
	allowReply := wb("secret-allow", object{"requestId": allowID})
	if !allowReply.OK || allowReply.Value == nil || *allowReply.Value != true {
		t.Fatalf("secret-allow failed: %+v", allowReply)
	}
	if values, err := (hostSecrets{r}).Usable(ctx, secondBot); err != nil || len(values) != 1 || values[0].Value != secretVal {
		t.Fatalf("second Bot did not receive approved secret: %+v, %v", values, err)
	}

	// Cancel another pending request from the remote workbench.
	ask(secondBot, "WB_CANCEL_TOKEN", "Optional key")
	cancelCards := objects(obj(readState()["secretRequests"])[secondBot])
	if len(cancelCards) != 1 {
		t.Fatalf("expected cancelable card, got %+v", cancelCards)
	}
	if cancelReply := wb("secret-cancel", object{"requestId": str(cancelCards[0]["id"])}); !cancelReply.OK {
		t.Fatalf("secret-cancel failed: %+v", cancelReply.Error)
	}
	if len(objects(obj(readState()["secretRequests"])[secondBot])) != 0 {
		t.Fatal("canceled card remained in workbench state")
	}
	// Management endpoints stay forbidden over workbench RPC.
	for _, ep := range []string{"secret-update", "secret-delete", "secret-unlock", "secret-encrypt", "secret-decrypt"} {
		if rep := wb(ep, object{"name": "WB_DEPLOY_TOKEN"}); rep.OK || rep.Error == nil || rep.Error.Code != "bot/forbidden" {
			t.Fatalf("%s was not forbidden on workbench: %+v", ep, rep)
		}
	}
	// Direct settings write without requestId stays refused.
	if rep := wb("secret-set", object{"name": "UNSOLICITED_KEY", "value": "fixture-secret-value"}); rep.OK || rep.Error == nil || rep.Error.Code != "bot/refused" {
		t.Fatalf("unsolicited secret-set was not refused: %+v", rep)
	}
}
