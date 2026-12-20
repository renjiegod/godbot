package host

import (
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
	"strings"
	"testing"
)

func TestPrivateChatLookupScopeAndAnchors(t *testing.T) {
	r, roomID, id := settingsRoom(t)
	v := teamView{r}
	ctx := t.Context()
	old := v.ChatOf(id)
	other, _ := v.FindBot("Anna")
	background, err := v.NewBackgroundConversation(ctx, id, "old")
	if err != nil {
		t.Fatal(err)
	}
	say := func(sid, kind, text string) {
		_, err := r.db.Append(ctx, sid, session.Draft{Type: session.TypeUserMessage, SurfaceOp: session.Append, Data: llm.Message{
			ID: r.cfg.NewID(), Role: llm.RoleUser, Source: mustJSON(object{"kind": kind}), Content: []llm.Block{llm.Text(text)},
		}})
		if err != nil {
			t.Fatal(err)
		}
	}
	say(old, "user", "old thread")
	say(background, "user", "first")
	say(background, "user", "Gemini 的 TTS 导出测试")
	say(background, "user", "AQ."+strings.Repeat("x", 40))
	say(background, "runtime-context", "Gemini hidden TTS")
	say(other.ID, "user", "Gemini leaked TTS")
	find := func(part string, args object) string {
		text, err := chatTool(t, r, part, "read_own_chat", args)
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(text, "hidden") || strings.Contains(text, "leaked") || strings.Contains(text, "AQ.") {
			t.Fatalf("private leak %q", text)
		}
		return text
	}
	text := find(old, object{"query": "tts Gemini"})
	if !strings.Contains(text, "导出测试") || !strings.Contains(text, background) {
		t.Fatal(text)
	}
	anchor := text[strings.Index(text, "[") : strings.Index(text, "]")+1]
	if got := find(old, object{"around": anchor}); !strings.Contains(got, "first") || strings.Contains(got, "old thread") {
		t.Fatal(got)
	}
	if got := find(old, object{"conversation": old}); !strings.Contains(got, "old thread") || strings.Contains(got, "导出测试") {
		t.Fatal(got)
	}
	if _, err := chatTool(t, r, old, "read_own_chat", object{"conversation": other.ID}); err == nil {
		t.Fatal("another Bot's conversation allowed")
	}
	member, _, err := (roomStore{r}).MemberSession(ctx, roomID, id)
	if err != nil {
		t.Fatal(err)
	}
	if got := find(member, object{"query": "Gemini"}); !strings.Contains(got, "导出测试") {
		t.Fatal(got)
	}
	moved := strings.Replace(anchor, "part 1 #", "part 9 #", 1)
	if got := find(old, object{"around": moved}); !strings.Contains(got, "导出测试") {
		t.Fatal("renumbered anchor", got)
	}
	if err := r.rememberSandboxSource(ctx, background); err != nil {
		t.Fatal(err)
	}
	if got := find(old, object{"query": "Gemini"}); strings.Contains(got, "导出测试") {
		t.Fatal("sandbox history was exposed")
	}
	if _, err := chatTool(t, r, old, "read_own_chat", object{"around": anchor}); err == nil {
		t.Fatal("sandbox lookup succeeded")
	}
	log := (roomStore{r}).Log(roomID)
	if last := log[len(log)-1]; last["kind"] != "lookup" || str(last["text"]) != "" {
		t.Fatalf("lookup notice %+v", last)
	}
}

func TestBotToolAuthorityAndCatalog(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	r.SetTeam(team.NewService(team.NewRepository(r.home, nil), team.Config{Writer: r}))
	ctx := t.Context()
	if err := r.bootstrap(ctx); err != nil {
		t.Fatal(err)
	}
	v := teamView{r}
	main, _ := v.FindBot(mainBotName)
	if out, err := chatTool(t, r, main.ID, "list_bot_models", object{}); err != nil || !strings.Contains(out, "deepseek-official/") {
		t.Fatalf("models %s %v", out, err)
	}
	opts := object{"name": "Researcher", "role": "Analyst", "instructions": "Look things up", "section": "Research"}
	if out, err := chatTool(t, r, main.ID, "create_bot", opts); err != nil {
		t.Fatalf("%s %v", out, err)
	}
	bot, ok := v.FindBot("Researcher")
	if !ok {
		t.Fatal("missing bot")
	}
	if _, err := chatTool(t, r, bot.ID, "create_bot", opts); err == nil || !strings.Contains(err.Error(), "Main Bot") {
		t.Fatal(err)
	}
	if _, err := chatTool(t, r, bot.ID, "update_bot", object{"bot": main.Name, "role": "changed"}); err == nil {
		t.Fatal("non-main changed another bot")
	}
	if _, err := chatTool(t, r, bot.ID, "update_bot", object{"section": "Other"}); err == nil {
		t.Fatal("non-main changed section")
	}
	if _, err := chatTool(t, r, bot.ID, "update_bot", object{"name": "News", "instructions": "News only"}); err != nil {
		t.Fatal(err)
	}
	if _, err := chatTool(t, r, main.ID, "update_bot", object{"bot": "News", "role": "Review", "section": "Research"}); err != nil {
		t.Fatal(err)
	}
	if _, err := chatTool(t, r, main.ID, "create_bot", object{"name": "Duplicate", "role": "Verify", "instructions": "Testing", "model": " local-sandbox-invalid/test"}); err == nil {
		t.Fatal("invalid sandbox allowed")
	}
	state, err := loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	saved := state.bot(bot.ID)
	if saved["role"] != "Review" || saved["instructions"] != "News only" || saved["createdBy"] != main.ID || str(saved["sectionId"]) == "" || len(objects(state.fields["sections"])) != 1 {
		t.Fatalf("unexpected saved bot %+v", saved)
	}
	for _, test := range []struct{ sid, name, want string }{{main.ID, "News", "not running"}, {main.ID, main.Name, "yourself"}, {bot.ID, main.Name, "Main Bot"}} {
		if _, err := chatTool(t, r, test.sid, "stop_bot", object{"bot": test.name, "reason": "test"}); err == nil || !strings.Contains(err.Error(), test.want) {
			t.Fatalf("%s: %v", test.name, err)
		}
	}
}
