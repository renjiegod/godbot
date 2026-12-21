package host

// The workbench inbox and group routing (src/host/team-workspace.js,
// room-routing.js): godbot/dispatch's team-workspace.inbox, .routing and .answer
// actions, and the classification that names the member a plain message to an
// admin-led group goes to when the owner turned automatic routing on.

import (
	"context"
	"encoding/json"
	"errors"
	"sort"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func (r *Runtime) dispatch(ctx context.Context, args json.RawMessage) team.Reply {
	// The shared client sends {args: {request}}; the e2e driver {request}.
	var body struct {
		Request map[string]any `json:"request"`
		Args    struct {
			Request map[string]any `json:"request"`
		} `json:"args"`
	}
	if err := json.Unmarshal(args, &body); err != nil {
		return team.Failure("bot/invalid", "dispatch needs a request.")
	}
	req := body.Request
	if req == nil {
		req = body.Args.Request
	}
	if req == nil {
		return team.Failure("bot/invalid", "dispatch needs a request.")
	}
	plainNumbers(req)
	switch action := str(req["action"]); {
	case strings.HasPrefix(action, "browser."):
		value, err := r.browserDispatch(ctx, req)
		return reply(value, err)
	case strings.HasPrefix(action, "components."):
		value, err := r.componentsDispatch(ctx, req)
		return reply(value, err)
	case strings.HasPrefix(action, "governance."):
		value, err := r.governanceDispatch(ctx, req)
		return reply(value, err)
	case strings.HasPrefix(action, "remote-agents."):
		value, err := r.remoteDispatch(ctx, req)
		return reply(value, err)
	case action == "team-workspace.management":
		snapshot, err := r.board.snapshot()
		return reply(snapshot, err)
	case action == "workflow.list":
		if teamID := req["teamId"]; teamID != nil && str(teamID) != botWorkspaceID {
			return team.Failure("bot/refused", "请选择当前 Bot 团队。")
		}
		list, err := r.board.listWorkflows()
		return reply(list, err)
	case strings.HasPrefix(action, "team-workspace.template"):
		value, err := r.board.template(ctx, req)
		return reply(value, err)
	case strings.HasPrefix(action, "task.") || action == "workflow.save" || action == "workflow.run":
		value, err := r.board.tasks.mutate(ctx, req)
		return reply(value, err)
	}
	switch str(req["action"]) {
	case "budget.view", "budget.configure":
		value, err := r.budgets.dispatch(ctx, req)
		return reply(value, err)
	case "team-workspace.inbox":
		return team.Success(r.workspaceInbox())
	case "team-workspace.routing":
		return reply(true, r.setRoomRouting(ctx, str(req["roomId"]), req["enabled"]))
	case "team-workspace.answer":
		return reply(true, r.workspaceAnswer(ctx, req))
	case "terminal.history":
		// The conversation view of a Bot's native terminal.
		value, err := r.terminals.history(ctx, str(req["terminalId"]))
		return reply(value, err)
	case "connector.tools":
		// The connector drawer (P6).
		value, err := r.connectors.toolsView(ctx, str(req["botId"]), str(req["sessionId"]))
		return reply(value, err)
	}
	// The local agent accounts (provider-accounts, provider-account-check, …; G3).
	if r.local != nil {
		if value, handled, err := r.local.dispatch(ctx, req); handled {
			return reply(value, err)
		}
	}
	// The Automation page and the task board's read view (P4.4).
	if value, handled, err := r.automationDispatch(ctx, req); handled {
		return reply(value, err)
	}
	return team.Failure("bot/unavailable", "This Godbot host does not run "+str(req["action"])+" yet.")
}

func toISO(ms int64) string { return time.UnixMilli(ms).UTC().Format("2006-01-02T15:04:05.000Z") }

func (r *Runtime) workspaceInbox() object {
	var rows []object
	var rooms []any
	r.read(func(st *teamState) {
		label := func(botID, roomID string) string {
			name := str(st.bot(botID)["name"])
			if name == "" {
				name = botID
			}
			if roomID == "" {
				return name
			}
			room := firstString(st.room(roomID)["name"], roomID)
			return room + " · " + name
		}
		for _, raw := range r.approvalsView() {
			card := raw.(object)
			if !yes(card["answerable"]) {
				continue
			}
			at, _ := integer(card["at"])
			detail := obj(card["detail"])
			row := object{"id": card["id"], "sessionId": card["sessionId"], "source": "bot-approval", "type": "permission",
				"text": firstString(card["reason"], card["tool"]), "label": label(str(card["botId"]), str(card["roomId"])),
				"createdAt": toISO(at), "options": []any{object{"id": "allow", "label": "允许一次"}, object{"id": "reject", "label": "拒绝"}}}
			if d := firstString(detail["text"], detail["code"]); d != "" {
				row["details"] = d
			}
			rows = append(rows, row)
		}
		for sessionID, raw := range obj(st.fields["questions"]) {
			q := obj(raw)
			if q == nil {
				continue
			}
			owner := st.idx.owners[sessionID]
			roomID := ""
			if owner.Kind == turns.GroupMember {
				roomID = owner.RoomID
			}
			row := object{"id": q["id"], "sessionId": sessionID, "source": "bot-question", "type": "question", "text": q["question"],
				"label":     label(owner.BotID, roomID),
				"questions": []any{object{"id": "answer", "question": q["question"], "detail": q["detail"], "options": q["options"], "multiSelect": q["multiSelect"]}}}
			if at, ok := integer(q["askedAt"]); ok {
				row["createdAt"] = toISO(at)
			}
			rows = append(rows, row)
		}
		for _, room := range st.all("rooms") {
			rooms = append(rooms, object{"id": room["id"], "name": room["name"], "enabled": team.RoomMode(room) == "smart", "available": str(room["admin"]) != "" && (team.RoomMode(room) == "admin" || team.RoomMode(room) == "smart")})
		}
	})
	sort.SliceStable(rows, func(i, j int) bool { return str(rows[i]["createdAt"]) < str(rows[j]["createdAt"]) })
	out := make([]any, 0, len(rows))
	for _, row := range rows {
		out = append(out, row)
	}
	if rooms == nil {
		rooms = []any{}
	}
	return object{"rows": out, "rooms": rooms}
}

func (r *Runtime) setRoomRouting(ctx context.Context, roomID string, enabled any) error {
	on, ok := enabled.(bool)
	return r.change(ctx, func(st *teamState) error {
		room := st.room(roomID)
		if room == nil || !ok {
			return refused("请选择群组和路由方式。")
		}
		if on && (str(room["admin"]) == "" || (team.RoomMode(room) != "admin" && team.RoomMode(room) != "smart")) {
			return refused("请先在群设置中选择管理员优先，并指定管理员。")
		}
		if on {
			room["mode"] = "smart"
		} else if team.RoomMode(room) == "smart" {
			room["mode"] = "admin"
		}
		delete(room, "godbotAutoRoute")
		st.touchEntity("rooms", roomID)
		return nil
	})
}

func (r *Runtime) workspaceAnswer(ctx context.Context, req map[string]any) error {
	switch str(req["source"]) {
	case "bot-approval":
		id, sessionID := str(req["id"]), str(req["sessionId"])
		for _, raw := range r.approvalsView() {
			card := raw.(object)
			if str(card["id"]) == id && str(card["sessionId"]) == sessionID && yes(card["answerable"]) {
				if reply := r.answerApproval(ctx, team.RPCCaller(ctx), id, str(req["decision"])); !reply.OK {
					return refused("这项审批已结束。")
				}
				return nil
			}
		}
		return refused("这项审批已结束。")
	case "bot-question":
		answer := obj(req["answer"])
		values, ok := answer["answer"].([]any)
		if !ok {
			return refused("这个问题已结束或缺少回答。")
		}
		var labels []any
		var custom []string
		var question object
		r.read(func(st *teamState) { question = obj(obj(st.fields["questions"])[str(req["sessionId"])]) })
		known := map[string]bool{}
		for _, option := range objects(question["options"]) {
			known[str(option["label"])] = true
		}
		for _, value := range values {
			s, isString := value.(string)
			switch {
			case !isString:
			case known[s]:
				labels = append(labels, s)
			default:
				custom = append(custom, s)
			}
		}
		err := r.answerQuestion(ctx, str(req["sessionId"]), str(req["id"]), object{"selected": labels, "custom": strings.Join(custom, "\n")}, nil)
		var refusal refusal
		if errors.As(err, &refusal) && refusal.code == "bot/stale" {
			return refused("这个问题已结束或缺少回答。")
		}
		return err
	}
	return refused("未知的团队操作。")
}
