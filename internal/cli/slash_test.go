package cli

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/llm"
)

func writeTestSkill(t *testing.T, dir, name, desc, extra string) string {
	t.Helper()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(dir, "SKILL.md")
	content := "---\nname: " + name + "\ndescription: " + desc + "\n" + extra + "---\n\nFollow " + name + " instructions.\n"
	if err := os.WriteFile(path, []byte(content), 0o644); err != nil {
		t.Fatal(err)
	}
	return path
}

func TestScanLocalSkillsHierarchySymlinksAndSandboxIsolation(t *testing.T) {
	repoRoot := t.TempDir()
	if err := os.Mkdir(filepath.Join(repoRoot, ".git"), 0o755); err != nil {
		t.Fatal(err)
	}
	subDir := filepath.Join(repoRoot, "packages", "web")
	if err := os.MkdirAll(subDir, 0o755); err != nil {
		t.Fatal(err)
	}
	userHome := t.TempDir()
	sharedStore := t.TempDir()

	// Root .agents/skills via symlink (as npx skills installs).
	realTarget := filepath.Join(sharedStore, "dyt-ashare")
	writeTestSkill(t, realTarget, "dyt-ashare", "China A-shares analysis and market data", "")
	if err := os.MkdirAll(filepath.Join(repoRoot, ".agents", "skills"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(realTarget, filepath.Join(repoRoot, ".agents", "skills", "dyt-ashare")); err != nil {
		t.Fatal(err)
	}

	// Subfolder overrides duplicate skill name from root/home.
	writeTestSkill(t, filepath.Join(subDir, ".agents", "skills", "mg-ui"), "mg-ui", "Subfolder override description", "")
	writeTestSkill(t, filepath.Join(repoRoot, ".agents", "skills", "mg-ui"), "mg-ui", "Root fallback description", "")

	// Home route-specific skill + non-user-invocable skill + oversized skill.
	writeTestSkill(t, filepath.Join(userHome, ".gemini", "skills", "ego-browser"), "ego-browser", "Operate Chromium browser", "")
	writeTestSkill(t, filepath.Join(userHome, ".gemini", "skills", "internal-only"), "internal-only", "Hidden helper", "user-invocable: false\n")
	oversizedDir := filepath.Join(userHome, ".gemini", "skills", "too-big")
	if err := os.MkdirAll(oversizedDir, 0o755); err != nil {
		t.Fatal(err)
	}
	bigBody := "---\nname: too-big\ndescription: huge\n---\n" + strings.Repeat("x", localSkillMaxSize+10)
	if err := os.WriteFile(filepath.Join(oversizedDir, "SKILL.md"), []byte(bigBody), 0o644); err != nil {
		t.Fatal(err)
	}

	items := ScanLocalSkills("local-antigravity", subDir, userHome, false)
	byName := map[string]SlashItem{}
	for _, it := range items {
		byName[it.Name] = it
	}
	if byName["dyt-ashare"].Description != "China A-shares analysis and market data" || byName["dyt-ashare"].SkillPath == "" {
		t.Fatalf("symlinked repo-root skill missing: %+v", byName["dyt-ashare"])
	}
	if byName["mg-ui"].Description != "Subfolder override description" {
		t.Fatalf("expected subfolder skill to override root: %+v", byName["mg-ui"])
	}
	if byName["ego-browser"].Description != "Operate Chromium browser" {
		t.Fatalf("expected route home skill: %+v", byName["ego-browser"])
	}
	if _, exists := byName["internal-only"]; exists {
		t.Fatalf("user-invocable: false skill must not appear in slash picker")
	}
	if _, exists := byName["too-big"]; exists {
		t.Fatalf("oversized SKILL.md must be rejected")
	}

	// Ensure JSON serialization never leaks SkillPath.
	raw, err := json.Marshal(items)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(raw), repoRoot) || strings.Contains(string(raw), sharedStore) {
		t.Fatalf("serialized SlashItem leaked filesystem path: %s", string(raw))
	}

	// Sandbox-bound scan must NOT walk up to repoRoot or read host userHome.
	sandboxItems := ScanLocalSkills("local-sandbox-antigravity-acc1", subDir, userHome, true)
	if len(sandboxItems) != 1 || sandboxItems[0].Name != "mg-ui" {
		t.Fatalf("sandbox scan leaked parent or host home skills: %+v", sandboxItems)
	}
}

func TestCodexSkillInputAndNativeSlashExtraction(t *testing.T) {
	wire := codexInput([]Input{
		TextInput("$dyt-ashare\n\nCheck market limit-ups"),
		{Type: "skill", SkillName: "dyt-ashare", SkillPath: "/workspace/.agents/skills/dyt-ashare/SKILL.md"},
	})
	if len(wire) != 2 || wire[1]["type"] != "skill" || wire[1]["name"] != "dyt-ashare" || wire[1]["path"] != "/workspace/.agents/skills/dyt-ashare/SKILL.md" {
		t.Fatalf("unexpected codexInput wire payload: %+v", wire)
	}

	cmdSource, _ := json.Marshal(map[string]any{
		"kind": "user",
		"principal": map[string]any{
			"slashCommand": map[string]any{"source": "cli-command", "name": "plan"},
		},
	})
	msg := llm.Message{
		Role:    llm.RoleUser,
		Content: []llm.Block{llm.Text("/plan refactor auth module")},
		Source:  cmdSource,
	}
	cmd, args, ok := extractNativeSlash([]llm.Message{msg})
	if !ok || cmd != "plan" || args != "refactor auth module" {
		t.Fatalf("unexpected native slash extraction: ok=%v cmd=%q args=%q", ok, cmd, args)
	}

	skillSource, _ := json.Marshal(map[string]any{
		"kind": "user",
		"principal": map[string]any{
			"slashSkills": []map[string]any{{"source": "cli-skill", "name": "dyt-ashare"}},
		},
	})
	skillMsg := llm.Message{
		Role:    llm.RoleUser,
		Content: []llm.Block{{Type: llm.BlockText, Text: "/dyt-ashare", ConversationContext: "$dyt-ashare"}},
		Source:  skillSource,
	}
	blocks := codexSkillBlocks([]llm.Message{skillMsg}, "s1", "local-codex-cli", "/tmp", func(_, _, _, name string) string {
		if name == "dyt-ashare" {
			return "/tmp/.agents/skills/dyt-ashare/SKILL.md"
		}
		return ""
	})
	if len(blocks) != 1 || blocks[0].Type != "skill" || blocks[0].SkillName != "dyt-ashare" || blocks[0].SkillPath != "/tmp/.agents/skills/dyt-ashare/SKILL.md" {
		t.Fatalf("unexpected codex skill blocks: %+v", blocks)
	}
}

func TestACPCommandsPreserveDescriptionAndHint(t *testing.T) {
	e := &Engine{Def: Definition{ID: "antigravity", Name: "Antigravity", Kind: KindACP}}
	a := newACPProto(e, t.TempDir())
	raw := []byte(`{"sessionId":"s-acp","update":{"sessionUpdate":"available_commands_update","availableCommands":[{"name":"plan","description":"Create a step-by-step plan","input":{"hint":"Describe task to plan"}},{"name":"exit","description":"Quit TUI"},{"name":"schedule","description":"Local timer"}]}}`)
	a.onNotice("session/update", raw)

	a.mu.Lock()
	cmds := a.commands["s-acp"]
	a.mu.Unlock()
	if len(cmds) != 3 || cmds[0].Description != "Create a step-by-step plan" || cmds[0].InputHint != "Describe task to plan" {
		t.Fatalf("ACP command metadata lost: %+v", cmds)
	}

	filtered := acpSlashItems(antigravityRoute, cmds)
	if len(filtered) != 1 || filtered[0].Name != "plan" || filtered[0].InputHint != "Describe task to plan" {
		t.Fatalf("expected TUI/scheduler commands filtered out, got %+v", filtered)
	}
}
