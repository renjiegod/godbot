package host

import (
	"context"
	"regexp"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

// Serialize admission within one room. The turn engine deduplicates delivery,
// but a retry must not spend tokens on a new classification either.
func (r *Runtime) beginGroupInput(ctx context.Context, roomID, sessionID, requestID string) (func(), error) {
	done := make(chan struct{})
	for {
		other, loaded := r.groupInputs.LoadOrStore(roomID, done)
		if !loaded {
			break
		}
		select {
		case <-ctx.Done():
			return nil, ctx.Err()
		case <-other.(chan struct{}):
		}
	}
	release := func() { r.groupInputs.Delete(roomID); close(done) }
	receipt, err := r.engine.ChatInput(ctx, []string{sessionID}, requestID)
	if err != nil || receipt.Status != "unknown" {
		release()
		return nil, err
	}
	return release, nil
}

type groupPlan struct {
	room                                       object
	members                                    []team.RoundMember
	roles                                      []object
	ids                                        []string
	admin, mode, model, leadSession, leadModel string
}

func (r *Runtime) groupPlan(id string) groupPlan {
	var p groupPlan
	r.read(func(st *teamState) {
		room := st.room(id)
		if room == nil {
			return
		}
		p.room = cloneObject(pick(room, []string{"id", "name", "sessionId", "log"}))
		p.admin, p.mode = str(room["admin"]), team.RoomMode(room)
		p.model = str(obj(st.fields["prefs"])["defaultBotModel"])
		for _, id := range strs(room["members"]) {
			bot := groupBot(st, room, id)
			if bot == nil {
				continue
			}
			p.ids = append(p.ids, id)
			p.members = append(p.members, team.RoundMember{ID: id, Name: str(bot["name"])})
			// The classifier sees public roles, never a member's private instructions.
			p.roles = append(p.roles, object{"id": id, "name": bot["name"], "role": clip(str(bot["role"]), 160), "brief": clip(str(bot["brief"]), 240)})
			if id == p.admin {
				p.leadSession = currentPart(bot)
				p.leadModel = firstString(bot["model"], bot["appliedModel"])
			}
		}
	})
	return p
}

func routeTo(reason string, ids ...string) *turns.GroupRoute {
	return &turns.GroupRoute{IDs: append([]string{}, ids...), Reason: reason}
}

func (p groupPlan) selected(value any) (*turns.GroupRoute, error) {
	list, ok := value.([]any)
	if !ok || len(list) > roomMaxMembers {
		return nil, invalid("Choose recipients from this group.")
	}
	route := routeTo("manual")
	for _, raw := range list {
		id := str(raw)
		if !slices.Contains(p.ids, id) || slices.Contains(route.IDs, id) {
			return nil, refused("Group membership changed. Choose recipients again.")
		}
		route.IDs = append(route.IDs, id)
	}
	return route, nil
}

// planGroupRoute is shared by preview and send. A preview without decide never
// sends a draft to a model. An explicitly empty list means record only.
func (r *Runtime) planGroupRoute(ctx context.Context, roomID, text string, body object, decide bool) (*turns.GroupRoute, error) {
	p := r.groupPlan(roomID)
	if p.room == nil {
		return nil, refused("Unknown group chat")
	}
	if err := r.checkRoomText(roomID, text); err != nil {
		return nil, err
	}
	if ids, ok := body["groupRecipients"]; ok {
		return p.selected(ids)
	}
	all, named := team.RoomMentions(text, p.members)
	if all {
		return routeTo("all", p.ids...), nil
	}
	if len(named) > 0 {
		route := routeTo("mention")
		for _, m := range named {
			route.IDs = append(route.IDs, m.ID)
		}
		return route, nil
	}
	hasAdmin := slices.Contains(p.ids, p.admin)
	switch p.mode {
	case "mentions":
		return routeTo("mentions"), nil
	case "smart":
		if !hasAdmin {
			return routeTo("unavailable"), nil
		}
	case "admin":
		if hasAdmin {
			return routeTo("admin", p.admin), nil
		}
	}
	if p.mode != "smart" {
		route := routeTo("everyone", p.ids...)
		if hasAdmin {
			route.IDs = append([]string{p.admin}, slices.DeleteFunc(route.IDs, func(id string) bool { return id == p.admin })...)
		}
		route.Ordered = len(route.IDs) > 1
		return route, nil
	}
	if parent := team.ReplySequence(text); parent > 0 {
		// An explicit reply must never be silently sent to a different author.
		for _, line := range r.ledger.lines("group-" + roomID) {
			n, _ := integer(line["seq"])
			if n != parent {
				continue
			}
			if id := str(line["botId"]); id != "" {
				if !slices.Contains(p.ids, id) {
					return nil, refused("The author left the group. Choose another recipient.")
				}
				return routeTo("reply", id), nil
			}
			if ids := strs(obj(line["groupRoute"])["ids"]); len(ids) > 0 && p.validIDs(ids) {
				return routeTo("reply", ids...), nil
			}
			break
		}
	}
	if route := r.groupFollowUp(ctx, p, text); route != nil {
		return route, nil
	}
	if strings.TrimSpace(text) == "" || strings.Contains(text, "dsh-session:") || len(p.ids) < 2 {
		return routeTo("fallback", p.admin), nil
	}
	if !decide {
		return routeTo("pending"), nil
	}
	route := r.classifyGroup(ctx, p, text)
	if ctx.Err() != nil {
		return nil, ctx.Err()
	}
	now := r.groupPlan(roomID)
	if now.mode != p.mode || now.admin != p.admin || roomPart(now.room) != roomPart(p.room) || !slices.Equal(now.members, p.members) {
		return nil, refused("The group changed. Send the message again.")
	}
	if route == nil {
		return routeTo("fallback", p.admin), nil
	}
	return route, nil
}

func (p groupPlan) validIDs(ids []string) bool {
	for i, id := range ids {
		if !slices.Contains(p.ids, id) || slices.Contains(ids[:i], id) {
			return false
		}
	}
	return true
}

var groupCardRef = regexp.MustCompile(`(?i)\bGB-([1-9][0-9]{0,14})\b`)
var groupContinue = regexp.MustCompile(`(?i)^(?:请|麻烦)?(?:继续(?:查|检查|排查|修复|处理|做|跟进|执行|上次|刚才|刚刚|之前|前面|往下|吧|一下|看|[，。！？、,.![:space:]]|$)|接着(?:查|做|上次|刚才|之前|处理|执行|看|说)|刚才(?:的|那个)|进展如何|还有进展吗|(?:continue|resume|keep going|go on|any updates?|what about that)\b)`)

// Only room-owned work is eligible. Referencing a private card must not
// reveal its owner or route the group to a private conversation.
func (r *Runtime) groupFollowUp(ctx context.Context, p groupPlan, text string) *turns.GroupRoute {
	refs := groupCardRef.FindAllStringSubmatch(text, roomMaxMembers+1)
	follow := groupContinue.MatchString(strings.TrimSpace(text))
	if len(refs) == 0 && !follow {
		return nil
	}
	roomID := str(p.room["id"])
	if len(refs) > 0 {
		if len(refs) > roomMaxMembers {
			return routeTo("fallback", p.admin)
		}
		ids := []string{}
		for _, ref := range refs {
			var id string
			err := r.home.Main.QueryRowContext(ctx, `SELECT json_extract(summary,'$.owner') FROM board_cards WHERE number=? AND json_extract(summary,'$.room')=?`, ref[1], roomID).Scan(&id)
			if err != nil || !slices.Contains(p.ids, id) {
				return routeTo("fallback", p.admin)
			}
			if !slices.Contains(ids, id) {
				ids = append(ids, id)
			}
		}
		return routeTo("task", ids...)
	}
	// A unique active owner is stronger evidence than the most recent speaker.
	if r.home != nil && r.home.Main != nil {
		var owner string
		err := r.home.Main.QueryRowContext(ctx, `SELECT min(json_extract(summary,'$.owner')) FROM board_cards
   WHERE json_extract(summary,'$.room')=? AND json_extract(summary,'$.lifecycleState') IN ('running','waiting','blocked','queued')
   HAVING count(DISTINCT json_extract(summary,'$.owner'))=1`, roomID).Scan(&owner)
		if err == nil && slices.Contains(p.ids, owner) {
			return routeTo("task", owner)
		}
	}
	// Prefer the last addressed user turn over incidental progress by helpers.
	for _, line := range slices.Backward(objects(p.room["log"])) {
		if line["kind"] != nil || str(line["who"]) != "User" || line["botId"] != nil {
			continue
		}
		if route := obj(line["groupRoute"]); route != nil {
			ids := strs(route["ids"])
			if len(ids) == 0 {
				continue
			}
			if p.validIDs(ids) {
				return routeTo("followup", ids...)
			}
			return routeTo("fallback", p.admin)
		}
		break
	}
	return nil
}
