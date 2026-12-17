package host

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestWorkReviewFollowupFromOwnerChat(t *testing.T) {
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
	bot, err := r.createBot(ctx, botOptions{name: "Review fixture", model: "deepseek-official/deepseek-flash", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	view := teamView{r}
	botID := str(bot["id"])
	part := view.ChatOf(botID)
	other, err := view.NewBackgroundConversation(ctx, botID, "Separate conversation")
	if err != nil {
		t.Fatal(err)
	}
	rpc := func(caller team.Caller, name string, args object) team.Reply {
		return service.Call(ctx, caller, team.Request{Endpoint: name, Payload: mustJSON(args)})
	}
	webRPC := imTestOwnerRPC(t, r, func([]byte) bool { return true })

	// Let the loopback model issue the real tools one at a time, so each step can
	// use the preceding tool result without action timing assumptions.
	type invoke func(name string, args object, reject bool) object
	turnCount := 0
	runTurn := func(target, prompt string, caller team.Caller, steps func(invoke)) {
		t.Helper()
		turnCount++
		turnCtx, stop := context.WithTimeout(ctx, 5*time.Second)
		defer stop()
		requests := make(chan fakemessages.Call)
		responses := make(chan any, 1)
		model.Respond(func(callCtx context.Context, call fakemessages.Call) any {
			if call.Session() != target || !strings.Contains(string(call.Body), prompt) {
				return "Fixture is ready."
			}
			select {
			case requests <- call:
			case <-callCtx.Done():
				return "Fixture stopped."
			case <-turnCtx.Done():
				return "Fixture stopped."
			}
			select {
			case result := <-responses:
				return result
			case <-callCtx.Done():
				return "Fixture stopped."
			case <-turnCtx.Done():
				return "Fixture stopped."
			}
		})
		switch caller {
		case 0:
			err := r.engine.Followup(ctx, target, turns.Message{Content: []llm.Block{llm.Text(prompt)},
				Source: mustJSON(turns.Source{Kind: turns.KindBot, Role: "post"})})
			if err != nil {
				t.Fatal(err)
			}
		case team.BrowserOwner:
			webRPC("session/prompt", object{"sessionId": target, "requestId": fmt.Sprintf("board-review-fixture-%d", turnCount),
				"mode": "queue", "content": []llm.Block{llm.Text(prompt)}})
		default:
			if sent := rpc(caller, "send", object{"sessionId": target, "text": prompt}); !sent.OK {
				t.Fatalf("send: %+v", sent.Error)
			}
		}
		getRequest := func() fakemessages.Call {
			t.Helper()
			select {
			case req := <-requests:
				return req
			case <-turnCtx.Done():
				t.Fatalf("model timed out in turn %q: %v", prompt, turnCtx.Err())
				return fakemessages.Call{}
			}
		}
		getRequest()
		toolCount := 0
		steps(func(name string, args object, reject bool) object {
			t.Helper()
			toolCount++
			id := fmt.Sprintf("toolu_board_%d_%d", turnCount, toolCount)
			responses <- []map[string]any{fakemessages.ToolUse(id, name, args)}
			req := getRequest()
			var results []struct {
				ID      string `json:"tool_use_id"`
				IsError bool   `json:"is_error"`
				Content []struct{ Text string }
			}
			if err := json.Unmarshal([]byte(req.LastUserInput()), &results); err != nil {
				t.Fatalf("%s tool result: %v", name, err)
			}
			for _, result := range results {
				if result.ID != id {
					continue
				}
				if result.IsError != reject || len(result.Content) != 1 {
					t.Fatalf("%s(%v) reject=%v, got %s", name, args, reject, req.LastUserInput())
				}
				if reject {
					return nil
				}
				var receipt object
				if err := json.Unmarshal([]byte(result.Content[0].Text), &receipt); err != nil {
					t.Fatalf("%s receipt: %v (%s)", name, err, result.Content[0].Text)
				}
				return receipt
			}
			t.Fatalf("missing %s tool result in %s", name, req.LastUserInput())
			return nil
		})
		responses <- "Finished this turn."
		for r.engine.Running(target) {
			select {
			case <-turnCtx.Done():
				t.Fatalf("turn %q did not finish", prompt)
			case <-time.After(5 * time.Millisecond):
			}
		}
		r.board.flush()
	}

	const initial = "Initial design includes a file size limit."
	const corrected = "File size is unlimited and retention is configurable with a default of seven days."
	const checkpoint = "Removed the limits and set the retention default to seven days."
	var id string
	runTurn(part, "Design a file transfer helper", team.BrowserOwner, func(tool invoke) {
		opened := tool("work_open", object{"title": "File transfer helper", "criteria": "Describe transfers and retention."}, false)
		id = str(opened["workItemId"])
		tool("work_submit", object{"id": id, "requirements_revision": opened["requirementsRevision"], "summary": initial}, false)
	})
	readCard := func() (work object, summary object) {
		t.Helper()
		var meta, rawSummary string
		if err := home.Main.QueryRowContext(ctx, "SELECT meta, summary FROM board_cards WHERE number=?", cardNumber(id)).Scan(&meta, &rawSummary); err != nil {
			t.Fatal(err)
		}
		var fields object
		if err := json.Unmarshal([]byte(meta), &fields); err != nil {
			t.Fatal(err)
		}
		if err := json.Unmarshal([]byte(rawSummary), &summary); err != nil {
			t.Fatal(err)
		}
		return workOfMeta(fields), summary
	}
	checkReview := func(attempt, evidenceRevision int64, evidence string) {
		t.Helper()
		work, summary := readCard()
		if work["state"] != "review" || summary["nextActor"] != "user" ||
			num(work["attempt"]) != attempt || num(work["evidenceRevision"]) != evidenceRevision || work["evidence"] != evidence {
			t.Fatalf("unexpected review state: %+v, summary %+v", work, summary)
		}
	}
	revise := func(version int64) object {
		return object{"id": id, "revise": true, "evidence_revision": version}
	}
	checkReview(1, 1, initial)
	runTurn(part, "How is the design going?", team.BrowserOwner, func(tool invoke) {
		page := tool("work_context", object{"history": "TRANSFER size"}, false)
		if rows := objects(page["workHistory"]); len(rows) != 1 || rows[0]["id"] != id || rows[0]["result"] != initial {
			t.Fatalf("history search: %+v", page)
		}
		tool("work_context", object{"history": "", "id": id}, true)
		item := tool("work_context", object{"id": id}, false)
		if item["state"] != "review" || num(item["evidenceRevision"]) != 1 {
			t.Fatalf("review context: %+v", item)
		}
		tool("work_link", object{"id": id}, true)
	})
	runTurn(other, "Change the design from a different conversation", team.BrowserOwner, func(tool invoke) {
		tool("work_link", revise(1), true)
	})
	runTurn(part, "Change the design on behalf of another Bot", 0, func(tool invoke) {
		tool("work_link", revise(1), true)
	})
	runTurn(part, "Change the design from a peer", team.RemotePeer, func(tool invoke) {
		tool("work_context", object{"history": ""}, true)
		tool("work_link", revise(1), true)
	})
	checkReview(1, 1, initial)
	runTurn(part, "Remove the size limit and make retention configurable with a default of seven days", team.BrowserOwner, func(tool invoke) {
		progress := object{"id": id, "text": checkpoint}
		tool("work_progress", progress, true)
		item := tool("work_context", object{"id": id}, false)
		tool("work_link", object{"id": id, "revise": true}, true)
		linked := tool("work_link", revise(num(item["evidenceRevision"])), false)
		if linked["workItemId"] != id || num(linked["workAttempt"]) != 2 {
			t.Fatalf("revision did not reopen the same card as a new attempt: %+v", linked)
		}
		repeated := tool("work_link", revise(1), false)
		if num(repeated["workAttempt"]) != 2 {
			t.Fatalf("repeated link started another attempt: %+v", repeated)
		}
		if progress := tool("work_progress", progress, false); progress["recorded"] != true {
			t.Fatalf("revision progress was not recorded: %+v", progress)
		}
		tool("work_submit", object{"id": id, "requirements_revision": 0, "summary": initial}, true)
		tool("work_submit", object{"id": id, "requirements_revision": linked["requirementsRevision"], "summary": corrected}, false)
	})
	checkReview(2, 2, corrected)
	parts := parts{r}
	nextPart, err := parts.Create(ctx, placeOfBot(botID), "")
	if err != nil {
		t.Fatal(err)
	}
	if err := parts.Move(ctx, part, nextPart, agent.Segment{SessionID: part}); err != nil {
		t.Fatal(err)
	}
	const last = corrected + " Retention starts when upload completes."
	runTurn(nextPart, "Start retention when the upload completes", team.PhoneOwner, func(tool invoke) {
		tool("work_link", revise(1), true)
		linked := tool("work_link", revise(2), false)
		tool("work_submit", object{"id": id, "requirements_revision": linked["requirementsRevision"], "summary": last}, false)
	})
	checkReview(3, 3, last)
	for _, caller := range []team.Caller{team.PhoneOwner, team.BrowserOwner, team.RemotePeer} {
		page := rpc(caller, "board-view", object{"owner": botID, "workHistory": true, "search": id})
		if caller == team.RemotePeer {
			if page.OK {
				t.Fatal("peer read work history")
			}
			continue
		}
		if !page.OK {
			t.Fatalf("board history %+v", page.Error)
		}
		rows := objects(obj(*page.Value)["workHistory"])
		if len(rows) != 3 || rows[0]["result"] != last || rows[1]["result"] != corrected || rows[2]["result"] != initial || rows[2]["previous"] != true {
			t.Fatalf("attempts: %+v", rows)
		}
	}
	work, summary := readCard()
	if work["progress"] != checkpoint {
		t.Fatalf("revision progress was not persisted: %+v", work)
	}
	approve := func(evidenceRevision int64) team.Reply {
		return rpc(team.BrowserOwner, "board-action", object{
			"id": id, "op": "approve", "version": summary["version"], "evidenceRevision": evidenceRevision,
			"requestId": fmt.Sprintf("accept-revision-%d", evidenceRevision),
		})
	}
	if stale := approve(2); stale.OK {
		t.Fatal("approval accepted previous evidence")
	}
	if approved := approve(3); !approved.OK {
		t.Fatalf("approval of revised evidence: %+v", approved.Error)
	}
	runTurn(nextPart, "Reopen the approved design from chat", team.BrowserOwner, func(tool invoke) {
		tool("work_link", revise(3), true)
	})
	work, _ = readCard()
	if work["state"] != "done" || num(work["attempt"]) != 3 || work["evidence"] != last {
		t.Fatalf("approved card changed: %+v", work)
	}
}
