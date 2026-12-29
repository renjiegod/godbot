package host

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/workgc"
)

func runHostGit(t *testing.T, dir string, args ...string) string {
	t.Helper()
	cmd := exec.Command("git", args...)
	cmd.Dir = dir
	cmd.Env = append(os.Environ(),
		"GIT_AUTHOR_NAME=Test",
		"GIT_AUTHOR_EMAIL=test@example.com",
		"GIT_COMMITTER_NAME=Test",
		"GIT_COMMITTER_EMAIL=test@example.com",
	)
	out, err := cmd.CombinedOutput()
	if err != nil {
		t.Fatalf("git %v in %s failed: %v\n%s", args, dir, err, string(out))
	}
	return strings.TrimSpace(string(out))
}

func TestWorkItemPathsEnvRegistrationAndHostWorkGC(t *testing.T) {
	ctx := t.Context()
	model := fakemessages.Start(t)
	home, err := store.OpenHome(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer home.Close()
	if err := home.Write(ctx, func(tx *store.WriteTx) error {
		return tx.PutModelConfig("llm-deepseek", mustJSON(object{"id": "llm-deepseek", "config": object{"baseURL": model.URL}}))
	}); err != nil {
		t.Fatal(err)
	}

	ws := t.TempDir()
	// Create a primary sub-repository inside the non-git multi-repo parent workspace.
	bareOrigin := filepath.Join(t.TempDir(), "subrepo-origin.git")
	if err := os.MkdirAll(bareOrigin, 0o755); err != nil {
		t.Fatal(err)
	}
	runHostGit(t, bareOrigin, "init", "--bare", "-b", "main")
	subRepo := filepath.Join(ws, "tgic-ai-scheduler")
	if err := os.MkdirAll(subRepo, 0o755); err != nil {
		t.Fatal(err)
	}
	runHostGit(t, subRepo, "init", "-b", "main")
	if err := os.WriteFile(filepath.Join(subRepo, "main.go"), []byte("package main\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	runHostGit(t, subRepo, "add", "main.go")
	runHostGit(t, subRepo, "commit", "-m", "init")
	runHostGit(t, subRepo, "remote", "add", "origin", bareOrigin)
	runHostGit(t, subRepo, "push", "-u", "origin", "main")

	r, err := Open(ctx, Config{
		Home:    home,
		WorkDir: ws,
		Keys: VaultKeys{Home: home, Env: func(name string) (string, bool) {
			return "fixture-key", name == "DEEPSEEK_API_KEY"
		}},
	})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	service := team.NewService(team.NewRepository(home, nil), team.Config{Writer: r})
	r.SetTeam(service)

	bot, err := r.createBot(ctx, botOptions{name: "Worker", model: "deepseek-official/deepseek-flash", permission: "danger-full-access", workDir: ws})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(bot["id"])
	part := teamView{r}.ChatOf(botID)
	rpc := func(caller team.Caller, name string, args object) team.Reply {
		return service.Call(ctx, caller, team.Request{Endpoint: name, Payload: mustJSON(args)})
	}

	// Non-owner cannot invoke work-gc.
	if denied := rpc(team.RemotePeer, "work-gc", object{}); denied.OK {
		t.Fatal("expected RemotePeer work-gc to be refused")
	}

	// Run a turn that calls work_open, verifies workRoot/scratchDir (on-demand, not pre-created),
	// checks bash subprocess GODBOT_WORK_ITEM_ID / GODBOT_WORK_ITEM_DIR env vars,
	// registers an external worktree path via work_progress, and calls work_submit (moving card to review).
	var openedID, expectedRoot, expectedScratch string
	extWt := filepath.Join(ws, ".worktrees", "ext-wt")
	runHostGit(t, subRepo, "worktree", "add", "-b", "ext-branch", extWt, "main")

	requests := make(chan fakemessages.Call)
	responses := make(chan any, 1)
	turnCtx, stop := context.WithTimeout(ctx, 10*time.Second)
	defer stop()
	model.Respond(func(callCtx context.Context, call fakemessages.Call) any {
		if call.Session() != part || !strings.Contains(string(call.Body), "Implement isolated worktree feature") {
			return "Ready."
		}
		select {
		case requests <- call:
		case <-callCtx.Done():
			return "Stopped."
		}
		select {
		case res := <-responses:
			return res
		case <-callCtx.Done():
			return "Stopped."
		}
	})

	if sent := rpc(team.BrowserOwner, "send", object{"sessionId": part, "text": "Implement isolated worktree feature"}); !sent.OK {
		t.Fatalf("send: %+v", sent.Error)
	}
	nextReq := func() fakemessages.Call {
		t.Helper()
		select {
		case req := <-requests:
			return req
		case <-turnCtx.Done():
			t.Fatalf("timed out waiting for model call: %v", turnCtx.Err())
			return fakemessages.Call{}
		}
	}
	extractToolResult := func(req fakemessages.Call, callID string) (string, bool) {
		t.Helper()
		var results []struct {
			ID      string `json:"tool_use_id"`
			IsError bool   `json:"is_error"`
			Content []struct{ Text string }
		}
		if err := json.Unmarshal([]byte(req.LastUserInput()), &results); err != nil {
			t.Fatalf("decode tool result: %v (%s)", err, req.LastUserInput())
		}
		for _, res := range results {
			if res.ID == callID {
				text := ""
				if len(res.Content) > 0 {
					text = res.Content[0].Text
				}
				return text, res.IsError
			}
		}
		t.Fatalf("missing tool result %s in %s", callID, req.LastUserInput())
		return "", true
	}
	callTool := func(callID, name string, args object) object {
		t.Helper()
		responses <- []map[string]any{fakemessages.ToolUse(callID, name, args)}
		req := nextReq()
		text, isErr := extractToolResult(req, callID)
		if isErr {
			t.Fatalf("%s failed: %s", name, text)
		}
		var parsed object
		if err := json.Unmarshal([]byte(text), &parsed); err != nil {
			return object{"raw": text}
		}
		return parsed
	}

	nextReq()
	opened := callTool("t1", "work_open", object{"title": "Scheduler isolation", "criteria": "Clean worktree lifecycle"})
	openedID = str(opened["workItemId"])
	if openedID == "" {
		t.Fatalf("missing workItemId: %v", opened)
	}
	expectedRoot, expectedScratch = workgc.Paths(ws, openedID)
	if str(opened["workRoot"]) != expectedRoot || str(opened["scratchDir"]) != expectedScratch {
		t.Fatalf("work_open paths = (%q, %q), want (%q, %q)", opened["workRoot"], opened["scratchDir"], expectedRoot, expectedScratch)
	}
	// Verify on-demand behavior: workRoot was NOT eagerly created as an empty directory!
	if _, err := os.Stat(expectedRoot); !os.IsNotExist(err) {
		t.Fatalf("expected workRoot not to be pre-created before use, stat err=%v", err)
	}

	// Verify work_context also returns workRoot and scratchDir.
	ctxRes := callTool("t2", "work_context", object{})
	if str(ctxRes["workRoot"]) != expectedRoot || str(ctxRes["scratchDir"]) != expectedScratch {
		t.Fatalf("work_context paths = (%q, %q)", ctxRes["workRoot"], ctxRes["scratchDir"])
	}

	// Verify bash subprocess receives GODBOT_WORK_ITEM_ID and GODBOT_WORK_ITEM_DIR!
	bashOut := callTool("t3", "bash", object{"description": "check env", "command": `printf '%s|%s' "$GODBOT_WORK_ITEM_ID" "$GODBOT_WORK_ITEM_DIR"`})
	wantEnv := fmt.Sprintf("%s|%s", openedID, expectedRoot)
	if !strings.Contains(fmt.Sprint(bashOut), wantEnv) {
		t.Fatalf("bash output %v did not contain %q", bashOut, wantEnv)
	}

	// Create a clean linked git worktree inside workRoot + a scratch script.
	managedWt := filepath.Join(expectedRoot, "tgic-ai-scheduler")
	runHostGit(t, subRepo, "worktree", "add", "-b", "managed-branch", managedWt, "main")
	if err := os.MkdirAll(expectedScratch, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(expectedScratch, "check.sh"), []byte("echo ok\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	// Register external worktree via work_progress, and verify registering primary repo is refused!
	responses <- []map[string]any{fakemessages.ToolUse("t4_bad", "work_progress", object{"text": "bad path", "worktree_paths": []any{subRepo}})}
	badReq := nextReq()
	if _, isErr := extractToolResult(badReq, "t4_bad"); !isErr {
		t.Fatal("expected registering primary sub-repository to be rejected")
	}

	prog := callTool("t4", "work_progress", object{"text": "registered external wt", "worktree_paths": []any{extWt}})
	if len(strs(prog["worktreePaths"])) != 1 {
		t.Fatalf("expected worktreePaths in work_progress receipt, got %v", prog)
	}

	// Submit for review with owner_review_reason so the card stays in `review` for owner approval.
	callTool("t5", "work_submit", object{
		"requirements_revision": opened["requirementsRevision"],
		"summary":               "Verified clean worktree and tests.",
		"owner_review_reason":   "Verify pending review protection before owner approval.",
	})
	responses <- "Completed implementation."

	// Wait for turn to settle and card to reach `review` state.
	for r.engine.Running(part) {
		select {
		case <-turnCtx.Done():
			t.Fatal("turn did not finish")
		case <-time.After(10 * time.Millisecond):
		}
	}
	r.board.flush()
	r.board.mu.Lock()
	r.board.sync()
	r.board.mu.Unlock()

	var rawMeta, rawSummary string
	if err := home.Main.QueryRowContext(ctx, "SELECT meta, summary FROM board_cards WHERE number=?", cardNumber(openedID)).Scan(&rawMeta, &rawSummary); err != nil {
		t.Fatal(err)
	}
	var cardMeta, cardSummary object
	if err := json.Unmarshal([]byte(rawMeta), &cardMeta); err != nil {
		t.Fatal(err)
	}
	if err := json.Unmarshal([]byte(rawSummary), &cardSummary); err != nil {
		t.Fatal(err)
	}
	workObj := workOfMeta(cardMeta)
	if str(workObj["state"]) != "review" {
		t.Fatalf("expected card in review state, got work=%v summary=%v", workObj, cardSummary)
	}
	cardVer := cardSummary["version"]
	evidenceRev := workObj["evidenceRevision"]

	// CRITICAL SAFETY CHECK: While card is in `review` (after work_submit, before approve),
	// work-gc --apply --immediate MUST NOT clean it!
	reviewGCReply := rpc(team.BrowserOwner, "work-gc", object{"op": "apply", "apply": true, "immediate": true})
	if !reviewGCReply.OK {
		t.Fatalf("work-gc in review failed: %+v", reviewGCReply.Error)
	}
	var reviewReport workgc.Report
	if err := json.Unmarshal(mustJSON(*reviewGCReply.Value), &reviewReport); err != nil {
		t.Fatal(err)
	}
	if reviewReport.Summary.CleanedCount != 0 || reviewReport.Summary.ActiveCount < 2 {
		t.Fatalf("expected 0 cleaned while in review, got summary=%+v", reviewReport.Summary)
	}
	if _, err := os.Stat(managedWt); err != nil {
		t.Fatalf("managed worktree must NOT be deleted in review state: %v", err)
	}

	// Now approve card -> moves to terminal `done` state!
	approveReply := rpc(team.BrowserOwner, "board-action", object{
		"op":               "approve",
		"id":               openedID,
		"version":          cardVer,
		"evidenceRevision": evidenceRev,
		"requestId":        "approve-" + openedID,
	})
	if !approveReply.OK {
		t.Fatalf("approve failed: %+v", approveReply.Error)
	}

	// Default 24h cooldown check: immediately after approve, non-immediate scan marks items `cooling`.
	coolReply := rpc(team.BrowserOwner, "work-gc", object{"op": "scan"})
	if !coolReply.OK {
		t.Fatalf("work-gc cooling scan failed: %+v", coolReply.Error)
	}
	var coolReport workgc.Report
	_ = json.Unmarshal(mustJSON(*coolReply.Value), &coolReport)
	if coolReport.Summary.CoolingCount != 2 || coolReport.Summary.ReclaimableCount != 0 {
		t.Fatalf("expected 2 items in 24h cooldown, got %+v", coolReport.Summary)
	}

	// One-click immediate safe cleanup (`immediate: true`, `apply: true`) reclaims BOTH managed workRoot and registered extWt,
	// and prunes git worktree metadata in subRepo!
	cleanReply := rpc(team.BrowserOwner, "work-gc", object{"op": "apply", "apply": true, "immediate": true})
	if !cleanReply.OK {
		t.Fatalf("work-gc immediate apply failed: %+v", cleanReply.Error)
	}
	var cleanReport workgc.Report
	_ = json.Unmarshal(mustJSON(*cleanReply.Value), &cleanReport)
	if cleanReport.Summary.CleanedCount != 2 {
		t.Fatalf("CleanedCount = %d, want 2 (report=%+v)", cleanReport.Summary.CleanedCount, cleanReport)
	}
	for _, removed := range []string{expectedRoot, extWt} {
		if _, err := os.Stat(removed); !os.IsNotExist(err) {
			t.Errorf("expected %s to be removed, err=%v", removed, err)
		}
	}
	wtList := runHostGit(t, subRepo, "worktree", "list", "--porcelain")
	if strings.Contains(wtList, "managed-branch") || strings.Contains(wtList, "ext-branch") {
		t.Fatalf("expected git worktrees to be cleanly unregistered, got:\n%s", wtList)
	}
}
