package cli

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
)

// The loopback team server lists a connector tool (mcp__<server>__<tool>) with
// the schema the host expanded for the CLI as it is: flattening would drop a
// property that happens to be named like a keyword. Team tools stay flattened.
func TestTeamServerKeepsConnectorSchemas(t *testing.T) {
	connector := json.RawMessage(`{"type":"object","properties":{"const":{"type":"string"},"mode":{"anyOf":[{"type":"integer","maximum":9007199254740993},{"type":"null"}]}},"required":["const"]}`)
	team := json.RawMessage(`{"type":"object","properties":{"to":{"anyOf":[{"type":"string"},{"type":"null"}]}}}`)
	server, err := StartTeamServer(func() []llm.ToolSchema {
		return []llm.ToolSchema{{Name: "mcp__tickets__read", Parameters: connector}, {Name: "message_bot", Parameters: team}}
	}, func(context.Context, TeamCall) TeamResult { return TeamResult{} })
	if err != nil {
		t.Fatal(err)
	}
	defer server.Close()
	req, _ := http.NewRequest(http.MethodPost, server.URL, bytes.NewReader([]byte(`{"jsonrpc":"2.0","id":1,"method":"tools/list"}`)))
	req.Header.Set("Authorization", "Bearer "+server.Token)
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	var answer struct {
		Result struct {
			Tools []struct {
				Name        string          `json:"name"`
				InputSchema json.RawMessage `json:"inputSchema"`
			} `json:"tools"`
		} `json:"result"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&answer); err != nil || len(answer.Result.Tools) != 2 {
		t.Fatalf("%+v %v", answer, err)
	}
	var kept, flat map[string]any
	_ = json.Unmarshal(answer.Result.Tools[0].InputSchema, &kept)
	_ = json.Unmarshal(answer.Result.Tools[1].InputSchema, &flat)
	if _, ok := kept["properties"].(map[string]any)["const"]; !ok {
		t.Fatalf("the connector schema lost a property: %s", answer.Result.Tools[0].InputSchema)
	}
	if raw := answer.Result.Tools[0].InputSchema; !bytes.Contains(raw, []byte(`"anyOf"`)) || !bytes.Contains(raw, []byte("9007199254740993")) {
		t.Fatalf("the connector schema lost a branch or rounded a limit: %s", raw)
	}
	if to := flat["properties"].(map[string]any)["to"].(map[string]any); to["type"] != "string" || to["anyOf"] != nil {
		t.Fatalf("a team tool was not flattened: %s", answer.Result.Tools[1].InputSchema)
	}
}

func TestConnectorImagesOnlyReachTheCallingCLI(t *testing.T) {
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	const frame = "transient JPEG data"
	const name = "mcp__camera__observe"
	server, err := StartTeamServer(nil, func(ctx context.Context, call TeamCall) TeamResult {
		lt := newLiveTurn("chat", "native", 1)
		x := &Executor{turns: map[string]*liveTurn{"chat": lt}}
		tc := &teamCall{TeamCall: call, ctx: ctx, reply: make(chan TeamResult, 1)}
		lt.pending[call.ID] = pendingCall{call: tc}
		valid := true
		image := &agent.ToolImage{Image: llm.Image{Data: []byte(frame), MediaType: "image/jpeg"}, Allowed: func() bool { return valid }}
		r := agent.TextResult("receipt")
		r.IsError = string(call.Arguments) == `{"fail":true}`
		r.ConnectorImages = &agent.ConnectorImages{Images: []*agent.ToolImage{image}, Tools: []string{name}}
		x.answer("chat", map[string]agent.ToolResult{call.ID: r})
		clear(image.Data)
		// Revoke between executor settlement and the SSE write.
		valid = string(call.Arguments) != `{"revoke":true}`
		return <-tc.reply
	})
	if err != nil {
		t.Fatal(err)
	}
	defer server.Close()
	for _, test := range []struct {
		name, args string
		want       bool
	}{
		{name, `{}`, true}, {name, `{"fail":true}`, false}, {name, `{"revoke":true}`, false}, {"message_bot", `{}`, false},
	} {
		body := `{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"` + test.name + `","arguments":` + test.args + `}}`
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, server.URL, strings.NewReader(body))
		if err != nil {
			t.Fatal(err)
		}
		req.Header.Set("Authorization", "Bearer "+server.Token)
		resp, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		data, err := io.ReadAll(resp.Body)
		resp.Body.Close()
		wire := string(data)
		if err != nil || !strings.Contains(wire, "receipt") ||
			strings.Contains(wire, base64.StdEncoding.EncodeToString([]byte(frame))) != test.want ||
			strings.Contains(wire, `"mimeType":"image/jpeg"`) != test.want {
			t.Errorf("%s %s: unexpected MCP response %s (%v)", test.name, test.args, wire, err)
		}
	}
}

func TestConnectorReceiptNotImportedFromNativeHistory(t *testing.T) {
	// Godbot's own receipt is authoritative. A separately configured native
	// server with the same tool must still appear in the native timeline.
	file, err := os.CreateTemp(t.TempDir(), "claude-*.jsonl")
	if err != nil {
		t.Fatal(err)
	}
	defer file.Close()
	_, err = file.WriteString(`{"type":"user","message":{"content":"Observe"}}
{"type":"assistant","message":{"content":[{"type":"tool_use","id":"a","name":"mcp__godbot__mcp__camera__observe"},{"type":"tool_use","id":"b","name":"mcp__camera__observe"}]}}
{"type":"user","message":{"content":[{"type":"tool_result","tool_use_id":"a","content":[{"type":"image","source":{"data":"sensitive pixels"}}]},{"type":"tool_result","tool_use_id":"b","content":"native receipt"}]}}
`)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = file.Seek(0, 0); err != nil {
		t.Fatal(err)
	}
	turns, err := parseClaudeTranscript(file, 1<<20, "", "")
	raw, _ := json.Marshal(turns)
	if err != nil || !bytes.Contains(raw, []byte("native receipt")) || bytes.Contains(raw, []byte("sensitive pixels")) || bytes.Contains(raw, []byte("mcp__godbot__")) {
		t.Fatalf("unexpected transcript %s: %v", raw, err)
	}
}
