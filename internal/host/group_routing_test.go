package host

import (
	"slices"
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

func TestGroupRoutingDecisions(t *testing.T) {
	p := groupPlan{admin: "a", ids: []string{"a", "b", "c"}}
	for _, tc := range []struct {
		reply, why string
		ids        []string
	}{
		{`{"id":"b","confidence":0.8}`, "smart", []string{"b"}},
		{`{"action":"members","ids":["b","c"],"confidence":0.75}`, "smart", []string{"b", "c"}},
		{`{"action":"admin","confidence":0.8}`, "coordinate", []string{"a"}},
		{`{"action":"none","confidence":0.99}`, "silent", []string{}},
		{`{"action":"members","ids":["b","x"],"confidence":1}`, "", nil},
		{`{"action":"members","ids":["b","b"],"confidence":1}`, "", nil},
		{`{"action":"none","confidence":0.8}`, "", nil},
		{`{"action":"none","ids":["c"],"confidence":1}`, "", nil},
		{`{"action":"members","ids":[],"confidence":1}`, "", nil},
		{`{"action":"all","confidence":1}`, "", nil},
		{`{"id":"b","confidence":0.74}`, "", nil},
		{`{"id":"b","confidence":1.01}`, "", nil},
		{"bad json", "", nil},
	} {
		result := p.parseChoice(tc.reply)
		if tc.why == "" {
			if result != nil {
				t.Fatalf("unsafe decision %s: %+v", tc.reply, result)
			}
		} else if result == nil || result.Reason != tc.why || !slices.Equal(result.IDs, tc.ids) || result.IDs == nil {
			t.Fatalf("%s: %+v", tc.reply, result)
		}
	}
}

func TestGroupRoutingPreviewAndReply(t *testing.T) {
	r, id, b := settingsRoom(t)
	p := r.groupPlan(id)
	a, c := p.ids[0], p.ids[2]
	ctx := t.Context()
	update := func(patch object) {
		patch["id"] = id
		if _, err := r.updateRoom(ctx, patch); err != nil {
			t.Fatal(err)
		}
	}
	update(object{"admin": a, "mode": "smart"})
	check := func(text, reason string, body object, ids ...string) {
		t.Helper()
		result, err := r.planGroupRoute(ctx, id, text, body, false)
		if err != nil || result.Reason != reason || !slices.Equal(ids, result.IDs) {
			t.Fatalf("%q: %+v %v, want %s %v", text, result, err, reason, ids)
		}
	}
	check("choose who", "pending", nil)
	check("review @Cara @Bob @Cara", "mention", nil, c, b)
	check("@all check", "all", nil, a, b, c)
	check("> quote @Bob\n@Cara review", "mention", nil, c)
	check("@Bob", "manual", object{"groupRecipients": []any{c}}, c)
	check("@all", "manual", object{"groupRecipients": []any{}})
	for _, bad := range []any{nil, "b", []any{"x"}, []any{b, b}, []any{123}} {
		if _, err := r.planGroupRoute(ctx, id, "x", object{"groupRecipients": bad}, false); err == nil {
			t.Fatalf("accepted %v", bad)
		}
	}
	store := roomStore{r}
	store.Say(id, team.Line{"who": "User", "text": "one", "groupRoute": object{"ids": []any{b}}})
	n := store.Say(id, team.Line{"who": "Cara", "botId": c, "text": "note"})
	check("继续查刚才的问题", "followup", nil, b)
	prefix := "↪ #" + textNum(n) + " "
	check(prefix+"what else?", "reply", nil, c)
	check(prefix+"@Bob what else?", "mention", nil, b)
	update(object{"mode": "mentions"})
	check("anything", "mentions", nil)
	check("@Bob hello", "mention", nil, b)
	update(object{"mode": "everyone"})
	check("any question", "everyone", nil, a, b, c)
	update(object{"mode": "admin"})
	check("hello", "admin", nil, a)
	if err := r.setRoomRouting(ctx, id, true); err != nil {
		t.Fatal(err)
	}
	check("hello", "pending", nil)
	update(object{"mode": "admin"})
	check("hello", "admin", nil, a)
	if err := r.change(ctx, func(st *teamState) error {
		st.room(id)["godbotAutoRoute"] = true
		st.touchEntity("rooms", id)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	check("hello", "pending", nil)
	update(object{"admin": nil})
	check("hello", "mentions", nil)
	if _, err := r.updateRoom(ctx, object{"id": id, "mode": "smart"}); err == nil {
		t.Fatal("smart without fallback")
	}
	check("hello", "mentions", nil)
}

func TestGroupFollowUpUsesRoomOwnersOnly(t *testing.T) {
	r, id, b := settingsRoom(t)
	p := r.groupPlan(id)
	a, c := p.ids[0], p.ids[2]
	p.admin = a
	add := func(number int, room, owner, state string) {
		t.Helper()
		if err := r.board.transact(func(tx *btx) {
			card := object{"owner": owner, "room": room, "lifecycleState": state}
			tx.exec("INSERT INTO board_cards(number,kind,scope,source_id,meta,summary) VALUES (?,'work','',?,'{}',?)", number, textNum(number), string(mustJSON(card)))
		}); err != nil {
			t.Fatal(err)
		}
	}
	add(2101, id, b, "running")
	add(2102, "", c, "running")
	add(2103, "other", c, "running")
	add(2104, id, c, "done")
	add(2105, id, "gone", "done")
	for _, tc := range []struct {
		text, reason string
		ids          []string
	}{
		{"继续排查", "task", []string{b}},
		{"看一下 GB-2104", "task", []string{c}},
		{"GB-2104 and gb-2101 plus GB-2104", "task", []string{c, b}},
		{"GB-2102", "fallback", []string{a}},
		{"GB-2103", "fallback", []string{a}},
		{"GB-2105", "fallback", []string{a}},
		{"GB-2101 GB-2102", "fallback", []string{a}},
	} {
		result := r.groupFollowUp(t.Context(), p, tc.text)
		if result == nil || result.Reason != tc.reason || !slices.Equal(tc.ids, result.IDs) {
			t.Fatalf("follow-up %q: %+v, want %s %v", tc.text, result, tc.reason, tc.ids)
		}
	}
}
