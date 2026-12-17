package host

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

func TestGroupStageBoardAndRework(t *testing.T) {
	r, id, bob := settingsRoom(t)
	ctx := t.Context()
	store := roomStore{r}
	room, _ := store.Room(id)
	admin := room.Members[0]
	if _, err := r.updateRoom(ctx, object{"id": id, "admin": admin}); err != nil {
		t.Fatal(err)
	}
	a, _, err := store.MemberSession(ctx, id, admin)
	if err != nil {
		t.Fatal(err)
	}
	b, _, err := store.MemberSession(ctx, id, bob)
	if err != nil {
		t.Fatal(err)
	}
	invoke := func(part, name string, fields object, want bool) string {
		t.Helper()
		v, e := chatTool(t, r, part, name, fields)
		if (e == nil) != want {
			t.Fatalf("%s %+v => %s %v", name, fields, v, e)
		}
		return v
	}
	start := object{"action": "start", "objective": "Deliver", "acceptance": "Check report", "stages": []object{{"title": "Test", "acceptance": "Passed", "tasks": []object{{"bot": "Bob", "task": "Run checks"}}}}}
	invoke(b, "group_goal", start, false)
	invoke(a, "group_goal", start, true)
	invoke(a, "group_goal", start, false)
	g, _ := store.Room(id)
	task := str(objects(currentGoalStage(g.Goal)["tasks"])[0]["id"])
	if task == "" {
		t.Fatal("no task")
	}
	pass := object{"action": "pass", "evidence": "ok"}
	invoke(a, "group_goal", pass, false)
	complete := object{"action": "complete", "id": task, "result": "results"}
	invoke(a, "group_task", complete, false)
	invoke(b, "group_task", complete, true)
	history := func() object {
		page, e := r.board.history(ctx, "room/"+id, nil, "Run checks", "")
		if e != nil || len(objects(page["workHistory"])) != 1 {
			t.Fatalf("board readback %v %v", page, e)
		}
		return objects(page["workHistory"])[0]
	}
	first := history()
	invoke(a, "group_goal", object{"action": "rework", "reason": "verify again", "bot": "Bob"}, true)
	invoke(a, "group_goal", pass, false)
	complete["result"] = "second evidence"
	invoke(b, "group_task", complete, true)
	invoke(a, "group_goal", pass, true)
	invoke(a, "group_goal", object{"action": "complete", "evidence": "pass", "summary": "Verified"}, true)
	last := history()
	if last["id"] != first["id"] || last["result"] != "second evidence" || last["state"] != "done" {
		t.Fatalf("cards %v %v", first, last)
	}
	if out := invoke(b, "group_goal", object{"action": "show"}, true); !strings.Contains(out, "Verified") {
		t.Fatal(out)
	}
}

func TestDeferredGroupAddressSurvivesReopen(t *testing.T) {
	r, id, bob := settingsRoom(t)
	store := roomStore{r}
	store.SaveDeferred(id, []team.Post{{Text: "@Bob after restart", Targets: []team.RoundMember{{ID: bob, Name: "Bob"}}}})
	st, err := loadState(t.Context(), r.home)
	if err != nil || !strings.Contains(str(st.room(id)["deferredPosts"]), bob) {
		t.Fatalf("not saved %v", err)
	}
	store.SaveDeferred(id, nil)
	r.read(func(st *teamState) {
		if st.room(id)["deferredPosts"] != nil {
			t.Fatal("stale deferred post")
		}
	})
}
