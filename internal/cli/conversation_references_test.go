package cli

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func TestConversationReferenceNativeInput(t *testing.T) {
	snapshot := "review this\n" + strings.Repeat("文", 3200) + "\nlast line"
	block := llm.Block{Type: llm.BlockText, Text: "review this\n↳ Planner · project", ConversationContext: snapshot}
	input := []llm.Message{{Role: llm.RoleUser, Content: []llm.Block{block}}}
	for scenario, blocks := range map[string][]Input{
		"replay": renderReplay(t.Context(), input, "", nil),
		"delta":  renderDelta(t.Context(), input, nil),
		"steer":  blocksOfMessage(t.Context(), input[0], -1, nil),
	} {
		if len(blocks) != 1 || !strings.Contains(blocks[0].Text, snapshot) || strings.Contains(blocks[0].Text, "↳") {
			t.Fatalf("%s did not deliver the selected snapshot", scenario)
		}
	}
}
