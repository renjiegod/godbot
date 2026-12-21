package host

import (
	"context"
	"encoding/json"
	"fmt"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func (r *Runtime) groupChatTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args struct {
		Group, Message, Query string
		Recipients            []string
		Seq                   *int64
		ReportBack            bool `json:"report_back"`
	}
	if err := json.Unmarshal(call.Arguments, &args); err != nil || strings.TrimSpace(args.Group) == "" {
		return botMessageError(refused("Supply a group chat name and valid arguments."))
	}
	var room team.RoundRoom
	var sender team.RoundMember
	var member bool
	var err error
	r.read(func(st *teamState) {
		owner := st.idx.owners[call.SessionID]
		bot := st.bot(owner.BotID)
		if bot == nil || (owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember) {
			err = refused("Only a current Bot conversation can access group chats.")
			return
		}
		var target object
		target, err = visibleToolRoom(st, args.Group, owner.BotID)
		if err != nil {
			return
		}
		room = roundRoom(target)
		if call.Name == "post_to_group" && owner.RoomID != "" {
			err = refused("You are speaking in a group. Reply there directly. Use post_to_group from your own chat.")
			return
		}
		sender = team.RoundMember{ID: owner.BotID, Name: str(bot["name"])}
		member = !st.isMain(owner.BotID) && room.Admin != owner.BotID
	})
	if err != nil {
		return botMessageError(err)
	}
	if call.Name == "read_group_chat" {
		return agent.TextResult(r.readGroupChat(room, args.Seq, strings.TrimSpace(args.Query))), nil
	}
	text := strings.TrimSpace(args.Message)
	if text == "" {
		return botMessageError(refused("Write a message to post."))
	}

	origin := r.engine.CurrentOrigin(call.SessionID)
	post := team.Post{Text: text, Member: member, Initiator: origin.Delegate(sender.ID)}
	if args.Recipients != nil {
		post.Route = routeTo("invite")
		for _, name := range args.Recipients {
			m, exists := (teamView{r}).RoomTarget(room.ID, name)
			if !exists || m.ID == sender.ID || slices.Contains(post.Route.IDs, m.ID) {
				return botMessageError(refused("Choose distinct other members of this group."))
			}
			post.Route.IDs = append(post.Route.IDs, m.ID)
		}
	}
	if args.ReportBack {
		adminPostsToSelf := room.Mode == "smart" && room.Admin == sender.ID
		if (post.Route == nil && (member || room.Mode == "mentions" || adminPostsToSelf)) || (post.Route != nil && len(post.Route.IDs) == 0) {
			return botMessageError(refused("Set recipients to request a reply."))
		}
		post.ReportTo, post.ReportID = call.SessionID, r.cfg.NewID()
		if call.CallID != "" {
			identity := []string{call.SessionID, call.CallID, room.ID, text}
			if args.Recipients != nil {
				identity = append(identity, jsStringify(args.Recipients))
			}
			post.ReportID = "report-" + digestHex(mustJSON(identity))
			fresh, e := r.markGroupReport(ctx, room.ID, post.ReportID, true)
			if e != nil {
				return botMessageError(e)
			}
			if !fresh {
				return agent.TextResult("This discussion was already requested."), nil
			}
		}
	}
	if err := r.rounds.QueuePost(ctx, room, sender, post); err != nil {
		if post.ReportID != "" && call.CallID != "" {
			_, _ = r.markGroupReport(context.WithoutCancel(ctx), room.ID, post.ReportID, false)
		}
		return botMessageError(fmt.Errorf("could not post in %q: %w", room.Name, err))
	}
	if args.ReportBack {
		return agent.TextResult("Queued for discussion. One report will return here when the round closes."), nil
	}
	return agent.TextResult(fmt.Sprintf("Queued your post in %q. Replies stay in the group.", room.Name)), nil
}

func (r *Runtime) readGroupChat(room team.RoundRoom, seq *int64, query string) string {
	const limit = 30
	// The recent log only keeps the first 2000 characters. Search and exact
	// lookups need the original ledger, including messages outside that log.
	lines := roomStore{r}.Log(room.ID)
	if seq != nil || query != "" {
		if book := r.ledger.lines("group-" + room.ID); len(book) > 0 {
			lines = book
		}
	}
	var out []string
	words := strings.Fields(strings.ToLower(query))
	for _, line := range slices.Backward(lines) {
		n, ok := integer(line["seq"])
		if !ok || !memberLine(line) || line["event"] != nil {
			continue
		}
		text := str(line["text"])
		if seq != nil {
			if n == *seq {
				line["text"] = headOfText(text, 20000)
				return team.MemberLineText(line)
			}
			continue
		}
		if len(words) > 0 {
			lower := strings.ToLower(text)
			if slices.ContainsFunc(words, func(word string) bool { return !strings.Contains(lower, word) }) {
				continue
			}
		}
		short := cutLine(line)
		if short["length"] != nil {
			short["text"] = str(short["text"]) + fmt.Sprintf("… (read_group_chat with seq %d for more)", n)
		}
		out = append(out, fmt.Sprintf("#%d %s", n, team.MemberLineText(short)))
		if len(out) == limit {
			break
		}
	}
	switch {
	case seq != nil:
		return fmt.Sprintf("%q has no message %d.", room.Name, *seq)
	case query != "" && len(out) == 0:
		return fmt.Sprintf("Nothing said in %q has %q.", room.Name, query)
	case query != "":
		return fmt.Sprintf("In %q (newest first):\n%s", room.Name, strings.Join(out, "\n"))
	case len(out) == 0:
		return fmt.Sprintf("%q has no messages yet.", room.Name)
	default:
		slices.Reverse(out)
		return fmt.Sprintf("Latest in %q (oldest first):\n%s", room.Name, strings.Join(out, "\n"))
	}
}
