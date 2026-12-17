package host

import (
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/memory"
	"github.com/renjiegod/godbot/internal/team"
)

func TestDefaultMemoryPolicyAndExplicitInheritance(t *testing.T) {
	r, _, bot := settingsRoom(t)
	id := (teamView{r}).ChatOf(bot)
	mode := func() any { return r.memory.panelContext(bot)["mode"] }
	if mode() != "godbot" {
		t.Fatal(mode())
	}
	for _, kind := range []cli.Kind{cli.KindCodex, cli.KindClaude} {
		d, err := r.memory.render(id, "test", kind, nil)
		if err != nil || !d.DisableNativeMemory {
			t.Fatal(kind, d, err)
		}
	}
	if _, err := r.memory.render(id, "uncontrolled", cli.KindACP, nil); err == nil {
		t.Fatal("default silently inherited")
	}
	for _, want := range []string{"auto", "inherit"} {
		got, _ := r.Write(t.Context(), team.PhoneOwner, "update-bot", object{"id": bot, "memoryMode": want})
		d, err := r.memory.render(id, "test", cli.KindCodex, nil)
		// With no live turn the origin is unknown and therefore unattended.
		private := r.memory.policy(id)
		private.shared = false
		if !got.OK || mode() != want || err != nil || d.DisableNativeMemory != (want == "auto") || private.disableNative() || !strings.Contains(r.memory.rules(id), "Use equivalent facts once") {
			t.Fatal(want, d, err)
		}
	}
	args, err := terminalArgsFor(&terminalLease{route: "local-codex-cli", preset: "workspace-write", disableNativeMemory: true})
	if err != nil || !slices.Contains(args, "memories.use_memories=false") || !slices.Contains(args, "memories.generate_memories=false") {
		t.Fatal(args, err)
	}
}

func TestMemoryIdleReviewOnHost(t *testing.T) {
	r, _, bot := settingsRoom(t)
	ctx := t.Context()
	id := (teamView{r}).ChatOf(bot)
	r.cfg.Now = func() time.Time { return time.Date(2026, 12, 17, 4, 0, 0, 0, time.UTC) }
	scope := memory.Bot(bot)
	if _, err := r.memory.lib.Add(memory.Change{Scope: scope, Text: "old event", Actor: memory.User, Meta: []memory.Pair{{Key: "added", Value: "2000-11-01"}, {Key: "until", Value: "2000-12-17"}}}); err != nil {
		t.Fatal(err)
	}
	for _, ep := range []string{"memory-tidy", "update-bot"} {
		got, _ := r.Write(ctx, team.RemotePeer, ep, object{"id": bot, "botId": bot, "memoryUpkeepOff": true})
		if got.OK {
			t.Fatal("remote review", ep)
		}
	}
	claim, err := r.terminals.reserve(id)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = r.memory.tidy(ctx, bot, true); err == nil {
		t.Fatal("ran while busy")
	}
	r.terminals.releaseClaim(id, claim)
	r.memory.daily(ctx)
	last := r.memory.lastReview(bot)
	if last == nil || last.Count != 1 || last.Checked {
		got, err := r.memory.tidy(ctx, bot, true)
		t.Fatal("missing first idle review", last, got, err)
	}
	rows, _, err := r.memory.lib.History([]memory.Scope{scope}, "")
	if err != nil || len(rows) != 2 || rows[0].Reason != "expired" {
		t.Fatal(rows, err)
	}
	got, _ := r.Write(ctx, team.PhoneOwner, "memory-restore", object{"botId": bot, "id": rows[0].ID})
	if !got.OK {
		t.Fatal(got)
	}
	r.memory.daily(ctx)
	if *r.memory.lastReview(bot) != *last {
		t.Fatal("repeated daily job")
	}
	if report, err := r.memory.tidy(ctx, bot, true); err != nil || report.Count != 0 {
		t.Fatal(report, err)
	}
	for _, key := range []string{"memoryUpkeepOff", "memoryOff"} {
		got, _ = r.Write(ctx, team.BrowserOwner, "update-bot", object{"id": bot, key: true})
		if !got.OK {
			t.Fatal(got)
		}
		if _, err = r.memory.tidy(ctx, bot, true); err == nil {
			t.Fatal("ran when off", key)
		}
		_, _ = r.Write(ctx, team.PhoneOwner, "update-bot", object{"id": bot, key: false})
	}
}

func TestMemoryReviewOnlyVisibleIDs(t *testing.T) {
	allowed := map[string]bool{"a": true, "b": true}
	valid := `{"decisions":[{"keep":"a","retire":"b","reason":"duplicate"}]}`
	if list, ok := parseDecisions(valid, allowed, false); !ok || len(list) != 1 {
		t.Fatal(list)
	}
	for _, s := range []string{valid + "{}", strings.Replace(valid, `"a"`, `"c"`, 1), strings.Replace(valid, `"reason"`, `"text":"invented","reason"`, 1), `{"wrong":[]}`, "invalid"} {
		if _, ok := parseDecisions(s, allowed, false); ok {
			t.Fatal(s)
		}
	}
	if _, ok := parseDecisions(valid, allowed, true); ok {
		t.Fatal("write compared unrelated notes")
	}
}
