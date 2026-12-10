package host

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/schedule"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/update"
)

func TestUpdateGateWaitsAfterNativeTerminalHandsBack(t *testing.T) {
	now := time.Now()
	clock := func() time.Time { return now }
	r := &Runtime{cfg: Config{Now: clock}, engine: turns.New(turns.Config{Now: clock})}
	r.terminals = newBotTerminals(r)
	delay := 2 * time.Minute
	called := 0
	action := func() error { called++; return nil }
	now = now.Add(delay)
	claim, err := r.terminals.reserve("part")
	if err != nil {
		t.Fatal(err)
	}
	waiting, ran, err := r.UpdateGate(delay, action)
	if err != nil || ran || len(waiting) != 1 || waiting[0].Kind != "terminals" {
		t.Fatalf("live terminal gate: %v %t %v", waiting, ran, err)
	}
	r.terminals.releaseClaim("part", claim)
	now = now.Add(delay - time.Millisecond)
	waiting, ran, err = r.UpdateGate(delay, action)
	if err != nil || ran || len(waiting) != 1 || waiting[0].Kind != "idle" {
		t.Fatalf("post-handback gate: %v %t %v", waiting, ran, err)
	}
	now = now.Add(time.Millisecond)
	waiting, ran, err = r.UpdateGate(delay, action)
	if err != nil || !ran || len(waiting) != 0 || called != 1 {
		t.Fatalf("quiescent gate: %v %t %v", waiting, ran, err)
	}
}

func TestManagedUpdateStopsAdmissionAfterCurrentRequests(t *testing.T) {
	now := time.Now()
	clock := func() time.Time { return now }
	r := &Runtime{cfg: Config{Now: clock}, engine: turns.New(turns.Config{Now: clock}), sched: schedule.New(schedule.Config{Now: clock})}
	t.Cleanup(r.sched.Close)
	r.terminals = newBotTerminals(r)
	delay := 2 * time.Minute
	now = now.Add(delay)
	called := 0
	action := func() error { called++; return nil }
	r.updateDrain.RLock()
	waiting, ran, err := r.ManagedUpdateGate(delay, false, action)
	r.updateDrain.RUnlock()
	if err != nil || ran || len(waiting) != 1 || waiting[0].Kind != "requests" || called != 0 {
		t.Fatalf("request in progress: %v %t %v", waiting, ran, err)
	}
	waiting, ran, err = r.ManagedUpdateGate(delay, false, action)
	if err != nil || !ran || len(waiting) != 0 || called != 1 {
		t.Fatalf("managed activation: %v %t %v", waiting, ran, err)
	}
	reply, handled := r.Write(context.Background(), team.BrowserOwner, "send", nil)
	if !handled || reply.OK || reply.Error == nil || reply.Error.Code != "bot/refused" {
		t.Fatal("the draining host admitted a team write")
	}
	if _, err := r.terminals.reserve("new"); err == nil {
		t.Fatal("the draining host admitted a terminal")
	}
}

func TestRestartRequiresVerifiedOwner(t *testing.T) {
	r := &Runtime{}
	for _, caller := range []team.Caller{0, team.PhoneOwner, team.RemotePeer} {
		for _, endpoint := range []string{"update-restart", "update-restart-cancel", "host-restart"} {
			value, handled := r.Write(t.Context(), caller, endpoint, object{"mode": "now", "interrupt": true, "deviceId": "forged-phone"})
			if !handled || value.Error == nil || value.Error.Code != "bot/forbidden" {
				t.Fatalf("caller %d could use %s: %+v", caller, endpoint, value)
			}
		}
	}
}

func TestPairedPhoneMaintenanceTargetsObservedBoot(t *testing.T) {
	ctx := team.WithPhoneDevice(t.Context(), "phone")
	r := &Runtime{}
	service := team.NewService(team.NewRepository(nil, nil), team.Config{Writer: r})
	r.SetTeam(service)
	c := update.NewController(ctx, update.Config{Home: t.TempDir(), Current: "1.2.3"}, false, update.RestartCapabilities{}, "off", 0, nil, nil)
	t.Cleanup(c.Close)
	r.SetUpdater(c)

	got, handled := r.Write(ctx, team.PhoneOwner, "update-check", nil)
	if !handled || !got.OK {
		t.Fatalf("paired status: %+v", got)
	}
	view := (*got.Value).(map[string]any)
	if view["current"] != "1.2.3" || view["canRestartHost"] != false || view["restart"].(update.RestartStatus).Boot != service.BootID() {
		t.Fatalf("unmanaged status: %+v", view)
	}
	for _, ep := range []string{"host-restart", "update-restart", "update-restart-cancel"} {
		for _, boot := range []string{"", "previous-boot"} {
			got, _ := r.Write(ctx, team.PhoneOwner, ep, object{"mode": "now", "boot": boot, "confirm": true, "interrupt": true})
			if got.Error == nil || got.Error.Code != "bot/stale" {
				t.Fatalf("stale %s accepted: %+v", ep, got)
			}
		}
	}
	got, _ = r.Write(ctx, team.PhoneOwner, "update-restart", object{"boot": service.BootID(), "mode": "now"})
	if got.Error == nil || got.Error.Code != "bot/invalid" {
		t.Fatalf("missing update version: %+v", got)
	}
	got, _ = r.Write(ctx, team.PhoneOwner, "host-restart", object{"boot": service.BootID()})
	if got.Error == nil || got.Error.Code != "bot/invalid" {
		t.Fatalf("missing confirmation: %+v", got)
	}
	for _, ep := range []string{"host-restart", "update-restart"} {
		got, _ = r.Write(ctx, team.PhoneOwner, ep, object{"boot": service.BootID(), "confirm": true, "mode": "now", "version": "1.2.4"})
		if got.Error == nil || got.Error.Code != "bot/refused" {
			t.Fatalf("unmanaged %s: %+v", ep, got)
		}
	}
}

func TestPhoneSeesCurrentWorkAfterBusyRestart(t *testing.T) {
	r := &Runtime{cfg: Config{Now: time.Now}, engine: turns.New(turns.Config{}), sched: schedule.New(schedule.Config{})}
	t.Cleanup(r.sched.Close)
	r.terminals = newBotTerminals(r)
	claim, err := r.terminals.reserve("part")
	if err != nil {
		t.Fatal(err)
	}
	reported := update.RestartStatus{Work: []update.Waiting{{Kind: "terminals", Count: 1}}}
	busy := r.restartView(reported, true)
	if len(busy.Work) != 1 || busy.Work[0].Kind != "terminals" {
		t.Fatalf("active terminal not reported: %+v", busy)
	}
	r.terminals.releaseClaim("part", claim)
	idle := r.restartView(reported, true)
	if len(idle.Work) != 0 {
		t.Fatalf("stale busy status disables the phone restart: %+v", idle)
	}
}

func TestImmediateUpdateRequiresConfirmationToCloseNativeTerminal(t *testing.T) {
	r := &Runtime{cfg: Config{Now: time.Now}, engine: turns.New(turns.Config{}), sched: schedule.New(schedule.Config{})}
	t.Cleanup(r.sched.Close)
	r.terminals = newBotTerminals(r)
	claim, err := r.terminals.reserve("open")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { r.terminals.releaseClaim("open", claim) })

	failed := errors.New("test activation failure")
	activate := func() error { return failed }
	waiting, ran, err := r.ManagedUpdateGate(0, false, activate)
	if ran || err != nil || len(waiting) != 1 || waiting[0].Kind != "terminals" {
		t.Fatalf("unconfirmed interruption: %v %t %v", waiting, ran, err)
	}
	if _, ran, err := r.ManagedUpdateGate(0, true, activate); !ran || !errors.Is(err, failed) || r.updateDraining {
		t.Fatalf("failed activation started draining: %t %v", ran, err)
	}
	if _, ran, err := r.ManagedUpdateGate(0, true, func() error { return nil }); !ran || err != nil || !r.updateDraining {
		t.Fatalf("confirmed interruption: %t %v", ran, err)
	}
	if _, err := r.terminals.reserve("new"); err == nil {
		t.Fatal("the draining host admitted a terminal")
	}
}

func TestUpdaterPublishesSSEUpdateOnChange(t *testing.T) {
	ctx := t.Context()
	published := 0
	r := &Runtime{cfg: Config{
		Now: time.Now,
		Publish: func(event string, _ any) error {
			if event == "update" {
				published++
			}
			return nil
		},
	}}
	c := update.NewController(ctx, update.Config{Home: t.TempDir(), Current: "1.2.3"}, false, update.RestartCapabilities{}, "off", 0, nil, nil)
	t.Cleanup(c.Close)
	r.SetUpdater(c)

	if _, handled := r.Write(ctx, team.BrowserOwner, "update-check", nil); !handled {
		t.Fatal("update-check was not handled")
	}
	if published != 0 {
		t.Fatalf("read-only update-check published %d events, want 0", published)
	}
	if got, handled := r.Write(ctx, team.BrowserOwner, "update-settings", object{"mode": "notify"}); !handled || !got.OK {
		t.Fatalf("update-settings failed: %+v", got)
	}
	if published != 1 {
		t.Fatalf("update-settings published %d update events, want 1", published)
	}
}
