package host

import (
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

func TestCompileWorkflowOrdersJoinsAndRefusesCycles(t *testing.T) {
	owners := map[string]bool{"a": true, "b": true}
	node := func(id, owner string) any {
		return object{"id": id, "ownerId": owner, "title": "T " + id, "criteria": "C " + id}
	}
	graph := compileWorkflow(object{"name": "Flow", "nodes": []any{node("x", "a"), node("y", "b"), node("z", "a")},
		"edges": []any{object{"from": "x", "to": "z", "when": "accepted"}, object{"from": "y", "to": "z", "when": "contains", "value": "OK"}}}, owners)
	if !slices.Equal(graph.order, []string{"x", "y", "z"}) || len(graph.incoming["z"]) != 2 || graph.nodes[2]["join"] != "all" {
		t.Fatalf("unexpected graph: %+v", graph)
	}
	for name, input := range map[string]object{
		"cycle": {"name": "F", "nodes": []any{node("x", "a"), node("y", "a")},
			"edges": []any{object{"from": "x", "to": "y", "when": "accepted"}, object{"from": "y", "to": "x", "when": "accepted"}}},
		"owner":     {"name": "F", "nodes": []any{node("x", "stranger")}, "edges": []any{}},
		"condition": {"name": "F", "nodes": []any{node("x", "a"), node("y", "a")}, "edges": []any{object{"from": "x", "to": "y", "when": "contains"}}},
	} {
		if err := catch(func() { compileWorkflow(input, owners) }); err == nil {
			t.Errorf("%s: compiled", name)
		}
	}
}

func TestMatchedWorkflowInputsFollowConditions(t *testing.T) {
	task := object{"workflowInputs": []any{
		object{"taskId": "a", "when": "contains", "value": "SHIP-OK"},
		object{"taskId": "b", "when": "not-contains", "value": "SHIP-OK"},
		object{"taskId": "c", "when": "accepted"},
	}}
	deps := []object{
		{"id": "a", "status": "completed", "evidence": "SHIP-OK 1"},
		{"id": "b", "status": "completed", "evidence": "SHIP-OK 2"},
		{"id": "c", "status": "skipped", "evidence": ""},
	}
	matched := matchedWorkflowInputs(task, deps)
	if len(matched) != 1 || matched[0]["id"] != "a" {
		t.Fatalf("matched %v", matched)
	}
}

func TestEditPlanningValidatesFields(t *testing.T) {
	catalog := object{"statuses": []any{}, "properties": []any{object{"id": "sev", "kind": "select", "options": []any{"Major"}}},
		"assignees": []any{object{"id": "bot/b1", "kind": "bot"}}}
	meta := object{}
	editPlanning(meta, object{"labels": []any{"a", "a", " b "}, "dueDate": "2026-12-15", "priority": float64(2),
		"customValues": object{"sev": "Major"}, "assignee": "bot/b1"}, "draft", "todo", catalog)
	if !slices.Equal(strs(meta["labels"]), []string{"a", "b"}) || meta["owner"] != "b1" || num(meta["priority"]) != 2 {
		t.Fatalf("meta %v", meta)
	}
	for name, req := range map[string]object{
		"date":     {"dueDate": "2026-02-30"},
		"order":    {"startDate": "2026-12-16", "dueDate": "2026-12-15"},
		"priority": {"priority": float64(9)},
		"option":   {"customValues": object{"sev": "Minor"}},
		"stage":    {"stage": float64(2)},
	} {
		if err := catch(func() { editPlanning(object{}, req, "draft", "todo", catalog) }); err == nil {
			t.Errorf("%s: accepted", name)
		}
	}
}

func TestCommentMentionsReadNamesOutsideCode(t *testing.T) {
	bots := []object{{"id": "w", "name": "Discussion Worker"}, {"id": "d", "name": "Discussion"}}
	ids, addressed, unmatched := commentMentions("@Discussion Worker look `@Discussion` and @nobody", bots)
	if !slices.Equal(ids, []string{"w"}) || !addressed || !unmatched {
		t.Fatalf("ids %v addressed %v unmatched %v", ids, addressed, unmatched)
	}
	if ids, addressed, _ := commentMentions("mail me@example.com", bots); len(ids) != 0 || addressed {
		t.Fatalf("an address read as a mention: %v", ids)
	}
}

func TestLifecycleSummaryAndEvidence(t *testing.T) {
	meta := object{"owner": "b", "criteria": "Check it", "work": object{"state": "waiting", "revision": float64(3),
		"waits": object{"children": object{"type": "dependency", "reason": "Waiting for required child work.", "actor": "bot"}}}}
	summary := lifecycleSummary(meta)
	if summary["phase"] != "todo" || summary["mark"] != "dependencies" || summary["version"] != "3" {
		t.Fatalf("summary %v", summary)
	}
	for _, text := range []string{"thanks", "I'll check it.", "Noted. I have my handoff note and carry on from here."} {
		if isEvidence(text) {
			t.Errorf("%q counted as evidence", text)
		}
	}
	if !isEvidence("Verified: 2 + 5 equals 7.") {
		t.Error("a result was not evidence")
	}
	if workTransition("review", "approve") != "done" || workTransition("done", "start") != "" {
		t.Error("work transitions")
	}
}

func TestNormalizeTemplateChecksReferences(t *testing.T) {
	template := object{"format": teamTemplateFormat, "bots": []any{object{"ref": "bot-0", "name": "A"}},
		"rooms":     []any{object{"ref": "room-0", "name": "R", "members": []any{"bot-0"}, "admin": "bot-0"}},
		"workflows": []any{object{"name": "F", "nodes": []any{object{"id": "n", "ownerId": "bot-0", "title": "T", "criteria": "C"}}, "edges": []any{}}}}
	out := normalizeTemplate(template)
	if len(objects(out["workflows"])) != 1 || str(objects(out["rooms"])[0]["mode"]) != "admin" {
		t.Fatalf("template %v", out)
	}
	template["rooms"] = []any{object{"ref": "bot-0", "name": "R", "members": []any{"bot-0"}}}
	if err := catch(func() { normalizeTemplate(template) }); err == nil || !strings.Contains(err.Error(), "冲突") {
		t.Fatalf("duplicate ref: %v", err)
	}
}

func TestAssignedTaskReportKeepsProofUntilRework(t *testing.T) {
	r, _, bot := settingsRoom(t)
	service := team.NewService(team.NewRepository(r.home, nil), team.Config{Writer: r})
	r.SetTeam(service)
	b := r.board
	var id, taskID string
	b.mu.Lock()
	env := b.env()
	err := b.transact(func(tx *btx) {
		task := b.tasks.assign(tx, env, object{"title": "Check receipt", "ownerId": bot, "criteria": "Read both versions."}, "", nil)
		original := tx.require("messages", str(task["assignmentId"]))
		refs := b.life.submissionRefs(object{"evidence_refs": []any{" report.txt ", "report.txt", "detail.md", ""}})
		proof := object{"evidenceRefs": anyStrings(refs), "ownerReviewReason": "Choose the version to retain."}
		reported := b.tasks.recordReport(tx, env, task, original, "Checked both versions.", bot, proof)
		for _, record := range []object{reported, tx.require("messages", str(reported["reportMessageId"]))} {
			if !slices.Equal(strs(record["evidenceRefs"]), []string{"report.txt", "detail.md"}) || record["ownerReviewReason"] != proof["ownerReviewReason"] {
				t.Errorf("lost proof: %v", record)
			}
		}
		taskID = str(task["id"])
		row := b.ensure(tx, "task", "", taskID)
		b.project(tx, env, row)
		id = cardID(row.number)
	})
	b.mu.Unlock()
	if err != nil {
		t.Fatal(err)
	}
	for _, caller := range []team.Caller{team.BrowserOwner, team.PhoneOwner} {
		reply := service.Call(t.Context(), caller, team.Request{Endpoint: "board-item", Payload: mustJSON(object{"id": id})})
		if !reply.OK || reply.Value == nil {
			t.Fatalf("board-item %v", reply.Error)
		}
		detail := parseObject(string(mustJSON(*reply.Value)))
		if !slices.Equal(strs(detail["evidenceRefs"]), []string{"report.txt", "detail.md"}) || detail["ownerReviewReason"] != "Choose the version to retain." || detail["hint"] != detail["ownerReviewReason"] {
			t.Fatal(detail)
		}
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	err = b.transact(func(tx *btx) {
		next := b.tasks.review(tx, env, object{"taskId": taskID, "approve": false, "evidence": "Please recheck."})
		if next["ownerReviewReason"] != nil || next["evidenceRefs"] != nil {
			t.Errorf("stale proof: %v", next)
		}
	})
	if err != nil {
		t.Fatal(err)
	}
}
