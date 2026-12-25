package tools

import (
	"context"
	"encoding/json"
	"slices"
	"sort"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
)

type fixedSessions map[string]SessionInfo

func (f fixedSessions) Session(_ context.Context, id string) (SessionInfo, error) { return f[id], nil }

type ticketConnector struct{}

func (ticketConnector) Connector(context.Context, string) (Connector, error) {
	tool := func(name string) agent.Tool {
		return agent.ToolFunc{Schema: llm.ToolSchema{Name: name, Description: "Ticket fixture.", Parameters: json.RawMessage(`{"type":"object"}`)},
			Run: func(context.Context, agent.ToolCall) (agent.ToolResult, error) { return agent.TextResult("ok"), nil }}
	}
	return Connector{Tools: []agent.Tool{tool("mcp__tickets__read"), tool("mcp__tickets__write")}, ResourceServers: []string{"tickets"},
		Resources: func(context.Context, string, string, map[string]string) (json.RawMessage, error) {
			return json.RawMessage(`{}`), nil
		}}, nil
}

func toolNamesOf(t *testing.T, s *Set, id string) string {
	t.Helper()
	tools, err := s.Tools(t.Context(), id)
	if err != nil {
		t.Fatal(err)
	}
	var list []string
	for _, tool := range tools {
		list = append(list, tool.Definition().Name)
	}
	sort.Strings(list)
	return strings.Join(list, ",")
}

func TestBotToolSets(t *testing.T) {
	plain := fixedSessions{"bot": {Kind: Bot, BotID: "ada"}, "local": {Kind: Bot, BotID: "cli", Local: true}}
	s := New(Config{Sessions: plain})
	withConnector := New(Config{Sessions: plain, Connectors: ticketConnector{}})

	modelTools := strings.Split(toolNamesOf(t, s, "bot"), ",")
	localTools := strings.Split(toolNamesOf(t, s, "local"), ",")
	connectorTools := strings.Split(toolNamesOf(t, withConnector, "bot"), ",")

	for _, forbidden := range append([]string{"plugin_manager", "web_search", RelayTool, BlockingQuestionTool}, append(GoalTools, append(DelegationTools, ScheduleTools...)...)...) {
		if slices.Contains(modelTools, forbidden) {
			t.Errorf("model Bot tool set unexpectedly includes %q", forbidden)
		}
	}
	for _, required := range []string{"automation", "message_bot", "list_bots", "attach_bot_reply", "route_to_session", "list_sessions", "list_pending_tasks", "godbot_doctor", "godbot_debug"} {
		if !slices.Contains(modelTools, required) {
			t.Errorf("model Bot tool set lacks %q", required)
		}
	}
	if len(localTools) != len(modelTools)+1 || !slices.Contains(localTools, "approve_agent_action") {
		t.Fatalf("local Bot tools (%d) should add only approve_agent_action over model Bot (%d)", len(localTools), len(modelTools))
	}
	if len(connectorTools) != len(modelTools)+5 {
		t.Fatalf("connector Bot tools (%d) should add 2 connector tools + 3 MCP resource tools over model Bot (%d)", len(connectorTools), len(modelTools))
	}
	for _, want := range append([]string{"mcp__tickets__read", "mcp__tickets__write"}, MCPResourceNames()...) {
		if !slices.Contains(connectorTools, want) {
			t.Errorf("connector Bot tool set lacks %q", want)
		}
	}
}

// TestToolSetsBySession: a group's own session relays only; a session outside
// the team takes the built-ins Go runs, with the subagent hook.
func TestToolSetsBySession(t *testing.T) {
	sessions := fixedSessions{"room": {Kind: Relay}, "plain": {Kind: Plain}}
	hook := agent.ToolFunc{Schema: llm.ToolSchema{Name: "subagent", Parameters: json.RawMessage(`{"type":"object"}`)}}
	s := New(Config{Sessions: sessions, Subagent: hook})
	if got := toolNamesOf(t, s, "room"); got != "group_relay" {
		t.Fatalf("a group's own session: %s", got)
	}
	var want []string
	for _, schema := range Catalog().Dsh {
		if !slices.Contains(Unimplemented, schema.Name) && schema.Name != "plugin_manager" && schema.Name != "web_search" {
			want = append(want, schema.Name)
		}
	}
	sort.Strings(want)
	if got := toolNamesOf(t, s, "plain"); got != strings.Join(want, ",") {
		t.Fatalf("a plain session:\n got %s\nwant %s", got, strings.Join(want, ","))
	}
	if !slices.Contains(want, "subagent") || !slices.Contains(want, "ask_user_question") || !slices.Contains(want, "schedule_create") {
		t.Fatal("the plain set lacks hidden-from-Bots tools")
	}
	// Every name Go leaves out is a delegation tool Godbot hides from Bots.
	for _, name := range Unimplemented {
		if !slices.Contains(DelegationTools, name) {
			t.Errorf("%s is unimplemented but not hidden from Bots", name)
		}
	}
}

func TestBuiltinCatalog(t *testing.T) {
	c := Catalog()
	want := []string{"plugin_manager", "working_directory", "bash", "job_output", "job_list", "job_kill", "read", "read_image", "write", "edit",
		"glob", "grep", "skill", "list_agents", "wait_agent", "send_message", "interrupt_agent", "subagent", "subagent_fork", "workflow",
		"todo_write", "get_goal", "create_goal", "update_goal", "web_search", "web_fetch", "present", "ask_user_question",
		"schedule_create", "schedule_list", "schedule_view", "schedule_edit"}
	if got := names(c.Dsh); !slices.Equal(got, want) {
		t.Fatalf("built-in tools %v", got)
	}
	if len(c.Team) != 48 || len(c.Browser) != 13 || len(c.LocalAgent) != 1 || len(c.MCPResources) != 3 {
		t.Fatalf("team %d, browser %d, local %d, mcp %d", len(c.Team), len(c.Browser), len(c.LocalAgent), len(c.MCPResources))
	}
	var save struct {
		Properties           map[string]json.RawMessage
		AdditionalProperties bool
		Required             []string
	}
	if err := json.Unmarshal(mustSchema("save_secret").Parameters, &save); err != nil || save.AdditionalProperties ||
		!slices.Equal(save.Required, []string{"name", "purpose", "source"}) || len(save.Properties) != 4 ||
		save.Properties["receipt"] == nil || save.Properties["value"] != nil || IsReadTool("save_secret", nil) {
		t.Fatal("save_secret must be a write with metadata and an optional receipt only")
	}
	var builtinSubagent, required struct {
		Properties map[string]json.RawMessage `json:"properties"`
		Required   []string                   `json:"required"`
	}
	_ = json.Unmarshal(mustSchema("subagent").Parameters, &builtinSubagent)
	x := agent.New(agent.Config{})
	_ = json.Unmarshal(x.SubagentTool().Definition().Parameters, &required)
	for name := range builtinSubagent.Properties {
		if _, ok := required.Properties[name]; !ok {
			t.Errorf("the subagent hook lacks %q", name)
		}
	}
	if !slices.Equal(builtinSubagent.Required, required.Required) {
		t.Errorf("required %v, catalog %v", required.Required, builtinSubagent.Required)
	}
}
