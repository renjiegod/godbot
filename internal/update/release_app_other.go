//go:build !darwin

package update

import (
	"context"
	"errors"
	"os"
)

var errMacApp = errors.New("macOS is required for Godbot.app")

func verifyApp(context.Context, string) error { return errMacApp }
func swapApp(string, string, bool) error      { return errMacApp }

func HoldSupervisorApp() (func(), error) { return func() {}, nil }
func discardPublishedStage(stage string) { _ = os.RemoveAll(stage) }
