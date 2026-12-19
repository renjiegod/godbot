package host

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

type groupPeers struct {
	calls   atomic.Int32
	offline atomic.Bool
	started chan string
	hold    atomic.Bool
}

func (l *groupPeers) BotMachines(context.Context) ([]workbench.BotMachine, error) {
	return []workbench.BotMachine{
		{ID: testBotLinkPeerDevice, Name: "Office", Grant: "pair:first"},
		{ID: "d-cccccccccccccccccccccc", Name: "Office", Grant: "pair:second"},
	}, nil
}

func (l *groupPeers) CallBots(ctx context.Context, m workbench.BotMachine, action string, raw json.RawMessage) (json.RawMessage, error) {
	l.calls.Add(1)
	if l.offline.Load() {
		return nil, errors.New("offline")
	}
	if action == "directory" {
		return mustJSON(object{"bots": []object{{"name": "Bob", "id": "worker"}}}), nil
	}
	if action != "deliver" {
		return nil, errors.New("unexpected action")
	}
	var req turns.RemoteBotRequest
	if err := json.Unmarshal(raw, &req); err != nil {
		return nil, err
	}
	if l.hold.Load() {
		select {
		case l.started <- req.Message:
		case <-ctx.Done():
			return nil, ctx.Err()
		}
		<-ctx.Done()
	}
	return mustJSON(turns.RemoteBotReceipt{ID: req.ID, State: turns.RowReplied, Conversation: "reply", Reply: "answer " + m.ID}), nil
}

func waitGroupDone(t *testing.T, r *Runtime, id string) {
	t.Helper()
	deadline := time.Now().Add(4 * time.Second)
	for r.rounds.Status(id).Active {
		if time.Now().After(deadline) {
			t.Fatal("group did not finish")
		}
		time.Sleep(5 * time.Millisecond)
	}
}

func TestRemoteGroupOwnerRosterAndOfflineEdits(t *testing.T) {
	r, id, bob := settingsRoom(t)
	ctx := t.Context()
	phone := team.WithPhoneDevice(ctx, "paired")
	links := &groupPeers{}
	r.remoteBots.links = links
	target := botAddress(testBotLinkPeerDevice, "worker")
	for _, caller := range []team.Caller{team.RemotePeer, team.PhoneOwner} {
		for endpoint, body := range map[string]object{
			"bot-directory": {"group": true}, "update-room": {"id": id, "add": []string{target}}, "create-room": {"members": []string{bob, target}},
		} {
			if result, _ := r.Write(ctx, caller, endpoint, body); result.OK {
				t.Fatalf("untrusted access to %s", endpoint)
			}
		}
	}
	if links.calls.Load() != 0 {
		t.Fatal("unauthorized caller contacted a peer")
	}
	for _, bad := range []string{botAddressPrefix + "bad/id", botAddress(testBotLinkPeerDevice, "missing"), "@[" + bob + "](" + target + ")"} {
		if _, err := r.updateRoom(ctx, object{"id": id, "add": []string{bad}}); err == nil {
			t.Fatal("invalid invitation", bad)
		}
	}
	if _, err := r.updateRoom(ctx, object{"id": id, "add": []string{target}, "admin": target}); err == nil {
		t.Fatal("accepted remote admin")
	}
	if room, _ := (roomStore{r}).Room(id); len(room.Remote) != 0 {
		t.Fatal("refused invite changed roster")
	}
	result, _ := r.Write(phone, team.PhoneOwner, "update-room", object{"id": id, "add": []string{target, target}, "remoteMembers": object{target: object{"name": "spoof"}}})
	if !result.OK || strings.Contains(string(mustJSON(*result.Value)), "remoteBindings") {
		t.Fatal("bad invitation receipt", result.Error)
	}
	room, _ := (roomStore{r}).Room(id)
	alias := room.Remote[target].Name
	if !strings.HasPrefix(alias, "Bob · Office") || len(room.Members) != 4 || !strings.Contains(room.Name, alias) {
		t.Fatal("invalid remote member", room.Name)
	}
	if r.board.env().visibleRoom(id) == nil {
		t.Fatal("group disappeared from board")
	}
	if _, err := r.updateBot(ctx, object{"id": bob, "name": alias}); err == nil {
		t.Fatal("ambiguous rename")
	}
	peer, err := r.createBot(ctx, botOptions{name: alias})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := r.updateRoom(ctx, object{"id": id, "add": []string{str(peer["id"])}}); err == nil {
		t.Fatal("ambiguous local member")
	}
	links.offline.Store(true)
	before := links.calls.Load()
	if _, err := r.updateRoom(ctx, object{"id": id, "members": anyList(room.Members), "notice": "new notice"}); err != nil {
		t.Fatal(err)
	}
	if links.calls.Load() != before {
		t.Fatal("contacted offline member while retaining it")
	}
	r.rounds.Relay(id, []team.Post{{Text: "@" + alias + " test"}})
	waitGroupDone(t, r, id)
	lines := (roomStore{r}).Log(id)
	if !slices.ContainsFunc(lines, func(l team.Line) bool { return l["about"] == target && l["reason"] == "failed" }) {
		t.Fatal("missing delivery failure")
	}
	if _, err := r.updateRoom(ctx, object{"id": id, "remove": []string{target}}); err != nil {
		t.Fatal(err)
	}
	if r.checkRoomText(id, "@"+alias+" stale") == nil {
		t.Fatal("stale name rerouted locally")
	}
}

func TestRemoteGroupRoundAndCancellation(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	links := &groupPeers{started: make(chan string, 1)}
	r.remoteBots.links = links
	machines, _ := links.BotMachines(ctx)
	a, b := botAddress(machines[0].ID, "worker"), botAddress(machines[1].ID, "worker")
	room, err := r.createRoom(ctx, object{"members": []string{a, b}, "admin": "", "mode": "everyone", "notice": "Remote notice"})
	if err != nil {
		t.Fatal(err)
	}
	id := str(room["id"])
	store := roomStore{r}
	roster, _ := store.Room(id)
	if roster.Remote[a].Name == roster.Remote[b].Name || roster.Admin != "" {
		t.Fatal("ambiguous names")
	}
	for _, message := range []string{"plain", "@all hello"} {
		from, _ := r.rounds.Relay(id, []team.Post{{Text: message}})
		waitGroupDone(t, r, id)
		for _, target := range []string{a, b} {
			if !slices.ContainsFunc(store.Log(id), func(l team.Line) bool {
				return l["botId"] == target && num(l["parent"]) == from && l["remoteMembership"] == nil
			}) {
				t.Fatal("missing or misplaced remote reply", message, target)
			}
		}
	}
	links.hold.Store(true)
	for _, action := range []string{"stop", "remove"} {
		r.rounds.Relay(id, []team.Post{{Text: "@" + roster.Remote[a].Name + " wait", Files: []json.RawMessage{mustJSON(object{"path": "hidden-file-id"})}}})
		select {
		case prompt := <-links.started:
			if !strings.Contains(prompt, "Remote notice") || strings.Contains(prompt, "hidden-file-id") {
				t.Fatal("wrong public group text")
			}
		case <-time.After(3 * time.Second):
			t.Fatal("remote member did not start")
		}
		work := obj(r.Live()["work"])["rooms"].(map[string][]object)[id]
		if len(work) != 1 || work[0]["botId"] != a || work[0]["sessionId"] != nil {
			t.Fatal("missing remote activity or invented session")
		}
		if action == "stop" {
			if !r.stopMemberWork(ctx, id, a) {
				t.Fatal("could not stop waiting")
			}
		} else {
			local, err := r.createBot(ctx, botOptions{name: "Local"})
			if err != nil {
				t.Fatal(err)
			}
			if _, err = r.updateRoom(ctx, object{"id": id, "remove": []string{a}, "add": []any{local["id"]}}); err != nil {
				t.Fatal(err)
			}
			if _, err = r.updateRoom(ctx, object{"id": id, "add": []string{a}}); err != nil {
				t.Fatal(err)
			}
			next, _ := store.Room(id)
			if next.Remote[a].MembershipID == roster.Remote[a].MembershipID {
				t.Fatal("reused old membership")
			}
		}
		waitGroupDone(t, r, id)
		lines := store.Log(id)
		if !strings.HasSuffix(str(lines[len(lines)-1]["text"]), " wait") {
			t.Fatal("late reply entered group")
		}
	}
}

func TestRemoteGroupToolPermissions(t *testing.T) {
	r, id, bob := settingsRoom(t)
	links := &groupPeers{}
	r.remoteBots.links = links
	target := botAddress(testBotLinkPeerDevice, "worker")
	store := roomStore{r}
	roster, _ := store.Room(id)
	if _, err := r.updateRoom(t.Context(), object{"id": id, "admin": bob}); err != nil {
		t.Fatal(err)
	}
	edit := func(part, key, value string) bool {
		out, err := r.updateGroupTool(t.Context(), agent.ToolCall{SessionID: part, Arguments: mustJSON(object{"group": id, key: []string{value}})})
		return err == nil && strings.HasPrefix(out.Content[0].Text, "Updated")
	}
	part, _, err := store.MemberSession(t.Context(), id, bob)
	if err != nil {
		t.Fatal(err)
	}
	if edit(part, "add_members", target) || edit(roster.Members[2], "add_members", target) || links.calls.Load() != 0 {
		t.Fatal("untrusted invitation")
	}
	if !edit(bob, "add_members", target) {
		t.Fatal("admin could not invite remote Bot")
	}
	roster, _ = store.Room(id)
	name := roster.Remote[target].Name
	result, err := r.listBots(agent.ToolCall{SessionID: bob, Arguments: mustJSON(object{"group": roster.Name, "bot": name})})
	if err != nil || !strings.Contains(result.Content[0].Text, name+" (remote group member)") {
		t.Fatal("list_bots omitted group member")
	}
	if !edit(bob, "remove_members", name) {
		t.Fatal("remove by qualified name failed")
	}
}
