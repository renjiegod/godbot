package host

import (
	"context"
	"encoding/json"
	"fmt"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/turns"
)

// Exercise actual model tool dispatch, team transactions, the board and both
// team readers. Nothing in this fixture contacts a release service.
func TestSessionRoutingReleaseBot(t *testing.T) {
	ctx, cancel := context.WithTimeout(t.Context(), 20*time.Second)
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
	r, err := Open(ctx, Config{Home: home, Keys: VaultKeys{Home: home, Env: func(name string) (string, bool) { return "fixture-key", name == "DEEPSEEK_API_KEY" }}})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	service := team.NewService(team.NewRepository(home, nil), team.Config{Writer: r})
	r.SetTeam(service)
	view := teamView{r}
	create := func(name string) string {
		t.Helper()
		bot, err := r.createBot(ctx, botOptions{name: name, model: "deepseek-official/deepseek-flash", workDir: t.TempDir()})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	recipient := create("Release")
	a, b := create("First"), create("Second")
	type received struct{ part, body string }
	entered := make(chan received, 8)
	replies := make(chan received, 8)
	problems := make(chan string, 8)
	release := make(chan struct{})
	defer cancel()
	model.Respond(func(callCtx context.Context, call fakemessages.Call) any {
		input, part := call.LastUserInput(), call.Session()
		switch {
		case strings.Contains(input, "[Reply from Release"):
			replies <- received{part, input}
		case strings.Contains(input, "[Already routed to godbot-release."):
			entered <- received{part, input}
			if strings.Contains(input, "publish package one") {
				select {
				case <-release:
				case <-ctx.Done():
				case <-callCtx.Done():
				}
				return "Published package one with verified artifacts."
			}
			return "Published package two with verified artifacts."
		case strings.Contains(input, "publish package "):
			for _, name := range []string{"route_to_session", "list_sessions", "list_pending_tasks"} {
				if !slices.Contains(call.ToolNames(), name) {
					problems <- "missing " + name
					return "missing tools"
				}
			}
			return []map[string]any{fakemessages.ToolUse("toolu_transfer_"+part, "route_to_session", object{"key": "godbot-release", "title": "Unified release", "reason": "shared resources"})}
		case strings.Contains(input, "toolu_transfer_"):
			problems <- input
		}
		return "Ready."
	})
	next := func(ch <-chan received) received {
		t.Helper()
		select {
		case got := <-ch:
			return got
		case issue := <-problems:
			t.Fatal(issue)
		case <-ctx.Done():
			t.Fatalf("timeout, rows %+v", r.engine.InboxRows())
		}
		return received{}
	}
	send := func(from, name string) {
		t.Helper()
		_, err := r.engine.MessageBot(ctx, view.ChatOf(from), turns.MessageBotArgs{To: "Release", Message: "publish package " + name, Title: "Package " + name,
			NewConversation: true, When: "queue", RequestID: "send-" + name, WorkIntent: "delegate", Acceptance: "Publish with verified artifacts"})
		if err != nil {
			t.Fatal(err)
		}
	}
	send(a, "one")
	first := next(entered)
	send(b, "two")
	var second turns.InboxRow
	for second.Route == nil || r.engine.Running(second.Route.Source) {
		for _, row := range r.engine.InboxRows() {
			if row.Args.From == b && row.Args.To == recipient {
				second = row
			}
		}
		select {
		case issue := <-problems:
			t.Fatal(issue)
		case unexpected := <-entered:
			t.Fatalf("concurrent execution %+v", unexpected)
		case premature := <-replies:
			t.Fatalf("early reply %+v", premature)
		case <-ctx.Done():
			t.Fatalf("no queued transfer %+v", second)
		case <-time.After(5 * time.Millisecond):
		}
	}
	if second.State != turns.RowQueued || second.Route.Target != first.part || second.Route.Source == first.part {
		t.Fatalf("second transfer %+v", second)
	}
	card := func(message string) (string, object) {
		t.Helper()
		r.board.flush()
		var n int64
		var raw string
		err := home.Main.QueryRowContext(ctx, "SELECT c.number,c.meta FROM board_cards c JOIN board_work_bindings w ON w.number=c.number WHERE w.source=?", "exchange:"+message).Scan(&n, &raw)
		if err != nil {
			t.Fatal(err)
		}
		var meta object
		if err := json.Unmarshal([]byte(raw), &meta); err != nil {
			t.Fatal(err)
		}
		return cardID(n), workOfMeta(meta)
	}
	cardID, waiting := card(second.ID)
	if waiting["state"] != "queued" || waiting["sessionId"] != first.part || waiting["execution"] != nil || waiting["evidence"] != nil {
		t.Fatalf("queued work %+v", waiting)
	}
	if part, err := (hooks{r: r}).FollowUpPart(cardID, b, recipient); err != nil || part != first.part {
		t.Fatalf("follow-up %s %v", part, err)
	}
	for _, caller := range []team.Caller{team.BrowserOwner, team.PhoneOwner} {
		page := service.Call(ctx, caller, team.Request{Endpoint: "chat", Payload: mustJSON(object{"botId": recipient, "partId": second.Route.Source, "inlineTools": true, "turnStatuses": true})})
		if !page.OK || !strings.Contains(string(mustJSON(page.Value)), fmt.Sprintf(`"targetSessionId":%q`, first.part)) {
			t.Fatalf("missing route for %v: %s", caller, mustJSON(page))
		}
	}
	close(release)
	if got := next(entered); got.part != first.part || !strings.Contains(got.body, "publish package two") {
		t.Fatalf("second delivery %+v", got)
	}
	results := map[string]string{}
	for range 2 {
		reply := next(replies)
		results[reply.part] = reply.body
	}
	if !strings.Contains(results[view.ChatOf(a)], "Published package one") || !strings.Contains(results[view.ChatOf(b)], "Published package two") {
		t.Fatalf("wrong reply recipients %v", results)
	}
	id, work := card(second.ID)
	if id != cardID || num(work["attempt"]) != 1 || work["state"] != "review" || !strings.Contains(str(work["evidence"]), "Published package two") {
		t.Fatalf("card after handoff %s %+v", id, work)
	}
}
