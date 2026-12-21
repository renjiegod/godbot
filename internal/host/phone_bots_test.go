package host

import (
	"context"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

func phoneBotHost(t *testing.T, dir string) *Runtime {
	t.Helper()
	return phoneBotHostWithLink(t, dir, link.NewPhone(link.PhoneOptions{}))
}

func phoneBotHostWithLink(t *testing.T, dir string, phone *link.Phone) *Runtime {
	t.Helper()
	home, err := store.OpenHome(t.Context(), dir)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { home.Close() })
	r, err := Open(t.Context(), Config{Home: home, AccountPhone: phone})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(r.Close)
	return r
}

func phoneRoster(t *testing.T, r *Runtime, unavailable int) []object {
	t.Helper()
	resp, handled := r.Write(t.Context(), team.BrowserOwner, "phone-bots", nil)
	if !handled || !resp.OK {
		t.Fatal(resp.Error)
	}
	result := obj(*resp.Value)
	if result["unavailable"] != unavailable || result["bots"] == nil {
		t.Fatal(result)
	}
	return objects(result["bots"])
}

func editPhone(r *Runtime, ctx context.Context, row, patch object) team.Reply {
	req := pickFields(row, "workspace", "id", "version")
	req["changes"] = patch
	resp, _ := r.Write(ctx, team.BrowserOwner, "phone-bot-update", req)
	return resp
}

func TestPhoneBotsBrowserOwnerOnly(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	r := phoneBotHost(t, t.TempDir())
	ctx := t.Context()
	if len(phoneRoster(t, r, 0)) != 0 {
		t.Fatal("unexpected initial roster")
	}
	peer := link.Request{DeviceID: "phone", TunnelID: "t1"}
	entry, err := r.acquireMobile(peer)
	if err != nil {
		t.Fatal(err)
	}
	r.mobile.calls.Done()
	made, err := entry.runtime.createBot(ctx, botOptions{name: "Orbit"})
	if err != nil {
		t.Fatal(err)
	}
	for _, endpoint := range []string{"phone-bots", "phone-bot-update", "phone-bot-access"} {
		for _, caller := range []team.Caller{team.PhoneOwner, team.RemotePeer} {
			if resp, _ := r.Write(ctx, caller, endpoint, nil); resp.Error == nil || resp.Error.Code != "bot/forbidden" {
				t.Fatal("accepted non-browser request", caller, endpoint)
			}
		}
		if resp, _ := r.Write(team.WithPhoneDevice(ctx, peer.DeviceID), team.BrowserOwner, endpoint, nil); resp.OK {
			t.Fatal("accepted a nested phone request")
		}
		if entry.Call(team.WithPhoneDevice(ctx, peer.DeviceID), team.PhoneOwner, team.Request{Endpoint: endpoint}).OK {
			t.Fatal("phone accessed desktop settings")
		}
	}
	row := phoneRoster(t, r, 0)[0]
	if row["id"] != made["id"] || row["name"] != "Orbit" || row["version"] == "" || row["workspace"] == "" {
		t.Fatal(row)
	}
	for _, k := range []string{"phoneControl", "kickoff", "createdBy", "sessionId", "workDir", "openParts", "accountProfileId", "capabilities"} {
		if _, ok := row[k]; ok {
			t.Fatal("exposed", k)
		}
	}
	f := &phoneFixture{r: entry.runtime, ctx: ctx, peer: peer, bot: str(row["id"]), sid: str(row["id"])}
	f.rpc(t, "control.info", object{"name": "Phone"})
	f.start(t, "control")
	scope := func() string {
		return entry.runtime.phoneInputScope(team.WithPhoneTunnel(team.WithPhoneDevice(ctx, peer.DeviceID), peer.TunnelID), team.PhoneOwner, f.sid)
	}
	for _, bad := range []object{
		{}, {"id": "other"}, {"permission": "auto"}, {"model": ""}, {"model": "remote/default"},
		{"workDir": t.TempDir()}, {"agentRouting": object{}}, {"phoneControl": nil}, {"accountProfileId": "other"},
		{"changeEngine": true}, {"permission": 1}, {"memoryMode": true}, {"role": nil}, {"name": " "},
	} {
		if resp := editPhone(r, ctx, row, bad); resp.OK {
			t.Fatal("accepted invalid patch", bad)
		}
	}
	if got := phoneRoster(t, r, 0)[0]; got["version"] != row["version"] {
		t.Fatal("invalid patch changed settings")
	}
	if _, err := entry.runtime.updateBot(ctx, object{"id": row["id"], "role": "From phone"}); err != nil {
		t.Fatal(err)
	}
	if resp := editPhone(r, ctx, row, object{"name": "stale"}); resp.Error == nil || resp.Error.Code != "bot/conflict" {
		t.Fatal("stale edit", resp)
	}
	if scope() == "" {
		t.Fatal("failed edits must leave the phone grant intact")
	}
	row = phoneRoster(t, r, 0)[0]
	resp := editPhone(r, ctx, row, object{"name": "Beacon", "instructions": "Test", "permission": "read-only", "memoryOff": true})
	if !resp.OK || obj(*resp.Value)["version"] == row["version"] {
		t.Fatal(resp.Error)
	}
	if scope() != "" {
		t.Fatal("edited configuration inherited an active phone grant")
	}
	entry.runtime.read(func(st *teamState) {
		bot := st.bot(str(row["id"]))
		if bot["name"] != "Beacon" || bot["role"] != "From phone" || bot["instructions"] != "Test" || !yes(bot["memoryOff"]) || phonePolicyOf(bot).DeviceID != peer.DeviceID {
			t.Error("lost settings or changed ownership")
		}
	})
	if preset, err := entry.runtime.set.Presets().Current(ctx, str(row["id"])); err != nil || preset != "read-only" {
		t.Fatal("did not change execution permission", preset, err)
	}
}

func TestPhoneBotsOfflineEditAndIsolation(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	dir, ctx := t.TempDir(), t.Context()
	r := phoneBotHost(t, dir)
	paired := link.Request{DeviceID: "device", TunnelID: "p"}
	account := link.Request{DeviceID: "device", TunnelID: "a", AccountKind: relayaccount.TeamClient, AccountRealm: "realm", AccountDeviceID: "login"}
	var ids []string
	for _, peer := range []link.Request{paired, account} {
		entry, err := r.acquireMobile(peer)
		if err != nil {
			t.Fatal(err)
		}
		r.mobile.calls.Done()
		made, err := entry.runtime.createBot(ctx, botOptions{name: "Same"})
		if err != nil {
			t.Fatal(err)
		}
		ids = append(ids, str(made["id"]))
	}
	r.Close()
	root := filepath.Join(dir, mobileHomes)
	if err := os.Mkdir(filepath.Join(root, strings.Repeat("a", 64)), 0700); err != nil {
		t.Fatal(err)
	}
	r = phoneBotHost(t, dir)
	rows := phoneRoster(t, r, 1)
	if len(rows) != 2 || rows[0]["workspace"] == rows[1]["workspace"] {
		t.Fatal(rows)
	}
	if rows[0]["id"] != ids[0] {
		slices.Reverse(rows)
	}
	for _, key := range []string{str(rows[1]["workspace"]), "../", strings.Repeat("a", 64), strings.Repeat("f", 64)} {
		forged := cloneObject(rows[0])
		forged["workspace"] = key
		if editPhone(r, ctx, forged, object{"name": "Wrong"}).OK {
			t.Fatal("accepted invalid workspace", key)
		}
	}
	if _, err := os.Stat(filepath.Join(root, strings.Repeat("a", 64), store.MainDB)); !os.IsNotExist(err) {
		t.Fatal("created database on failed edit")
	}
	// Two tabs editing an offline Bot must not overwrite each other.
	var wg sync.WaitGroup
	results := make(chan team.Reply, 2)
	for _, name := range []string{"North", "South"} {
		wg.Go(func() {
			results <- editPhone(r, ctx, rows[1], object{"name": name, "permission": "read-only"})
		})
	}
	wg.Wait()
	a, b := <-results, <-results
	if !a.OK {
		a, b = b, a
	}
	if !a.OK || b.Error == nil || b.Error.Code != "bot/conflict" {
		t.Fatal(a.Error, b.Error)
	}
	if len(r.mobile.teams) != 0 {
		t.Fatal("settings started mobile teams")
	}
	r.read(func(st *teamState) {
		if len(st.all("bots")) != 0 {
			t.Error("desktop roster changed")
		}
	})
	for i, peer := range []link.Request{paired, account} {
		entry, err := r.acquireMobile(peer)
		if err != nil {
			t.Fatal(err)
		}
		r.mobile.calls.Done()
		wantName, wantPermission := "Same", "workspace-write"
		if i == 1 {
			wantName, wantPermission = str(obj(*a.Value)["name"]), "read-only"
		}
		entry.runtime.read(func(st *teamState) {
			bot := st.bot(ids[i])
			if len(st.all("bots")) != 1 || bot["name"] != wantName || bot["permission"] != wantPermission || bot["kickoff"] == nil {
				t.Error("mobile settings or held greeting lost")
			}
		})
		if preset, err := entry.runtime.set.Presets().Current(ctx, ids[i]); err != nil || preset != wantPermission {
			t.Fatal("session preset", preset, err)
		}
	}
}

func TestPhoneBotVersionIncludesModelOptionsButNotMessages(t *testing.T) {
	bot := object{"id": "one", "model": "local-codex-cli/default"}
	version := phoneBotView("workspace", bot)["version"]
	bot["lastMessage"] = "hello"
	if version != phoneBotView("workspace", bot)["version"] {
		t.Fatal("chat activity invalidated the settings draft")
	}
	bot["modelOptions"] = object{"speed": "fast"}
	if version == phoneBotView("workspace", bot)["version"] {
		t.Fatal("switching Agent could discard a concurrent model-option change")
	}
}
