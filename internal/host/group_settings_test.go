package host

import (
	"context"
	"encoding/json"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func settingsRoom(t *testing.T) (*Runtime, string, string) {
	t.Helper()
	r, _ := openConnectorRuntime(t)
	var members []string
	for _, name := range []string{"Anna", "Bob", "Cara"} {
		bot, err := r.createBot(t.Context(), botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		members = append(members, str(bot["id"]))
	}
	room, err := r.createRoom(t.Context(), object{"members": anys(members)})
	if err != nil {
		t.Fatal(err)
	}
	return r, str(room["id"]), members[1]
}

func TestRoomFolderSavedAndUsedByMembers(t *testing.T) {
	r, roomID, member := settingsRoom(t)
	ctx := t.Context()
	personal := resolvedFolder(t.TempDir())
	if _, err := r.updateBot(ctx, object{"id": member, "workDir": personal}); err != nil {
		t.Fatal(err)
	}
	path, err := filepath.EvalSymlinks(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	req := object{"id": roomID, "workDir": path}
	if reply, _ := r.Write(ctx, team.PhoneOwner, "update-room", req); !reply.OK {
		t.Fatal(reply.Error)
	}
	state, err := loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	place := agent.Place{RoomID: roomID, BotID: member}
	if stored, effective := state.room(roomID)["workDir"], r.workDir(place); stored != path || effective != path {
		t.Fatalf("stored %v, effective %q, want %q", stored, effective, path)
	}
	id, _, err := (roomStore{r}).MemberSession(ctx, roomID, member)
	if err != nil || (parts{r}).Cwd(id) != path {
		t.Fatalf("member's session started in %q: %v", (parts{r}).Cwd(id), err)
	}
	// The idle room itself changes part. Wait for its durable switch and
	// read the old and new headers before changing the folder again.
	waitFolder := func(previous, want string) string {
		t.Helper()
		deadline := time.Now().Add(5 * time.Second)
		for time.Now().Before(deadline) {
			var head string
			var switching bool
			r.read(func(st *teamState) {
				head = roomPart(st.room(roomID))
				_, switching = obj(st.fields["switching"])[previous]
			})
			if head != previous && !switching && (parts{r}).Cwd(head) == want {
				// The roster can already name the new part while its
				// opening handoff is still running.
				idle, cancel := context.WithDeadline(ctx, deadline)
				err := r.engine.WaitIdle(idle, head)
				cancel()
				if err != nil {
					t.Fatal(err)
				}
				return head
			}
			time.Sleep(5 * time.Millisecond)
		}
		t.Fatalf("room %s did not move from %s to folder %s", roomID, previous, want)
		return ""
	}
	head := waitFolder(roomID, path)
	req["workDir"] = r.home.Dir
	if reply, _ := r.Write(ctx, team.BrowserOwner, "update-room", req); reply.OK || r.workDir(place) != path {
		t.Fatal("an invalid folder changed the room")
	}
	req["workDir"] = nil
	if reply, _ := r.Write(ctx, team.BrowserOwner, "update-room", req); !reply.OK {
		t.Fatal(reply.Error)
	}
	waitFolder(head, r.cfg.WorkDir)
	if dir := r.workDir(place); dir != personal {
		t.Fatalf("cleared room folder resolved to %q, want the member's folder %q", dir, personal)
	}
}

func TestRejoiningRoomStartsFreshMemberSession(t *testing.T) {
	r, roomID, member := settingsRoom(t)
	ctx := t.Context()
	room := roomStore{r}
	old, _, err := room.MemberSession(ctx, roomID, member)
	if err != nil || old == "" {
		t.Fatalf("first member session: %q, %v", old, err)
	}
	parts := parts{r}
	moved, err := parts.Create(ctx, agent.Place{RoomID: roomID, BotID: member}, "")
	if err != nil {
		t.Fatal(err)
	}
	if err := parts.Move(ctx, old, moved, agent.Segment{SessionID: old}); err != nil {
		t.Fatal(err)
	}
	if botID, groupID := room.Owner(old); botID != member || groupID != roomID {
		t.Fatal("folder move detached a member still replying")
	}
	room.SetSeen(roomID, member, old, 12) // still the same membership
	room.SetSeen(roomID, member, moved, 10)
	if cursor, ok := room.Seen(roomID, member); !ok || cursor != 12 {
		t.Fatalf("member's folder switch lost the confirmed cursor: %d, %v", cursor, ok)
	}
	update := func(action string) {
		t.Helper()
		reply, _ := r.Write(ctx, team.BrowserOwner, "update-room", object{"id": roomID, action: []any{member}})
		if !reply.OK {
			t.Fatal(reply.Error)
		}
	}
	update("remove")
	for _, id := range []string{old, moved} {
		var archived bool
		if err := r.home.Main.QueryRow("SELECT archived FROM sessions WHERE id=?", id).Scan(&archived); err != nil || !archived {
			t.Fatalf("old part %s archived=%v, err=%v", id, archived, err)
		}
	}
	if botID, _ := room.Owner(old); botID != "" {
		t.Fatal("removed member still owns the old session")
	}
	update("add")
	next, _, err := room.MemberSession(ctx, roomID, member)
	if err != nil || next == "" || next == old || next == moved {
		t.Fatalf("rejoined session %q, previous %q: %v", next, old, err)
	}
	if _, err := r.engine.Deliver(ctx, turns.Delivery{To: member, SessionID: old, Role: "room", RoomID: roomID, RoundStart: 1}); err == nil {
		t.Fatal("late delivery started work on the archived member session")
	}
	room.SetSeen(roomID, member, old, 15) // a late delivery from before removal
	if cursor, ok := room.Seen(roomID, member); ok {
		t.Fatalf("rejoined member retained old cursor %d", cursor)
	}
	room.SetSeen(roomID, member, next, 20)
	if cursor, ok := room.Seen(roomID, member); !ok || cursor != 20 {
		t.Fatalf("new cursor = %d, %v", cursor, ok)
	}
}

func TestRoomMemberSessionCommitsWithMembership(t *testing.T) {
	r, roomID, member := settingsRoom(t)
	ctx := t.Context()
	room := roomStore{r}
	sessionCount := func() int {
		t.Helper()
		var count int
		if err := r.home.Main.QueryRow("SELECT count(*) FROM sessions").Scan(&count); err != nil {
			t.Fatal(err)
		}
		return count
	}
	before := sessionCount()
	_, err := r.home.Main.Exec(`CREATE TRIGGER reject_member BEFORE UPDATE ON entities WHEN NEW.kind='rooms'
		BEGIN SELECT RAISE(FAIL,'room write failed'); END`)
	if err != nil {
		t.Fatal(err)
	}
	if _, _, err := room.MemberSession(ctx, roomID, member); err == nil || sessionCount() != before {
		t.Fatalf("failed membership write left a session behind: %v", err)
	}
	if _, err := r.home.Main.Exec("DROP TRIGGER reject_member"); err != nil {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	ids := make([]string, 4)
	for i := range ids {
		wg.Go(func() {
			var err error
			ids[i], _, err = room.MemberSession(ctx, roomID, member)
			if err != nil {
				t.Error(err)
			}
		})
	}
	wg.Wait()
	for _, id := range ids {
		if id == "" || id != ids[0] {
			t.Fatalf("concurrent first turns chose different sessions: %v", ids)
		}
	}
	if count := sessionCount(); count != before+1 {
		t.Fatalf("concurrent first turns created %d rows", count-before)
	}
}

func TestGroupChangesShareOwnerAndToolState(t *testing.T) {
	r, id, bob := settingsRoom(t)
	ctx := t.Context()
	store := roomStore{r}
	room, _ := store.Room(id)
	anna, cara := room.Members[0], room.Members[2]
	update := func(caller team.Caller, patch object, want bool) {
		t.Helper()
		patch["id"] = id
		result, handled := r.Write(ctx, caller, "update-room", patch)
		if !handled || result.OK != want {
			t.Fatalf("update %v: %+v", patch, result)
		}
	}
	update(team.RemotePeer, object{"admin": bob}, false)
	update(team.BrowserOwner, object{"admin": bob, "remove": []any{cara}}, true)
	update(team.PhoneOwner, object{"remove": []any{anna}}, false)
	update(team.PhoneOwner, object{"admin": cara, "remove": []any{bob}}, false)
	session, _, err := store.MemberSession(ctx, id, bob)
	if err != nil {
		t.Fatal(err)
	}
	tool := func(session string, patch object, ok bool) {
		t.Helper()
		patch["group"] = id
		raw, _ := json.Marshal(patch)
		result, err := (teamTools{r}).RunTeamTool(ctx, agent.ToolCall{SessionID: session, Name: "update_group", Arguments: raw})
		if err != nil || len(result.Content) != 1 || strings.HasPrefix(result.Content[0].Text, "Updated ") != ok {
			t.Fatalf("tool %v: %+v %v", patch, result, err)
		}
	}
	tool(session, object{"admin": "none"}, false)
	tool(session, object{"remove_members": []string{"Bob"}}, false)
	tool(session, object{"add_members": []string{"Cara", "missing"}}, false)
	tool(session, object{"permission": "danger-full-access"}, false)
	room, _ = store.Room(id)
	if room.Admin != bob || len(room.Members) != 2 || strings.Contains(room.Name, "Cara") {
		t.Fatalf("refused edit leaked: %+v", room)
	}
	tool(session, object{"add_members": []string{"Cara"}, "admin": "Cara"}, true)
	tool(session, object{"admin": "Bob"}, false)
	room, _ = store.Room(id)
	if room.Admin != cara || len(room.Members) != 3 {
		t.Fatalf("handoff: %+v", room)
	}
	update(team.PhoneOwner, object{"remove": []any{cara}}, true)
	room, _ = store.Room(id)
	if room.Admin != "" || len(room.Members) != 2 {
		t.Fatalf("admin removal: %+v", room)
	}
	update(team.BrowserOwner, object{"add": []any{cara}}, true)
	update(team.PhoneOwner, object{"remove": []any{anna}}, true)
	room, _ = store.Room(id)
	if !slices.Equal(room.Members, []string{bob, cara}) {
		t.Fatalf("lost member edits: %+v", room)
	}
}

func TestGroupToolMainOnlySectionAndFolder(t *testing.T) {
	r, roomID, bob := settingsRoom(t)
	ctx := t.Context()
	room, _ := (roomStore{r}).Room(roomID)
	main := room.Members[0]
	if err := r.setMain(ctx, main, true, true, nil); err != nil {
		t.Fatal(err)
	}
	part := (teamView{r}).ChatOf(main)
	res, err := chatTool(t, r, part, "create_group", object{"name": "Design", "members": []string{"Bob"}, "section": "Launch"})
	if err != nil || !strings.Contains(res, "Created") {
		t.Fatalf("create: %v %s", err, res)
	}
	if _, err = r.updateRoom(ctx, object{"id": roomID, "admin": bob}); err != nil {
		t.Fatal(err)
	}
	other := (teamView{r}).ChatOf(bob)
	for _, key := range []string{"work_dir", "section"} {
		got, err := chatTool(t, r, other, "update_group", object{"group": roomID, key: ""})
		if err != nil || !strings.Contains(got, "Only a Main Bot") {
			t.Fatalf("admin %s: %s %v", key, got, err)
		}
	}
	if err = r.ensureSession(ctx, part); err != nil {
		t.Fatal(err)
	}
	path := resolvedFolder(t.TempDir())
	res, err = chatTool(t, r, part, "update_group", object{"group": roomID, "section": "launch", "work_dir": path})
	if err != nil || !strings.Contains(res, "Updated") {
		t.Fatalf("edit: %v %s", err, res)
	}
	st, err := loadState(ctx, r.home)
	if err != nil {
		t.Fatal(err)
	}
	newRoom, err := visibleToolRoom(st, "Design", main)
	if err != nil {
		t.Fatal(err)
	}
	if str(newRoom["sectionId"]) == "" || newRoom["sectionId"] != st.room(roomID)["sectionId"] || str(st.room(roomID)["workDir"]) != path || len(objects(st.fields["sections"])) != 1 {
		t.Fatalf("unexpected group settings: %+v, %+v", newRoom, st.room(roomID))
	}
	if _, err = chatTool(t, r, part, "update_group", object{"group": roomID, "section": ""}); err != nil {
		t.Fatal(err)
	}
	r.read(func(st *teamState) {
		if st.room(roomID)["sectionId"] != nil {
			t.Error("group still in section")
		}
	})
}
