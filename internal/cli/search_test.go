package cli

import (
	"context"
	"encoding/json"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestAgentNativeSearchExclusion(t *testing.T) {
	mode := "auto"
	x := NewExecutor(ExecutorConfig{
		SearchMode: func(string) string { return mode }, TeamTool: func(name string) bool { return name == "list_bots" },
		Tools: fixtureTools{agent.ToolFunc{Schema: llm.ToolSchema{Name: "list_bots"}}, agent.ToolFunc{Schema: llm.ToolSchema{Name: "web_search"}}},
	})
	defer x.Close(t.Context(), false)
	check := func(scope string, want bool) {
		t.Helper()
		list := x.teamTools("sid", scope)
		if len(list) == 0 || list[0].Name != "list_bots" || (len(list) == 2) != want {
			t.Fatalf("scope %q: %+v", scope, list)
		}
		if !want {
			result := x.teamCall(t.Context(), "sid", scope, TeamCall{Name: "web_search"})
			if !result.IsError || !strings.Contains(result.Text, "unknown tool") {
				t.Fatalf("hidden search accepted: %+v", result)
			}
		}
	}
	check("", false)
	b := Binding{Route: "local-gemini-cli", searchMode: mode}
	server, err := x.serverForBinding("sid", b)
	if err != nil {
		t.Fatal(err)
	}
	scope := b.teamToolScope()
	check(scope, false)
	native := true
	server.MCP().searchCapability(&native)
	check(scope, false)
	native = false
	server.MCP().searchCapability(&native)
	check(scope, true)
	mode = "off"
	check(scope, false)
	mode = "on"
	b.searchMode = mode
	_, err = x.serverForBinding("sid", b)
	if err != nil {
		t.Fatal(err)
	}
	check(b.teamToolScope(), true)
	check(scope, false)
}

func TestSearchNegotiationOverACP(t *testing.T) {
	file, err := filepath.Abs("testdata/search-acp.mjs")
	must(t, err)
	for _, native := range []string{"false", "true", "unknown", `"false"`} {
		t.Run(native, func(t *testing.T) {
			var calls atomic.Int32
			schema := func(name string) llm.ToolSchema {
				return llm.ToolSchema{Name: name, Description: "Fixture " + name, Parameters: json.RawMessage(`{"type":"object","properties":{}}`)}
			}
			search := agent.ToolFunc{Schema: schema("web_search"), Run: func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
				calls.Add(1)
				return agent.TextResult("results"), nil
			}}
			tools := fixtureTools{agent.ToolFunc{Schema: schema("phone_status")}, agent.ToolFunc{Schema: schema("phone_open")}, search}
			h := newEngineHarnessWith(t, acpRoute, Launch{Command: nodePath(t), Args: []string{file, native}}, tools)
			var setting atomic.Value
			h.x.cfg.SearchMode = func(string) string { return setting.Load().(string) }
			h.x.cfg.PhoneStatus = func(string, []llm.Message) bool { return true }
			h.x.cfg.PhoneScope = func(string) string { return "" }
			var allowed int32
			for i, mode := range []string{"auto", "on", "off", "auto"} {
				setting.Store(mode)
				h.prompt("probe " + mode)
				events := h.waitFor("ACP search probe", func(events []session.Event) bool { return len(endsOf(events)) > i })
				if reason := endsOf(events)[i].Reason; reason.Kind != turns.EndCompleted {
					t.Fatalf("%s: %+v", mode, reason)
				}
				want := "phone_status|denied"
				if mode == "on" || mode == "auto" && native == "false" {
					want = "phone_status,web_search|results"
					allowed++
				}
				mustEqual(t, mode+" MCP tools and call", strings.Join(assistantTexts(events, int64(i+1)), ""), want)
				mustEqual(t, "executions", calls.Load(), allowed)
			}
		})
	}
}

func TestSearchBindingBoundaries(t *testing.T) {
	mode := "auto"
	x := NewExecutor(ExecutorConfig{SearchMode: func(string) string { return mode }})
	defer x.Close(t.Context(), false)
	for _, route := range []string{codexRoute, claudeRoute, acpRoute} {
		b := Binding{Route: route, phoneScope: phoneStatusScope}
		mode = "auto"
		want := ""
		if route == acpRoute {
			want = "auto"
		}
		mustEqual(t, "automatic search", x.searchForBinding("sid", b), want)
		mode = "on"
		mustEqual(t, "status only", x.searchForBinding("sid", b), "on")
		b.phoneScope = "active-grant"
		mustEqual(t, "phone action grant", x.searchForBinding("sid", b), "")
		b.phoneScope = ""
		b.Sandbox = &sandbox.Target{}
		mustEqual(t, "sandbox", x.searchForBinding("sid", b), "")
	}
}
