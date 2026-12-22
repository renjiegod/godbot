package workbench

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"time"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

// BotMachine identifies an outgoing workbench by its pinned Noise host identity.
// Display names need not be unique.
type BotMachine struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	// Grant binds a queued delivery to the original local sender enrollment.
	Grant           string `json:"-"`
	AccountDeviceID string `json:"-"`
}

// ErrBotGrantUnavailable is a removed enrollment or an incompatible grant.
// Pending messages must stop instead of continuing to contact that destination.
var ErrBotGrantUnavailable = errors.New("the bot messaging grant is unavailable")

// BotMachines lists locally paired and signed account workbenches. The caller
// can still use paired workbenches if the account directory is unavailable.
func (c *Controller) BotMachines(ctx context.Context) ([]BotMachine, error) {
	c.lifetime.RLock()
	defer c.lifetime.RUnlock()
	if c.closed {
		return nil, errors.New("the local workbench is closing")
	}
	machines := make([]BotMachine, 0)
	seen := make(map[string]bool)
	add := func(machine BotMachine) {
		if !seen[machine.ID] {
			machines = append(machines, machine)
			seen[machine.ID] = true
		}
	}
	root, err := os.OpenRoot(c.dir)
	if err == nil {
		defer root.Close()
		saved, listErr := c.savedTargets(root)
		if listErr != nil {
			return nil, listErr
		}
		for _, row := range saved {
			add(BotMachine{ID: row.ID, Name: row.Name, Grant: "pair:" + row.Identity.DeviceID})
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		return nil, err
	}
	var lookupErr error
	if c.Account != nil {
		var targets []relayaccount.Target
		session := c.Account()
		targets, lookupErr = session.Targets(ctx, relayaccount.TeamHost)
		for _, t := range targets {
			add(BotMachine{ID: t.DeviceID, Name: t.Name, Grant: AccountBotGrant(session), AccountDeviceID: t.AccountDeviceID})
		}
	}
	sort.Slice(machines, func(i, j int) bool {
		if machines[i].Name == machines[j].Name {
			return machines[i].ID < machines[j].ID
		}
		return machines[i].Name < machines[j].Name
	})
	return machines, lookupErr
}

// CallBots only exposes the bot directory, delivery and delivery status. The
// target verifies the incoming device and enforces the workbench grant.
func (c *Controller) CallBots(ctx context.Context, machine BotMachine, action string, payload json.RawMessage) (json.RawMessage, error) {
	machineID := machine.ID
	req := link.WorkbenchBotRequest{Action: action, Payload: payload}
	if !deviceID.MatchString(machineID) || !req.Valid() {
		return nil, errors.New("choose a workbench and a valid bot messaging action")
	}
	return c.background(ctx, machine, func(ctx context.Context, conn connection) (json.RawMessage, error) {
		return callBotPeer(ctx, conn, req)
	})
}

// Doctor borrows the same authenticated background connection as Bot
// messages without switching the foreground workspace. The independent
// doctor capability and target's permission are required on every call.
func (c *Controller) Doctor(ctx context.Context, machine BotMachine, limit int) (doctor.Report, error) {
	if !deviceID.MatchString(machine.ID) || machine.Grant == "" || limit < 0 || limit > doctor.MaxEvents {
		return doctor.Report{}, ErrBotGrantUnavailable
	}
	raw, err := c.background(ctx, machine, func(ctx context.Context, conn connection) (json.RawMessage, error) {
		if !slices.Contains(conn.hello.Capabilities, doctor.Capability) {
			return nil, &link.CallError{Code: "METHOD_NOT_FOUND", Message: "Update Godbot on the remote computer."}
		}
		return conn.client.Call(ctx, link.WorkbenchDoctor, map[string]int{"limit": limit})
	})
	if err != nil {
		return doctor.Report{}, err
	}
	return doctor.Decode(raw, "host", limit)
}

type backgroundCall func(context.Context, connection) (json.RawMessage, error)

func (c *Controller) background(ctx context.Context, machine BotMachine, call backgroundCall) (json.RawMessage, error) {
	machineID := machine.ID
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	if machine.AccountDeviceID != "" {
		return c.callAccountPeer(ctx, machine, call)
	}
	if _, err := os.Lstat(filepath.Join(c.dir, machineID+".json")); err == nil {
		// manage reloads the saved enrollment under its dial lock; a concurrent
		// forget closes its link. This action cannot fall back to account access.
		_, conn, err := c.manage(ctx, Request{Action: "paired-bot", ID: machineID})
		if err != nil {
			return nil, err
		}
		if machine.Grant != "" && machine.Grant != "pair:"+conn.target.Identity.DeviceID {
			return nil, ErrBotGrantUnavailable
		}
		return call(ctx, conn)
	} else if !errors.Is(err, os.ErrNotExist) {
		return nil, err
	}
	return c.callAccountPeer(ctx, machine, call)
}

func AccountBotGrant(s relayaccount.Session) string {
	sum := sha256.Sum256([]byte(s.Server + "\x00" + s.AccountID + "\x00" + s.AccountKey + "\x00" + s.DeviceID))
	return "account:" + hex.EncodeToString(sum[:])
}

func callBotPeer(ctx context.Context, conn connection, req link.WorkbenchBotRequest) (json.RawMessage, error) {
	if !slices.Contains(conn.hello.Capabilities, link.WorkbenchBotsCapability) {
		return nil, fmt.Errorf("%w: this remote workbench does not support cross-machine bot messaging", ErrBotGrantUnavailable)
	}
	return conn.client.Call(ctx, link.WorkbenchBotsMethod, req)
}

func (c *Controller) callAccountPeer(ctx context.Context, machine BotMachine, call backgroundCall) (json.RawMessage, error) {
	machineID := machine.ID
	c.lifetime.RLock()
	defer c.lifetime.RUnlock()
	if c.closed || c.Account == nil {
		return nil, fmt.Errorf("%w: no signed-in account workbench is available", ErrBotGrantUnavailable)
	}
	session := c.Account()
	if machine.Grant != "" && machine.Grant != AccountBotGrant(session) {
		return nil, ErrBotGrantUnavailable
	}
	if session.Token == "" {
		return nil, fmt.Errorf("%w: no signed-in account workbench is available", ErrBotGrantUnavailable)
	}
	// Also recheck membership before using a pooled connection.
	remotes, err := session.Targets(ctx, relayaccount.TeamHost)
	if err != nil {
		return nil, err
	}
	for _, remote := range remotes {
		if remote.DeviceID != machineID || machine.AccountDeviceID != "" && remote.AccountDeviceID != machine.AccountDeviceID {
			continue
		}
		if !remote.Online {
			return nil, &link.CallError{Code: "HOST_OFFLINE", Message: fmt.Sprintf("the remote workbench %q is offline", remote.Name)}
		}
		t := accountTarget(session, remote)
		credentials, dedicated := session.Links[relayaccount.BotWorkbenchClient]
		p := &c.accountPeer
		if dedicated {
			t.Identity, t.Token = credentials.DeviceIdentity, credentials.AccessToken
			p = &c.botPeer
		}
		p.mu.Lock()
		defer p.mu.Unlock()
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		if c.Account().Token != session.Token {
			return nil, errors.New("the local relay account changed")
		}
		if !dedicated {
			borrow, err := borrowForeground(p.conn, t)
			if err != nil {
				return nil, err
			}
			if borrow {
				defer p.close()
			}
		}
		conn, err := p.connect(ctx, t, "")
		if err != nil {
			return nil, err
		}
		// Keep the target selected through the call: other bot operations can
		// reuse this client or switch targets once the response has arrived.
		return call(ctx, conn)
	}
	return nil, fmt.Errorf("%w: this device is no longer available to the local account", ErrBotGrantUnavailable)
}

// Sessions enrolled by older hosts have just one workbench credential. They
// can use a live connection to the same target, or borrow an idle connection.
// Existing foreground requests and subscriptions must survive background lookup.
func borrowForeground(conn connection, wanted target) (bool, error) {
	if conn.client == nil {
		return true, nil
	}
	select {
	case <-conn.client.Done():
		return true, nil
	default:
	}
	if conn.target.ID == wanted.ID && conn.target.accountToken == wanted.accountToken {
		return false, nil
	}
	return false, errors.New("sign in to the relay account again to contact a different machine while another remote workbench is open")
}
