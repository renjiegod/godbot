package computer

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/store"
)

const workbenchSettingsFile = "workbench-remote-control.json"

type workbenchSettings struct {
	Enabled bool    `json:"enabled"`
	History []audit `json:"history,omitempty"`
}

// WorkbenchHost serves local remote-control sessions over the team link. The
// host has no separate listening socket, computer identity, or relay link.
type WorkbenchHost struct {
	host *Host
}

func NewWorkbenchHost(ctx context.Context, home, name string) (*WorkbenchHost, error) {
	settings := &workbenchSettings{}
	data, err := readPrivateFile(filepath.Join(home, workbenchSettingsFile))
	if err == nil {
		if err := json.Unmarshal(data, settings); err != nil {
			return nil, errors.New("invalid Remote Workbench control settings")
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		return nil, err
	}
	account, err := localAccount()
	if err != nil {
		return nil, err
	}
	if name == "" {
		name = "Godbot"
	}
	ctx, cancel := context.WithCancel(ctx)
	host := &Host{dir: home, account: account, cancel: cancel, workbench: settings, desktop: newWorkbenchDesktop(),
		config: config{name: name, history: settings.History}, sessions: make(map[string]*session)}
	go host.expireSessions(ctx)
	return &WorkbenchHost{host: host}, nil
}

func (w *WorkbenchHost) Close() { w.host.Close() }

func (w *WorkbenchHost) Disconnected(deviceID, tunnelID string) {
	w.host.disconnected(deviceID, tunnelID)
}

func (w *WorkbenchHost) Call(ctx context.Context, method string, payload json.RawMessage, peer link.Request) (any, error) {
	if peer.DeviceID == "" || peer.TunnelID == "" {
		return nil, bad("NOT_PAIRED", "An authenticated Remote Workbench connection is required")
	}
	switch method {
	case "computer.hello", "session.open", "session.status", "session.renew", "session.close",
		"terminal.open", "terminal.read", "terminal.write", "terminal.resize", "terminal.close",
		"desktop.frame", "desktop.input", "desktop.requestControl", "desktop.releaseControl":
		return w.host.remote(ctx, method, payload, peer)
	default:
		return nil, bad("METHOD_NOT_FOUND", "This Remote Workbench control operation is unavailable")
	}
}

func (w *WorkbenchHost) Manage(ctx context.Context, action, id string) (any, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	switch action {
	case "status":
		return w.status(), nil
	case "enable", "disable":
		if err := w.setEnabled(ctx, action == "enable"); err != nil {
			return nil, err
		}
		return w.status(), nil
	case "desktop-settings":
		return nil, openWorkbenchDesktopSettings(ctx, w.host.desktop, id)
	case "desktop-permission":
		return nil, requestWorkbenchDesktopPermission(w.host.desktop, id)
	case "desktop-reveal":
		return nil, revealWorkbenchGodbot(ctx, w.host.desktop)
	case "sessions", "approve", "deny", "stop", "approve-control", "deny-control", "revoke-control":
		return w.host.manage(controlRequest{Method: action, Args: []string{id}})
	default:
		return nil, errors.New("unknown Remote Workbench control action")
	}
}

func (w *WorkbenchHost) status() map[string]any {
	h := w.host
	h.mu.Lock()
	defer h.mu.Unlock()
	caps := h.desktopStatus()
	enabled := h.workbench.Enabled
	status := map[string]any{"supported": !h.closed, "enabled": enabled, "terminal": enabled,
		"desktopSupported": caps.supported, "desktop": enabled && caps.view, "control": enabled && caps.control,
		"desktopReason": caps.reason}
	if caps.permissions != nil {
		status["desktopPermissions"] = caps.permissions
	}
	return status
}

func (w *WorkbenchHost) setEnabled(ctx context.Context, enabled bool) error {
	h := w.host
	h.mu.Lock()
	if h.closed {
		h.mu.Unlock()
		//lint:ignore ST1005 Remote Workbench is the feature name shown to the user
		return errors.New("Remote Workbench control is stopping")
	}
	if h.workbench.Enabled == enabled {
		h.mu.Unlock()
		return nil
	}
	if err := h.saveWorkbenchSettings(enabled); err != nil {
		h.mu.Unlock()
		return err
	}
	h.workbench.Enabled = enabled
	var closing []<-chan struct{}
	if !enabled {
		for _, s := range h.sessions {
			if done := h.end(s, "remote_access_disabled"); done != nil {
				closing = append(closing, done)
			}
		}
	}
	h.mu.Unlock()
	for _, done := range closing {
		select {
		case <-done:
		case <-ctx.Done():
			return ctx.Err()
		}
	}
	return nil
}

func (h *Host) saveWorkbenchSettings(enabled bool) error {
	data, err := json.Marshal(workbenchSettings{Enabled: enabled, History: h.config.history})
	if err != nil {
		return err
	}
	root, err := os.OpenRoot(h.dir)
	if err != nil {
		return err
	}
	defer root.Close()
	return store.ReplaceRootFile(root, workbenchSettingsFile, data)
}
