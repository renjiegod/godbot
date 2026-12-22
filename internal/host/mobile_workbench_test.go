package host

import (
	"context"
	"os"
	"path/filepath"
	"slices"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

func TestMobileWorkbenchPersistenceIdentityAndRestartGate(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	dir := t.TempDir()
	ctx := t.Context()
	start := func() *Runtime {
		t.Helper()
		home, err := store.OpenHome(ctx, dir)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { home.Close() })
		r, err := Open(ctx, Config{Home: home, AccountPhone: link.NewPhone(link.PhoneOptions{})})
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(r.Close)
		return r
	}
	r := start()
	open := func(peer link.Request) *mobileTeam {
		t.Helper()
		var m *mobileTeam
		_, err := r.serveMobile(team.WithPhoneDevice(ctx, peer.DeviceID), peer, func(s link.Team, _ link.PhoneControl) (any, error) {
			m = s.(*mobileTeam)
			return nil, nil
		})
		if err != nil {
			t.Fatal(err)
		}
		return m
	}
	peer := link.Request{DeviceID: "phone-a", TunnelID: "t1"}
	first := open(peer)
	bot, err := first.runtime.createBot(ctx, botOptions{name: "Only on phone"})
	if err != nil {
		t.Fatal(err)
	}
	if bot["permission"] != "workspace-write" {
		t.Fatal("unexpected default computer permission", bot["permission"])
	}
	id := str(bot["id"])
	hasBot := func(target *Runtime) (found bool) {
		target.read(func(st *teamState) { found = st.bot(id) != nil })
		return found
	}
	var count int
	first.runtime.read(func(st *teamState) { count = len(st.all("bots")) })
	if count != 1 || !hasBot(first.runtime) {
		t.Fatal("unexpected initial roster")
	}
	for _, preset := range []string{"read-only", "danger-full-access", "invalid", "auto"} {
		created, err := first.runtime.createBot(ctx, botOptions{name: preset, permission: preset})
		if preset == "invalid" || preset == "auto" {
			if err == nil {
				t.Fatalf("accepted invalid preset %s", preset)
			}
		} else if err != nil || created["permission"] != preset {
			t.Fatalf("did not apply %s before creation: %v", preset, err)
		}
	}
	if first.runtime.home.Dir == r.home.Dir || first.runtime.cfg.WorkDir == r.cfg.WorkDir || hasBot(r) {
		t.Fatal("mobile data shared with desktop")
	}
	peer.TunnelID = "t2"
	if open(peer) != first {
		t.Fatal("reconnect opened another team")
	}
	account := peer
	account.AccountKind, account.AccountRealm, account.AccountDeviceID = relayaccount.TeamClient, "realm", "login"
	if open(account) == first {
		t.Fatal("pairing and account workspace mixed")
	}
	account.AccountRealm = "other"
	if hasBot(open(account).runtime) {
		t.Fatal("different account read previous bot")
	}
	other := open(link.Request{DeviceID: "phone-b", TunnelID: "t3"})
	if hasBot(other.runtime) {
		t.Fatal("other phone read previous bot")
	}
	for _, request := range []team.Request{
		{Endpoint: "create-bot", Payload: mustJSON(object{"name": "No fallback"})},
		{Endpoint: "create-bot", Payload: mustJSON(object{"name": "No remote", "model": "ag-ui-remote/default"})},
		{Endpoint: "update-bot", Payload: mustJSON(object{"id": id, "phoneControl": object{"mode": "control"}})},
		{Endpoint: "local-agent-add"}, {Endpoint: "host-restart"}, {Endpoint: "phone-control"},
	} {
		if first.Call(team.WithPhoneDevice(ctx, peer.DeviceID), team.PhoneOwner, request).OK {
			t.Fatalf("allowed %s", request.Endpoint)
		}
	}
	for _, caller := range []team.Caller{team.BrowserOwner, team.RemotePeer, team.PhoneOwner} {
		if first.Call(team.WithPhoneDevice(ctx, "phone-b"), caller, team.Request{Endpoint: "state"}).OK {
			t.Fatal("untrusted caller")
		}
	}
	if _, err := r.serveMobile(ctx, peer, func(link.Team, link.PhoneControl) (any, error) { t.Fatal("unauthenticated call"); return nil, nil }); err == nil {
		t.Fatal("missing tunnel context")
	}
	claim, err := first.runtime.terminals.reserve("active")
	if err != nil {
		t.Fatal(err)
	}
	calls := 0
	activate := func() error { calls++; return nil }
	if waiting, ran, err := r.UpdateGate(0, activate); err != nil || ran || len(waiting) != 1 || waiting[0].Kind != "terminals" {
		t.Fatalf("did not wait for mobile: %v %v %v", waiting, ran, err)
	}
	first.runtime.terminals.releaseClaim("active", claim)
	if _, ran, err := r.ManagedUpdateGate(0, false, activate); err != nil || !ran || calls != 1 {
		t.Fatal("unexpected activation count", calls, err)
	}
	if first.Call(team.WithPhoneDevice(ctx, peer.DeviceID), team.PhoneOwner, team.Request{Endpoint: "state"}).OK {
		t.Fatal("previously acquired team admitted a new call after activation")
	}
	if _, err := first.runtime.terminals.reserve("blocked"); err == nil {
		t.Fatal("admitted mobile terminal during update")
	}
	r.Close()
	r = start()
	restored := open(peer)
	if !hasBot(restored.runtime) || restored.BootID() == first.BootID() {
		t.Fatal("mobile bot or boot not restored correctly")
	}
	if len(restored.runtime.phoneTools(id)) > 1 {
		t.Fatal("restart restored a phone grant")
	}
}

func TestMobileBotDetailSettingsStayInAuthenticatedWorkspace(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	owner := phoneBotHost(t, t.TempDir())
	peer := link.Request{DeviceID: "my-phone", TunnelID: "test"}
	entry, err := owner.acquireMobile(peer)
	if err != nil {
		t.Fatal(err)
	}
	defer owner.mobile.calls.Done()
	ctx := team.WithPhoneDevice(t.Context(), peer.DeviceID)
	makeBot := func(name string) string {
		t.Helper()
		bot, err := entry.runtime.createBot(ctx, botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	id := makeBot("First")
	call := func(op string, payload object) team.Reply {
		return entry.Call(ctx, team.PhoneOwner, team.Request{Endpoint: op, Payload: mustJSON(payload)})
	}
	must := func(op string, payload object) any {
		t.Helper()
		result := call(op, payload)
		if !result.OK || result.Value == nil {
			t.Fatalf("%s: %v", op, result.Error)
		}
		return *result.Value
	}
	var hello object
	if decode(mustJSON(must("hello", object{"api": []int{1}})), &hello) != nil || !slices.Contains(strs(hello["capabilities"]), "mobile-bot-details-v1") {
		t.Fatal("missing mobile Bot details capability")
	}
	for _, tc := range []struct {
		op string
		p  object
	}{
		{"mobile-bot-folder", object{"id": "unknown", "mode": "bot"}},
		{"mobile-bot-folder", object{"id": id, "mode": "bot", "path": t.TempDir()}},
		{"mobile-bot-folder", object{"id": id, "mode": "other"}},
		{"update-bot", object{"id": id, "workDir": t.TempDir()}},
		{"folder-list", object{}},
		{"set-flags", object{"id": id, "sectionId": "desktop"}},
		{"set-flags", object{"id": id, "pinned": "yes"}},
		{"set-main", object{"id": id, "main": true}},
		{"duplicate-bot", object{"id": id, "model": "unavailable/default"}},
	} {
		if got := call(tc.op, tc.p); got.OK {
			t.Fatalf("invalid %s accepted", tc.op)
		}
	}
	must("set-flags", object{"id": id, "pinned": true, "hidden": true})
	must("mobile-bot-folder", object{"id": id, "mode": "bot"})
	dir := filepath.Join(entry.runtime.defaultWorkspaceFolder(), "bot-"+botFolder(id))
	if _, err := entry.runtime.cleanBotFolder(t.TempDir(), id); err == nil {
		t.Fatal("mobile Bot accepted an unrelated folder")
	}
	if _, err := entry.runtime.cleanBotFolder(dir, "another-bot"); err == nil {
		t.Fatal("mobile Bot accepted another Bot's folder")
	}
	if err := os.WriteFile(filepath.Join(dir, "keep.txt"), []byte("test"), 0600); err != nil {
		t.Fatal(err)
	}
	skills := entry.runtime.botSkillsDir(id)
	if err := os.MkdirAll(filepath.Join(skills, "sample"), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(skills, "sample", "SKILL.md"), []byte("---\nname: sample\ndescription: One test\n---\nTest"), 0600); err != nil {
		t.Fatal(err)
	}
	must("bot-skills", object{"botId": id})
	must("bot-skill-set", object{"botId": id, "name": "sample", "enabled": false})
	entry.runtime.read(func(st *teamState) {
		bot := st.bot(id)
		if !yes(bot["pinned"]) || !yes(bot["hidden"]) || bot["workDir"] != dir || !slices.Contains(strs(bot["disabledSkills"]), "sample") {
			t.Error("mobile detail settings were not saved")
		}
	})
	must("mobile-bot-folder", object{"id": id, "mode": "workspace"})
	if contents, err := os.ReadFile(filepath.Join(dir, "keep.txt")); err != nil || string(contents) != "test" {
		t.Fatal("changing the working directory moved a file")
	}
	other := makeBot("Second")
	if err := os.Symlink(t.TempDir(), filepath.Join(entry.runtime.defaultWorkspaceFolder(), "bot-"+botFolder(other))); err != nil {
		t.Fatal(err)
	}
	if call("mobile-bot-folder", object{"id": other, "mode": "bot"}).OK {
		t.Fatal("followed a link outside the phone directory")
	}
	if entry.Call(team.WithPhoneDevice(t.Context(), "another-phone"), team.PhoneOwner, team.Request{
		Endpoint: "set-flags", Payload: mustJSON(object{"id": id, "hidden": false}),
	}).OK {
		t.Fatal("wrong phone modified visibility")
	}
	owner.read(func(st *teamState) {
		if st.bot(id) != nil {
			t.Error("phone Bot appeared on the desktop")
		}
	})
}

func TestMobileWorkbenchScopeOnlyAdmitsDirectPhoneInput(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	f.start(t, "control")
	f.r.cfg.mobileDevice = f.peer.DeviceID
	if f.r.phoneInputScope(f.ctx, team.BrowserOwner, f.sid) != "" {
		t.Fatal("desktop input admitted")
	}
	if f.r.phoneInputScope(team.WithPhoneDevice(context.Background(), "other"), team.PhoneOwner, f.sid) != "" {
		t.Fatal("other phone input admitted")
	}
	if f.r.phoneInputScope(team.WithPhoneTunnel(team.WithPhoneDevice(f.ctx, f.peer.DeviceID), f.peer.TunnelID), team.PhoneOwner, f.sid) == "" {
		t.Fatal("phone could not use its own grant")
	}
}
