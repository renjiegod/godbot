package cli

import (
	"context"
	"encoding/base64"
	"io"
	"net/http"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/sandbox"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestDesktopImagesReachOnlyTheScopedCLITurn(t *testing.T) {
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	var route string
	var allowed atomic.Bool
	allowed.Store(true)
	x := NewExecutor(ExecutorConfig{Loop: agent.New(agent.Config{
		DesktopTools: func(_ *turns.Step, externalRoute string) []agent.Tool {
			route = externalRoute
			return []agent.Tool{agent.ToolFunc{Schema: llm.ToolSchema{Name: agent.DesktopWindowToolName}, Run: func(context.Context, agent.ToolCall) (agent.ToolResult, error) {
				result := agent.TextResult("desktop receipt")
				result.DesktopImage = &agent.ToolImage{Image: llm.Image{MediaType: "image/png", Data: []byte("frame")}, Allowed: allowed.Load}
				return result, nil
			}}}
		},
	})})
	defer x.Close(context.Background(), false)
	step := &turns.Step{SessionID: "chat", Turn: 1, Number: 1}
	binding := Binding{Route: "local-codex-cli"}
	if tools := x.desktopToolsForStep(step, Binding{Route: binding.Route, Sandbox: &sandbox.Target{}}); len(tools) != 0 {
		t.Fatal("sandbox received a host desktop tool")
	}
	tools := x.desktopToolsForStep(step, binding)
	if len(tools) != 1 || route != binding.Route {
		t.Fatalf("local backend was not admitted: %d tools, route %q", len(tools), route)
	}
	binding.desktopTools = []llm.ToolSchema{tools[0].Definition()}
	ordinary, err := x.server(step.SessionID)
	if err != nil {
		t.Fatal(err)
	}
	desktop, err := x.serverForBinding(step.SessionID, binding)
	if err != nil {
		t.Fatal(err)
	}
	lt := newLiveTurn(step.SessionID, "native", step.Turn)
	lt.toolScope, lt.desktopTools = binding.teamToolScope(), binding.desktopTools
	x.turns[step.SessionID] = lt

	post := func(server *TeamServer, payload string) (string, error) {
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, server.URL, strings.NewReader(payload))
		if err != nil {
			return "", err
		}
		req.Header.Set("Authorization", "Bearer "+server.Token)
		res, err := http.DefaultClient.Do(req)
		if err != nil {
			return "", err
		}
		defer res.Body.Close()
		data, err := io.ReadAll(res.Body)
		return string(data), err
	}
	const list = `{"jsonrpc":"2.0","id":1,"method":"tools/list"}`
	call := `{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"` + agent.DesktopWindowToolName + `"}}`
	if body, err := post(ordinary, list); err != nil || strings.Contains(body, agent.DesktopWindowToolName) {
		t.Fatalf("ordinary MCP exposed the desktop schema: %v %s", err, body)
	}
	if body, err := post(ordinary, call); err != nil || !strings.Contains(body, "unknown tool") {
		t.Fatalf("ordinary MCP accepted desktop request: %v %s", err, body)
	}
	if body, err := post(desktop, list); err != nil || !strings.Contains(body, agent.DesktopWindowToolName) {
		t.Fatalf("desktop schema was unavailable: %v %s", err, body)
	}

	callDesktop := func() string {
		t.Helper()
		type response struct {
			body string
			err  error
		}
		done := make(chan response, 1)
		go func() {
			body, err := post(desktop, call)
			done <- response{body, err}
		}()
		item, ok := lt.next(ctx)
		if !ok || item.call == nil {
			t.Fatal("desktop request did not enter the admitted turn")
		}
		lt.mu.Lock()
		lt.pending[item.call.ID] = pendingCall{call: item.call}
		lt.mu.Unlock()
		result, err := tools[0].Execute(ctx, agent.ToolCall{SessionID: step.SessionID, Turn: step.Turn, Step: step.Number,
			CallID: item.call.ID, Name: item.call.Name, Arguments: item.call.Arguments})
		if err != nil || result.DesktopImage == nil {
			t.Fatalf("desktop test tool failed: %v", err)
		}
		x.answer(step.SessionID, map[string]agent.ToolResult{item.call.ID: result})
		res := <-done
		if res.err != nil || !strings.Contains(res.body, "desktop receipt") {
			t.Fatalf("desktop receipt failed: %v %s", res.err, res.body)
		}
		return res.body
	}
	if got := callDesktop(); !strings.Contains(got, `"type":"image"`) || !strings.Contains(got, base64.StdEncoding.EncodeToString([]byte("frame"))) {
		t.Fatal("approved frame did not reach the native CLI's MCP result")
	}
	allowed.Store(false)
	if got := callDesktop(); strings.Contains(got, `"type":"image"`) || strings.Contains(got, base64.StdEncoding.EncodeToString([]byte("frame"))) {
		t.Fatal("revoked frame reached a native CLI")
	}
	rebound := binding
	rebound.Cwd = "/rebound"
	next, err := x.serverForBinding(step.SessionID, rebound)
	if err != nil || next == desktop {
		t.Fatalf("desktop endpoint did not rotate after rebinding: %v", err)
	}
	if _, err := post(desktop, list); err == nil {
		t.Fatal("native CLI's old desktop endpoint stayed open after rebinding")
	}
}

func TestSecretCommandOnlyOnDirectLocalCLI(t *testing.T) {
	x := NewExecutor(ExecutorConfig{Loop: agent.New(agent.Config{}), SecretCommand: func(string) agent.Tool { return agent.ToolFunc{Schema: llm.ToolSchema{Name: "run_with_secret"}} }})
	defer x.Close(context.Background(), false)
	step := &turns.Step{SessionID: "fixture", Turn: 1, Number: 1}
	const route = "local-codex-cli"
	for _, binding := range []Binding{{Route: route, Sandbox: &sandbox.Target{}}, {Route: route, Account: &Account{}}, {Route: "provider"}} {
		if len(x.desktopToolsForStep(step, binding)) != 0 {
			t.Fatal("host command offered outside the direct local CLI")
		}
	}
	tools := x.desktopToolsForStep(step, Binding{Route: route})
	if len(tools) != 1 {
		t.Fatal("missing scoped command")
	}
	if _, err := tools[0].Execute(t.Context(), agent.ToolCall{Name: "run_with_secret", SessionID: "fixture", Turn: 1}); err == nil {
		t.Fatal("command ran outside a live CLI request")
	}
}
