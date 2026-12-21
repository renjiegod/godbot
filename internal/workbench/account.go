package workbench

import (
	"context"
	"errors"

	"github.com/renjiegod/godbot/internal/relayaccount"
)

func accountTarget(session relayaccount.Session, remote relayaccount.Target) target {
	local := session.Links[relayaccount.WorkbenchClient]
	return target{ID: remote.DeviceID, Name: remote.Name, Server: session.Server, Key: remote.IdentityKey,
		Identity: local.DeviceIdentity, Token: local.AccessToken, accountToken: session.Token, online: remote.Online}
}

func (c *Controller) addAccountTargets(ctx context.Context, list []map[string]any) []map[string]any {
	if c.Account != nil {
		session := c.Account()
		targets, _ := session.Targets(ctx, relayaccount.TeamHost)
		for _, device := range targets {
			list = append(list, accountTarget(session, device).public())
		}
	}
	return list
}

func (c *Controller) manageAccount(ctx context.Context, req Request) (any, connection, error) {
	missing := errors.New("no saved or account workbench is available")
	if c.Account == nil {
		return nil, connection{}, missing
	}
	p := &c.accountPeer
	p.mu.Lock()
	defer p.mu.Unlock()
	session := c.Account()
	if session.Token == "" {
		return nil, connection{}, missing
	}
	active := p.conn.target
	selected := active.ID == req.ID && active.accountToken == session.Token
	background := req.Action == "call" || req.Action == "machine" || req.Action == "phone"
	if background && !selected {
		// A background refresh from another tab cannot take over the link
		// used by the selected workbench or interrupt its remote requests.
		return nil, connection{}, errors.New("open this workbench to switch the account connection")
	}
	var connected bool
	if selected && p.conn.client != nil {
		select {
		case <-p.conn.client.Done():
		default:
			connected = true
		}
	}
	if connected && background {
		return active.public(), p.conn, nil
	}
	remotes, err := session.Targets(ctx, relayaccount.TeamHost)
	if err != nil {
		if connected {
			return active.public(), p.conn, nil
		}
		return nil, connection{}, err
	}
	for _, remote := range remotes {
		if remote.DeviceID == req.ID {
			t := accountTarget(session, remote)
			conn, err := p.connect(ctx, t, "")
			if err == nil {
				p.conn.target.Name = t.Name
			} else if active.accountToken == session.Token {
				// connect closes the old transport before dialing. Retain the
				// established selection so its next request can try again.
				p.conn.target = active
			}
			return t.public(), conn, err
		}
	}
	return nil, connection{}, missing
}

func (c *Controller) AccountChanged() {
	c.accountPeer.mu.Lock()
	c.accountPeer.close()
	c.accountPeer.mu.Unlock()
	c.botPeer.mu.Lock()
	c.botPeer.close()
	c.botPeer.mu.Unlock()
}
