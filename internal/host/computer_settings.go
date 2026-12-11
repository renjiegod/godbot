package host

import (
	"context"

	"github.com/renjiegod/godbot/internal/team"
)

func (r *Runtime) setComputerEnabled(ctx context.Context, value any) error {
	enabled, ok := value.(bool)
	if !ok {
		return invalid("Choose whether to allow computer use.")
	}
	err := r.change(ctx, func(st *teamState) error {
		if !enabled {
			r.windowPolicy.revoke("")
			for _, bot := range st.all("bots") {
				settings := obj(bot["computer"])
				if level, explicit := team.NativeComputerLevel(settings, false); explicit && level != "off" {
					settings["nativeLevel"] = "off"
					st.touchEntity("bots", str(bot["id"]))
				}
			}
		}
		if yes(obj(st.fields["computer"])["enabled"]) != enabled {
			st.objectField("computer")["enabled"] = enabled
			st.touch("computer")
		}
		return nil
	})
	if err == nil && !enabled {
		r.cancelNativeWindows("")
	}
	return err
}

func (r *Runtime) setComputerLevel(ctx context.Context, botID, level string) error {
	if !team.ComputerLevelValid(level) {
		return invalid("Level must be one of off, view, background, foreground.")
	}
	err := r.change(ctx, func(st *teamState) error {
		bot := st.bot(botID)
		if bot == nil {
			return refused("Unknown Bot")
		}
		settings := obj(bot["computer"])
		if level == "background" {
			if _, exists := settings["level"]; !exists {
				return nil
			}
			delete(settings, "level")
		} else {
			nativeLevel, explicit := team.NativeComputerLevel(settings, false)
			disableNative := level == "off" && explicit && nativeLevel != "off"
			if str(settings["level"]) == level && !disableNative {
				return nil
			}
			if level == "off" {
				r.windowPolicy.revoke(botID)
			}
			if settings == nil {
				settings = object{}
				bot["computer"] = settings
			}
			settings["level"] = level
			if disableNative {
				settings["nativeLevel"] = "off"
			}
		}
		st.touchEntity("bots", botID)
		return nil
	})
	if err == nil && level == "off" {
		r.cancelNativeWindows(botID)
	}
	return err
}

func (r *Runtime) setNativeComputerLevel(ctx context.Context, botID, level string) error {
	if !team.ComputerLevelValid(level) {
		return invalid("Choose Off, View only, Background or Foreground.")
	}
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
		r.windowPolicy.revoke(botID)
		if level == "off" {
			delete(r.windowPolicy.holds, botID)
		}
		st.touchEntity("bots", botID)
		return nil
	})
	if err == nil {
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
