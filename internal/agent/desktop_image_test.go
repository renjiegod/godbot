package agent

import (
	"bytes"
	"context"
	"encoding/json"
	"strings"
	"sync/atomic"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestDesktopImageIsScopedToOneModelRequest(t *testing.T) {
	const pixels = "ephemeral desktop test pixels"
	var approvedFrame = []byte(pixels)
	var desktopCalls, otherCalls atomic.Int32
	h := newHarness(t, func(_ *harness, cfg *Config) {
		cfg.DesktopTools = func(step *turns.Step, route string) []Tool {
			return []Tool{ToolFunc{Schema: llm.ToolSchema{Name: DesktopWindowToolName}, Run: func(_ context.Context, call ToolCall) (ToolResult, error) {
				result := TextResult("approved window step")
				if desktopCalls.Add(1) == 1 {
					result.DesktopImage = &ToolImage{Image: llm.Image{MediaType: "image/png", Data: approvedFrame}, Allowed: func() bool { return true }}
				}
				return result, nil
			}}}
		}
	})
	h.tools.add(ToolFunc{Schema: llm.ToolSchema{Name: "unrelated_tool"}, Run: func(context.Context, ToolCall) (ToolResult, error) {
		otherCalls.Add(1)
		return TextResult("unexpected tool"), nil
	}})
	var captured []byte
	var imageToolCount int
	h.model.respond = func(req llm.Request) (reply, bool) {
		for _, message := range req.Messages {
			for _, block := range message.Content {
				if block.Type != llm.BlockImage {
					continue
				}
				if !req.PrivateToolImage || !req.PinModel {
					t.Error("the desktop frame request can switch model routes")
				}
				image, err := req.ResolveImage(t.Context(), block.Attachment)
				if err == nil {
					captured = bytes.Clone(image.Data)
				}
				if len(req.Tools) == 1 && req.Tools[0].Name == DesktopWindowToolName {
					imageToolCount++
				}
				return reply{text: "private screenshot derived text", calls: []llm.Block{
					llm.ToolCall("command", DesktopWindowToolName, `{}`),
					llm.ToolCall("unrelated", "unrelated_tool", `{}`),
				}}, true
			}
		}
		if req.PrivateToolImage {
			t.Error("request without a frame was marked private")
		}
		return reply{}, false
	}
	sid := h.bot("desktop")
	h.model.say(reply{calls: []llm.Block{llm.ToolCall("capture", DesktopWindowToolName, `{}`)}}, reply{text: "finished"})
	h.prompt(sid, "Use the selected window")
	h.settle()

	if desktopCalls.Load() != 2 || otherCalls.Load() != 0 || imageToolCount != 1 || string(captured) != pixels {
		t.Fatalf("unexpected desktop dispatch: desktop %d, other %d, requests with image and one tool %d, pixels %t",
			desktopCalls.Load(), otherCalls.Load(), imageToolCount, string(captured) == pixels)
	}
	if !bytes.Equal(approvedFrame, make([]byte, len(approvedFrame))) {
		t.Fatal("desktop frame was retained after the model request")
	}
	events := h.events(sid)
	encoded, err := json.Marshal(events)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(encoded), pixels) || strings.Contains(string(encoded), "godbot:tool-image:") ||
		strings.Contains(string(encoded), "private screenshot derived text") || len(ofType(events, session.TypeToolResult)) != 2 {
		t.Fatal("private frame or unapproved tool entered the Godbot journal")
	}
}
