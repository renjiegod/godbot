package computer

import (
	"math"
	"testing"
)

func TestBotWindowActionDistinctParameters(t *testing.T) {
	x, y, invalid := 0.25, 0.5, math.NaN()
	for _, test := range []struct {
		name       string
		action     BotWindowAction
		valid      bool
		background bool
	}{
		{"background button", BotWindowAction{Kind: "pressElement", X: &x, Y: &y}, true, true},
		{"background text", BotWindowAction{Kind: "setElementText", X: &x, Y: &y, Text: "abc"}, true, true},
		{"button requires both coordinates", BotWindowAction{Kind: "pressElement", X: &x}, false, true},
		{"button ignores no text", BotWindowAction{Kind: "pressElement", X: &x, Y: &y, Text: "abc"}, false, true},
		{"text requires text", BotWindowAction{Kind: "setElementText", X: &x, Y: &y}, false, true},
		{"text rejects control characters", BotWindowAction{Kind: "setElementText", X: &x, Y: &y, Text: "x\n"}, false, true},
		{"foreground drag", BotWindowAction{Kind: "drag", X: &x, Y: &y, ToX: &y, ToY: &x}, true, false},
		{"drag requires endpoint", BotWindowAction{Kind: "drag", X: &x, Y: &y, ToX: &y}, false, false},
		{"drag requires finite endpoint", BotWindowAction{Kind: "drag", X: &x, Y: &y, ToX: &invalid, ToY: &y}, false, false},
		{"drag requires movement", BotWindowAction{Kind: "drag", X: &x, Y: &y, ToX: &x, ToY: &y}, false, false},
		{"click rejects drag coordinates", BotWindowAction{Kind: "click", X: &x, Y: &y, ToX: &y}, false, false},
	} {
		t.Run(test.name, func(t *testing.T) {
			err := test.action.Validate()
			if (err == nil) != test.valid || test.action.Background() != test.background {
				t.Fatalf("validate = %v, background = %v", err, test.action.Background())
			}
		})
	}
}
