package agent

import (
	"context"
	"encoding/json"
	"fmt"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

// The journal keeps the receipt. Only the adjacent model request gets the
// image, and a restart or a new turn cannot recover it from the history.
type nextToolImages struct {
	turn, step      int64
	provider, model string
	byMessage       map[string][]*ToolImage
	connectorTools  map[string]bool
	observeOnly     bool
	phone, desktop  bool
}

func newToolImages() *nextToolImages {
	return &nextToolImages{byMessage: make(map[string][]*ToolImage)}
}

func (images *nextToolImages) addConnector(messageID string, c *ConnectorImages) {
	images.byMessage[messageID] = c.Images
	// For a batch of results, only tools common to all image sources can
	// receive a follow-up. Mixed sources normally leave no tools.
	allowed := make(map[string]bool, len(c.Tools))
	for _, name := range c.Tools {
		if images.connectorTools == nil || images.connectorTools[name] {
			allowed[name] = true
		}
	}
	images.connectorTools = allowed
}

func (x *Executor) keepToolImages(ctx context.Context, step *turns.Step, route Route, images *nextToolImages) {
	if images == nil {
		return
	}
	images.turn, images.step = step.Turn, step.Number+1
	images.provider, images.model = route.Provider, route.Model
	sid := step.SessionID
	x.mu.Lock()
	if x.toolImages == nil {
		x.toolImages = map[string]*nextToolImages{}
	}
	x.toolImages[sid].discard()
	x.toolImages[sid] = images
	x.mu.Unlock()
	context.AfterFunc(ctx, func() {
		x.mu.Lock()
		defer x.mu.Unlock()
		if x.toolImages[sid] == images {
			delete(x.toolImages, sid)
			images.discard()
		}
	})
}

func (x *Executor) takeToolImages(step *turns.Step) *nextToolImages {
	x.mu.Lock()
	images := x.toolImages[step.SessionID]
	delete(x.toolImages, step.SessionID)
	x.mu.Unlock()
	if images != nil && (images.turn != step.Turn || images.step != step.Number) {
		images.discard()
		return nil
	}
	return images
}

func (images *nextToolImages) discard() {
	if images != nil {
		for _, group := range images.byMessage {
			for _, image := range group {
				clear(image.Data)
			}
		}
	}
}

func (images *nextToolImages) allowed() bool {
	for _, group := range images.byMessage {
		for _, image := range group {
			if image.Allowed == nil || !image.Allowed() {
				return false
			}
		}
	}
	return true
}

// A private image from one device or connector cannot drive another.
// When sources are mixed, leave only a display response available.
func (images *nextToolImages) followUpTools(tools, desktopTools []Tool) []Tool {
	if images.observeOnly {
		return nil
	}
	if images.desktop {
		if images.phone || images.connectorTools != nil {
			return nil
		}
		return desktopTools
	}
	if images.phone && images.connectorTools != nil {
		return nil
	}
	var selected []Tool
	for _, tool := range tools {
		name := tool.Definition().Name
		if images.connectorTools[name] || (images.phone && strings.HasPrefix(name, "phone_")) {
			selected = append(selected, tool)
		}
	}
	return selected
}

func (images *nextToolImages) apply(req *llm.Request) bool {
	if images == nil || req.Provider != images.provider || req.Model != images.model {
		return false
	}
	resolved := map[string]*ToolImage{}
	for i, message := range req.Messages {
		group := images.byMessage[message.ID]
		if len(group) == 0 || message.Role != llm.RoleTool {
			continue
		}
		content := slices.Clone(message.Content)
		for index, image := range group {
			if image.Allowed == nil || !image.Allowed() {
				continue
			}
			ref := mustJSON(fmt.Sprintf("godbot:tool-image:%s:%d", message.ID, index))
			resolved[string(ref)] = image
			content = append(content, llm.Block{Type: llm.BlockImage, Attachment: ref})
		}
		req.Messages[i].Content = content
	}
	if len(resolved) == 0 {
		return false
	}
	req.PinModel = true
	req.PrivateToolImage = true
	resolve := req.ResolveImage
	req.ResolveImage = func(ctx context.Context, ref json.RawMessage) (llm.Image, error) {
		if image := resolved[string(ref)]; image != nil {
			if !image.Allowed() {
				return llm.Image{}, context.Canceled
			}
			return image.Image, nil
		}
		return resolve(ctx, ref)
	}
	return true
}
