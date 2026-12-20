package host

import (
	"context"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
)

func chatTool(t *testing.T, r *Runtime, part, name string, args object) (string, error) {
	t.Helper()
	tools, err := r.set.Tools(t.Context(), part)
	if err != nil {
		t.Fatal(err)
	}
	for _, tool := range tools {
		if tool.Definition().Name == name {
			result, err := tool.Execute(t.Context(), agent.ToolCall{SessionID: part, Name: name, CallID: r.cfg.NewID(), Arguments: mustJSON(args)})
			if err != nil {
				return "", err
			}
			if result.IsError || len(result.Content) != 1 {
				t.Fatalf("%s: %+v", name, result)
			}
			return result.Content[0].Text, nil
		}
	}
	t.Fatalf("tool %s missing", name)
	return "", nil
}

func TestGroupChatPostFromOwnConversation(t *testing.T) {
	r, id, member := settingsRoom(t)
	store := roomStore{r}
	room, _ := store.Room(id)
	part := teamView{r}.ChatOf(member)
	groupPart, _, err := store.MemberSession(t.Context(), id, member)
	if err != nil {
		t.Fatal(err)
	}
	for _, args := range []object{{"message": "  "}, {"message": "cannot report", "report_back": true}} {
		args["group"] = room.Name
		if _, err := chatTool(t, r, part, "post_to_group", args); err == nil {
			t.Fatalf("accepted %v", args)
		}
	}
	text := "本轮简报\n第二行"
	res, err := chatTool(t, r, part, "post_to_group", object{"group": room.Name, "message": text})
	if err != nil || !strings.Contains(res, room.Name) {
		t.Fatalf("post: %s %v", res, err)
	}
	deadline := time.Now().Add(5 * time.Second)
	for store.Seq(id) == 0 && time.Now().Before(deadline) {
		time.Sleep(time.Millisecond)
	}
	lines := store.Log(id)
	if len(lines) != 1 || lines[0]["botId"] != member || lines[0]["text"] != text || lines[0]["who"] != "Bob" {
		t.Fatalf("group log: %+v", lines)
	}
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	if err := r.engine.WaitIdle(ctx, room.Session); err != nil {
		t.Fatal(err)
	}
	service := team.NewService(team.NewRepository(r.home, nil), team.Config{Writer: r})
	for _, caller := range []team.Caller{team.BrowserOwner, team.PhoneOwner} {
		reply := service.Call(ctx, caller, team.Request{Endpoint: "room-chat", Payload: mustJSON(object{"roomId": id, "partId": room.Session})})
		if !reply.OK || reply.Value == nil {
			t.Fatalf("room-chat: %+v", reply.Error)
		}
		var page struct {
			Items []object `json:"items"`
		}
		if err := decode(mustJSON(*reply.Value), &page); err != nil {
			t.Fatal(err)
		}
		items := page.Items
		if len(items) != 1 || items[0]["kind"] != "bot" || items[0]["botId"] != member || items[0]["text"] != text {
			t.Fatalf("room-chat %v: %+v", caller, *reply.Value)
		}
	}
	for _, args := range []object{{}, {"query": "第二行"}, {"query": "第二行   简报"}, {"seq": 1}} {
		args["group"] = room.Name
		res, err = chatTool(t, r, part, "read_group_chat", args)
		if err != nil || !strings.Contains(res, "Bob: "+text) {
			t.Fatalf("read %v: %s %v", args, res, err)
		}
	}
	if _, err := chatTool(t, r, groupPart, "post_to_group", object{"group": room.Name, "message": "duplicate"}); err == nil {
		t.Fatal("recursive post accepted")
	}
}

func TestGroupChatVisibilityAndHistory(t *testing.T) {
	r, id, member := settingsRoom(t)
	room, _ := roomStore{r}.Room(id)
	other, err := r.createBot(t.Context(), botOptions{name: "Other"})
	if err != nil {
		t.Fatal(err)
	}
	outside := teamView{r}.ChatOf(str(other["id"]))
	for _, tool := range []string{"post_to_group", "read_group_chat"} {
		if _, err := chatTool(t, r, outside, tool, object{"group": room.Name, "message": "no"}); err == nil || !strings.Contains(err.Error(), "Groups: none") {
			t.Fatalf("outside %s: %v", tool, err)
		}
	}
	start := strings.Repeat("文", 2100)
	store := roomStore{r}
	seq := store.Say(id, team.Line{"who": "User", "text": start + "原文结尾"})
	hidden := store.Say(id, team.Line{"who": "User", "kind": "approval", "text": "private"})
	part := teamView{r}.ChatOf(member)
	if res, err := chatTool(t, r, part, "read_group_chat", object{"group": room.Name, "seq": hidden}); err != nil || strings.Contains(res, "private") {
		t.Fatalf("hidden: %s %v", res, err)
	}
	for _, args := range []object{{"seq": seq}, {"query": "原文结尾"}, {}} {
		args["group"] = room.Name
		res, err := chatTool(t, r, part, "read_group_chat", args)
		if err != nil || !strings.Contains(res, "User: 文") || strings.Contains(res, "private") || (args["seq"] != nil && !strings.Contains(res, "原文结尾")) {
			t.Fatalf("bad history for %v: %s %v", args, res, err)
		}
	}
}
