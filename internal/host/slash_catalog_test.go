package host

import (
	"context"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestSlashCatalogAggregatesSourcesAndHidesPaths(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	root, err := os.OpenRoot(r.home.Dir)
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	svc := team.NewService(team.NewRepository(r.home, root), team.Config{Context: ctx, Writer: r})
	r.SetTeam(svc)

	workDir := t.TempDir()
	skillDir := filepath.Join(workDir, ".agents", "skills", "repo-lint")
	if err := os.MkdirAll(skillDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(skillDir, "SKILL.md"), []byte("---\nname: repo-lint\ndescription: Run repository lint gates\n---\n\nAlways run go vet.\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	bot, err := r.createBot(ctx, botOptions{
		name:    "Builder",
		model:   "local-codex-cli/default",
		workDir: workDir,
	})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(bot["id"])
	sessionID := (teamView{r}).ChatOf(botID)

	// Save two personal Bot skills and disable one of them.
	for _, name := range []string{"pr-checklist", "archived-helper"} {
		_, err := r.saveBotSkill(ctx, agent.ToolCall{
			SessionID: sessionID,
			Arguments: mustJSON(object{
				"name":    name,
				"content": "---\nname: " + name + "\ndescription: Personal skill " + name + "\n---\n\nCheck " + name + ".\n",
			}),
		})
		if err != nil {
			t.Fatal(err)
		}
	}
	if _, err := r.setBotSkill(ctx, object{"botId": botID, "name": "archived-helper", "enabled": false}); err != nil {
		t.Fatal(err)
	}

	// Save and attach a shared team skill.
	if _, err := r.saveCapability(ctx, object{
		"name":        "deploy-guide",
		"kind":        "skill",
		"description": "Shared deployment verification checklist",
		"content":     "Verify staging before production.",
	}, "", true); err != nil {
		t.Fatal(err)
	}
	if _, err := r.attachCapability(ctx, botID, "deploy-guide", true); err != nil {
		t.Fatal(err)
	}

	// Verify hello advertises slash-skills-v1.
	hello := r.teamService.Call(ctx, team.BrowserOwner, team.Request{
		Endpoint: "hello",
		Payload:  mustJSON(object{"api": []int{1}}),
	})
	var helloBody object
	if err := decode(mustJSON(*hello.Value), &helloBody); err != nil || !slices.Contains(strs(helloBody["capabilities"]), "slash-skills-v1") {
		t.Fatalf("expected slash-skills-v1 capability in hello: %+v", helloBody)
	}

	// Non-owner callers are refused.
	denied := r.teamService.Call(ctx, team.RemotePeer, team.Request{
		Endpoint: "slash-catalog",
		Payload:  mustJSON(object{"botId": botID, "sessionId": sessionID}),
	})
	if denied.OK {
		t.Fatalf("expected non-owner slash-catalog request to be refused")
	}

	res := r.teamService.Call(ctx, team.BrowserOwner, team.Request{
		Endpoint: "slash-catalog",
		Payload:  mustJSON(object{"botId": botID, "sessionId": sessionID}),
	})
	if !res.OK || res.Value == nil {
		t.Fatalf("slash-catalog failed: %+v", res)
	}
	rawJSON := string(mustJSON(*res.Value))
	if strings.Contains(rawJSON, workDir) || strings.Contains(rawJSON, r.home.Dir) {
		t.Fatalf("slash-catalog leaked host filesystem path: %s", rawJSON)
	}
	var payload object
	if err := decode(mustJSON(*res.Value), &payload); err != nil {
		t.Fatal(err)
	}
	if str(payload["route"]) != "local-codex-cli" {
		t.Fatalf("unexpected route: %+v", payload)
	}

	got := map[string]object{}
	for _, item := range objects(payload["items"]) {
		got[str(item["id"])] = item
	}
	for _, wantID := range []string{
		"cli-skill:repo-lint",
		"bot-skill:pr-checklist",
		"team-skill:deploy-guide",
		"team-skill:office",
		"cli-command:review",
		"cli-command:compact",
	} {
		if got[wantID] == nil {
			t.Fatalf("missing expected catalog item %q in %v", wantID, got)
		}
	}
	if got["bot-skill:archived-helper"] != nil {
		t.Fatalf("disabled personal skill should not be listed: %+v", got["bot-skill:archived-helper"])
	}
}

func TestResolveSlashSendKeepsVisibleTranscriptCleanAndDefersContextForNativeCommands(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := team.WithRPCCaller(t.Context(), team.BrowserOwner)

	workDir := t.TempDir()
	skillDir := filepath.Join(workDir, ".agents", "skills", "ui-audit")
	if err := os.MkdirAll(skillDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(skillDir, "SKILL.md"), []byte("---\nname: ui-audit\ndescription: Audit UI spacing and tokens\n---\n\nSECRET_SKILL_BODY_FOR_MODEL_ONLY\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	bot, err := r.createBot(ctx, botOptions{
		name:       "Designer",
		model:      "local-antigravity/default",
		memoryMode: "auto",
		workDir:    workDir,
	})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(bot["id"])
	sessionID := (teamView{r}).ChatOf(botID)

	// Let the Bot's greeting finish before adding the skill. Otherwise its
	// background turn can consume the context intended for the test below.
	idleCtx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	if err := r.engine.WaitIdle(idleCtx, sessionID); err != nil {
		t.Fatal(err)
	}

	_, err = r.saveBotSkill(ctx, agent.ToolCall{
		SessionID: sessionID,
		Arguments: mustJSON(object{
			"name":    "brand-tone",
			"content": "---\nname: brand-tone\ndescription: Brand voice guidelines\n---\n\nBOT_SKILL_INTERNAL_INSTRUCTIONS\n",
		}),
	})
	if err != nil {
		t.Fatal(err)
	}

	resolved, err := r.resolveSlashSend(ctx, sessionID, "Check header spacing", object{
		"skills": []any{
			object{"source": "cli-skill", "name": "ui-audit"},
			object{"source": "bot-skill", "name": "brand-tone"},
			object{"source": "team-skill", "name": "office"},
		},
	}, false, false)
	if err != nil {
		t.Fatal(err)
	}
	if len(resolved.blocks) != 2 {
		t.Fatalf("expected skill block + user text block, got %+v", resolved.blocks)
	}
	if resolved.blocks[0].Text != "/ui-audit /brand-tone /office" {
		t.Fatalf("unexpected visible skill chip text: %q", resolved.blocks[0].Text)
	}
	if resolved.blocks[1].Text != "Check header spacing" || resolved.blocks[1].ConversationContext != "" {
		t.Fatalf("unexpected user text block: %+v", resolved.blocks[1])
	}
	modelOnly := resolved.blocks[0].ModelText()
	for _, needle := range []string{"SECRET_SKILL_BODY_FOR_MODEL_ONLY", "BOT_SKILL_INTERNAL_INSTRUCTIONS", `<skill_content name="office">`} {
		if !strings.Contains(modelOnly, needle) {
			t.Fatalf("missing expanded skill content %q in ConversationContext: %s", needle, modelOnly)
		}
	}

	// Native slash command turns skip <system-reminder> injection without consuming it for subsequent turns.
	cmdMsg := turns.Message{
		Role:    llm.RoleUser,
		Content: []llm.Block{llm.Text("/plan")},
		Source: mustJSON(object{
			"kind": "user",
			"principal": object{
				"slashCommand": object{"source": "cli-command", "name": "plan"},
			},
		}),
	}
	if ctxMsgs := r.contexts(ctx, sessionID, []turns.Message{cmdMsg}); len(ctxMsgs) != 0 {
		t.Fatalf("native slash command turn must not prepend runtime contexts: %+v", ctxMsgs)
	}
	normalMsg := turns.Message{
		Role:    llm.RoleUser,
		Content: []llm.Block{llm.Text("Now implement step 1")},
		Source:  mustJSON(object{"kind": "user"}),
	}
	ctxMsgs := r.contexts(ctx, sessionID, []turns.Message{normalMsg})
	if !slices.ContainsFunc(ctxMsgs, func(msg turns.Message) bool {
		return strings.Contains(messageText(msg), "brand-tone")
	}) {
		t.Fatal("deferred Bot skill context must still be emitted on the next normal turn")
	}
}
