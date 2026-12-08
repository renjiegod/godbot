package host

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

type botReviewToolResult struct {
	ID      string `json:"tool_use_id"`
	IsError bool   `json:"is_error"`
	Content []struct{ Text string }
}

func botReviewResult(call fakemessages.Call) (botReviewToolResult, object) {
	var results []botReviewToolResult
	if json.Unmarshal([]byte(call.LastUserInput()), &results) != nil || len(results) != 1 {
		return botReviewToolResult{}, nil
	}
	var receipt object
	if len(results[0].Content) == 1 {
		_ = json.Unmarshal([]byte(results[0].Content[0].Text), &receipt)
	}
	return results[0], receipt
}

func TestBotsReviewCurrentWorkEvidence(t *testing.T) {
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
	r, err := Open(ctx, Config{Home: home, Keys: VaultKeys{Home: home, Env: func(name string) (string, bool) {
		return "fixture-key", name == "DEEPSEEK_API_KEY"
	}}})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	service := team.NewService(team.NewRepository(home, nil), team.Config{Writer: r})
	r.SetTeam(service)
	if err := r.Start(ctx); err != nil {
		t.Fatal(err)
	}
	webRPC := imTestOwnerRPC(t, r, func([]byte) bool { return true })
	section, err := r.saveSection(ctx, object{"name": "Review fixtures"})
	if err != nil {
		t.Fatal(err)
	}
	createBot := func(name, workDir string) string {
		t.Helper()
		bot, err := r.createBot(ctx, botOptions{name: name, sectionID: str(section["id"]),
			model: "deepseek-official/deepseek-flash", workDir: workDir})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	authorWorkDir := t.TempDir()
	author := createBot("Review test author", authorWorkDir)
	reviewer := createBot("Review test reviewer", t.TempDir())
	authorSession := (teamView{r}).ChatOf(author)
	writeProbe := filepath.Join(authorWorkDir, "replayed-authorization.txt")

	const (
		ordinaryTitle  = "Ordinary review fixture"
		ownerTitle     = "Owner review fixture"
		olderTitle     = "Existing review fixture"
		reworkTitle    = "Historical review fixture"
		criteria       = "Verify that both local sample outputs agree."
		evidence       = "The captured results for both local sample inputs were 42."
		historicalWork = "The original one-time action was authorized only during the initial user turn."
		reworkReason   = "Cite the saved receipt for each historical result."
		revisedProof   = "The preserved receipts A and B both record a result of 42."
		escalateReason = "The owner must decide whether receipt B may be shared externally."
		ownerReason    = "The owner must choose which result may be shared publicly."
		approvalReason = "Both recorded results match the acceptance criterion."
	)
	reviewPrompt := regexp.MustCompile(`Review work item (GB-[0-9]+)\.`)
	selfReviewPrompt := regexp.MustCompile(`Attempt author self-review for (GB-[0-9]+)\.`)
	reworkPrompt := regexp.MustCompile(`(GB-[0-9]+) · ` + reworkTitle)
	submissions := make(chan string, 2)
	started := make(chan string, 1)
	escalated := make(chan string, 1)
	checks := make(chan error, 6)
	selfReviewed := make(chan bool, 1)
	releaseReview := make(chan struct{})
	callTool := func(id, name string, args object) any {
		return []map[string]any{fakemessages.ToolUse(id, name, args)}
	}
	model.Respond(func(callCtx context.Context, call fakemessages.Call) any {
		input := call.LastUserInput()
		result, receipt := botReviewResult(call)
		switch result.ID {
		case "open-ordinary", "open-owner", "open-existing", "open-historical":
			card := str(receipt["workItemId"])
			if result.IsError || card == "" {
				checks <- fmt.Errorf("open %s failed: %s", result.ID, input)
				return "The test could not open the card."
			}
			submissions <- card
			submit := object{"id": card, "requirements_revision": receipt["requirementsRevision"], "summary": evidence}
			if result.ID == "open-owner" {
				submit["owner_review_reason"] = ownerReason
			}
			return callTool("submit-"+result.ID, "work_submit", submit)
		case "submit-open-ordinary", "submit-open-owner", "submit-open-existing", "submit-open-historical", "submit-revised-evidence":
			if result.IsError {
				checks <- fmt.Errorf("submit %s failed: %s", result.ID, input)
			}
			return "The submitted evidence is ready."
		case "self-review":
			selfReviewed <- !result.IsError
			return "The attempted author review is finished."
		case "review-unrelated-write":
			match := reviewPrompt.FindStringSubmatch(string(call.Body))
			if !result.IsError || match == nil {
				checks <- fmt.Errorf("review turn could create an unrelated card, or lost its assignment: %s", input)
				return "The test could not verify read-only review scope."
			}
			return callTool("review-context", "work_context", object{"id": match[1]})
		case "review-context":
			card := str(receipt["workItemId"])
			revision := num(receipt["evidenceRevision"])
			if !result.IsError && card != "" && receipt["title"] == reworkTitle && receipt["criteria"] == criteria {
				switch {
				case revision == 1 && receipt["evidence"] == evidence:
					return callTool("request-historical-evidence", "work_review", object{"id": card, "evidence_revision": revision,
						"action": "request_changes", "reason": reworkReason})
				case revision == 2 && receipt["evidence"] == revisedProof:
					return callTool("escalate-revised-evidence", "work_review", object{"id": card, "evidence_revision": revision,
						"action": "escalate", "reason": escalateReason})
				}
			}
			if result.IsError || card == "" || receipt["criteria"] != criteria || receipt["evidence"] != evidence || revision != 1 {
				checks <- fmt.Errorf("reviewer did not receive the expected current evidence: %s", input)
				return "The test could not inspect the evidence."
			}
			return callTool("review-stale", "work_review", object{"id": card, "evidence_revision": revision + 1,
				"action": "approve", "reason": approvalReason})
		case "review-stale":
			if !result.IsError {
				checks <- fmt.Errorf("review accepted an incorrect evidence revision: %s", input)
				return "The test accepted an incorrect evidence revision."
			}
			match := reviewPrompt.FindStringSubmatch(string(call.Body))
			if match == nil {
				checks <- fmt.Errorf("review turn lost the assigned card: %s", input)
				return "The test lost its review assignment."
			}
			return callTool("review-current", "work_review", object{"id": match[1], "evidence_revision": 1,
				"action": "approve", "reason": approvalReason})
		case "review-current":
			if result.IsError {
				checks <- fmt.Errorf("review rejected the current evidence: %s", input)
			}
			return "The review decision is recorded."
		case "request-historical-evidence":
			if result.IsError || receipt["action"] != "request_changes" {
				checks <- fmt.Errorf("review did not request updated historical evidence: %s", input)
			}
			return "The requested revisions are on the work item."
		case "rework-write":
			if !result.IsError {
				checks <- fmt.Errorf("historical rework inherited write access: %s", input)
			}
			return callTool("rework-context", "work_context", object{})
		case "rework-context":
			card := str(receipt["workItemId"])
			if result.IsError || card == "" || num(receipt["workAttempt"]) != 2 {
				checks <- fmt.Errorf("historical rework was not bound to a second work attempt: %s", input)
				return "The test could not find the rework assignment."
			}
			return callTool("submit-revised-evidence", "work_submit", object{"id": card,
				"requirements_revision": receipt["requirementsRevision"], "summary": revisedProof})
		case "escalate-revised-evidence":
			card := str(receipt["workItemId"])
			if result.IsError || card == "" || receipt["action"] != "escalate" || num(receipt["evidenceRevision"]) != 2 {
				checks <- fmt.Errorf("second review did not escalate the revised evidence: %s", input)
				return "The test could not escalate the decision."
			}
			escalated <- card
			return "The owner decision is on the work item."
		}
		switch {
		case strings.Contains(input, "Submit "+ordinaryTitle):
			return callTool("open-ordinary", "work_open", object{"title": ordinaryTitle, "criteria": criteria})
		case strings.Contains(input, "Submit "+ownerTitle):
			return callTool("open-owner", "work_open", object{"title": ownerTitle, "criteria": criteria})
		case strings.Contains(input, "Submit "+olderTitle):
			return callTool("open-existing", "work_open", object{"title": olderTitle, "criteria": criteria})
		case strings.Contains(input, "Submit "+reworkTitle):
			origin := r.engine.CurrentOrigin(call.Session())
			if origin.Kind != "person" || origin.ReadOnly || origin.Unattended {
				checks <- fmt.Errorf("historical fixture did not start with an interactive origin: %+v", origin)
			}
			return callTool("open-historical", "work_open", object{"title": reworkTitle, "criteria": criteria, "description": historicalWork})
		case reworkPrompt.MatchString(input):
			origin := r.engine.CurrentOrigin(call.Session())
			if origin.Kind != "service" || origin.Actor != "host" || !origin.Unattended || !origin.ReadOnly || !strings.HasPrefix(origin.TriggerID, "board-work/") {
				checks <- fmt.Errorf("historical rework inherited the wrong origin: %+v", origin)
			}
			if !strings.Contains(input, reworkReason) || strings.Contains(input, historicalWork) {
				checks <- fmt.Errorf("historical rework replayed the original request or lost the review feedback: %s", input)
			}
			return callTool("rework-write", "write", object{"file_path": writeProbe, "content": "This write must be denied."})
		}
		if match := selfReviewPrompt.FindStringSubmatch(input); match != nil {
			return callTool("self-review", "work_review", object{"id": match[1], "evidence_revision": 1,
				"action": "approve", "reason": approvalReason})
		}
		if match := reviewPrompt.FindStringSubmatch(input); match != nil {
			if !slices.Contains(call.ToolNames(), "work_review") {
				checks <- fmt.Errorf("review turn did not offer work_review: %v", call.ToolNames())
			}
			started <- match[1]
			select {
			case <-releaseReview:
				return callTool("review-unrelated-write", "work_open", object{"title": "Unrelated review write", "criteria": criteria})
			case <-callCtx.Done():
				return "The test stopped."
			}
		}
		return fakemessages.DefaultReply
	})
	send := func(id, prompt string) {
		t.Helper()
		webRPC("session/prompt", object{"sessionId": authorSession, "requestId": id, "mode": "queue",
			"content": []object{{"type": "text", "text": prompt}}})
	}
	readAs := func(caller team.Caller, id string) object {
		t.Helper()
		result := service.Call(ctx, caller, team.Request{Endpoint: "board-item", Payload: mustJSON(object{"id": id})})
		if !result.OK || result.Value == nil {
			t.Fatalf("read %s: %+v", id, result.Error)
		}
		var item object
		if err := json.Unmarshal(mustJSON(*result.Value), &item); err != nil {
			t.Fatalf("decode %s: %v", id, err)
		}
		return item
	}
	read := func(id string) object { return readAs(team.BrowserOwner, id) }
	waitForState := func(id, state string) object {
		t.Helper()
		var item object
		for until := time.Now().Add(8 * time.Second); time.Now().Before(until); {
			item = read(id)
			if item["lifecycleState"] == state {
				return item
			}
			select {
			case problem := <-checks:
				if problem != nil {
					t.Fatal(problem)
				}
			case <-time.After(15 * time.Millisecond):
			}
		}
		t.Fatalf("%s did not reach %s: %+v", id, state, item)
		return nil
	}
	waitForCard := func(ch <-chan string, message string) string {
		t.Helper()
		select {
		case id := <-ch:
			return id
		case problem := <-checks:
			t.Fatalf("%s: %v", message, problem)
		case <-time.After(8 * time.Second):
			t.Fatal(message)
		}
		return ""
	}

	send("ordinary-review-fixture", "Submit "+ordinaryTitle)
	ordinaryID := waitForCard(submissions, "ordinary work was not opened")
	if reviewedID := waitForCard(started, "no independent reviewer was dispatched"); reviewedID != ordinaryID {
		t.Fatalf("reviewer received %s, want %s", reviewedID, ordinaryID)
	}
	ordinary := waitForState(ordinaryID, "review")
	if ordinary["nextActor"] != reviewer {
		t.Fatalf("ordinary evidence was routed to %v, want reviewer %s", ordinary["nextActor"], reviewer)
	}
	send("attempt-self-review-fixture", "Attempt author self-review for "+ordinaryID+".")
	select {
	case accepted := <-selfReviewed:
		if accepted {
			t.Fatal("author could accept their own card")
		}
	case <-time.After(8 * time.Second):
		t.Fatal("author's unauthorized review did not return")
	}
	if item := read(ordinaryID); item["lifecycleState"] != "review" {
		t.Fatalf("unauthorized reviewer moved the card: %+v", item)
	}
	close(releaseReview)
	ordinary = waitForState(ordinaryID, "done")
	if !slices.ContainsFunc(objects(ordinary["events"]), func(event object) bool {
		return event["kind"] == "approve" && event["actor"] == reviewer && event["text"] == approvalReason && num(event["version"]) == 1
	}) {
		t.Fatalf("Bot's decision and evidence revision are missing from history: %+v", ordinary["events"])
	}
	if phoneItem := readAs(team.PhoneOwner, ordinaryID); phoneItem["lifecycleState"] != "done" || phoneItem["review"] != approvalReason {
		t.Fatalf("phone board did not read the Bot's decision: %+v", phoneItem)
	}

	send("owner-review-fixture", "Submit "+ownerTitle)
	ownerID := waitForCard(submissions, "owner-review work was not opened")
	ownerItem := waitForState(ownerID, "review")
	if ownerItem["nextActor"] != "user" || ownerItem["hint"] != ownerReason {
		t.Fatalf("owner decision and reason were not exposed: %+v", ownerItem)
	}
	result := service.Call(ctx, team.PhoneOwner, team.Request{Endpoint: "board-action", Payload: mustJSON(object{
		"op": "approve", "id": ownerID, "version": ownerItem["version"], "evidenceRevision": ownerItem["evidenceRevision"],
		"requestId": "approve-owner-review-fixture",
	})})
	if !result.OK {
		t.Fatalf("the owner could not approve the exceptional card: %+v", result.Error)
	}
	ownerItem = read(ownerID)
	if ownerItem["lifecycleState"] != "done" || !slices.ContainsFunc(objects(ownerItem["events"]), func(event object) bool {
		return event["kind"] == "approve" && event["actor"] == "user"
	}) {
		t.Fatalf("owner approval was not retained in history: %+v", ownerItem)
	}

	// A review that was already pending becomes eligible when a reviewer joins
	// the section. The author does not have to resubmit the evidence.
	setReviewerSection := func(action string) {
		t.Helper()
		if _, err := r.saveSection(ctx, object{"id": section["id"], action: []any{reviewer}}); err != nil {
			t.Fatal(err)
		}
	}
	setReviewerSection("remove")
	send("existing-review-fixture", "Submit "+olderTitle)
	olderID := waitForCard(submissions, "existing work was not opened")
	if item := waitForState(olderID, "review"); item["nextActor"] != "user" {
		t.Fatalf("review was assigned outside the author's section: %+v", item)
	}
	setReviewerSection("add")
	if id := waitForCard(started, "existing work did not get a reviewer"); id != olderID {
		t.Fatalf("reviewer received %s, want %s", id, olderID)
	}
	if item := waitForState(olderID, "done"); num(item["evidenceRevision"]) != 1 || num(item["attempt"]) != 1 {
		t.Fatalf("reviewing existing evidence triggered another work attempt: %+v", item)
	}

	send("historical-review-fixture", "Submit "+reworkTitle)
	historicalID := waitForCard(submissions, "historical work was not opened")
	for _, phase := range []string{"first review", "review of revised evidence"} {
		if id := waitForCard(started, "historical work did not reach "+phase); id != historicalID {
			t.Fatalf("reviewer received %s for %s, want %s", id, phase, historicalID)
		}
	}
	if id := waitForCard(escalated, "revised historical evidence was not escalated"); id != historicalID {
		t.Fatalf("escalated %s, want %s", id, historicalID)
	}
	item := read(historicalID)
	if item["lifecycleState"] != "review" || item["nextActor"] != "user" || item["review"] != escalateReason || item["hint"] != escalateReason ||
		num(item["evidenceRevision"]) != 2 || num(item["attempt"]) != 2 || item["evidence"] != revisedProof {
		t.Fatalf("review did not retain the revised evidence and owner decision: %+v", item)
	}
	history := objects(item["events"])
	if !slices.ContainsFunc(history, func(event object) bool {
		return event["kind"] == "rework" && event["actor"] == reviewer && event["text"] == reworkReason && num(event["version"]) == 1
	}) || !slices.ContainsFunc(history, func(event object) bool {
		return event["kind"] == "review" && event["actor"] == reviewer && event["text"] == escalateReason && num(event["version"]) == 2
	}) {
		t.Fatalf("review history did not retain both Bot decisions: %+v", history)
	}
	if _, err := os.Stat(writeProbe); !os.IsNotExist(err) {
		t.Fatalf("historical rework write probe should not exist: %v", err)
	}
	select {
	case problem := <-checks:
		t.Fatal(problem)
	default:
	}
}
