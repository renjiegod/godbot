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
	// Enabled is the legacy policy that requires approval for each session.
	Enabled         bool    `json:"enabled"`
	UnattendedRealm string  `json:"unattendedRealm,omitempty"`
	History         []audit `json:"history,omitempty"`
}

func (s *workbenchSettings) unattended(realm string) bool {
	return realm != "" && realm == s.UnattendedRealm
}

func (s *workbenchSettings) admits(peer link.Request) bool {
	if s.UnattendedRealm != "" {
		return peer.AccountDeviceID != "" && s.unattended(peer.AccountRealm)
	}
	return s.Enabled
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

// WorkbenchControl is one approved Bot control session. Close must release
// the Bot and any resources acquired by Call, including an in-flight open.
type WorkbenchControl interface {
	Call(ctx context.Context, method string, request json.RawMessage) (any, error)
	Close()
}

// SetBotControls installs the writable team's session factories before pairing.
// The separately paired Computer Host has no access to these methods.
func (w *WorkbenchHost) SetBotControls(native, browser func() WorkbenchControl) {
	h := w.host
	h.mu.Lock()
	defer h.mu.Unlock()
	h.workbenchControls = map[string]func() WorkbenchControl{"native": native, "browser": browser}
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
		"native.open", "native.read", "native.write", "native.resize", "native.history", "native.close", "browser.call",
		"desktop.frame", "desktop.input", "desktop.requestControl", "desktop.releaseControl":
		return w.host.remote(ctx, method, payload, peer)
	default:
		return nil, bad("METHOD_NOT_FOUND", "This Remote Workbench control operation is unavailable")
	}
}

func (w *WorkbenchHost) Manage(ctx context.Context, action, id, realm string) (any, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	switch action {
	case "status":
		return w.status(realm), nil
	case "enable", "enable-unattended", "disable":
		var unattendedRealm string
		if action == "enable-unattended" {
			if realm == "" {
				return nil, errors.New("sign in to a relay account before enabling unattended access")
			}
			unattendedRealm = realm
		}
		if err := w.setPolicy(ctx, action == "enable", unattendedRealm); err != nil {
			return nil, err
		}
		return w.status(realm), nil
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

func (w *WorkbenchHost) status(realm string) map[string]any {
	h := w.host
	h.mu.Lock()
	defer h.mu.Unlock()
	caps := h.desktopStatus()
	unattendedConfigured := h.workbench.UnattendedRealm != ""
	unattended := h.workbench.unattended(realm)
	active := h.workbench.Enabled || unattended
	status := map[string]any{"supported": !h.closed, "enabled": h.workbench.Enabled || unattendedConfigured,
		"unattended": unattended, "unattendedConfigured": unattendedConfigured, "accountReady": realm != "",
		"terminal": active, "desktopSupported": caps.supported, "desktop": active && caps.view, "control": active && caps.control,
		"desktopReason": caps.reason}
	if caps.permissions != nil {
		status["desktopPermissions"] = caps.permissions
	}
	return status
}

func (w *WorkbenchHost) setPolicy(ctx context.Context, enabled bool, unattendedRealm string) error {
	h := w.host
	h.mu.Lock()
	if h.closed {
		h.mu.Unlock()
		//lint:ignore ST1005 Remote Workbench is the feature name shown to the user
		return errors.New("Remote Workbench control is stopping")
	}
	if h.workbench.Enabled == enabled && h.workbench.UnattendedRealm == unattendedRealm {
		h.mu.Unlock()
		return nil
	}
	if err := h.saveWorkbenchSettings(enabled, unattendedRealm); err != nil {
		h.mu.Unlock()
		return err
	}
	h.workbench.Enabled, h.workbench.UnattendedRealm = enabled, unattendedRealm
	reason := "remote_access_policy_changed"
	if !enabled && unattendedRealm == "" {
		reason = "remote_access_disabled"
	}
	var closing []<-chan struct{}
	for _, s := range h.sessions {
		if done := h.end(s, reason); done != nil {
			closing = append(closing, done)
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

func (h *Host) saveWorkbenchSettings(enabled bool, unattendedRealm string) error {
	data, err := json.Marshal(workbenchSettings{Enabled: enabled, UnattendedRealm: unattendedRealm, History: h.config.history})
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
