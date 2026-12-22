package host

import (
	"context"
	"errors"
	"runtime"

	"github.com/renjiegod/godbot/internal/computer"
	"github.com/renjiegod/godbot/internal/team"
)

type desktopPermissions interface {
	DesktopPermissionStatus(context.Context) (computer.NativeDesktopPermissions, error)
	DesktopRequestPermission(context.Context, computer.DesktopPermission) (bool, error)
	DesktopOpenPermissionSettings(context.Context, computer.DesktopPermission) (bool, error)
}

// ComputerProviderState describes platform support without starting the
// companion during team polling. The detail page separately checks readiness.
func (r *Runtime) ComputerProviderState() string {
	if r.nativeWindowObserver() != nil {
		return "loading"
	}
	if runtime.GOOS == "darwin" {
		return "missing"
	}
	return "unsupported"
}

func (r *Runtime) desktopPermissionEndpoint(ctx context.Context, caller team.Caller, endpoint string, body object) team.Reply {
	provider, available := r.cfg.ComputerService.(desktopPermissions)
	if endpoint == "computer-system-status" || endpoint == "computer-provider-retry" {
		if !nativeWindowOwner(ctx, caller) {
			return team.Success(nil)
		}
		state := r.ComputerProviderState()
		view := object{"provider": object{"state": state}, "canRequestPermissions": caller == team.BrowserOwner}
		if !available {
			return team.Success(view)
		}
		if state == "loading" {
			if err := r.nativeWindowObserver().CheckBotWindowObservation(ctx); err != nil {
				if errors.Is(err, computer.ErrBotWindowObservationBusy) {
					view["provider"] = object{"state": "occupied"}
				} else {
					view["provider"] = object{"state": "missing"}
				}
				return team.Success(view)
			}
		}
		status, err := provider.DesktopPermissionStatus(ctx)
		if err != nil {
			// A missing or unsupported companion also fails this probe. Keep
			// the precise status already shown in the Bot details drawer.
			if state == "loading" {
				view["provider"] = object{"state": "error"}
			}
			return team.Success(view)
		}
		view["accessibility"], view["screenRecording"] = status.Accessibility, status.ScreenRecording
		view["console"], view["managedComputerHost"] = status.Console, true
		if application, ok := provider.(interface{ DesktopPermissionApplicationName() string }); ok {
			view["permissionApp"] = application.DesktopPermissionApplicationName()
		}
		view["provider"] = object{"state": "ready"}
		return team.Success(view)
	}
	if caller != team.BrowserOwner {
		return team.Failure("bot/refused", "Computer permissions require the profile browser.")
	}
	if !available {
		return team.Failure("bot/refused", "System permissions are not available here")
	}
	permission := computer.DesktopAccessibility
	if str(body["permission"]) == string(computer.DesktopScreenRecording) {
		permission = computer.DesktopScreenRecording
	}
	action := provider.DesktopRequestPermission
	if endpoint == "computer-open-settings" {
		action = provider.DesktopOpenPermissionSettings
	}
	ok, err := action(ctx, permission)
	if err != nil {
		return team.Failure("bot/refused", err.Error())
	}
	return team.Success(ok)
}
