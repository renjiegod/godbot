package cli

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

func agyLaunch(t *testing.T, version string, args ...string) Launch {
	return fakeLaunch(t, "fake-acp.mjs", append([]string{"--agy-modes", "--agy-version=" + version}, args...)...)
}

func TestAntigravitySteerBoundaries(t *testing.T) {
	for _, which := range []string{"first", "last", "limit"} {
		t.Run(which, func(t *testing.T) {
			s, r := open(t, antigravityRoute, agyLaunch(t, "1.5.30"), OpenOptions{})
			if !s.Capabilities().Steer || s.canSteerTurn("t") {
				t.Fatal("wrong steer availability before dispatch")
			}
			start(t, s, "t", "hang")
			if !s.canSteerTurn("t") {
				t.Fatal("no active steer")
			}
			must(t, s.Steer(t.Context(), "t", []Input{TextInput("agy-steer-" + which)}))
			done := r.wait(t, "terminal", is(EventDone, "t"))
			status := "completed"
			if which == "limit" {
				status = "max-tokens"
			}
			mustEqual(t, "terminal status", done.Status, status)
			mustEqual(t, "joined text", turnText(r, "t"), "joined reply")
			usage := r.all(is(EventUsage, "t"))
			if len(usage) != 1 || done.Usage == nil || usage[0].Usage.InputTokens+done.Usage.InputTokens != 44 || usage[0].Usage.OutputTokens+done.Usage.OutputTokens != 10 {
				t.Fatalf("usage = %+v, %+v", usage, done)
			}
			if len(r.all(is(EventDone, "t"))) != 1 || s.canSteerTurn("t") {
				t.Fatal("duplicate completion or stale steer")
			}
		})
	}
	for _, version := range []string{"1.4.99", "1.5.0-beta", "unknown"} {
		s, _ := open(t, antigravityRoute, agyLaunch(t, version), OpenOptions{})
		if s.Capabilities().Steer {
			t.Fatal("invalid steer", version)
		}
	}
}

func TestAntigravitySystemAppend(t *testing.T) {
	log := filepath.Join(t.TempDir(), "meta")
	prompt := log + ".prompts"
	l := agyLaunch(t, "1.5.30", "--agy-trace="+log, "--prompt-log="+prompt)
	h := newRunner(t, map[string]Launch{antigravityRoute: l}, nil)
	turn := Turn{SessionID: "s", TurnID: "t", Cwd: t.TempDir(), Route: antigravityRoute, Instructions: "SYSTEM-ONE", Messages: []llm.Message{msg("m", llm.RoleUser, "hello")}, MCP: &MCP{URL: "http://127.0.0.1:1/mcp", Token: "fixture"}}
	mustEqual(t, "first", h.run(turn).Status, "completed")
	turn.TurnID = "u"
	turn.Instructions = "SYSTEM-TWO"
	turn.Messages = append(turn.Messages, msg("next", llm.RoleUser, "later"))
	mustEqual(t, "second", h.run(turn).Status, "completed")
	body, err := os.ReadFile(log)
	must(t, err)
	if !strings.Contains(string(body), "SYSTEM-ONE") || !strings.Contains(string(body), "eagerMcpServers") || strings.Count(string(body), "systemPrompt") != 1 {
		t.Fatal(string(body))
	}
	data, err := os.ReadFile(prompt)
	must(t, err)
	if strings.Contains(string(data), "SYSTEM-ONE") || strings.Count(string(data), "SYSTEM-TWO") != 1 {
		t.Fatal(string(data))
	}
}

func TestAntigravityChildTools(t *testing.T) {
	s, r := open(t, antigravityRoute, agyLaunch(t, "1.5.30"), OpenOptions{})
	start(t, s, "t", "agy-swarm")
	r.wait(t, "done", is(EventDone, "t"))
	tools := r.all(is(EventTool, "t"))
	if len(tools) != 6 || tools[1].Tool.Agent == nil || tools[1].Tool.Agent.Model != "test-model" || tools[1].Tool.Agent.Action != "spawnAgent" || tools[4].Tool.Agent.Agents[0].Path != "reviewer" || !strings.Contains(string(tools[4].Tool.Content), "child-only") || tools[5].Tool.Agent.Agents[0].Status != "shutdown" {
		t.Fatal(jsonOf(tools))
	}
	mustEqual(t, "parent text", turnText(r, "t"), "parent-only")
}

func TestAntigravityNativeAttachments(t *testing.T) {
	s, r := open(t, antigravityRoute, agyLaunch(t, "1.5.30"), OpenOptions{})
	runner := &Runner{cfg: RunnerConfig{ReadFile: func(ref session.FileRef) ([]byte, error) { return []byte("%PDF-1"), nil }}}
	resolve := runner.attachmentResolver(s, false)
	file := func(name string, n int64) Input {
		raw, _ := json.Marshal(session.FileRef{AttachmentID: "sha256:" + strings.Repeat("a", 64), Bytes: n, Name: name})
		return resolve(t.Context(), llm.Block{Type: llm.BlockFile, Attachment: raw})
	}
	for _, ref := range []Input{file("../secret.md", 6), file("test.bin", 6), file("over.pdf", nativeFileBudget+1), file("bad.txt", 5)} {
		if ref.Type != "text" {
			t.Fatalf("invalid file embedded: %+v", ref)
		}
	}
	input := []Input{TextInput("agy-media"), file("test.wav", 6), file("summary.pdf", 6), file("guide.md", 6)}
	must(t, s.Start(t.Context(), "t", input, ""))
	r.wait(t, "done", is(EventDone, "t"))
	mustEqual(t, "ACP content", turnText(r, "t"), "text:/audio:audio/wav/resource:application/pdf/resource:text/markdown")
}

func TestRunnerAntigravityActiveFollowup(t *testing.T) {
	h := newRunner(t, map[string]Launch{antigravityRoute: agyLaunch(t, "1.5.30")}, nil)
	turn := Turn{Route: antigravityRoute, SessionID: "s", TurnID: "t", Cwd: t.TempDir(), Messages: []llm.Message{msg("m", llm.RoleUser, "hang")}}
	must(t, h.Start(t.Context(), turn))
	if !h.canSteerTurn("s", "t") {
		t.Fatal("running agy not steerable")
	}
	must(t, h.Steer(t.Context(), "s", []Input{TextInput("agy-steer-first")}))
	rec := h.recorder("s")
	mustEqual(t, "end", rec.wait(t, "joined prompt", is(EventDone, "t")).Status, "completed")
	mustEqual(t, "text", turnText(rec, "t"), "joined reply")
	if h.canSteerTurn("s", "t") {
		t.Fatal("turn already ended")
	}
}
