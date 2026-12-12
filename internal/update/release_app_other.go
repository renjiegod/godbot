//go:build !darwin

package update

import (
	"context"
	"errors"
)

var errMacApp = errors.New("macOS is required for Godbot.app")

func verifyApp(context.Context, string) error { return errMacApp }
func swapApp(string, string, bool) error      { return errMacApp }
