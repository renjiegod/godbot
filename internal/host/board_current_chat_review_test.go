package host

import (
	"testing"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

func TestBoardStartupAndSyncLeaveExistingReviewsAlone(t *testing.T) {
	ctx := t.Context()
	home, err := store.OpenHome(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer home.Close()
	r, err := Open(ctx, Config{Home: home})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	service := team.NewService(team.NewRepository(home, nil), team.Config{Writer: r})
	r.SetTeam(service)

	createBot := func(name string) string {
		t.Helper()
		bot, err := r.createBot(ctx, botOptions{name: name, workDir: t.TempDir()})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	author := createBot("Review evidence author")
	reviewer := createBot("Former independent reviewer")
	view := teamView{r}
	b := r.board

	type storedReview struct {
		number           int64
		meta, summary    string
		version, history string
		routes           int64
	}
	readReview := func(tx *btx, number int64) storedReview {
		row := tx.card(number)
		history := tx.row("SELECT json_group_array(data) AS data FROM (SELECT data FROM board_work_log WHERE number=? ORDER BY seq)", number)
		routes := tx.row("SELECT count(*) AS count FROM board_comment_routes WHERE number=?", number)
		return storedReview{number: number, meta: row.metaText, summary: str(row.summaryJS), version: str(row.summary()["version"]),
			history: str(history["data"]), routes: num(routes["count"])}
	}
	var original []storedReview
	withBoard := func(fn func(*btx)) {
		t.Helper()
		b.mu.Lock()
		defer b.mu.Unlock()
		if err := b.transact(fn); err != nil {
			t.Fatal(err)
		}
	}
	withBoard(func(tx *btx) {
		env := b.env()
		for _, scenario := range []string{"unassigned", "assigned"} {
			item := b.life.create(tx, env, "previous-review/"+scenario, createOptions{
				owner: author, sessionID: view.ChatOf(author), source: "chat",
				title: scenario + " pending review", criteria: "Confirm both receipts match.", planned: true,
			})
			meta := tx.card(item.number).meta()
			if !b.life.move(tx, env, item.number, meta, "queue", nil) ||
				!b.life.move(tx, env, item.number, meta, "start", nil) ||
				!b.life.stage(tx, env, item.number, meta, "Both saved receipts show the same total.", nil, object{"botId": author}, author) ||
				!b.life.report(tx, env, item.number, meta) {
				t.Fatalf("could not set up the pending review fixture %q", scenario)
			}
			if scenario == "assigned" {
				// A review assignment left by the previous host version.
				workOfMeta(meta)["botReview"] = object{
					"id": "board-review/previous-assignment", "botId": reviewer, "state": "assigned",
					"evidenceRevision": float64(1), "sessionId": view.ChatOf(reviewer), "delivered": true,
				}
				b.life.write(tx, env, item.number, meta, "", nil)
				summary := tx.card(item.number).summary()
				summary["nextActor"] = reviewer
				tx.exec("UPDATE board_cards SET summary=? WHERE number=?", string(mustJSON(summary)), item.number)
			}
			original = append(original, readReview(tx, item.number))
		}
	})

	if err := r.Start(ctx); err != nil {
		t.Fatal(err)
	}
	b.flush()
	b.mu.Lock()
	b.sync()
	b.mu.Unlock()
	legacy := original[1]
	result := service.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "board-item", Payload: mustJSON(object{"id": cardID(legacy.number)})})
	if !result.OK || result.Value == nil {
		t.Fatalf("owner could not read the existing review: %+v", result.Error)
	}
	detail := parseObject(string(mustJSON(*result.Value)))
	if detail["nextActor"] != "user" || detail["lifecycleState"] != "review" {
		t.Fatalf("owner's review still shows the legacy reviewer: next actor %v, state %v", detail["nextActor"], detail["lifecycleState"])
	}
	withBoard(func(tx *btx) {
		for _, prior := range original {
			got := readReview(tx, prior.number)
			if got != prior {
				t.Errorf("startup, sync or read changed %s (metadata: %t, summary: %t, history: %t, comment routes: %d → %d)",
					cardID(prior.number), prior.meta != got.meta, prior.summary != got.summary, prior.history != got.history, prior.routes, got.routes)
			}
		}
	})

	review := service.Call(ctx, team.BrowserOwner, team.Request{Endpoint: "board-action", Payload: mustJSON(object{
		"id": cardID(legacy.number), "op": "approve", "version": legacy.version,
		"evidenceRevision": 1, "requestId": "approve-previous-review", "text": "Verified the matching receipts.",
	})})
	if !review.OK {
		t.Fatalf("owner could not approve the existing review: %+v", review.Error)
	}
	withBoard(func(tx *btx) {
		row := tx.card(legacy.number)
		if state := workOfMeta(row.meta())["state"]; state != "done" {
			t.Fatalf("owner's review did not complete the card: %v", state)
		}
		entry := tx.row("SELECT data FROM board_work_log WHERE number=? ORDER BY seq DESC LIMIT 1", legacy.number)
		log := parseObject(str(entry["data"]))
		if log["kind"] != "approve" || log["actor"] != "user" || num(log["version"]) != 1 {
			t.Fatalf("owner approval was not recorded in the review history: %v", log)
		}
	})
}
