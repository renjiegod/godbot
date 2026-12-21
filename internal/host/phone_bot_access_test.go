package host

import (
	"context"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

type phoneAccessStore struct{ data []byte }

func (s *phoneAccessStore) Load(context.Context) ([]byte, error) { return s.data, nil }
func (s *phoneAccessStore) Save(_ context.Context, data []byte) error {
	s.data = data
	return nil
}

func TestRemotePhoneBotsScopedAccess(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	dir, ctx := t.TempDir(), t.Context()
	open := func(pairedAt int) *Runtime {
		data := mustJSON(object{"devices": []object{
			{"deviceId": "viewer", "name": "A", "pairedAt": pairedAt, "scope": "workbench"},
			{"deviceId": "other", "name": "A", "pairedAt": 5, "scope": "workbench"},
			{"deviceId": "phone", "pairedAt": 5},
		}})
		p := link.NewPhone(link.PhoneOptions{Store: &phoneAccessStore{data}})
		p.Serve(ctx, nil, nil)
		t.Cleanup(p.Close)
		return phoneBotHostWithLink(t, dir, p)
	}
	r := open(4)
	first := link.Request{DeviceID: "phone", TunnelID: "one"}
	other := link.Request{DeviceID: "different", TunnelID: "two"}
	id := createPhoneMember(t, r, first)
	otherID := createPhoneMember(t, r, other)
	key, hidden := first.MobileHomeKey(), other.MobileHomeKey()
	viewer := link.Request{DeviceID: "viewer", TunnelID: "peer"}
	request := func(peer link.Request, endpoint string, body object) team.Reply {
		t.Helper()
		return r.remotePhoneBots(ctx, peer, team.Request{Endpoint: endpoint, Payload: mustJSON(body)})
	}
	denied := func(v team.Reply) {
		t.Helper()
		if v.OK || v.Error == nil || v.Error.Code != "bot/forbidden" {
			t.Fatal("expected a scope refusal", v.Error)
		}
	}
	result := func(v team.Reply) object {
		t.Helper()
		if !v.OK || v.Value == nil {
			t.Fatal("unexpected failure", v.Error)
		}
		var value object
		if err := decode(mustJSON(*v.Value), &value); err != nil {
			t.Fatal(err)
		}
		return value
	}
	action := func(workspace, endpoint string, payload object) team.Reply {
		return request(viewer, "phone-workbench", object{"workspace": workspace, "endpoint": endpoint, "payload": payload})
	}
	access := func(target string, allow bool) team.Reply {
		body := object{"workspace": key}
		if target != "" {
			body["target"], body["allow"] = target, allow
		}
		res, _ := r.Write(ctx, team.BrowserOwner, "phone-bot-access", body)
		return res
	}
	denied(request(viewer, "phone-bots", nil))
	denied(action(key, "state", nil))
	targets := objects(result(access("", false))["targets"])
	if len(targets) != 2 || targets[0]["id"] == targets[1]["id"] || yes(targets[0]["allowed"]) {
		t.Fatal("unexpected invitation list", targets)
	}
	target := str(targets[0]["id"])
	if access("viewer", true).OK || access("phone", true).OK {
		t.Fatal("a raw device identifier granted access")
	}
	if !yes(objects(result(access(target, true))["targets"])[0]["allowed"]) {
		t.Fatal("grant was not read back")
	}
	r.Close()
	r = open(4)
	for _, who := range []link.Request{
		{DeviceID: "other", TunnelID: "peer"}, {DeviceID: "phone", TunnelID: "one"}, {DeviceID: "viewer"},
		{DeviceID: "viewer", TunnelID: "peer", AccountKind: relayaccount.TeamClient},
		{DeviceID: "viewer", TunnelID: "peer", AccountKind: relayaccount.WorkbenchClient, AccountRealm: "different", AccountDeviceID: "peer"},
	} {
		denied(request(who, "phone-bots", object{"workspace": key, "target": target}))
	}
	roster := result(request(viewer, "phone-bots", object{"workspace": hidden}))
	bots := objects(roster["bots"])
	if len(bots) != 1 || bots[0]["id"] != id || bots[0]["workspace"] != key ||
		strings.Contains(string(mustJSON(roster)), hidden) || bots[0]["phoneControl"] != nil {
		t.Fatal("wrong workspace or leaked roster")
	}
	for _, ep := range []string{"phone-bot-access", "phone-pair", "phone-set", "phone-control", "control.start", "state", "secret-store", "mobile.bot"} {
		denied(request(viewer, ep, object{"workspace": key, "allow": true, "target": target}))
		if ep != "state" {
			denied(action(key, ep, nil))
		}
	}
	for _, ep := range []string{"phone-workbench", "phone-bot-update", "local-agents", "local-agent-models"} {
		denied(request(viewer, ep, object{"workspace": hidden, "id": otherID, "endpoint": "state", "version": bots[0]["version"]}))
	}
	if len(r.mobile.teams) != 0 {
		t.Fatal("an invalid call started a workspace")
	}
	change := pickFields(bots[0], "id", "version", "workspace")
	change["changes"] = object{"permission": "read-only", "name": "Renamed"}
	if result(request(viewer, "phone-bot-update", change))["name"] != "Renamed" || len(r.mobile.teams) != 0 {
		t.Fatal("offline edit did not stay offline")
	}
	if res := request(viewer, "phone-bot-update", change); res.OK || res.Error.Code != "bot/conflict" {
		t.Fatal("accepted stale remote edit")
	}
	state := result(action(key, "state", object{"liveStatus": true, "display": true, "controls": true}))
	if rows := objects(state["bots"]); len(rows) != 1 || rows[0]["name"] != "Renamed" || r.mobile.teams[key].peer.Load() != nil {
		t.Fatal("remote open created a phone identity or lost the settings")
	}
	if action(key, "send", object{"sessionId": otherID, "requestId": "bad", "text": "wrong home"}).OK {
		t.Fatal("cross-workspace send")
	}
	result(access(target, false))
	denied(action(key, "state", nil))
	denied(action(key, "send", object{"sessionId": id, "requestId": "late", "text": "too late"}))
	result(access(target, true))
	r.Close()
	r = open(20)
	denied(request(viewer, "phone-bots", nil))
	if access(target, true).OK {
		t.Fatal("re-pairing inherited the old invitation")
	}
}
