package link

import (
	"context"
	"encoding/json"

	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

const (
	WorkbenchPhoneMethod     = "workbench.phone"
	WorkbenchPhoneCapability = "workbench-phone-bots-v1"
)

// WorkbenchPhone reaches only the execution host's phone Bot gateway. It
// never authenticates a workbench as a phone or calls the desktop team.
type WorkbenchPhone func(context.Context, Request, team.Request) team.Reply

func (p *Phone) SetWorkbenchPhone(handler WorkbenchPhone) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.workbenchPhone = handler
}

func (p *Phone) workbenchPhoneHandler() WorkbenchPhone {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.workbenchPhone
}

func WorkbenchPhoneEndpoint(endpoint string) bool {
	switch endpoint {
	case "phone-bots", "phone-bot-update", "phone-workbench", "local-agents", "local-agent-models":
		return true
	}
	return false
}

func (p *Phone) callWorkbenchPhone(ctx context.Context, raw json.RawMessage, peer Request) team.Reply {
	handler := p.workbenchPhoneHandler()
	if handler == nil {
		return team.Failure("bot/unavailable", "Phone Bots are unavailable on this workbench.")
	}
	var req team.Request
	if json.Unmarshal(raw, &req) != nil || !WorkbenchPhoneEndpoint(req.Endpoint) ||
		peer.DeviceID == "" || peer.TunnelID == "" ||
		(peer.AccountKind == "" && (peer.AccountRealm != "" || peer.AccountDeviceID != "")) ||
		(peer.AccountKind != "" && (peer.AccountKind != relayaccount.WorkbenchClient || peer.AccountRealm == "" || peer.AccountDeviceID == "")) {
		return team.Failure("bot/forbidden", "This request is outside the phone workbench grant.")
	}
	return handler(ctx, peer, req)
}

// WorkbenchInvitation identifies a single enrollment. Do not return pairing
// secrets or expose the phone registry to controllers.
type WorkbenchInvitation struct {
	ID, Name string
	PairedAt int64
}

func (p *Phone) WorkbenchInvitations() []WorkbenchInvitation {
	var peers []WorkbenchInvitation
	if registry := p.registryOf(); registry != nil {
		for _, d := range registry.List() {
			if d.Scope == team.WorkbenchScope {
				peers = append(peers, WorkbenchInvitation{ID: d.DeviceID, Name: d.Name, PairedAt: d.PairedAt})
			}
		}
	}
	return peers
}
