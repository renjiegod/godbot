package host

import (
	"context"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func createPhoneMember(t *testing.T, r *Runtime, peer link.Request) string {
	t.Helper()
	child, err := r.acquireMobile(peer)
	if err != nil {
		t.Fatal(err)
	}
	defer r.mobile.calls.Done()
	bot, err := child.runtime.createBot(t.Context(), botOptions{name: "Scout", instructions: "private notes"})
	if err != nil {
		t.Fatal(err)
	}
	return str(bot["id"])
}

func phoneDirectory(t *testing.T, r *Runtime, ctx context.Context, caller team.Caller) []machineBots {
	t.Helper()
	result, _ := r.Write(ctx, caller, "bot-directory", object{"group": true})
	if !result.OK {
		t.Fatal(result.Error)
	}
	dir := (*result.Value).(botDirectory)
	if !dir.PhoneGroups {
		t.Fatal("missing group capability")
	}
	return dir.Machines
}

func TestPhoneGroupDirectoryAndInvitations(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	home, ctx := t.TempDir(), t.Context()
	r := phoneBotHost(t, home)
	pair := link.Request{DeviceID: "phone", TunnelID: "one"}
	login := link.Request{DeviceID: "phone", TunnelID: "two", AccountKind: relayaccount.TeamClient, AccountRealm: "realm", AccountDeviceID: "account-device"}
	first := createPhoneMember(t, r, pair)
	second := createPhoneMember(t, r, login)
	r.Close()
	r = phoneBotHost(t, home)
	web := phoneDirectory(t, r, ctx, team.BrowserOwner)
	if len(web) != 2 || len(r.mobile.teams) != 0 || len(r.visibleRemoteBots()) != 0 {
		t.Fatal("discovery started a mobile team or exported the private roster")
	}
	for _, private := range []string{first, second, pair.MobileHomeKey(), login.MobileHomeKey(), "private notes", "phoneControl", "account-device"} {
		if strings.Contains(string(mustJSON(web)), private) {
			t.Fatal("leaked a private phone field")
		}
	}
	if other := phoneDirectory(t, r, team.WithPhoneDevice(ctx, pair.DeviceID), team.PhoneOwner); len(other) != 0 {
		t.Fatal("device ID alone authorized discovery")
	}
	targets := []string{}
	for _, peer := range []link.Request{pair, login} {
		peer.TunnelID = "reconnected"
		pages := phoneDirectory(t, r, peer.WithPhoneIdentity(ctx), team.PhoneOwner)
		if len(pages) != 1 || !pages[0].Phone || len(pages[0].Bots) != 1 || pages[0].Bots[0].Name != "Scout" || pages[0].Bots[0].Attachments {
			t.Fatal("mixed mobile identities")
		}
		target := pages[0].Bots[0].Target
		if machine, _, _ := remoteAddress(target); machine != "" {
			t.Fatal("accepted phone-only address in another workbench")
		}
		targets = append(targets, target)
	}
	if targets[0] == targets[1] {
		t.Fatal("merged namesakes")
	}
	body := object{"members": targets, "mode": "everyone", "admin": ""}
	if resp, _ := r.Write(pair.WithPhoneIdentity(ctx), team.PhoneOwner, "create-room", body); resp.OK {
		t.Fatal("invited a Bot from another identity")
	}
	if _, err := r.createRoom(ctx, body); err == nil {
		t.Fatal("internal caller invited mobile Bots")
	}
	resp, _ := r.Write(ctx, team.BrowserOwner, "create-room", body)
	if !resp.OK {
		t.Fatal(resp.Error)
	}
	room := obj(*resp.Value)
	id := str(room["id"])
	roster, _ := (roomStore{r}).Room(id)
	if id == "" || len(roster.Remote) != 2 || roster.Remote[targets[0]].Name == roster.Remote[targets[1]].Name || room["remoteBindings"] != nil {
		t.Fatal("missing or ambiguous mobile members")
	}
	for _, target := range targets {
		if !yes(obj(obj(room["remoteMembers"])[target])["phone"]) {
			t.Fatal("lost phone marker")
		}
		if _, err := r.updateRoom(ctx, object{"id": id, "admin": target}); err == nil {
			t.Fatal("phone Bot became an admin")
		}
	}
	local, err := r.createBot(ctx, botOptions{name: "Scout"})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := r.updateRoom(ctx, object{"id": id, "remove": []string{targets[0]}, "add": []string{str(local["id"])}}); err != nil {
		t.Fatal(err)
	}
	add := object{"id": id, "add": []string{targets[0]}, "workspace": pair.MobileHomeKey()}
	if resp, _ := r.Write(login.WithPhoneIdentity(ctx), team.PhoneOwner, "update-room", add); resp.OK {
		t.Fatal("forged invitation")
	}
	if resp, _ := r.Write(pair.WithPhoneIdentity(ctx), team.PhoneOwner, "update-room", add); !resp.OK {
		t.Fatal(resp.Error)
	}
	updated, _ := (roomStore{r}).Room(id)
	if updated.Remote[targets[0]].MembershipID == roster.Remote[targets[0]].MembershipID {
		t.Fatal("reused former admission")
	}
}

func TestPhoneGroupDeliveryOnOfflineHome(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	home, ctx := t.TempDir(), t.Context()
	r := phoneBotHost(t, home)
	peer := link.Request{DeviceID: "offline", TunnelID: "one"}
	private := createPhoneMember(t, r, peer)
	page := phoneDirectory(t, r, ctx, team.BrowserOwner)[0]
	bot := page.Bots[0]
	r.Close()
	r = phoneBotHost(t, home)
	if _, err := r.deliverRemoteGroup(ctx, "room", bot.Target, "join", "forged", "test"); err == nil || len(r.mobile.teams) != 0 {
		t.Fatal("stale binding opened phone workspace")
	}
	key := peer.MobileHomeKey()
	req := turns.RemoteBotRequest{ID: "one", BotID: bot.ID, FromBotID: "group-1", Thread: "join", Message: "question"}
	receipt, err := r.phoneGroupReceipt(ctx, key, req, true)
	if err != nil || receipt.Conversation == "" || receipt.Conversation == private {
		t.Fatal("delivery used the private chat", err)
	}
	child := r.mobile.teams[key]
	if child.peer.Load() != nil || (teamView{child.runtime}).ChatOf(private) != private {
		t.Fatal("opened a phone link or replaced the private session")
	}
	status, err := r.phoneGroupReceipt(ctx, key, req, false)
	if err != nil || status.Conversation != receipt.Conversation {
		t.Fatal("lost receipt", err)
	}
	rows := child.runtime.engine.InboxRows()
	if len(rows) != 1 || rows[0].Args.To != private || rows[0].Args.Initiator == nil || !rows[0].Args.Initiator.RemoteBot || !rows[0].Args.Initiator.Unattended {
		t.Fatal("not a scoped group delivery")
	}
	if err := child.runtime.change(ctx, func(st *teamState) error {
		st.bot(private)["private"] = true
		st.touchEntity("bots", private)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	if len(phoneDirectory(t, r, ctx, team.BrowserOwner)) != 0 {
		t.Fatal("listed a hidden Bot")
	}
	if _, err := r.deliverRemoteGroup(ctx, "room", bot.Target, "join", remoteGroupGrant(page.BotMachine), "test"); err == nil || len(child.runtime.engine.InboxRows()) != 1 {
		t.Fatal("sent more group text to a hidden Bot")
	}
}
