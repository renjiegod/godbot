package app

import (
	"context"
	"crypto/rand"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

// GODBOT_RELAY_BIN runs the real relay on loopback. Both writable hosts have a
// Bot with the same ID and name. Only a qualified address distinguishes them.
func TestWorkbenchRelayRemoteGroupMember(t *testing.T) {
	t.Setenv("GODBOT_COMPUTER_HOME", "")
	t.Setenv("HOME", t.TempDir())
	t.Run("pair_then_invite", func(t *testing.T) { testRelayGroup(t, false) })
	t.Run("same_account_at_creation", func(t *testing.T) { testRelayGroup(t, true) })
}

func testRelayGroup(t *testing.T, account bool) {
	cfg := serveConfig{listen: "127.0.0.1:0", noOpen: true, writable: true, phoneRelay: testRelayEndpoint(t)}
	worker := seedBot{id: "bot-worker", name: "Worker", model: lead.model}
	owner, peer := newG2Host(t, lead, worker), newG2Host(t, lead)
	owner.startWithConfig(cfg)
	peer.startWithConfig(cfg)
	var machine struct{ ID string }
	if account {
		// The isolated relay starts with an empty directory.
		password := rand.Text()
		login := func(h *g2Host, action, name string) {
			t.Helper()
			args := map[string]string{"action": action, "server": cfg.phoneRelay, "name": name, "username": "relay-group-test", "password": password}
			if result := h.rpc("account", args, nil); !result.OK {
				t.Fatalf("relay account %s failed: %+v", action, result.Error)
			}
		}
		login(owner, "register", "Origin")
		login(peer, "login", "Studio")
		until(t, "the remote account workbench to be online", func() bool {
			var status struct {
				Devices []struct {
					Name, WorkbenchID string
					WorkbenchOnline   bool
				}
			}
			if result := owner.rpc("account", map[string]string{"action": "status"}, &status); !result.OK {
				t.Fatalf("read account: %+v", result.Error)
			}
			for _, device := range status.Devices {
				if device.Name == "Studio" && device.WorkbenchOnline {
					machine.ID = device.WorkbenchID
				}
			}
			return machine.ID != ""
		})
	} else {
		peer.call("phone-set", map[string]any{"on": true}, nil)
		var invite struct{ Pairing struct{ URI string } }
		peer.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
		if result := owner.rpc("workbench", map[string]string{"action": "pair", "offer": invite.Pairing.URI}, &machine); !result.OK || machine.ID == "" {
			t.Fatalf("workbench pairing failed: %+v", result.Error)
		}
	}
	var directory struct {
		Machines []struct {
			ID   string
			Bots []struct{ ID, Target string }
		}
	}
	owner.call("bot-directory", map[string]any{"group": true}, &directory)
	target := "godbot://bot/" + machine.ID + "/" + lead.id
	if len(directory.Machines) != 1 || directory.Machines[0].ID != machine.ID || len(directory.Machines[0].Bots) != 1 ||
		directory.Machines[0].Bots[0].ID != lead.id || directory.Machines[0].Bots[0].Target != target {
		t.Fatal("the group directory did not expose the paired Bot's qualified address")
	}

	type group struct {
		ID             string
		Members        []string
		RemoteMembers  map[string]struct{ ID, Name, MachineID string }
		RemoteBindings map[string]any
	}
	var room group
	members := []string{lead.id, worker.id}
	if account {
		members = append(members, target)
	}
	owner.call("create-room", map[string]any{"name": "Relay group", "members": members}, &room)
	if !account {
		owner.call("send", map[string]any{"sessionId": room.ID, "text": "@Worker local-only-history"}, nil)
		until(t, "the pre-invitation discussion", func() bool {
			return hasRow(owner.groupRows(room.ID), worker.id, fakemessages.DefaultReply)
		})
		owner.call("update-room", map[string]any{"id": room.ID, "add": []string{target}}, nil)
	}
	if room.RemoteBindings != nil {
		t.Fatal("create-room exposed a private enrollment")
	}
	// Exercise reconnection with the persisted membership and pairing.
	owner.stop()
	owner.startWithConfig(cfg)
	read := func() group {
		t.Helper()
		var state struct{ Rooms []group }
		owner.call("state", nil, &state)
		if len(state.Rooms) != 1 || state.Rooms[0].ID != room.ID || state.Rooms[0].RemoteBindings != nil {
			t.Fatal("expected one persisted group without private enrollment details")
		}
		return state.Rooms[0]
	}
	saved := read()
	member := saved.RemoteMembers[target]
	if !slices.Contains(saved.Members, target) || member.MachineID != machine.ID || member.ID != target || member.Name == "" || member.Name == lead.name {
		t.Fatal("missing or ambiguous remote group member after restart")
	}

	const question, answer = "relay-group-question", "relay-group-answer"
	peer.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), question) {
			return answer
		}
		return fakemessages.DefaultReply
	})
	message := "@" + member.Name + " " + question
	owner.call("send", map[string]any{"sessionId": room.ID, "text": message}, nil)
	until(t, "remote member's reply in the originating group", func() bool {
		rows := owner.groupRows(room.ID)
		for _, row := range rows {
			if row.Kind == "failed" {
				t.Fatalf("group delivery failed: %s", row.Text)
			}
		}
		var progress []any
		owner.call("room-progress", map[string]any{"roomId": room.ID}, &progress)
		return hasRow(rows, target, answer) && len(progress) == 0
	})
	calls := fakemessages.Matching(peer.model.Calls(), inputHas(question))
	if len(calls) != 1 || len(fakemessages.Matching(owner.model.Calls(), inputHas(question))) != 0 {
		t.Fatal("the named call must only reach the remote Bot once")
	}
	if strings.Contains(calls[0].LastUserInput(), "local-only-history") {
		t.Fatal("the remote member received a message from before its invitation")
	}
	part := calls[0].Session()
	items := peer.chat(lead.id, map[string]any{"partId": part, "includeDelegated": true})
	if part == peer.part(lead.id) || !slices.ContainsFunc(items, func(item chatItem) bool { return item.Kind == "bot" && item.Text == answer }) {
		t.Fatal("remote reply was not saved in a separate recipient conversation")
	}

	if account {
		if result := owner.rpc("account", map[string]string{"action": "logout"}, nil); !result.OK {
			t.Fatalf("account logout: %+v", result.Error)
		}
	} else if result := owner.rpc("workbench", map[string]string{"action": "forget", "id": machine.ID}, nil); !result.OK {
		t.Fatalf("forget workbench: %+v", result.Error)
	}
	owner.call("update-room", map[string]any{"id": room.ID, "remove": []string{target}}, nil)
	if saved = read(); slices.Contains(saved.Members, target) || len(saved.RemoteMembers) != 0 {
		t.Fatal("removed remote member remained in the group")
	}
	if result := owner.try("send", map[string]any{"sessionId": room.ID, "text": "@" + member.Name + " stale-mention"}); result.OK {
		t.Fatal("a stale remote mention was accepted for a local namesake")
	}
	if result := owner.try("update-room", map[string]any{"id": room.ID, "add": []string{target}}); result.OK {
		t.Fatal("a stale address rejoined after authorization ended")
	}
	owner.stop()
	owner.startWithConfig(cfg)
	if !hasRow(owner.groupRows(room.ID), target, answer) {
		t.Fatal("member removal erased or reassigned historical group replies")
	}
	var history struct {
		Messages []struct {
			Text     string
			Delivery map[string]string
		}
	}
	owner.call("group-search", map[string]any{"roomId": room.ID, "discussion": true}, &history)
	for _, row := range history.Messages {
		if row.Text == message && row.Delivery[target] == "posted" {
			return
		}
	}
	t.Fatal("the group history lost the remote delivery status")
}
