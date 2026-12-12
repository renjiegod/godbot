//go:build darwin && cgo && godbot_mac_capture_native

package computer

import (
	"context"

	"github.com/renjiegod/godbot/internal/macosapp"
)

// The regular signed Godbot.app can host its own local picker. It uses the
// already-running app's exact code seal and has no remote service or encoder.
func localAppDesktopPermissions(binary string) *desktopPermissionAccess {
	bundle := macosapp.Bundle(binary)
	if bundle == "" || !botWindowObservationSupported() {
		return nil
	}
	return &desktopPermissionAccess{
		localApp: true,
		application: func() (string, error) {
			return bundle, nil
		},
		installed: func() (desktopApplicationSnapshot, error) {
			return desktopApplicationSnapshot{path: bundle}, nil
		},
		verify: verifyLocalAppDesktop,
		run:    desktopProbeCommand,
	}
}

func verifyLocalAppDesktop(ctx context.Context, bundle string) error {
	_, err := localAppDesktopSeal(ctx, bundle)
	return err
}

func localAppDesktopSeal(ctx context.Context, bundle string) (macObservationSeal, error) {
	if err := ctx.Err(); err != nil {
		return macObservationSeal{}, err
	}
	running, err := verifyWindowAppIdentity(desktopCLISigner, true)
	if err != nil {
		return macObservationSeal{}, err
	}
	installed, err := macObservationBundleSeal(bundle)
	if err != nil || running != installed {
		return macObservationSeal{}, ErrBotWindowObservationUnavailable
	}
	return running, ctx.Err()
}
