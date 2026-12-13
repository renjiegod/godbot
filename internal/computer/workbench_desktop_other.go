//go:build !darwin || !cgo || !godbot_mac_capture_native

package computer

func newWorkbenchDesktop() desktopPlatform { return nil }
