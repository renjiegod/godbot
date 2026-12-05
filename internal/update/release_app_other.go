//go:build !darwin

package update

import (
	"context"
	"errors"
)

var errMacApp = errors.New("Godbot.app requires macOS")

func verifyApp(context.Context, string) error { return errMacApp }
func swapApp(string, string, bool) error      { return errMacApp }
