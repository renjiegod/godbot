package team

import (
	"errors"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/turns"
)

// DelegateRoom is called under the turn engine lock, like RoomStepText.
// Keep target identity separate from the public text, including any quoted names.
func (r *Rounds) DelegateRoom(sessionID string, info turns.Source, id, text string) (*turns.RoomFollowup, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	room, sender, ok := r.memberIn(sessionID, info)
	peer, known := room.Member(r.cfg.Store, id)
	if !ok || !known || !room.has(id) || sender.ID == id || strings.TrimSpace(text) == "" || r.closed {
		return nil, errors.New("choose another current group member")
	}
	if info.AskedBy == id {
		return nil, errors.New("reply with the result instead of delegating back to the requester")
	}
	if info.GodbotInitiator != nil && (info.GodbotInitiator.RemoteBot || info.GodbotInitiator.ReadOnly) && room.Remote[id].MembershipID != "" {
		return nil, errors.New("this conversation cannot delegate across devices")
	}
	if !strings.HasPrefix(text, "@"+peer.Name+" ") {
		text = "@" + peer.Name + " " + text
	}
	post := Post{BotID: sender.ID, Name: sender.Name, Member: true, Parent: info.GroupParent, Text: text,
		Route: &turns.GroupRoute{IDs: []string{id}, Reason: "delegate"}, Targets: []RoundMember{peer}, Initiator: info.GodbotInitiator}
	rd := r.running[room.ID]
	if rd != nil && rd.ctx.Err() != nil {
		return nil, errors.New("group discussion stopped")
	}
	if rd == nil || rd.closed {
		// A long-running member can still hand off after its initial round closed.
		if room.Session == "" {
			return nil, errors.New("group session unavailable")
		}
		// The engine already holds its lock. Return the message so it can
		// persist the follow-up synchronously before acknowledging this tool.
		return r.roomFollowup(room, sender, post), nil
	}
	if wouldCycle(rd, sender.ID, id) {
		return nil, errors.New("group delegation would create a cycle; return your result to the requester")
	}
	if !r.permitted(rd, sender.ID, peer) {
		return nil, errors.New("automatic group call limit reached")
	}
	if post.Parent == 0 {
		post.Parent = rd.startSeq
	}
	r.sayPost(room, sender, post)
	r.callIn(rd, post.Targets, sender.Name+" assigned this to you", sender.ID, false)
	r.track(rd, post.Parent, post.Targets, sender.ID)
	return nil, nil
}

// Every unreturned assignment is an edge from requester to assignee.
func wouldCycle(rd *round, from, to string) bool {
	seen := map[string]bool{to: true}
	for changed := true; changed; {
		changed = false
		for _, s := range rd.slots {
			if s.by != "" && !s.returned && seen[s.by] && !seen[s.id] {
				seen[s.id] = true
				changed = true
			}
		}
	}
	return seen[from]
}

// Return results from the leaves upwards. If A tasked B and B tasked C,
// let B review C before A sees B's conclusion. Siblings share one review.
func (r *Rounds) returnDelegations(room RoundRoom, rd *round) bool {
	pending := make(map[string]bool)
	for _, s := range rd.slots {
		if s.by == "" || s.returned {
			continue
		}
		switch s.status {
		case "working", "waiting-approval", "missed", "cancelled":
			// Late replies have their own return path.
			s.returned = true
		default:
			if !room.has(s.by) {
				s.returned = true
			} else {
				pending[s.by] = true
			}
		}
	}
	// Hold the entire batch if any assignee has outstanding work of its own.
	for _, s := range rd.slots {
		if s.by != "" && !s.returned {
			if _, waiting := pending[s.id]; waiting {
				pending[s.by] = false
			}
		}
	}
	var callers []string
	for _, s := range rd.slots {
		if s.returned || !pending[s.by] {
			continue
		}
		s.returned = true
		member, ok := room.Member(r.cfg.Store, s.by)
		if !ok {
			continue
		}
		if !slices.Contains(callers, s.by) {
			callers = append(callers, s.by)
			r.callIn(rd, []RoundMember{member}, "Review the results of your delegation in the group. Report the outcome or a blocker. Do not repeat the same assignment.", "", false)
		}
		r.track(rd, s.parent(), []RoundMember{member}, "")
	}
	return len(callers) > 0
}
