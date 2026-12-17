package cli

import (
	"bytes"
	"context"
	"errors"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

func (b Binding) teamToolScope() string {
	base := b.localToolScope()
	if b.phoneScope != "" {
		return base + "\x00" + engineKey(b.Route, b.Account) + "\x00" + b.Cwd + "\x00phone:" + b.phoneScope
	}
	return base
}

func (b Binding) localToolScope() string {
	if len(b.desktopTools) > 0 {
		// Rotate the endpoint when a desktop-enabled CLI changes account, folder,
		// profile or permission schema. Old runtimes keep their old bearer token.
		return strings.Join([]string{"desktop:" + engineKey(b.Route, b.Account), b.Cwd, b.ACPProfileKey, string(b.desktopTools[0].Parameters)}, "\x00")
	}
	if b.StrictACP {
		return "acp:" + b.ACPProfileKey
	}
	return ""
}

// The sandbox and model-failover paths must not acquire a command channel for
// the host Mac. Only a directly admitted local CLI step can run these tools.
func (x *Executor) desktopToolsForStep(step *turns.Step, binding Binding) []agent.Tool {
	if binding.Sandbox != nil || !IsRoute(binding.Route) || isBackground(step.Messages) {
		return nil
	}
	var tools []agent.Tool
	selected := x.cfg.Loop.DesktopToolsForStep(step, binding.Route)
	if x.cfg.SecretCommand != nil && binding.Account == nil {
		if tool := x.cfg.SecretCommand(step.SessionID); tool != nil {
			selected = append(slices.Clone(selected), tool)
		}
	}
	for _, tool := range selected {
		schema := tool.Definition()
		if schema.Name != agent.DesktopWindowToolName && schema.Name != "run_with_secret" {
			continue
		}
		tools = append(tools, agent.ToolFunc{Schema: schema, Run: func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
			request := x.desktopTeamCall(call)
			if request == nil || request.ctx.Err() != nil {
				return agent.ToolResult{}, errors.New("the local tool request was cancelled")
			}
			ctx, cancel := context.WithCancel(ctx)
			stop := context.AfterFunc(request.ctx, cancel)
			result, err := tool.Execute(ctx, call)
			if err != nil || result.DesktopImage == nil {
				stop()
				cancel()
			}
			return result, err
		}})
	}
	return tools
}

func (x *Executor) desktopTeamCall(call agent.ToolCall) *teamCall {
	x.mu.Lock()
	lt := x.turns[call.SessionID]
	x.mu.Unlock()
	if lt == nil || lt.turn != call.Turn {
		return nil
	}
	lt.mu.Lock()
	defer lt.mu.Unlock()
	request := lt.pending[call.CallID].call
	if lt.ended || lt.stopping || lt.acpEnding || request == nil || request.Name != call.Name {
		return nil
	}
	return request
}

func (x *Executor) desktopToolSchemas(sessionID, scope string) []llm.ToolSchema {
	if !strings.HasPrefix(scope, "desktop:") {
		return nil
	}
	x.mu.Lock()
	lt := x.turns[sessionID]
	x.mu.Unlock()
	if lt == nil || lt.toolScope != scope {
		return nil
	}
	lt.mu.Lock()
	defer lt.mu.Unlock()
	if lt.ended || lt.stopping || lt.acpEnding {
		return nil
	}
	return slices.Clone(lt.desktopTools)
}

func (c *teamCall) addDesktopImage(result *TeamResult, lt *liveTurn, image *agent.ToolImage) {
	if (c.Name != agent.DesktopWindowToolName && c.Name != agent.PhoneScreenshotTool) || image == nil || image.Allowed == nil || result.IsError {
		return
	}
	allowed := func() bool {
		return c.ctx.Err() == nil && lt.acceptsTool(lt.toolScope) && image.Allowed()
	}
	if !allowed() {
		return
	}
	copy := *image
	copy.Data = bytes.Clone(image.Data)
	copy.Allowed = allowed
	result.image = &copy
}

func (c *teamCall) finish(result TeamResult) {
	select {
	case c.reply <- result:
	case <-c.ctx.Done():
		result.discardImage()
	}
}

func isDesktopToolName(name string) bool {
	for _, tool := range []string{agent.DesktopWindowToolName, agent.PhoneScreenshotTool} {
		if name == tool || strings.HasSuffix(name, "__"+tool) || name == "mcp_godbot_"+tool || strings.HasSuffix(name, ":"+tool) || strings.HasSuffix(name, "/"+tool) {
			return true
		}
	}
	return false
}
