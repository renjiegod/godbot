package cli

import (
	"context"
	"encoding/json"
	"regexp"
	"time"
)

// Disable local integrations at app-server startup, before a thread exists.
// Read-only alone would still allow shell reads and commands.
var phoneCodexDisabled = []string{
	"apps", "hooks", "plugins", "remote_plugin", "shell_tool", "shell_snapshot", "unified_exec", "view_image",
	"image_generation", "browser_use", "computer_use", "in_app_local_automation", "memories", "multi_agent",
	"multi_agent_v2", "goals", "code_mode", "code_mode_host", "workspace_dependencies", "skill_mcp_dependency_install",
	"tool_suggest", "mentions_v2",
}

func phoneCodexArgs(args []string) []string {
	args = append(args, "--strict-config", "-c", `web_search="disabled"`, "-c", "project_doc_max_bytes=0", "-c", "skills.include_instructions=false")
	for _, k := range phoneCodexDisabled {
		args = append(args, "--disable", k)
	}
	return args
}

var phoneServerName = regexp.MustCompile(`^[A-Za-z0-9_-]+$`)

func preparePhoneCodex(ctx context.Context, p *peer, start map[string]any, o OpenOptions) error {
	raw, err := p.request(ctx, "config/read", map[string]any{"cwd": o.Cwd, "includeLayers": false}, 15*time.Second)
	if err != nil {
		return err
	}
	var effective struct {
		Config struct {
			Features  map[string]json.RawMessage
			WebSearch string                     `json:"web_search"`
			Servers   map[string]json.RawMessage `json:"mcp_servers"`
		}
	}
	if json.Unmarshal(raw, &effective) != nil || effective.Config.WebSearch != "disabled" {
		return errPhoneDecision
	}
	for _, k := range phoneCodexDisabled {
		if string(effective.Config.Features[k]) != "false" {
			return errPhoneDecision
		}
	}
	// An empty MCP map is merged with user config. Disable every server
	// explicitly, then verify the thread's effective statuses before input.
	config, ok := start["config"].(map[string]any)
	if !ok || config == nil {
		return errPhoneDecision
	}
	for name := range effective.Config.Servers {
		if !phoneServerName.MatchString(name) {
			return errPhoneDecision
		}
		config["mcp_servers."+name+".enabled"] = false
	}
	start["environments"] = []any{}
	start["selectedCapabilityRoots"] = []any{}
	start["approvalPolicy"] = "never"
	start["baseInstructions"] = "You are a text-only Android action planner. Return a single decision. No computer environment or tools are available."
	start["developerInstructions"] = o.Instructions
	return nil
}

func verifyPhoneCodex(ctx context.Context, p *peer, id string, raw json.RawMessage) error {
	var state struct {
		Thread struct {
			Environments []json.RawMessage
			Ephemeral    bool
		}
		ApprovalPolicy string
		Sandbox        struct {
			Type          string
			NetworkAccess *bool
		}
	}
	if json.Unmarshal(raw, &state) != nil || state.Thread.Environments == nil || len(state.Thread.Environments) != 0 ||
		!state.Thread.Ephemeral || state.ApprovalPolicy != "never" || state.Sandbox.Type != "readOnly" ||
		state.Sandbox.NetworkAccess == nil || *state.Sandbox.NetworkAccess {
		return errPhoneDecision
	}
	statuses, err := p.request(ctx, "mcpServerStatus/list", map[string]any{"threadId": id}, 15*time.Second)
	if err != nil {
		return err
	}
	var servers struct {
		Data       []struct{ RuntimeStatus string }
		NextCursor *string
	}
	if json.Unmarshal(statuses, &servers) != nil || servers.Data == nil || servers.NextCursor != nil {
		return errPhoneDecision
	}
	for _, entry := range servers.Data {
		if entry.RuntimeStatus != "disabled" {
			return errPhoneDecision
		}
	}
	return nil
}
