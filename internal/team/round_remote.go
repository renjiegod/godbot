package team

import (
	"context"
	"strings"

	"github.com/renjiegod/godbot/internal/turns"
)

// A remote membership belongs to one room. It is never a local Bot, a local
// session or a globally discoverable alias.
type RemoteRoomMember struct {
	Name, MembershipID, Grant string
}

func (room RoundRoom) Member(store RoomStore, id string) (RoundMember, bool) {
	if m, remote := room.Remote[id]; remote {
		return RoundMember{ID: id, Name: m.Name}, m.Name != ""
	}
	return store.Member(id)
}

// DetachRemote is called after the roster change commits. Cancel the old
// enrollment only, even if the same target has already rejoined.
func (r *Rounds) DetachRemote(roomID, membershipID string) bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	if rd := r.running[roomID]; rd != nil {
		for _, s := range rd.slots {
			if s.membershipID == membershipID && s.cancelRemote != nil {
				s.cancelRemote()
				return true
			}
		}
	}
	return false
}

// remotePrompt uses the public message text since admission. No local task
// metadata, diagnostics, pre-join quote history or attachment IDs cross hosts.
func (r *Rounds) remotePrompt(room RoundRoom, member RoundMember, rd *round, s *slot) string {
	var peers []string
	for _, m := range r.members(room) {
		if m.ID != member.ID {
			peers = append(peers, m.Name)
		}
	}
	parts := []string{"You are " + member.Name + " in the group chat " + room.Name + ". Your final answer will be posted to this group. Reply directly without a name prefix, or [PASS] to stay silent.",
		"Other members include the user and " + strings.Join(peers, ", ") + ". Use @Name in your final answer to call a member. Do not use private messages to reply."}
	if room.Notice != "" {
		parts = append(parts, "Group notice:\n"+room.Notice)
	}
	var messages []string
	for _, line := range r.unseen(room.ID, member.ID) {
		if str(line["kind"]) != "" {
			continue
		}
		text := MemberLineText(line)
		if len(rawList(line["images"]))+len(rawList(line["files"])) > 0 {
			text += " [Attachments are available only on the group host.]"
		}
		messages = append(messages, text)
	}
	parts = append(parts, "Recent group messages (oldest first):\n"+strings.Join(messages, "\n"))
	return joinNonEmpty(append(parts, placeLines(rd, s)...))
}

func (r *Rounds) remoteMemberTurn(room RoundRoom, member RoundMember, remote RemoteRoomMember, rd *round, s *slot) {
	r.mu.Lock()
	ctx, cancel := context.WithTimeout(rd.ctx, r.cfg.ReplyTimeout)
	defer cancel()
	s.membershipID, s.cancelRemote = remote.MembershipID, cancel
	current, ok := r.cfg.Store.Room(room.ID)
	if !ok || current.Remote[member.ID] != remote || !current.has(member.ID) {
		s.status = "left"
		r.mu.Unlock()
		return
	}
	restricted := rd.initiator != nil && (rd.initiator.ReadOnly || rd.initiator.RemoteBot)
	seen := r.cfg.Store.Seq(room.ID)
	prompt := r.remotePrompt(current, member, rd, s)
	r.mu.Unlock()

	started := r.now()
	var res reply
	if restricted || r.cfg.DeliverRemote == nil || remote.MembershipID == "" || remote.Grant == "" {
		res.failure = &turns.Failure{Code: "REMOTE", Message: "Cross-device messaging is unavailable for this group turn."}
	} else {
		answer, err := r.cfg.DeliverRemote(ctx, room.ID, member.ID, remote.MembershipID, remote.Grant, prompt)
		switch {
		case ctx.Err() == context.DeadlineExceeded:
			res.missed = true
		case ctx.Err() != nil:
			res.stopped = true
		case err != nil:
			res.failure = &turns.Failure{Code: "REMOTE", Message: headOf(err.Error(), 300)}
		default:
			answer = stripOwnName(member.Name, strings.TrimSpace(answer))
			res.text = &answer
			r.cfg.Store.SetSeen(room.ID, member.ID, remote.MembershipID, seen)
		}
	}
	r.mu.Lock()
	defer r.mu.Unlock()
	s.cancelRemote = nil
	current, ok = r.cfg.Store.Room(room.ID)
	if !ok || current.Remote[member.ID] != remote || !current.has(member.ID) {
		s.status = "left"
		return
	}
	if rd.ctx.Err() != nil || ctx.Err() == context.Canceled {
		s.status = "cancelled"
		return
	}
	r.finishMemberTurn(current, member, rd, s, started, res, nil, false, map[string]bool{})
}
