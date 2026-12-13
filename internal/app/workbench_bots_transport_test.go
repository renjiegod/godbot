package app

import (
	"context"
	"encoding/json"
	"maps"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/httpapi"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/workbench"
)

type botTransportTeam struct {
	entered chan struct{}
	release chan struct{}
}

func (b *botTransportTeam) Call(ctx context.Context, _ team.Caller, req team.Request) team.Reply {
	switch req.Endpoint {
	case "hello":
		return team.Success(map[string]any{"api": 1, "capabilities": []string{"state", "chat"}, "plugin": map[string]string{"name": "dsh-godbot"}})
	case "chat":
		close(b.entered)
		select {
		case <-b.release:
			return team.Success("chat response")
		case <-ctx.Done():
			return team.Failure("test/disconnected", "foreground tunnel disconnected")
		}
	}
	return team.Failure("test/unexpected", "Unexpected test operation")
}

func (*botTransportTeam) FeedHello(context.Context) (team.FeedCursor, error) {
	return team.FeedCursor{API: 1}, nil
}

// Checks two competing relay registrations with real Noise and the account
// directory. A bot lookup and delivery to B must not interrupt an open call to A.
func TestWorkbenchBotAccountTransport(t *testing.T) {
	relay := testRelayEndpoint(t)
	ctx := t.Context()
	owner := team.WithRPCCaller(ctx, team.BrowserOwner)
	signIn := func(action, name string) (*relayaccount.Manager, relayaccount.Session) {
		t.Helper()
		manager, err := relayaccount.New(t.TempDir())
		if err != nil {
			t.Fatal(err)
		}
		session, err := manager.Login(ctx, action, relay, "bot-transport", "fixture-password-for-isolated-relay", name)
		if err != nil {
			t.Fatal(err)
		}
		return manager, session
	}
	source, sourceSession := signIn("register", "Source")
	type target struct {
		account relayaccount.Session
		team    *botTransportTeam
	}
	start := func(name string) target {
		t.Helper()
		_, session := signIn("login", name)
		settings := &link.SettingsStore{Path: filepath.Join(t.TempDir(), "phone.db"), Name: "phone"}
		t.Cleanup(func() { _ = settings.Close() })
		stub := &botTransportTeam{entered: make(chan struct{}), release: make(chan struct{})}
		phone := link.NewPhone(link.PhoneOptions{Store: settings, Hostname: name, Relay: relay})
		phone.SetWorkbenchBots(func(_ context.Context, peer link.Request, action string, _ json.RawMessage) (any, error) {
			return map[string]string{"source": peer.BotSenderID(), "device": peer.AccountDeviceID, "target": session.DeviceID, "action": action}, nil
		})
		phone.Serve(ctx, stub, httpapi.NewHub())
		phone.SetAccount(session)
		t.Cleanup(phone.Close)
		return target{account: session, team: stub}
	}
	a, b := start("Same name"), start("Same name")
	idA, idB := a.account.Links[relayaccount.TeamHost].DeviceID, b.account.Links[relayaccount.TeamHost].DeviceID
	until(t, "two verified, live account devices", func() bool {
		list, err := sourceSession.Targets(ctx, relayaccount.TeamHost)
		return err == nil && len(list) == 2 && list[0].Online && list[1].Online
	})

	controller := workbench.New(t.TempDir())
	controller.Account = source.Session
	t.Cleanup(controller.Close)
	machines, err := controller.BotMachines(ctx)
	if err != nil || len(machines) != 2 || machines[0].ID == machines[1].ID || machines[0].Name != machines[1].Name {
		t.Fatalf("same-name machines: %#v, %v", machines, err)
	}
	op := func(c *workbench.Controller, id, action, endpoint string) team.Reply {
		raw, _ := json.Marshal(workbench.Request{Action: action, ID: id, Request: team.Request{Endpoint: endpoint}})
		return c.Handle(owner, raw)
	}
	if reply := op(controller, idA, "open", ""); !reply.OK {
		t.Fatalf("open foreground: %+v", reply.Error)
	}
	foreground := make(chan team.Reply, 1)
	go func() { foreground <- op(controller, idA, "call", "chat") }()
	select {
	case <-a.team.entered:
	case result := <-foreground:
		t.Fatalf("foreground exited before concurrent send: %+v", result.Error)
	}
	check := func(c *workbench.Controller, id string, target relayaccount.Session, action string) string {
		t.Helper()
		raw, err := c.CallBots(ctx, workbench.BotMachine{ID: id}, action, json.RawMessage(`{}`))
		var out struct{ Source, Device, Target, Action string }
		if err != nil || json.Unmarshal(raw, &out) != nil || out.Device != sourceSession.DeviceID || out.Target != target.DeviceID ||
			out.Action != action || !strings.HasPrefix(out.Source, "account:") || !strings.HasSuffix(out.Source, ":"+sourceSession.DeviceID) {
			t.Fatalf("wrong authenticated route: %+v, %v", out, err)
		}
		return out.Source
	}
	principal := check(controller, idB, b.account, "directory")
	check(controller, idB, b.account, "deliver")
	close(a.team.release)
	if got := <-foreground; !got.OK {
		t.Fatalf("bot traffic interrupted open workbench chat: %+v", got.Error)
	}
	controller.Close()

	legacy := workbench.New(t.TempDir())
	oldSession := sourceSession
	oldSession.Links = maps.Clone(sourceSession.Links)
	delete(oldSession.Links, relayaccount.BotWorkbenchClient)
	legacy.Account = func() relayaccount.Session { return oldSession }
	t.Cleanup(legacy.Close)
	if got := check(legacy, idB, b.account, "status"); got != principal {
		t.Fatalf("older workbench credential changed receipt ownership: %q", got)
	}
	check(legacy, idA, a.account, "directory")
	if reply := op(legacy, idA, "open", ""); !reply.OK {
		t.Fatal(reply.Error)
	}
	if _, err := legacy.CallBots(ctx, workbench.BotMachine{ID: idB}, "deliver", nil); err == nil || !strings.Contains(err.Error(), "sign in") {
		t.Fatalf("legacy discovery displaced foreground workbench: %v", err)
	}
	check(legacy, idA, a.account, "directory")

	if err := source.Revoke(ctx, a.account.DeviceID); err != nil {
		t.Fatal(err)
	}
	if _, err := legacy.CallBots(ctx, workbench.BotMachine{ID: idA}, "deliver", nil); err == nil {
		t.Fatal("revoked machine received a bot message")
	}
}
