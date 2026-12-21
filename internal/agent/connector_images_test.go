package agent

import (
	"bytes"
	"context"
	"encoding/json"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

func TestConnectorImagesStayWithCaller(t *testing.T) {
	const observe, act, other = "mcp__first__observe", "mcp__first__act", "mcp__second__act"
	for _, mode := range []string{"vision", "text", "revoked"} {
		t.Run(mode, func(t *testing.T) {
			h := newHarness(t)
			sid := h.bot("viewer")
			if mode == "text" {
				route := defaultRoute
				route.Info.InputModalities = []string{"text"}
				h.routes.set(sid, route)
			}
			frames := []*ToolImage{}
			for _, pixels := range []string{"frame one", "frame two"} {
				frames = append(frames, &ToolImage{Image: llm.Image{MediaType: "image/jpeg", Data: []byte(pixels)}, Allowed: func() bool { return mode != "revoked" }})
			}
			var called, seen []string
			record := func(_ context.Context, c ToolCall) (ToolResult, error) {
				called = append(called, c.Name)
				return TextResult("ok"), nil
			}
			h.tools.add(ToolFunc{Schema: llm.ToolSchema{Name: observe}, Run: func(context.Context, ToolCall) (ToolResult, error) {
				result := TextResult("two images")
				result.ConnectorImages = &ConnectorImages{Images: frames, Tools: []string{observe, act}}
				return result, nil
			}}, ToolFunc{Schema: llm.ToolSchema{Name: act}, Run: record}, ToolFunc{Schema: llm.ToolSchema{Name: other}, Run: record})
			h.model.respond = func(req llm.Request) (reply, bool) {
				for _, msg := range req.Messages {
					for _, block := range msg.Content {
						if block.Type != llm.BlockImage {
							continue
						}
						if !req.PrivateToolImage || !req.PinModel || msg.Role != llm.RoleTool || msg.ToolCallID != "look" {
							t.Error("unscoped image")
						}
						image, err := req.ResolveImage(t.Context(), block.Attachment)
						if err != nil {
							t.Error(err)
						}
						seen = append(seen, string(image.Data))
					}
				}
				if !req.PrivateToolImage {
					return reply{}, false
				}
				if len(req.Tools) != 2 || req.Tools[0].Name != observe || req.Tools[1].Name != act {
					t.Error("wrong follow-up tools")
				}
				return reply{calls: []llm.Block{llm.ToolCall("ok", act, "{}"), llm.ToolCall("no", other, "{}")}}, true
			}
			h.model.say(reply{calls: []llm.Block{llm.ToolCall("look", observe, "{}")}}, reply{text: "finished"})
			h.prompt(sid, "Observe the test frames")
			h.settle()
			if mode == "vision" {
				if !slices.Equal(seen, []string{"frame one", "frame two"}) || !slices.Equal(called, []string{act}) {
					t.Fatalf("images %v calls %v", seen, called)
				}
			} else if len(seen)+len(called) != 0 {
				t.Fatal("images delivered to ineligible caller")
			}
			for _, frame := range frames {
				if !bytes.Equal(frame.Data, make([]byte, len(frame.Data))) {
					t.Error("frame retained")
				}
			}
			events := h.events(sid)
			encoded, err := json.Marshal(events)
			if err != nil || strings.Contains(string(encoded), "godbot:tool-image:") || len(ofType(events, session.TypeToolResult)) == 0 || !strings.Contains(string(encoded), "two images") {
				t.Error("expected only the text receipt in history")
			}
		})
	}
}

func TestMixedImageSourcesCannotDriveAnotherTool(t *testing.T) {
	const name = "mcp__camera__act"
	tools := []Tool{
		ToolFunc{Schema: llm.ToolSchema{Name: name}},
		ToolFunc{Schema: llm.ToolSchema{Name: "phone_tap"}},
	}
	desktop := []Tool{ToolFunc{Schema: llm.ToolSchema{Name: DesktopWindowToolName}}}
	for _, source := range []string{"phone", "desktop", "other connector", "observation"} {
		images := newToolImages()
		images.addConnector("one", &ConnectorImages{Tools: []string{name}})
		switch source {
		case "phone":
			images.phone = true
		case "desktop":
			images.desktop = true
		case "other connector":
			images.addConnector("two", &ConnectorImages{Tools: []string{"mcp__other__act"}})
		case "observation":
			images.observeOnly = true
		}
		if len(images.followUpTools(tools, desktop)) != 0 {
			t.Errorf("connector plus %s allowed a follow-up", source)
		}
	}
}
