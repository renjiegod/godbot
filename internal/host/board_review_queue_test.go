package host

import (
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/store"
)

func openReviewQueueFixture(t *testing.T) *Runtime {
	t.Helper()
	home, err := store.OpenHome(t.Context(), t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = home.Close() })
	r, err := Open(t.Context(), Config{Home: home})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(r.Close)
	return r
}

func insertReviewQueueCard(b *board, t *btx, env *boardEnv, author, room string) int64 {
	item := b.life.create(t, env, "test-review/"+b.r.cfg.NewID(), createOptions{
		owner: author, room: room, source: "chat", title: "Review fixture", criteria: "Confirm the outcome.", planned: true,
	})
	meta := t.card(item.number).meta()
	work := workOfMeta(meta)
	work["state"], work["evidenceRevision"], work["evidence"] = "review", float64(1), "Confirmed the outcome."
	work["proof"] = object{"requirements": work["requirements"], "botId": author}
	b.life.write(t, env, item.number, meta, "", nil)
	return item.number
}

func TestBotReviewQueueScopeAndRecovery(t *testing.T) {
	b := openReviewQueueFixture(t).board
	env := &boardEnv{
		bots: map[string]object{
			"author":   {"id": "author", "sectionId": "one"},
			"reviewer": {"id": "reviewer", "sectionId": "one", "model": "fixture-model"},
			"outsider": {"id": "outsider", "sectionId": "two", "model": "fixture-model"},
		},
		rooms:    map[string]object{"room": {"members": []any{"author", "reviewer"}, "sessions": object{"reviewer": "member-part"}}},
		allowed:  map[string]bool{"bot/author": true, "bot/reviewer": true, "bot/outsider": true, "room/room": true},
		botOrder: []string{"outsider", "author", "reviewer"},
		places: map[string]agent.Place{
			"member-part": {BotID: "reviewer", RoomID: "room"},
			"direct-part": {BotID: "reviewer"},
		},
	}
	const id = botReviewPrefix + "persisted"
	env.live = map[string]liveTurn{"member-part": {works: []string{id}}, "direct-part": {works: []string{id}}}

	b.mu.Lock()
	defer b.mu.Unlock()
	var assigned, queued, restored, released object
	var validGroup, validDirect bool
	if err := b.transact(func(t *btx) {
		number := insertReviewQueueCard(b, t, env, "author", "room")
		meta := t.card(number).meta()
		workOfMeta(meta)["botReview"] = object{"id": id, "botId": "reviewer", "state": "assigned", "evidenceRevision": float64(1),
			"sessionId": "member-part", "turnId": float64(5), "delivered": true}
		b.life.write(t, env, number, meta, "", nil)
		queuedNumber := insertReviewQueueCard(b, t, env, "author", "")
		b.queueBotReview(t, env)
		assigned = obj(workOfMeta(t.card(number).meta())["botReview"])
		queued = t.card(queuedNumber).summary()
		groupRow, _ := b.life.reviewAssignment(t, env, "member-part", cardID(number))
		directRow, _ := b.life.reviewAssignment(t, env, "direct-part", cardID(number))
		validGroup, validDirect = groupRow != nil, directRow != nil

		b.recoverBotReviews(t, env, map[string]bool{id: true})
		restored = obj(workOfMeta(t.card(number).meta())["botReview"])
		delete(env.live, "member-part")
		b.recoverBotReviews(t, env, nil)
		released = t.card(number).summary()
	}); err != nil {
		t.Fatal(err)
	}
	if str(assigned["id"]) != id || str(assigned["state"]) != "assigned" || str(queued["nextActor"]) != "reviewer" {
		t.Fatalf("review queue did not retain the current assignment and show the next reviewer: assigned=%v queued=%v", assigned, queued)
	}
	if !validGroup || validDirect {
		t.Fatalf("group claim leaked outside its member conversation: group=%t direct=%t", validGroup, validDirect)
	}
	if str(restored["state"]) != "assigned" || str(released["nextActor"]) != "user" ||
		str(released["hint"]) != "The assigned review could not be resumed after the host restarted." {
		t.Fatalf("unexpected restart routing: in recovery=%v released=%v", restored, released)
	}
}

func TestInvalidatedBotReviewDoesNotOpenConversation(t *testing.T) {
	r := openReviewQueueFixture(t)
	author, err := r.createBot(t.Context(), botOptions{name: "Review queue author", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	reviewer, err := r.createBot(t.Context(), botOptions{name: "Review queue reviewer", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	b := r.board
	for _, state := range []string{"cancelled", "planned", "new evidence"} {
		t.Run(state, func(t *testing.T) {
			var delivery botReviewDelivery
			b.mu.Lock()
			env := b.env()
			err := b.transact(func(t *btx) {
				number := insertReviewQueueCard(b, t, env, str(author["id"]), "")
				meta := t.card(number).meta()
				work := workOfMeta(meta)
				delivery = botReviewDelivery{number: number, botID: str(reviewer["id"]), id: botReviewPrefix + r.cfg.NewID()}
				work["botReview"] = object{"id": delivery.id, "botId": delivery.botID, "state": "assigned", "evidenceRevision": float64(1)}
				if state == "new evidence" {
					work["evidenceRevision"] = float64(2)
					work["ownerReviewReason"] = "The second evidence revision requires the owner."
				} else {
					work["state"] = state
				}
				b.life.write(t, env, number, meta, "", nil)
			})
			b.mu.Unlock()
			if err != nil {
				t.Fatal(err)
			}
			b.deliverBotReview(delivery)
			var routes int
			if err := r.home.Main.QueryRowContext(t.Context(), "SELECT count(*) FROM board_comment_routes WHERE number=?", delivery.number).Scan(&routes); err != nil {
				t.Fatal(err)
			}
			if routes != 0 {
				t.Fatal("an invalidated review opened a conversation")
			}
		})
	}
}
