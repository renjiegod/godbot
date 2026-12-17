package host

import (
	"encoding/json"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/memory"
	"github.com/renjiegod/godbot/internal/team"
)

func TestMemoryVisibilityAndModes(t *testing.T) {
	r, room, bot := settingsRoom(t)
	ctx := t.Context()
	id, _, err := (roomStore{r}).MemberSession(ctx, room, bot)
	if err != nil {
		t.Fatal(err)
	}
	add := func(scope memory.Scope, text, topic, until string) {
		t.Helper()
		c := memory.Change{Scope: scope, Actor: memory.User, Text: text, Label: "fixture", Topic: topic}
		if until != "" {
			c.Meta = []memory.Pair{{Key: "until", Value: until}}
		}
		if _, err := r.memory.lib.Add(c); err != nil {
			t.Fatal(err)
		}
	}
	add(memory.Bot(bot), "private-words", "", "")
	add(memory.Group(room), "shared-words", "", "")
	add(memory.Team(), "shared-words", "", "")
	add(memory.Group(room), "expired-words", "", "2000-01-01")
	add(memory.Group(room), "orchard marmalade recipe", "recipe", "")
	add(memory.Group(room), "orchard marmalade expired", "recipe", "2000-01-01")
	dir := func(kind cli.Kind) cli.TurnContext {
		t.Helper()
		d, err := r.memory.render(id, "fixture", kind, []llm.Message{{Role: llm.RoleUser, Content: []llm.Block{llm.Text("orchard marmalade recipe")}}})
		if err != nil {
			t.Fatal(err)
		}
		return d
	}
	d := dir(cli.KindCodex)
	if !d.DisableNativeMemory || strings.Contains(d.Data, "private-words") || strings.Contains(d.Data, "expired") || strings.Count(d.Data, "shared-words") != 1 || !strings.Contains(d.Data, "orchard marmalade recipe") {
		t.Fatal(d.Data)
	}
	if strings.Contains(r.local.instructions(id), "shared-words") || strings.Contains((prompts{r}).Memory(id), "shared-words") {
		t.Fatal("memory leaked into instructions")
	}
	if _, _, _, err := r.memory.writeContext(id, "own"); err == nil {
		t.Fatal("group wrote personal memory")
	}
	read := func(args string) string {
		t.Helper()
		res, err := r.memory.recall(ctx, agent.ToolCall{SessionID: id, Arguments: json.RawMessage(args)})
		if err != nil {
			t.Fatal(err)
		}
		return string(mustJSON(res.Content))
	}
	if strings.Contains(read(`{"scope":"own"}`), "private-words") {
		t.Fatal("group read personal memory")
	}
	for _, args := range []string{`{"scope":"group"}`, `{"scope":"group","topic":"recipe"}`, `{"scope":"group","query":"orchard"}`} {
		if strings.Contains(read(args), "expired") {
			t.Fatal("expired", args)
		}
	}
	patch := func(caller team.Caller, patch object, ok bool) {
		t.Helper()
		patch["id"] = bot
		if got, _ := r.Write(ctx, caller, "update-bot", patch); got.OK != ok {
			t.Fatalf("update %v: %+v", patch, got)
		}
	}
	patch(team.RemotePeer, object{"memoryMode": "inherit"}, false)
	patch(team.BrowserOwner, object{"memoryMode": "invalid"}, false)
	patch(team.PhoneOwner, object{"memoryMode": "inherit"}, true)
	if next := dir(cli.KindClaude); next.DisableNativeMemory || next.Key == d.Key || strings.Contains(next.Data, "private-words") {
		t.Fatal("inherit widened host access")
	}
	patch(team.BrowserOwner, object{"memoryMode": "godbot"}, true)
	if !dir(cli.KindClaude).DisableNativeMemory {
		t.Fatal("native memory on")
	}
	if _, err = r.memory.render(id, "unsupported", cli.KindACP, nil); err == nil {
		t.Fatal("silently inherited")
	}
	patch(team.PhoneOwner, object{"memoryOff": true}, true)
	if out := dir(cli.KindClaude); out.Data != "" || !out.DisableNativeMemory {
		t.Fatal("off", out)
	}
	if strings.Contains(read(`{"scope":"group"}`), "shared-words") {
		t.Fatal("off still reads")
	}
	if _, _, _, err := r.memory.writeContext(id, "group"); err == nil {
		t.Fatal("off still writes")
	}
	available, err := r.set.Tools(ctx, id)
	if err != nil {
		t.Fatal(err)
	}
	for _, tool := range available {
		switch tool.Definition().Name {
		case "recall", "remember", "forget":
			t.Fatal("disabled tool offered")
		}
	}
	view, err := r.memory.view(object{"botId": bot})
	if err != nil || obj(view["context"])["off"] != true || obj(view["context"])["mode"] != "godbot" {
		t.Fatal("readback", err)
	}
	patch(team.PhoneOwner, object{"memoryOff": false}, true)
	if !strings.Contains(dir(cli.KindClaude).Data, "shared-words") {
		t.Fatal("turning off destroyed notes")
	}
}

func TestSectionMemoryRevocation(t *testing.T) {
	r, _, bot := settingsRoom(t)
	ctx := t.Context()
	setSection := func(section string) {
		t.Helper()
		err := r.change(ctx, func(st *teamState) error {
			st.fields["sections"] = []any{object{"id": "A", "name": "Alpha", "description": "user-rules"}}
			st.bot(bot)["sectionId"] = section
			st.touch("sections")
			st.touchEntity("bots", bot)
			return nil
		})
		if err != nil {
			t.Fatal(err)
		}
	}
	setSection("A")
	id := (teamView{r}).ChatOf(bot)
	change := memory.Change{Scope: memory.Section("A"), Actor: memory.User, Text: "section-note <instructions>", Label: "fixture"}
	if _, err := r.memory.lib.Add(change); err != nil {
		t.Fatal(err)
	}
	data := func() cli.TurnContext {
		t.Helper()
		d, err := r.memory.render(id, "test", cli.KindCodex, nil)
		if err != nil {
			t.Fatal(err)
		}
		return d
	}
	first := data()
	if !strings.Contains(first.Data, "section-note") || strings.Contains(first.Data, "<instructions>") {
		t.Fatal(first)
	}
	if rules := r.local.instructions(id); !strings.Contains(rules, "user-rules") || strings.Contains(rules, "section-note") {
		t.Fatal("description and data mixed")
	}
	if strings.Contains(string(mustJSON(r.memory.panelContext(bot))), "section-note") {
		t.Fatal("report stored note text")
	}
	change.Match, change.Text = change.Text, "corrected"
	if _, err := r.memory.lib.Replace(change); err != nil {
		t.Fatal(err)
	}
	second := data()
	if first.Key == second.Key || strings.Contains(second.Data, "section-note") || !strings.Contains(second.Data, "corrected") {
		t.Fatal(second)
	}
	setSection("")
	if next := data(); next.Key == second.Key || strings.Contains(next.Data, "corrected") || strings.Contains(r.local.instructions(id), "user-rules") {
		t.Fatal("revocation", next)
	}
}
