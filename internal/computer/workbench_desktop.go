package computer

import (
	"context"
	"errors"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"sync"
	"time"
	"unicode/utf16"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/macosapp"
)

const (
	workbenchDesktopTransport = "workbench-frames-v1"
	desktopFrameInterval      = 125 * time.Millisecond
	desktopMaxJPEG            = 256 << 10
	restartMacService         = "Restart the Godbot service on this Mac after the update"
)

type desktopCapability struct {
	supported, view, control bool
	reason                   string
	permissions              *NativeDesktopPermissions
}

type desktopPlatform interface {
	status() desktopCapability
	start() (desktopSource, error)
}

type desktopSource interface {
	frame(after uint64) (desktopFrame, error)
	input(desktopInput) error
	reset()
	close()
}

type desktopFrame struct {
	Sequence uint64 `json:"sequence,omitempty"`
	Width    int    `json:"width,omitempty"`
	Height   int    `json:"height,omitempty"`
	JPEG     []byte `json:"jpeg,omitempty"`
}

type desktopInput struct {
	Type   string   `json:"type"`
	X      *float64 `json:"x"`
	Y      *float64 `json:"y"`
	DX     float64  `json:"dx"`
	DY     float64  `json:"dy"`
	Button *int     `json:"button"`
	Down   *bool    `json:"down"`
	Code   string   `json:"code"`
	Text   string   `json:"text"`
}

func (e desktopInput) valid() bool {
	point := func() bool {
		return e.X != nil && e.Y != nil && *e.X >= 0 && *e.X <= 1 && *e.Y >= 0 && *e.Y <= 1
	}
	switch e.Type {
	case "move":
		return point()
	case "button":
		return point() && e.Button != nil && *e.Button >= 0 && *e.Button <= 2 && e.Down != nil
	case "wheel":
		return point() && math.Abs(e.DX) <= 2000 && math.Abs(e.DY) <= 2000
	case "key":
		return len(e.Code) > 0 && len(e.Code) <= 40 && e.Down != nil
	case "text":
		return len(e.Text) <= 512 && len(utf16.Encode([]rune(e.Text))) <= 128 && e.Text != ""
	case "reset":
		return true
	}
	return false
}

type desktopSession struct {
	source       desktopSource
	frameMu      sync.Mutex
	nextFrame    time.Time // guarded by Host.mu
	lastSequence uint64
}

func (d *desktopSession) close() {
	d.frameMu.Lock()
	defer d.frameMu.Unlock()
	d.source.close()
}

func (h *Host) desktopStatus() desktopCapability {
	if h.desktop == nil {
		return desktopCapability{reason: "No graphical session"}
	}
	return h.desktop.status()
}

func (h *Host) approveDesktop(s *session) error {
	if caps := h.desktopStatus(); !caps.view {
		return errors.New(caps.reason)
	}
	source, err := h.desktop.start()
	if err != nil {
		return err
	}
	s.desktop = &desktopSession{source: source}
	return nil
}

func (h *Host) endDesktopControl(s *session, event string) {
	if s.control {
		s.desktop.source.reset()
	}
	if s.control || s.controlRequest != "" {
		s.control, s.controlRequest = false, ""
		s.controlReason = ""
		if event == "control_denied" {
			s.controlReason = "INPUT_DENIED"
		}
		h.record(s, event)
	}
}

// manageDesktopControl is reachable only through the target's owner API.
// A control approval identifies a particular request rather than the session.
func (h *Host) manageDesktopControl(action, id string) (any, error) {
	if action == "revoke-control" {
		s := h.sessions[id]
		if s == nil || s.state != "approved" || s.desktop == nil {
			return nil, errors.New("unknown desktop session")
		}
		h.endDesktopControl(s, "control_revoked")
		if h.workbench != nil && h.workbench.unattended(s.peer.AccountRealm) {
			s.controlRevoked = true
		}
		return s.view(), nil
	}
	for _, s := range h.sessions {
		if id == "" || s.state != "approved" || s.controlRequest != id {
			continue
		}
		if action == "deny-control" {
			h.endDesktopControl(s, "control_denied")
			return s.view(), nil
		}
		if !h.desktopStatus().control {
			return nil, errors.New("allow Accessibility on the target Mac to use keyboard and pointer control")
		}
		s.control, s.controlRequest, s.controlReason = true, "", ""
		h.record(s, "control_approved")
		return s.view(), nil
	}
	return nil, errors.New("the desktop control request is no longer pending")
}

// desktopCallLocked handles controls and releases Host.mu before JPEG encoding.
// It rechecks the lease and the capture permission before handing a frame back.
func (h *Host) desktopCallLocked(ctx context.Context, s *session, method string, p remoteRequest, now time.Time) (any, error) {
	d := s.desktop
	if d == nil {
		h.mu.Unlock()
		return nil, bad("SCOPE_DENIED", "An approved desktop session is required")
	}
	if method == "desktop.frame" {
		if now.Before(d.nextFrame) {
			h.mu.Unlock()
			return desktopFrame{}, nil
		}
		d.nextFrame = now.Add(desktopFrameInterval)
		h.mu.Unlock()
		return h.readDesktopFrame(ctx, s, d, p.After)
	}
	defer h.mu.Unlock()
	switch method {
	case "desktop.requestControl":
		if s.controlRevoked {
			return nil, bad("SCOPE_DENIED", "The target owner revoked keyboard and pointer control for this session")
		}
		if d.lastSequence == 0 || !h.desktopStatus().control {
			return nil, bad("CONTROL_UNAVAILABLE", "A live desktop and Accessibility permission on the target Mac are required")
		}
		if !s.control && s.controlRequest == "" {
			s.controlReason = ""
			if h.workbench != nil && h.workbench.unattended(s.peer.AccountRealm) {
				s.control = true
				h.record(s, "control_granted_unattended")
			} else {
				s.controlRequest = uuid.NewString()
				s.controlExpires = now.Add(approval)
				h.record(s, "control_requested")
			}
		}
		return s.view(), nil
	case "desktop.releaseControl":
		h.endDesktopControl(s, "control_released")
		return s.view(), nil
	case "desktop.input":
		if !s.control {
			return nil, bad("SCOPE_DENIED", "Keyboard and pointer control are not active for this session")
		}
		if p.Input == nil || !p.Input.valid() {
			return nil, bad("INVALID_PARAMS", "Invalid desktop input")
		}
		if !h.desktopStatus().control || d.source.input(*p.Input) != nil {
			h.endDesktopControl(s, "control_unavailable")
			return nil, bad("CONTROL_UNAVAILABLE", "Desktop input is no longer available")
		}
		return map[string]bool{"ok": true}, nil
	}
	return nil, bad("METHOD_NOT_FOUND", "This desktop operation is unavailable")
}

func (h *Host) readDesktopFrame(ctx context.Context, s *session, d *desktopSession, after uint64) (any, error) {
	if !d.frameMu.TryLock() {
		return desktopFrame{}, nil
	}
	var frame desktopFrame
	var err error
	if s.lifetime.Err() == nil && ctx.Err() == nil {
		frame, err = d.source.frame(after)
	}
	d.frameMu.Unlock()

	h.mu.Lock()
	defer h.mu.Unlock()
	h.collect(time.Now())
	if s.state != "approved" || ctx.Err() != nil {
		return nil, bad("SESSION_CLOSED", "This desktop session is no longer active")
	}
	if err != nil || !h.desktopStatus().view {
		h.end(s, "desktop_ended")
		return nil, bad("DESKTOP_UNAVAILABLE", "The graphical session or display changed")
	}
	d.lastSequence = max(d.lastSequence, frame.Sequence)
	return frame, nil
}

func openWorkbenchDesktopSettings(ctx context.Context, platform desktopPlatform, pane string) error {
	if platform == nil || !platform.status().supported {
		return errors.New("desktop sharing is unavailable on this host")
	}
	settings := "x-apple.systempreferences:com.apple.preference.security?"
	switch pane {
	case "screen":
		settings += "Privacy_ScreenCapture"
	case "accessibility":
		settings += "Privacy_Accessibility"
	default:
		return errors.New("unknown macOS permission")
	}
	return exec.CommandContext(ctx, "/usr/bin/open", settings).Run()
}

func requestWorkbenchDesktopPermission(platform desktopPlatform, pane string) error {
	requester, ok := platform.(interface{ requestPermission(string) error })
	if !ok {
		return errors.New("desktop sharing is unavailable on this host")
	}
	caps := platform.status()
	if !caps.supported {
		return errors.New("desktop sharing is unavailable on this host")
	}
	if caps.permissions != nil && caps.permissions.Reason == restartMacService {
		//lint:ignore ST1005 this sentence is also the desktop permissions UI reason
		return errors.New(restartMacService)
	}
	if executable, err := os.Executable(); err == nil && macosapp.Bundle(executable) == "" {
		if installed, err := filepath.EvalSymlinks(executable); err == nil && macosapp.Bundle(installed) != "" {
			//lint:ignore ST1005 this complete sentence is a localized UI message
			return errors.New("Restart Godbot to request permissions from the installed Godbot.app")
		}
	}
	return requester.requestPermission(pane)
}

func revealWorkbenchGodbot(ctx context.Context, platform desktopPlatform) error {
	if platform == nil || !platform.status().supported {
		return errors.New("desktop sharing is unavailable on this host")
	}
	path, err := os.Executable()
	if err != nil {
		return err
	}
	path, err = filepath.EvalSymlinks(path)
	if err != nil {
		return err
	}
	if bundle := macosapp.Bundle(path); bundle != "" {
		path = bundle
	}
	return exec.CommandContext(ctx, "/usr/bin/open", "-R", path).Run()
}
