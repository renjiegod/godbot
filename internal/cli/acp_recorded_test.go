package cli

import (
	"context"
	"strings"
	"testing"
)

// The scrubbed Antigravity transcript uses real config, tool, permission and
// usage frames. Exercise the same child-process reader and events as a live CLI.
func TestACPRecordedAntigravityTurn(t *testing.T) {
	s, r := open(t, "local-antigravity", fakeLaunch(t, "replay-antigravity-acp.mjs"), OpenOptions{})
	mustEqual(t, "native ID", s.NativeID(), "agy-session-1")
	start(t, s, "recorded", "replay one prompt")
	for _, want := range []string{"Run mcp_dsbot_ping_team", "Run `pwd`"} {
		event := r.wait(t, "permission for "+want, func(e Event) bool {
			return e.TurnID == "recorded" && e.Type == EventRequest && e.Request.Action == want
		})
		must(t, s.Respond(context.Background(), event.Request.ID, Answer{Decision: "allow"}))
	}
	done := r.wait(t, "the end of the recorded prompt", is(EventDone, "recorded"))
	mustEqual(t, "status", done.Status, "completed")
	if done.Usage == nil || done.Usage.InputTokens != 17436 || done.Usage.OutputTokens != 137 ||
		done.Usage.CacheReadTokens == nil || *done.Usage.CacheReadTokens != 8112 {
		t.Fatalf("usage %+v", done.Usage)
	}
	var completed []string
	for _, e := range r.all(is(EventTool, "recorded")) {
		if e.Tool.Status == "completed" {
			completed = append(completed, e.Tool.Name)
		}
	}
	mustEqual(t, "completed tools", strings.Join(completed, ", "), "mcp_dsbot_ping_team, run_command")
	if text := turnText(r, "recorded"); !strings.Contains(text, "pong:rec1") || !strings.Contains(text, "/tmp/agy-sample-work") {
		t.Fatalf("recorded answer: %q", text)
	}
}
