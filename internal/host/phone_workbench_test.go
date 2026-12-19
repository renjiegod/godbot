package host

import (
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func phoneView(t *testing.T, r *Runtime, key, endpoint string, payload object) team.Reply {
	t.Helper()
	res, handled := r.Write(t.Context(), team.BrowserOwner, "phone-workbench", object{
		"workspace": key, "endpoint": endpoint, "payload": payload,
	})
	if !handled {
		t.Fatal("phone-workbench was not handled")
	}
	return res
}

func TestPhoneWorkbenchOwnerSessions(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	dir, ctx := t.TempDir(), t.Context()
	r := phoneBotHost(t, dir)
	paired := link.Request{DeviceID: "device", TunnelID: "p"}
	account := link.Request{DeviceID: "device", TunnelID: "a", AccountKind: relayaccount.TeamClient, AccountRealm: "realm", AccountDeviceID: "login"}
	var id string
	for _, peer := range []link.Request{paired, account} {
		entry, err := r.acquireMobile(peer)
		if err != nil {
			t.Fatal(err)
		}
		r.mobile.calls.Done()
		bot, err := entry.runtime.createBot(ctx, botOptions{name: "Same"})
		if err != nil {
			t.Fatal(err)
		}
		id = str(bot["id"])
		_, err = entry.runtime.db.Append(ctx, id, session.Draft{Type: session.TypeUserMessage, SurfaceOp: session.Append, Data: llm.Message{
			ID: "m1", Role: llm.RoleUser, Source: mustJSON(object{"kind": "user"}), Content: []llm.Block{llm.Text("Message from " + peer.TunnelID)},
		}})
		if err != nil {
			t.Fatal(err)
		}
	}
	r.Close()
	r = phoneBotHost(t, dir)
	var key, other string
	for _, row := range phoneRoster(t, r, 0) {
		if row["id"] == id {
			key = str(row["workspace"])
		} else {
			other = str(row["workspace"])
		}
	}
	state := object{"liveStatus": true, "display": true, "controls": true, "sync": object{}}
	for _, endpoint := range []string{"phone-workbench", "phone-control", "phone-bots", "phone-bot-update", "secret-store", "delete-bot", "host-restart", "create-bot"} {
		if resp := phoneView(t, r, key, endpoint, nil); resp.OK {
			t.Fatal("unexpected access", endpoint)
		}
	}
	for _, who := range []team.Caller{team.RemotePeer, team.PhoneOwner, team.BrowserOwner} {
		readCtx := ctx
		if who == team.BrowserOwner {
			readCtx = team.WithPhoneDevice(ctx, paired.DeviceID)
		}
		if resp, _ := r.Write(readCtx, who, "phone-workbench", object{"workspace": key, "endpoint": "state", "payload": state}); resp.OK {
			t.Fatal("unexpected mobile access", who)
		}
	}
	missing := strings.Repeat("9", 64)
	for _, bad := range []string{"", "../", missing} {
		if got := phoneView(t, r, bad, "state", state); got.OK {
			t.Fatal("accepted invalid workspace", bad)
		}
	}
	if _, err := os.Stat(filepath.Join(dir, mobileHomes, missing)); !os.IsNotExist(err) || len(r.mobile.teams) != 0 {
		t.Fatal("invalid request started a workspace")
	}
	history := object{"timeline": true, "full": true, "botId": id, "threadHead": id}
	chat := phoneView(t, r, key, "chat", history)
	if !chat.OK || !strings.Contains(string(mustJSON(*chat.Value)), "Message from a") {
		t.Fatal("could not read original history after restart", chat.Error)
	}
	entry := r.mobile.teams[key]
	if entry.peer.Load() != nil {
		t.Fatal("browser created a link identity")
	}
	resp := phoneView(t, r, key, "state", state)
	if !resp.OK {
		t.Fatal(resp.Error)
	}
	var view object
	if err := decode(mustJSON(*resp.Value), &view); err != nil {
		t.Fatal(err)
	}
	bots := objects(view["bots"])
	if len(bots) != 1 || bots[0]["id"] != id || len(objects(bots[0]["conversations"])) != 1 || bots[0]["phoneControl"] != nil || view["botGoals"] == nil {
		t.Fatal("unexpected workspace roster", view)
	}
	// Historical metadata and the Agent catalog warm asynchronously.
	// Re-read the stable chat page when checking the conditional cursor.
	history["sync"] = object{}
	page := phoneView(t, r, key, "chat", history)
	if !page.OK || decode(mustJSON(*page.Value), &view) != nil {
		t.Fatal("unreadable timeline")
	}
	history["sync"] = view["sync"]
	if !team.WorkbenchReadUnchanged(phoneView(t, r, key, "chat", history)) {
		t.Fatal("unstable chat cursor")
	}
	if got := phoneView(t, r, other, "chat", history); got.OK && strings.Contains(string(mustJSON(*got.Value)), "Message from a") {
		t.Fatal("cross-identity read")
	}
	for _, endpoint := range []string{"bot-open-part", "bot-new-part", "bot-fork-part", "stop-chat", "send"} {
		if got := phoneView(t, r, other, endpoint, object{"botId": id, "sessionId": id, "requestId": "wrong", "mode": "text", "text": "wrong"}); got.OK {
			t.Fatal("cross-identity write", endpoint)
		}
	}
	if got := phoneView(t, r, key, "update-bot", object{"id": id, "model": "remote/default", "changeEngine": true}); got.OK {
		t.Fatal("model picker bypassed Agent check")
	}
	reconnected, err := r.acquireMobile(account)
	if err != nil {
		t.Fatal(err)
	}
	r.mobile.calls.Done()
	if reconnected != entry || entry.peer.Load() == nil || *entry.peer.Load() != account {
		t.Fatal("did not rebind the authenticated phone to the same runtime")
	}
	// The first conversation's ID doubles as the Bot ID. Once archived,
	// stale requests from either screen must not land in the new chat.
	if got := phoneView(t, r, key, "bot-new-part", object{"botId": id}); !got.OK || *got.Value != true {
		t.Fatal("could not create a session", got.Error)
	}
	// The gateway can complete a manual switch asynchronously.
	for deadline := time.Now().Add(5 * time.Second); (teamView{entry.runtime}).ChatOf(id) == id; {
		if time.Now().After(deadline) {
			t.Fatal("did not change session")
		}
		time.Sleep(10 * time.Millisecond)
	}
	if got := phoneView(t, r, key, "resume", object{"botId": id, "sessionId": id}); got.OK || got.Error.Code != "bot/refused" {
		t.Fatal("retried a stale conversation", got.Error)
	}
	for _, endpoint := range []string{"send", "side-ask"} {
		input := object{"sessionId": id, "requestId": "stale", "text": "Do not redirect"}
		if got := phoneView(t, r, key, endpoint, input); got.OK {
			t.Fatal("browser redirected", endpoint)
		}
		if got := entry.Call(team.WithPhoneDevice(ctx, account.DeviceID), team.PhoneOwner, team.Request{Endpoint: endpoint, Payload: mustJSON(input)}); got.OK {
			t.Fatal("phone redirected", endpoint)
		}
	}
	if got := phoneView(t, r, key, "bot-open-part", object{"botId": id, "sessionId": id}); !got.OK {
		t.Fatal(got.Error)
	}
	if got := entry.Call(team.WithPhoneDevice(ctx, account.DeviceID), team.PhoneOwner, team.Request{Endpoint: "phone-workbench"}); got.OK {
		t.Fatal("nested workbench")
	}
}

func TestPhoneWorkbenchConcurrentReconnect(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	dir, ctx := t.TempDir(), t.Context()
	r := phoneBotHost(t, dir)
	peer := link.Request{DeviceID: "phone", TunnelID: "t"}
	entry, err := r.acquireMobile(peer)
	if err != nil {
		t.Fatal(err)
	}
	r.mobile.calls.Done()
	bot, err := entry.runtime.createBot(ctx, botOptions{name: "Orbit"})
	if err != nil {
		t.Fatal(err)
	}
	key := str(phoneRoster(t, r, 0)[0]["workspace"])
	r.Close()
	r = phoneBotHost(t, dir)
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			reply := phoneView(t, r, key, "state", object{"liveStatus": true, "display": true, "controls": true})
			var view object
			if !reply.OK || decode(mustJSON(*reply.Value), &view) != nil || len(objects(view["bots"])) != 1 || objects(view["bots"])[0]["id"] != bot["id"] {
				t.Error("browser did not see the original Bot")
			}
		})
		wg.Go(func() {
			team, err := r.acquireMobile(peer)
			if err != nil {
				t.Error(err)
				return
			}
			defer r.mobile.calls.Done()
			team.runtime.publish("live", object{})
		})
	}
	wg.Wait()
	if len(r.mobile.teams) != 1 || r.mobile.teams[key].peer.Load() == nil {
		t.Fatal("workspace was not shared")
	}
}

func TestPhoneWorkbenchQueueEditEndsPhoneControl(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	ctx := t.Context()
	r := phoneBotHost(t, t.TempDir())
	peer := link.Request{DeviceID: "phone", TunnelID: "test"}
	entry, err := r.acquireMobile(peer)
	if err != nil {
		t.Fatal(err)
	}
	defer r.mobile.calls.Done()
	child := entry.runtime
	bot, err := child.createBot(ctx, botOptions{name: "Orbit"})
	if err != nil {
		t.Fatal(err)
	}
	id := str(bot["id"])
	f := &phoneFixture{r: child, peer: peer, ctx: ctx, bot: id, sid: id}
	f.rpc(t, "control.info", object{"name": "Phone"})
	f.start(t, "control")
	scope := func() string {
		return child.phoneInputScope(team.WithPhoneTunnel(team.WithPhoneDevice(ctx, peer.DeviceID), peer.TunnelID), team.PhoneOwner, id)
	}
	if scope() == "" {
		t.Fatal("missing phone grant")
	}
	source := turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"phoneScope": scope()})}
	msg := turns.Message{ID: "queued", Role: llm.RoleUser, Content: []llm.Block{llm.Text("original")}, Source: mustJSON(source)}
	if err := child.engine.Queue(ctx, id, turns.NextTurn, msg); err != nil {
		t.Fatal(err)
	}
	key := str(phoneRoster(t, r, 0)[0]["workspace"])
	update := func(action object) {
		got := phoneView(t, r, key, "chat-queue-update", object{"sessionId": id, "itemId": msg.ID, "action": action})
		if !got.OK {
			t.Fatal(got.Error)
		}
	}
	update(object{"kind": "read"})
	if scope() == "" {
		t.Fatal("reading a queued message ended control")
	}
	update(object{"kind": "edit", "content": []llm.Block{llm.Text("edited on computer")}})
	if scope() != "" {
		t.Fatal("editing a phone message retained its phone control grant")
	}
	if text, err := child.engine.ChatQueueEditText(ctx, id, msg.ID); err != nil || text != "edited on computer" {
		t.Fatal("queued edit lost", text, err)
	}
}
