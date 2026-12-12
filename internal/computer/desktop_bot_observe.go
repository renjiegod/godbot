package computer

import (
	"context"
	"errors"
	"math"
	"strings"
	"time"
	"unicode"
	"unicode/utf16"
	"unicode/utf8"
)

// BotWindowObservationRequest identifies one already authorized host tool call.
// The calling host must cancel its context when the authorization is withdrawn.
type BotWindowObservationRequest struct {
	BotID, SessionID, CallID string
	Turn, Step               int64
	// Input requires the fingerprint from the last observation of this window.
	Action *BotWindowAction
	Window string
}

// BotWindowObservationResult is one approved still image of the chosen window.
type BotWindowObservationResult struct {
	PNG           []byte
	Width, Height int
	Window        string
}

// BotWindowAction is one bounded input operation for the previously observed
// window. Coordinates are fractions of the returned image width and height.
type BotWindowAction struct {
	Kind   string   `json:"kind"`
	X      *float64 `json:"x,omitempty"`
	Y      *float64 `json:"y,omitempty"`
	ToX    *float64 `json:"toX,omitempty"`
	ToY    *float64 `json:"toY,omitempty"`
	DeltaX int      `json:"deltaX,omitempty"`
	DeltaY int      `json:"deltaY,omitempty"`
	Key    string   `json:"key,omitempty"`
	Text   string   `json:"text,omitempty"`
}

// Background reports an action that invokes an accessibility control within
// the approved window without activating its application or posting input.
func (action BotWindowAction) Background() bool {
	return action.Kind == "pressElement" || action.Kind == "setElementText"
}

// Validate rejects unintended parameters, unbounded inputs and system shortcuts.
func (action BotWindowAction) Validate() error {
	pointer := botWindowCoordinate(action.X) && botWindowCoordinate(action.Y)
	noPoint := action.X == nil && action.Y == nil
	noDelta := action.DeltaX == 0 && action.DeltaY == 0
	noDestination := action.ToX == nil && action.ToY == nil
	valid := false
	switch action.Kind {
	case "click", "doubleClick", "rightClick", "pressElement":
		valid = pointer && noDelta && action.Key == "" && action.Text == ""
	case "drag":
		valid = pointer && botWindowCoordinate(action.ToX) && botWindowCoordinate(action.ToY) &&
			(*action.X != *action.ToX || *action.Y != *action.ToY) && noDelta && action.Key == "" && action.Text == ""
	case "scroll":
		valid = pointer && !noDelta && action.DeltaX >= -1000 && action.DeltaX <= 1000 &&
			action.DeltaY >= -1000 && action.DeltaY <= 1000 && action.Key == "" && action.Text == ""
	case "pressKey":
		valid = noPoint && noDelta && action.Text == "" && botWindowKey(action.Key)
	case "typeText":
		valid = noPoint && noDelta && action.Key == "" && botWindowText(action.Text)
	case "setElementText":
		valid = pointer && noDelta && action.Key == "" && botWindowText(action.Text)
	}
	if !valid || action.Kind != "drag" && !noDestination {
		return errors.New("invalid input for the selected local window")
	}
	return nil
}

func botWindowCoordinate(value *float64) bool {
	return value != nil && !math.IsNaN(*value) && *value >= 0 && *value <= 1
}

func botWindowKey(key string) bool {
	if len(key) == 4 && strings.HasPrefix(key, "Key") {
		return key[3] >= 'A' && key[3] <= 'Z'
	}
	if len(key) == 6 && strings.HasPrefix(key, "Digit") {
		return key[5] >= '0' && key[5] <= '9'
	}
	switch key {
	case "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End",
		"Backspace", "Delete", "Enter", "Escape", "Space", "Tab":
		return true
	}
	return false
}

func botWindowText(text string) bool {
	if text == "" || len(text) > 1024 || !utf8.ValidString(text) {
		return false
	}
	units := 0
	for _, character := range text {
		if !unicode.IsGraphic(character) {
			return false
		}
		units += utf16.RuneLen(character)
	}
	return units <= 256
}

//lint:ignore ST1005 displayed directly in the desktop capability response
var ErrBotWindowObservationUnavailable = errors.New("The signed local window observation companion is unavailable")

// ErrBotWindowObservationBusy means a local operation holds the companion.
//
//lint:ignore ST1005 displayed directly in the desktop capability response
var ErrBotWindowObservationBusy = errors.New("The local window observation companion is busy")

// ErrBotWindowActionUnconfirmed means input may have reached the app before the
// result was lost. Check the window again before issuing the action another time.
var ErrBotWindowActionUnconfirmed = errors.New("the local window action result was not confirmed")

// ErrBotWindowActionRefused means the companion did not post the input.
var ErrBotWindowActionRefused = errors.New("the local window action was refused")

// BotWindowObservationConfigured reports platform support and an explicit
// companion configuration. It does not inspect, start or grant a native provider.
func (s *WebService) BotWindowObservationConfigured() bool {
	return s != nil && s.permissions != nil && s.permissions.installed != nil && s.permissions.application != nil &&
		s.permissions.verify != nil && botWindowObservationSupported()
}

// CheckBotWindowObservation rechecks the installed companion and its signature
// before the host asks for approval. It neither starts the app nor checks or
// requests Screen Recording permission. ObserveBotWindow verifies the bundle
// again before starting the approved call.
func (s *WebService) CheckBotWindowObservation(ctx context.Context) error {
	if !s.BotWindowObservationConfigured() {
		return ErrBotWindowObservationUnavailable
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	return s.checkBotWindowObservation(ctx)
}

// ObserveBotWindow opens a fresh verified companion for an already authorized
// live call. The user must still explicitly choose and approve a window there.
func (s *WebService) ObserveBotWindow(ctx context.Context, req BotWindowObservationRequest) (BotWindowObservationResult, error) {
	if !s.BotWindowObservationConfigured() {
		return BotWindowObservationResult{}, ErrBotWindowObservationUnavailable
	}
	return s.observeBotWindow(ctx, req)
}
