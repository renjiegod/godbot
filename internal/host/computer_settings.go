package host

import (
	"context"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

func (r *Runtime) setNativeComputerLevel(ctx context.Context, botID, level string) error {
	if !team.ComputerLevelValid(level) {
		return invalid("Choose Off, View only, Background or Foreground.")
	}
	changed := false
	err := r.change(ctx, func(st *teamState) error {
		bot := st.bot(botID)
		if bot == nil {
			return refused("Unknown Bot.")
		}
		settings := obj(bot["computer"])
		if str(settings["nativeLevel"]) == level {
			return nil
		}
		if settings == nil {
			settings = object{}
			bot["computer"] = settings
		}
		settings["nativeLevel"] = level
		changed = true
		st.touchEntity("bots", botID)
		return nil
	}, func(tx *store.WriteTx) error {
		if changed {
			tx.AfterCommit(func() {
				r.windowPolicy.revoke(botID)
				if level == "off" {
					delete(r.windowPolicy.holds, botID)
				}
			})
		}
		return nil
	})
	if err == nil && changed {
		r.cancelNativeWindows(botID)
	}
	return err
}

func (r *Runtime) revokeComputerApp(ctx context.Context, botID, appKey string) error {
	return r.change(ctx, func(st *teamState) error {
		bot := st.bot(botID)
		if bot == nil {
			return refused("Unknown Bot")
		}
		settings := obj(bot["computer"])
		apps := obj(settings["apps"])
		if _, granted := apps[appKey]; !granted {
			return nil
		}
		delete(apps, appKey)
		if len(apps) == 0 {
			delete(settings, "apps")
		}
		st.touchEntity("bots", botID)
		return nil
	})
}
