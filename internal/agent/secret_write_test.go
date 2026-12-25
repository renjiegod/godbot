package agent

import (
	"encoding/json"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestSaveSecretArgumentVisibility(t *testing.T) {
	const invalid = "synthetic-literal-not-allowed"
	receipt := strings.Repeat("f", 64)
	for _, raw := range []string{
		`{"name":"APP_TOKEN","purpose":"fixture","source":"stdin","receipt":"` + receipt + `"}`,
		`{"name":"APP_TOKEN","purpose":"fixture","source":"generate","value":"` + invalid + `"}`,
		`{"value":"` + invalid + `"`,
	} {
		a := newAssembly()
		block := llm.ToolCall("call", "save_secret", raw)
		for i, c := range []llm.Chunk{
			{Type: llm.ChunkBlockStart, BlockType: llm.BlockToolCall},
			{Type: llm.ChunkToolCallDelta, ID: block.ID, Name: block.Name, ArgumentsDelta: raw[:5]},
			{Type: llm.ChunkToolCallDelta, ID: block.ID, ArgumentsDelta: raw[5:]},
			{Type: llm.ChunkBlockEnd, Block: &block},
			{Type: llm.ChunkFinish, ReplayState: json.RawMessage(`{"provider":"` + invalid + `"}`)},
		} {
			frame := a.push(c, int64(i))
			wire := string(wireChunk(frame))
			if strings.Contains(wire, invalid) || strings.Contains(wire, receipt) {
				t.Fatal("sensitive argument reached live output")
			}
			if strings.Contains(string(mustJSON(a.stream())), invalid) {
				t.Fatal("interrupted stream retained raw arguments")
			}
		}
		content := a.content()
		public := loggedContent(content)
		if len(content) != 1 || content[0].Arguments != raw {
			t.Fatal("dispatch lost original arguments")
		}
		export := string(mustJSON([]any{a.stream(), public, a.replay, loggedCall(content[0])}))
		if strings.Contains(export, invalid) || strings.Contains(export, receipt) {
			t.Fatal("sensitive argument reached history")
		}
		if strings.Contains(raw, invalid) != (public[0].Arguments == "{}") {
			t.Fatal("only valid metadata should reach history")
		}
	}
}
