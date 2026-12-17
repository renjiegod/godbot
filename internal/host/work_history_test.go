package host

import (
	"fmt"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/memory"
)

func TestWorkHistoryIsolationAndPaging(t *testing.T) {
	r, room, bot := settingsRoom(t)
	ctx := t.Context()
	if err := r.board.transact(func(tx *btx) {
		add := func(i int, group, ref string) {
			meta := object{"work": object{"attempt": 1, "evidence": strings.Repeat("测", 510) + "远程测试"}}
			card := object{"owner": bot, "room": group, "phase": "done", "title": fmt.Sprintf("Project %d", i), "updated": 123, "refs": []string{ref}}
			tx.exec("INSERT INTO board_cards(kind,scope,source_id,meta,summary) VALUES ('work','',?,?,?)", fmt.Sprintf("fixture-%d", i), string(mustJSON(meta)), string(mustJSON(card)))
		}
		for i := 1; i <= 11; i++ {
			add(i, "", "bot/"+bot)
		}
		add(12, room, "room/"+room)
		add(13, "", "bot/hidden")
	}); err != nil {
		t.Fatal(err)
	}
	empty := ""
	read := func(scope *string, before string) object {
		t.Helper()
		p, err := r.board.history(ctx, bot, scope, "PROJECT 远程测试", before)
		if err != nil {
			t.Fatal(err)
		}
		return p
	}
	first := read(&empty, "")
	rows := objects(first["workHistory"])
	if len(rows) != 10 || rows[0]["title"] != "Project 11" || !strings.Contains(str(rows[0]["result"]), "远程测试") {
		t.Fatalf("private history %+v", first)
	}
	second := read(&empty, str(first["next"]))
	rest := objects(second["workHistory"])
	if len(rest) != 1 || rest[0]["title"] != "Project 1" || second["next"] != nil {
		t.Fatalf("page %+v", second)
	}
	if group := objects(read(&room, "")["workHistory"]); len(group) != 1 || group[0]["title"] != "Project 12" {
		t.Fatal(group)
	}
	if _, err := r.board.history(ctx, bot, nil, "", "invalid"); err == nil {
		t.Fatal("invalid cursor accepted")
	}
	if _, err := r.board.history(ctx, bot, nil, "a b c d e f g h i j k", ""); err == nil {
		t.Fatal("excess search terms accepted")
	}
}

func TestWorkHistoryOutsideAutomaticContext(t *testing.T) {
	r, room, bot := settingsRoom(t)
	id, _, err := (roomStore{r}).MemberSession(t.Context(), room, bot)
	if err != nil {
		t.Fatal(err)
	}
	call := agent.ToolCall{SessionID: id, Arguments: mustJSON(object{"text": "GB-123 已提交验收"})}
	if _, err := r.memory.remember(t.Context(), call); err == nil || !strings.Contains(err.Error(), "work_context") {
		t.Fatalf("status saved or misleading refusal: %v", err)
	}
	for _, note := range []struct{ text, by string }{
		{"GB-123 已上线", ""}, {"GB-124 已交付，用户要求保留全部附件", ""}, {"GB-125 已发布", "user"},
	} {
		_, err := r.memory.lib.Add(memory.Change{Scope: memory.Group(room), Actor: memory.User, Label: "test", Text: note.text,
			Meta: []memory.Pair{{Key: "source", Value: "part 1 #1"}, {Key: "by", Value: note.by}}})
		if err != nil {
			t.Fatal(err)
		}
	}
	out, err := r.memory.render(id, "fixture", cli.KindCodex, nil)
	if err != nil || strings.Contains(out.Data, "GB-123") || !strings.Contains(out.Data, "GB-124") || !strings.Contains(out.Data, "GB-125") {
		t.Fatalf("context %s: %v", out.Data, err)
	}
	view, err := r.memory.view(object{"roomId": room})
	if err != nil || !strings.Contains(string(mustJSON(view["entries"])), "GB-123") {
		t.Fatalf("lost prior notes: %v", err)
	}
}
