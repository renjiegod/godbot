package host

import (
	"context"
	"encoding/json"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func (s roomStore) SaveDeferred(id string, posts []team.Post) {
	err := s.r.change(context.WithoutCancel(s.r.ctx), func(st *teamState) error {
		room := st.room(id)
		if room == nil {
			return nil
		}
		if len(posts) == 0 {
			delete(room, "deferredPosts")
			delete(room, "waitingPosts")
		} else {
			room["deferredPosts"] = string(mustJSON(posts))
			room["waitingPosts"] = len(posts)
		}
		st.touchEntity("rooms", id)
		return nil
	})
	if err != nil {
		s.r.warn("save pending group messages: %v", err)
	}
}

func (r *Runtime) resumeGroupQueue() {
	pending := map[string][]team.Post{}
	r.read(func(st *teamState) {
		for _, room := range st.all("rooms") {
			var posts []team.Post
			if raw := str(room["deferredPosts"]); raw != "" && json.Unmarshal([]byte(raw), &posts) == nil && len(posts) > 0 {
				pending[str(room["id"])] = posts
			}
		}
	})
	for id, posts := range pending {
		r.rounds.Restore(id, posts)
	}
}

func (r *Runtime) checkRoomText(id, text string) error {
	store := roomStore{r}
	room, ok := store.Room(id)
	if !ok {
		return refused("Unknown group chat")
	}
	var members []team.RoundMember
	for _, id := range room.Members {
		if m, ok := room.Member(store, id); ok {
			members = append(members, m)
		}
	}
	if bad := team.UnknownAddress(text, members); bad != "" {
		return refusedf("%s 不在群内，请重新选择成员。Unknown group mention.", bad)
	}
	if parent := team.ReplySequence(text); parent > 0 {
		for _, line := range r.ledger.lines("group-" + id) {
			if n, _ := integer(line["seq"]); n == parent && line["kind"] == nil {
				return nil
			}
		}
		return refused("原消息不存在，请重新选择。Unknown group message.")
	}
	return nil
}

func (r *Runtime) discussionContext(roomID string, seq int64) string {
	var lines []string
	roots := map[int64]int64{}
	var root int64
	book := r.ledger.lines("group-" + roomID)
	for _, entry := range book {
		n, ok := integer(entry["seq"])
		if !ok || entry["kind"] != nil {
			continue
		}
		p, _ := integer(entry["parent"])
		roots[n] = roots[p]
		if roots[n] == 0 {
			roots[n] = n
		}
		if n == seq {
			root = roots[n]
		}
	}
	for _, entry := range book {
		if n, ok := integer(entry["seq"]); ok && root > 0 && roots[n] == root {
			lines = append(lines, headOfText(team.MemberLineText(entry), 800))
		}
	}
	if len(lines) > 12 {
		lines = append(lines[:1], lines[len(lines)-11:]...)
	}
	return strings.Join(lines, "\n")
}

// Report destinations must still belong to the original private conversation.
// RoomStore.Owner is intentionally limited to group member sessions.
func (s roomStore) ReportOwner(part string) string {
	var id string
	s.r.read(func(st *teamState) {
		owner := st.idx.owners[part]
		if owner.Kind == turns.PrivateChat && owner.RoomID == "" && st.bot(owner.BotID) != nil {
			id = owner.BotID
		}
	})
	return id
}

// Keep a bounded set of return IDs across restarts. Never log a private
// conversation ID in the public discussion.
func (r *Runtime) markGroupReport(ctx context.Context, roomID, key string, add bool) (bool, error) {
	changed := false
	err := r.change(ctx, func(st *teamState) error {
		room := st.room(roomID)
		if room == nil {
			return refused("Group no longer available")
		}
		ids := strs(room["reportIds"])
		if slices.Contains(ids, key) == add {
			return nil
		}
		if add {
			ids = append(ids, key)
		} else {
			ids = slices.DeleteFunc(ids, func(v string) bool { return v == key })
		}
		room["reportIds"] = anyList(ids[max(0, len(ids)-128):])
		changed = true
		st.touchEntity("rooms", roomID)
		return nil
	})
	return changed, err
}
