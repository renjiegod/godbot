package app

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/ghlimit"
	"github.com/renjiegod/godbot/internal/host"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/update"
)

func openUpdater(ctx context.Context, home *store.Home, runtime *host.Runtime, version string, enabled bool, restart func(), browserCanReconnect bool, rateLimit *ghlimit.Coordinator, diagnostics *team.Diagnostics) (*update.Controller, error) {
	cfg, err := (update.Config{
		Home:      home.Dir,
		Prerelease: strings.Contains(version, "-"),
		RateLimit: rateLimit,
		Log: func(level, text string, fields map[string]any) {
			if diagnostics == nil {
				return
			}
			note := map[string]any{"level": level, "source": "update"}
			for k, v := range fields {
				note[k] = v
			}
			diagnostics.Note(text, note)
		},
	}).Defaults(version)
	if err != nil {
		return nil, err
	}
	var settings, features map[string]any
	if err := home.Read(ctx, func(tx *store.ReadTx) error {
		for name, dst := range map[string]*map[string]any{"update-settings": &settings, "host-features": &features} {
			data, err := tx.Settings(name)
			if errors.Is(err, store.ErrNotFound) {
				continue
			}
			if err != nil {
				return err
			}
			// An old JSON document with an unsupported shape falls back to the
			// same default as a JS host that cannot read its update-settings file.
			_ = json.Unmarshal(data, dst)
		}
		return nil
	}); err != nil {
		return nil, err
	}
	if settings == nil {
		settings = map[string]any{}
	}
	mode, _ := settings["mode"].(string)
	if features["updateCheck"] == false {
		enabled = false
	}
	var delay time.Duration
	if os.Getenv("GODBOT_TEST") == "1" {
		if ms, err := strconv.ParseInt(os.Getenv("GODBOT_TEST_UPDATE_IDLE_MS"), 10, 32); err == nil && ms > 0 {
			delay = time.Duration(ms) * time.Millisecond
		}
	}
	gate := func(delay time.Duration, _ bool, activate func() error) ([]update.Waiting, bool, error) {
		return runtime.UpdateGate(delay, activate)
	}
	if restart != nil {
		gate = func(delay time.Duration, interrupt bool, activate func() error) ([]update.Waiting, bool, error) {
			waiting, ran, err := runtime.ManagedUpdateGate(delay, interrupt, activate)
			if ran && err == nil {
				restart()
			}
			return waiting, ran, err
		}
	}
	managed := update.RestartCapabilities{
		Update: restart != nil && browserCanReconnect,
		Host:   restart != nil && os.Getenv(managedHostRestartEnv) == "1",
	}
	return update.NewController(ctx, cfg, enabled, managed, mode, delay, gate, func(ctx context.Context, mode string) error {
		settings["mode"] = mode
		data, err := json.Marshal(settings)
		if err != nil {
			return err
		}
		return home.Write(ctx, func(tx *store.WriteTx) error { return tx.PutSettings("update-settings", data) })
	}), nil
}
