package link

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"

	"github.com/renjiegod/godbot/internal/relayaccount"
)

// SetAccount changes the account listener without restarting the legacy phone
// link or changing any of its pairing or relay settings.
func (p *Phone) SetAccount(session relayaccount.Session) {
	p.mu.Lock()
	if p.account.Token == session.Token {
		p.mu.Unlock()
		return
	}
	old := p.accountLink
	p.account, p.accountLink = session, nil
	if p.accountTap != nil {
		p.accountTap.close()
		p.accountTap = nil
	}
	p.startAccountLocked()
	p.mu.Unlock()
	if old != nil {
		old.Stop()
	}
}

func (p *Phone) startAccountLocked() {
	session := p.account
	credentials := session.Links[relayaccount.TeamHost]
	override, _ := relayaccount.ServerURL(p.opts.Relay)
	if p.accountLink != nil || session.Token == "" || credentials.DeviceID == "" || p.ctx == nil ||
		p.locked() != "" || p.opts.Relay != "" && override != session.Server {
		return
	}
	var running *HostLink
	var err error
	// Bind the authenticated account scope to this listener, even if the local
	// owner changes accounts while a bot request is completing.
	digest := sha256.Sum256([]byte(session.Server + "\x00" + session.AccountID + "\x00" + session.AccountKey))
	realm := hex.EncodeToString(digest[:])
	running, err = NewHostLink(HostOptions{
		URL: session.Server, Identity: credentials.DeviceIdentity, AccessToken: credentials.AccessToken,
		AccountToken: session.Token, Name: &p.opts.Hostname,
		AccountAdmits: func(id, key, kind, device, signature string) bool {
			return (kind == relayaccount.TeamClient || kind == relayaccount.WorkbenchClient) &&
				session.VerifyLink(device, relayaccount.Link{DeviceID: id, IdentityKey: key, Kind: kind, Role: "client", Signature: signature})
		},
		Handle: func(ctx context.Context, method string, params json.RawMessage, peer Request) (any, error) {
			peer.accountRealm = realm
			return p.handle(ctx, method, params, peer)
		},
		OnReadyCount:   func(int) { p.accountReady(running) },
		OnTunnelClosed: p.workbenchMachineDisconnected,
		RetryMin:       p.opts.RetryMin, RetryMax: p.opts.RetryMax, HTTPClient: p.opts.HTTPClient, Logger: p.log,
	})
	if err != nil {
		p.log.Warn("could not start the relay account connection")
		return
	}
	p.accountLink = running
	running.Start(p.ctx)
}

func (p *Phone) accountReady(running *HostLink) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if running != p.accountLink || p.feed == nil {
		return
	}
	if len(running.ConnectedDevices()) == 0 {
		if p.accountTap != nil {
			p.accountTap.close()
			p.accountTap = nil
		}
		return
	}
	if p.accountTap == nil || p.accountTap.dead.Load() {
		if p.accountTap != nil {
			p.accountTap.close()
		}
		p.accountTap = p.subscribe(running)
	}
}
