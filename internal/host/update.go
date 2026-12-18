package host

import (
	"context"
	"time"

	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/update"
)

// SetUpdater attaches the standalone updater before serving requests.
func (r *Runtime) SetUpdater(controller *update.Controller) {
	r.updater = controller
	if controller != nil {
		controller.SetOnChange(func() { r.publish("update", map[string]any{}) })
	}
}

// UpdateGate serializes activation with turn admission and native terminal
// acquisition. The executable is staged and verified before acquiring the gate.
func (r *Runtime) UpdateGate(delay time.Duration, action func() error) ([]update.Waiting, bool, error) {
	return r.updateGate(delay, action, false, false)
}

// ManagedUpdateGate also drains scheduler and external admissions after a
// successful activation, leaving the old process ready to exit gracefully.
func (r *Runtime) ManagedUpdateGate(delay time.Duration, interrupt bool, action func() error) (waiting []update.Waiting, ran bool, err error) {
	if !r.updateDrain.TryLock() {
		return []update.Waiting{{Kind: "requests", Count: 1}}, false, nil
	}
	defer r.updateDrain.Unlock()
	acquired, automation := r.sched.WithUpdateDrain(interrupt, func() bool {
		waiting, ran, err = r.updateGate(delay, action, true, interrupt)
		r.updateDraining = ran && err == nil
		return r.updateDraining
	})
	if automation > 0 {
		return []update.Waiting{{Kind: "automation", Count: automation}}, false, nil
	}
	if !acquired {
		return []update.Waiting{{Kind: "requests", Count: 1}}, false, nil
	}
	return waiting, ran, err
}

func (r *Runtime) updateGate(delay time.Duration, action func() error, managed, interrupt bool) (waiting []update.Waiting, ran bool, err error) {
	// Keep every execution team fenced until the one activation returns.
	// A phone can have left this computer with a turn still running here.
	r.mobile.mu.Lock()
	defer r.mobile.mu.Unlock()
	teams := []*Runtime{r}
	for _, entry := range r.mobile.teams {
		teams = append(teams, entry.runtime)
	}
	var enter func(int) bool
	enter = func(i int) bool {
		if i == len(teams) {
			if action != nil {
				ran, err = true, action()
			}
			return managed && ran && err == nil
		}
		return teams[i].holdUpdateActivity(delay, interrupt, &waiting, func() bool { return enter(i + 1) })
	}
	enter(0)
	return waiting, ran, err
}

func (r *Runtime) holdUpdateActivity(delay time.Duration, interrupt bool, waiting *[]update.Waiting, next func() bool) (drained bool) {
	r.engine.WithUpdateActivity(func(activity turns.UpdateActivity) bool {
		terminals := r.terminals
		terminals.mu.Lock()
		defer terminals.mu.Unlock()
		r.sides.mu.Lock()
		defer r.sides.mu.Unlock()
		activity.Background += len(r.sides.flights)
		last := activity.LastActivity
		if r.sides.lastActivity.After(last) {
			last = r.sides.lastActivity
		}
		if r.set != nil {
			background, at := r.set.Jobs().UpdateActivity()
			activity.Background += background
			if at.After(last) {
				last = at
			}
		}
		for _, reason := range []update.Waiting{
			{Kind: "turns", Count: activity.Turns},
			{Kind: "background", Count: activity.Background},
			{Kind: "terminals", Count: max(len(terminals.opening), len(terminals.claims))},
		} {
			if reason.Count != 0 {
				*waiting = append(*waiting, reason)
			}
		}
		if !interrupt && len(*waiting) != 0 {
			return false
		}
		if terminals.updateActivityAt.After(last) {
			last = terminals.updateActivityAt
		}
		if delay > 0 && r.cfg.Now().Sub(last) < delay {
			*waiting = append(*waiting, update.Waiting{Kind: "idle"})
			return false
		}
		drained = next()
		if drained {
			terminals.stopping = true
		}
		return drained
	})
	return drained
}

func (r *Runtime) update(ctx context.Context, caller team.Caller, endpoint string, body object) (team.Reply, bool) {
	restart := endpoint == "update-restart" || endpoint == "update-restart-cancel" || endpoint == "host-restart"
	paired := caller == team.PhoneOwner && team.PhoneDevice(ctx) != ""
	if restart && caller != team.BrowserOwner && !paired {
		return team.Failure("bot/forbidden", "Restarting requires the profile owner."), true
	}
	if caller == team.PhoneOwner && !paired {
		return team.Failure("bot/forbidden", "Updating requires a paired phone."), true
	}
	if restart && (paired || endpoint == "host-restart") {
		if r.teamService == nil || str(body["boot"]) != r.teamService.BootID() {
			return team.Failure("bot/stale", "The host has changed. Refresh its status before restarting."), true
		}
	}
	if r.updater == nil {
		return team.Reply{}, false
	}
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Only the profile owner can update the host."), true
	}
	switch endpoint {
	case "update-check":
		value := r.updater.Check(body["fresh"] == true)
		canActivate, restart := r.updater.RestartStatus()
		canRestartHost := r.updater.CanRestartHost()
		value["restart"] = r.restartView(restart, canActivate || paired && canRestartHost)
		value["canRestartDsh"], value["canInterruptRestart"] = canActivate, canActivate
		value["canRestartHost"] = canRestartHost
		return team.Success(value), true
	case "update-settings":
		mode := str(body["mode"])
		if !update.ValidMode(mode) {
			return team.Failure("bot/invalid", "Choose an update mode"), true
		}
		value, err := r.updater.SetMode(ctx, mode)
		return reply(value, err), true
	case "host-restart":
		if body["confirm"] != true {
			return team.Failure("bot/invalid", "Confirm the host restart."), true
		}
		restart, err := r.updater.RequestHostRestart()
		if err != nil {
			return team.Failure("bot/refused", err.Error()), true
		}
		return team.Success(r.restartView(restart, true)), true
	case "update-restart", "update-restart-cancel":
		var restart update.RestartStatus
		var err error
		if endpoint == "update-restart" {
			version := str(body["version"])
			if paired && version == "" {
				return team.Failure("bot/invalid", "Confirm the update version."), true
			}
			mode, present := body["mode"]
			switch {
			case !present || mode == "when-idle":
				restart, err = r.updater.RequestRestart(false, false, version)
			case mode == "now":
				restart, err = r.updater.RequestRestart(true, body["interrupt"] == true, version)
			default:
				return team.Failure("bot/invalid", "Choose when Godbot should restart."), true
			}
		} else {
			restart, err = r.updater.CancelRestart()
		}
		if err != nil {
			return team.Failure("bot/refused", err.Error()), true
		}
		return team.Success(r.restartView(restart, true)), true
	case "update-install":
		value, ok := r.updater.Install()
		if !ok {
			return team.Failure("bot/refused", "No compatible update is available."), true
		}
		return team.Success(value), true
	}
	return team.Reply{}, false
}

// Both owner transports use the feed boot ID to verify a new host lifetime.
func (r *Runtime) restartView(view update.RestartStatus, includeWork bool) update.RestartStatus {
	if r.teamService != nil {
		view.Boot = r.teamService.BootID()
	}
	// A refusal records the work observed at the time of the request. Refresh
	// that snapshot so a phone can retry once the last activity finishes.
	if includeWork && (len(view.Work) == 0 || view.Phase == "") {
		work, _, _ := r.UpdateGate(0, nil)
		view.Work = append([]update.Waiting{}, work...)
		if n := r.sched.ExecutingCount(); n > 0 {
			view.Work = append(view.Work, update.Waiting{Kind: "automation", Count: n})
		}
	}
	return view
}
