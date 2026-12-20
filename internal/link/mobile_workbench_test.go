package link

import (
	"context"
	"encoding/json"
	"testing"

	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

func TestMobileMethodsRequireAuthenticatedTeamPhone(t *testing.T) {
	p := NewPhone(PhoneOptions{})
	p.registry = NewRegistry([]PairedDevice{
		{DeviceID: "phone", IdentityKey: "a"},
		{DeviceID: "desk", IdentityKey: "b", Scope: team.WorkbenchScope},
	}, nil, nil)
	desktop, mobile := &fakeTeam{}, &fakeTeam{}
	p.team = desktop
	body := json.RawMessage(`{"endpoint":"send","payload":{"deviceId":"forged"},"state":{"since":0}}`)
	phone := Request{DeviceID: "phone", TunnelID: "verified"}
	if _, err := p.handle(t.Context(), "mobile.bot", body, phone); err == nil || len(desktop.calls) != 0 {
		t.Fatal("unsupported mobile write reached desktop")
	}
	opens := 0
	p.SetMobileWorkbench(func(ctx context.Context, peer Request, call func(Team, PhoneControl) (any, error)) (any, error) {
		opens++
		if team.PhoneDevice(ctx) != peer.DeviceID || team.PhoneTunnel(ctx) != peer.TunnelID {
			t.Fatal("missing verified identity")
		}
		return call(mobile, func(ctx context.Context, req Request, method string, args json.RawMessage) (any, error) {
			if req != peer || method != "control.info" || team.PhoneDevice(ctx) != req.DeviceID {
				t.Fatal("wrong control scope")
			}
			return true, nil
		})
	})
	for _, req := range []Request{
		{DeviceID: "desk", TunnelID: "desk"},
		{DeviceID: "unknown", TunnelID: "unknown"},
		{DeviceID: "phone"},
		{DeviceID: "phone", TunnelID: "other", AccountKind: relayaccount.WorkbenchClient},
		{DeviceID: "phone", TunnelID: "other", AccountKind: relayaccount.ComputerClient},
	} {
		for _, method := range []string{"mobile.bot", "mobile.control.info"} {
			if _, err := p.handle(t.Context(), method, body, req); err == nil {
				t.Fatalf("admitted %s for %v", method, req)
			}
		}
	}
	if opens != 0 {
		t.Fatal("created storage for an unauthorised request")
	}
	for _, req := range []Request{phone, {DeviceID: "login", TunnelID: "account", AccountKind: relayaccount.TeamClient, AccountDeviceID: "device", AccountRealm: "realm"}} {
		value, err := p.handle(t.Context(), "mobile.bot", body, req)
		result, ok := value.(map[string]any)
		if err != nil || !ok || result["state"] == nil || result["ok"] != true {
			t.Fatalf("missing scoped write state: %v %v", value, err)
		}
		if value, err := p.handle(t.Context(), "mobile.control.info", nil, req); err != nil || value != true {
			t.Fatal("missing mobile control", err)
		}
	}
	if len(desktop.calls) != 0 || len(mobile.calls) != 4 || mobile.devices[0] != "phone" || mobile.devices[2] != "login" {
		t.Fatal("scope crossed")
	}
	if _, err := p.registry.Revoke("phone"); err != nil {
		t.Fatal(err)
	}
	if _, err := p.handle(t.Context(), "mobile.bot", body, phone); err == nil || opens != 4 {
		t.Fatal("revocation did not stop access")
	}
}

type groupIdentityTeam struct {
	fakeTeam
	home string
}

func (s *groupIdentityTeam) Call(ctx context.Context, caller team.Caller, req team.Request) team.Reply {
	s.home = PhoneHome(ctx)
	return s.fakeTeam.Call(ctx, caller, req)
}

func TestGroupDirectoryUsesAuthenticatedPhoneHome(t *testing.T) {
	p := NewPhone(PhoneOptions{})
	p.registry = NewRegistry([]PairedDevice{{DeviceID: "device", IdentityKey: "paired"}}, nil, nil)
	desktop := &groupIdentityTeam{}
	p.team = desktop
	pair := Request{DeviceID: "device", TunnelID: "pair"}
	account := Request{DeviceID: "device", TunnelID: "login", AccountKind: relayaccount.TeamClient, AccountDeviceID: "id", AccountRealm: "realm"}
	body := json.RawMessage(`{"endpoint":"bot-directory","payload":{"group":true,"workspace":"spoof","deviceId":"other"}}`)
	for _, peer := range []Request{pair, account} {
		initial := peer.MobileHomeKey()
		peer.TunnelID = "next"
		if _, err := p.handle(t.Context(), "bot", body, peer); err != nil || initial == "" || desktop.home != initial {
			t.Fatal("lost authenticated home", err)
		}
	}
	if account.MobileHomeKey() == pair.MobileHomeKey() {
		t.Fatal("paired and account workspaces mixed")
	}
	account.AccountRealm = ""
	if account.MobileHomeKey() != "" {
		t.Fatal("incomplete account resolved to a valid home")
	}
}
