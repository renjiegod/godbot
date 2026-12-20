package host

import (
	"context"
	"fmt"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func groupMemberNamed(st *teamState, ids []string, name string) (string, error) {
	var match string
	for _, id := range ids {
		if b := st.bot(id); b != nil && normalize(str(b["name"])) == normalize(unquote(name)) {
			if match != "" {
				return "", refused("Ambiguous member name")
			}
			match = id
		}
	}
	if match == "" {
		return "", refusedf("Unknown member %q", name)
	}
	return match, nil
}

func (r *Runtime) groupAdminTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args object
	if decode(call.Arguments, &args) != nil {
		return botMessageError(invalid("Supply group arguments."))
	}
	var id string
	var err error
	var members []string
	if call.Name == "create_group" && len(remoteGroupTargets(args)) > 0 && !r.canInviteRemote(call.SessionID) {
		return botMessageError(refused("Invite remote group members from your own local conversation."))
	}
	r.read(func(st *teamState) {
		self := st.idx.owners[call.SessionID].BotID
		if !st.isMain(self) || self == "" {
			err = refused("Only a Main Bot can create or delete groups.")
			return
		}
		if call.Name == "delete_group" {
			var group object
			group, err = visibleToolRoom(st, str(args["group"]), self)
			id = str(group["id"])
			return
		}
		members = []string{self}
		var ids []string
		for _, bot := range st.all("bots") {
			ids = append(ids, str(bot["id"]))
		}
		for _, name := range strs(args["members"]) {
			if strings.HasPrefix(name, botAddressPrefix) {
				if !slices.Contains(members, name) {
					members = append(members, name)
				}
				continue
			}
			peer, e := groupMemberNamed(st, ids, name)
			if e != nil {
				err = e
				return
			}
			if !slices.Contains(members, peer) {
				members = append(members, peer)
			}
		}
		id = self
		if name := str(args["admin"]); name != "" {
			id, err = groupMemberNamed(st, members, name)
		}
	})
	if err != nil {
		return botMessageError(err)
	}
	if call.Name == "delete_group" {
		if err := r.deleteRoom(ctx, id); err != nil {
			return botMessageError(err)
		}
		return agent.TextResult("Group deleted."), nil
	}
	if section, supplied := args["section"]; supplied {
		if _, ok := section.(string); !ok {
			return botMessageError(invalid("Expected a section name."))
		}
	}
	room, err := r.createRoomFor(ctx, object{"name": args["name"], "members": members, "admin": id, "notice": args["notice"], "mode": args["mode"], "section": args["section"]}, call.SessionID)
	if err != nil {
		return botMessageError(err)
	}
	return agent.TextResult("Created " + str(room["name"])), nil
}

func currentGoalStage(g object) object {
	stages := objects(g["stages"])
	i, ok := integer(g["current"])
	if !ok || i < 0 || i >= int64(len(stages)) {
		return nil
	}
	return stages[i]
}

func (r *Runtime) groupWorkTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	var args object
	if decode(call.Arguments, &args) != nil {
		return botMessageError(invalid("Supply a group action."))
	}
	r.roomGoalsMu.Lock()
	defer r.roomGoalsMu.Unlock()
	action := str(args["action"])
	var out, id, part, goalID, cue, stageID string
	var event team.Line
	err := r.change(ctx, func(st *teamState) error {
		owner := st.idx.owners[call.SessionID]
		if (owner.Kind != turns.GroupMember && owner.Kind != turns.PrivateChat) || st.bot(owner.BotID) == nil {
			return refused("Use a current Bot conversation.")
		}
		ref := firstString(args["group"], owner.RoomID)
		room, err := visibleToolRoom(st, ref, owner.BotID)
		if err != nil {
			return err
		}
		id, part = str(room["id"]), roomPart(room)
		if owner.RoomID != "" && owner.RoomID != id {
			return refused("Use this group's own conversation.")
		}
		if call.Name == "group_task" {
			if owner.RoomID != id || !slices.Contains(strs(room["members"]), owner.BotID) {
				return refused("Use group_task as a member in this group.")
			}
			var result any
			result, cue, err = r.memberTask(room, owner.BotID, args)
			if err != nil {
				return err
			}
			out = string(mustJSON(result))
		} else {
			if action != "show" && !st.isMain(owner.BotID) && str(room["admin"]) != owner.BotID {
				return refused("Only the admin or a Main Bot can manage the group goal.")
			}
			if action != "show" {
				cue, err = r.advanceGroupGoal(st, room, args)
				if err != nil {
					return err
				}
				event = roomGoalNotice(obj(room["goal"]), action, firstString(args["summary"], args["reason"], args["evidence"]))
			}
			out = string(mustJSON(room["goal"]))
		}
		g := obj(room["goal"])
		goalID, stageID = str(g["id"]), str(currentGoalStage(g)["id"])
		if action != "show" {
			room["workBoardTasksRevision"] = num(room["workBoardTasksRevision"]) + 1
			st.touchEntity("rooms", id)
		}
		return nil
	})
	if err != nil {
		return botMessageError(err)
	}
	if event != nil {
		(roomStore{r}).Say(id, event)
	}
	if cue != "" {
		if err := r.ensureSession(ctx, part); err != nil {
			return botMessageError(err)
		}
		origin := r.engine.CurrentOrigin(call.SessionID)
		msg := turns.Message{ID: r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text("[Group goal " + cue + "]")},
			Source: mustJSON(turns.Source{Kind: turns.KindBot, Form: "relay", Role: "goal", RoomID: id, GoalID: goalID, GoalCue: cue, GoalStage: stageID, ExchangeID: r.cfg.NewID(), GodbotInitiator: &origin})}
		if err := r.engine.Followup(ctx, part, msg); err != nil {
			return botMessageError(fmt.Errorf("saved, but failed to queue goal action: %w", err))
		}
	}
	return agent.TextResult(out), nil
}

func (r *Runtime) newRoomTask(room object, owner, title string) object {
	tasks := obj(room["tasks"])
	if tasks == nil {
		tasks = object{}
		room["tasks"] = tasks
	}
	id := "task-" + r.cfg.NewID()
	t := object{"id": id, "botId": owner, "goal": title, "startedAt": r.now(), "updatedAt": r.now(), "status": "active", "notes": []any{}}
	tasks[id] = t
	return t
}

func cancelGoalTasks(room object, reason string, now int64) {
	g := obj(room["goal"])
	if g == nil {
		return
	}
	for _, raw := range obj(room["tasks"]) {
		t := obj(raw)
		if str(t["goalId"]) == str(g["id"]) && str(t["status"]) != "done" && str(t["status"]) != "cancelled" {
			t["status"], t["reason"], t["updatedAt"] = "cancelled", reason, now
		}
	}
}

func (r *Runtime) memberTask(room object, owner string, args object) (any, string, error) {
	tasks := obj(room["tasks"])
	action := str(args["action"])
	if action == "show" {
		return tasks, "", nil
	}
	var task object
	if id := str(args["id"]); id != "" {
		task = obj(tasks[id])
	} else {
		for _, item := range tasks {
			t := obj(item)
			if t["botId"] == owner && slices.Contains([]string{"active", "review", "blocked"}, str(t["status"])) && (task == nil || num(t["startedAt"]) > num(task["startedAt"])) {
				task = t
			}
		}
	}
	if action == "open" {
		title := strings.TrimSpace(str(args["goal"]))
		if title == "" || utf16Length(title) > 500 {
			return nil, "", invalid("Supply a short task goal.")
		}
		if task != nil && task["botId"] == owner && task["goal"] == title && task["status"] == "active" {
			return task, "", nil
		}
		return r.newRoomTask(room, owner, title), "", nil
	}
	if task == nil || task["botId"] != owner || task["status"] == "done" || task["status"] == "cancelled" {
		return nil, "", refused("Choose your open task in this group.")
	}
	var linked object
	g := obj(room["goal"])
	if task["goalId"] != nil {
		if g["status"] != "active" || g["id"] != task["goalId"] {
			return nil, "", refused("This goal is not active.")
		}
		for _, a := range objects(currentGoalStage(g)["tasks"]) {
			if a["id"] == task["id"] {
				linked = a
			}
		}
		if linked == nil {
			return nil, "", refused("This stage changed.")
		}
	}
	switch action {
	case "update":
		status := firstString(args["status"], "active")
		if !slices.Contains([]string{"active", "blocked", "review"}, status) {
			return nil, "", invalid("Unknown task status.")
		}
		task["status"], task["progress"] = status, utf16Head(str(args["progress"]), 500)
		if linked != nil {
			linked["status"] = "working"
		}
	case "cancel":
		task["status"], task["reason"] = "cancelled", str(args["reason"])
		if linked != nil {
			linked["status"] = "cancelled"
		}
	case "complete":
		result := strings.TrimSpace(str(args["result"]))
		if result == "" {
			return nil, "", invalid("Give the result as evidence.")
		}
		task["result"], task["status"] = utf16Head(result, 2000), "done"
		if linked != nil {
			if linked["status"] == "reported" {
				return task, "", nil
			}
			task["status"] = "review"
			linked["status"], linked["note"] = "reported", task["result"]
		}
	default:
		return nil, "", invalid("Unknown task action.")
	}
	task["updatedAt"] = r.now()
	if linked != nil {
		touchRoomGoal(g, "task", str(task["goal"]), r.now())
		if action == "cancel" || (action == "complete" && stageReported(currentGoalStage(g))) {
			return task, "review", nil
		}
	}
	return task, "", nil
}

func stageReported(stage object) bool {
	for _, t := range objects(stage["tasks"]) {
		if t["status"] != "reported" && t["status"] != "done" {
			return false
		}
	}
	return stage != nil
}

func (r *Runtime) activateStage(room object) {
	g := obj(room["goal"])
	stage := currentGoalStage(g)
	stage["status"] = "active"
	for _, item := range objects(stage["tasks"]) {
		if str(item["id"]) != "" {
			continue
		}
		task := r.newRoomTask(room, str(item["botId"]), str(item["task"]))
		task["goalId"], task["stageId"] = g["id"], stage["id"]
		item["id"] = task["id"]
	}
}

func (r *Runtime) advanceGroupGoal(st *teamState, room, args object) (string, error) {
	action := str(args["action"])
	g := obj(room["goal"])
	reason := strings.TrimSpace(str(args["reason"]))
	evidence := strings.TrimSpace(str(args["evidence"]))
	now := r.now()
	if (action == "rework" || action == "stop" || action == "revise") && reason == "" {
		return "", invalid("Explain why.")
	}
	if action == "draft" {
		_, err := r.draftRoomGoal(st, room, str(args["brief"]))
		return "draft", err
	}
	if g != nil && slices.Contains([]string{"pause", "resume", "stop"}, action) {
		effect, err := r.controlRoomGoal(room, object{"goalId": g["id"], "action": action})
		if err == nil && action == "stop" {
			g["reason"] = reason
		}
		return effect.cue, err
	}
	if room["admin"] == nil {
		return "", refused("Set a group admin first.")
	}
	if action == "start" || action == "revise" {
		if action == "start" && g["status"] != "drafting" {
			if _, err := r.draftRoomGoal(st, room, firstString(args["title"], args["objective"])); err != nil {
				return "", err
			}
			g = obj(room["goal"])
		}
		if action == "revise" && g["status"] != "active" && g["status"] != "paused" {
			return "", refused("No current goal to revise.")
		}
		// Revision is a patch. Only an explicit replacement of the remaining
		// stages may retire assignments, and resume is a separate action.
		paused := g["status"] == "paused"
		for _, key := range []string{"objective", "acceptance"} {
			value, provided := args[key]
			if !provided && action == "revise" {
				continue
			}
			if strings.TrimSpace(str(value)) == "" {
				return "", invalid("Supply a non-empty " + key + ".")
			}
			g[key] = value
		}
		if raw, provided := args["constraints"]; provided {
			rules, ok := raw.([]any)
			if !ok || len(strs(rules)) != len(rules) {
				return "", invalid("Supply constraints as an array of text.")
			}
			g["constraints"] = anyList(strs(rules))
		}
		g["title"] = utf16Head(firstString(args["title"], g["title"], g["objective"]), 80)
		if _, provided := args["stages"]; action == "revise" && !provided {
			touchRoomGoal(g, action, reason, now)
			return "", nil
		}
		stages := objects(args["stages"])
		if len(stages) == 0 || len(stages) > 32 || len(stages) != len(listOf(args["stages"])) {
			return "", invalid("Supply objective, acceptance and 1–32 stages.")
		}
		plan := []object{}
		if action == "revise" {
			for _, old := range objects(g["stages"]) {
				if old["status"] == "passed" {
					plan = append(plan, old)
				}
			}
		}
		start := len(plan)
		if start+len(stages) > 32 {
			return "", invalid("Use at most 32 stages including those already passed.")
		}
		for _, s := range stages {
			title, check := strings.TrimSpace(str(s["title"])), strings.TrimSpace(str(s["acceptance"]))
			if title == "" || check == "" || len(objects(s["tasks"])) == 0 {
				return "", invalid("Each stage needs a title, acceptance and tasks.")
			}
			items := []object{}
			for _, item := range objects(s["tasks"]) {
				member, err := groupMemberNamed(st, strs(room["members"]), str(item["bot"]))
				if err != nil {
					return "", err
				}
				title := strings.TrimSpace(str(item["task"]))
				if title == "" || utf16Length(title) > 500 || slices.ContainsFunc(items, func(t object) bool { return t["botId"] == member }) {
					return "", invalid("Use one short task per member per stage.")
				}
				items = append(items, object{"botId": member, "task": title, "status": "pending"})
			}
			plan = append(plan, object{"id": r.cfg.NewID(), "title": title, "acceptance": check, "tasks": items, "status": "pending"})
		}
		if action == "revise" {
			// Keep the board record and report for unchanged work. Moving its
			// stage ID prevents the old stage from accepting fresh reports.
			old := currentGoalStage(g)
			if old["status"] == "active" {
				for _, next := range objects(plan[start]["tasks"]) {
					for _, prior := range objects(old["tasks"]) {
						if next["botId"] != prior["botId"] || next["task"] != prior["task"] {
							continue
						}
						task := obj(obj(room["tasks"])[str(prior["id"])])
						if task == nil || task["status"] == "cancelled" || task["goalId"] != g["id"] {
							continue
						}
						task["stageId"] = plan[start]["id"]
						next["id"], next["status"], next["note"] = prior["id"], prior["status"], prior["note"]
					}
				}
			}
			for _, raw := range obj(room["tasks"]) {
				t := obj(raw)
				if t["goalId"] == g["id"] && t["stageId"] != plan[start]["id"] && t["status"] != "done" && t["status"] != "cancelled" {
					t["status"], t["reason"], t["updatedAt"] = "cancelled", reason, now
				}
			}
		}
		g["current"], g["stages"] = start, plan
		r.activateStage(room)
		touchRoomGoal(g, action, reason, now)
		if paused {
			return "", nil
		}
		g["status"] = "active"
		return "stage", nil
	}
	stage := currentGoalStage(g)
	if g["status"] != "active" || stage == nil {
		return "", refused("No active group stage.")
	}
	if n, ok := integer(args["stage"]); ok && n != num(g["current"])+1 {
		return "", refused("This stage changed.")
	}
	if stage["status"] == "passed" && action != "complete" {
		return "", refused("All stages passed. Complete the goal.")
	}
	cue := ""
	switch action {
	case "task", "rework":
		var picked string
		if name := str(args["bot"]); name != "" || action == "task" {
			var err error
			picked, err = groupMemberNamed(st, strs(room["members"]), name)
			if err != nil {
				return "", err
			}
		}
		matched := false
		for _, item := range objects(stage["tasks"]) {
			if picked != "" && picked != item["botId"] {
				continue
			}
			matched = true
			task := obj(obj(room["tasks"])[str(item["id"])])
			if task == nil {
				return "", refused("Revise this legacy goal first.")
			}
			if task["status"] == "cancelled" && action != "rework" {
				return "", refused("Rework the cancelled assignment first.")
			}
			if action == "rework" {
				previous := firstString(task["result"], task["progress"])
				task["notes"] = append(listOf(task["notes"]), object{"by": "admin", "at": now, "text": previous + " → " + reason})
				item["status"], item["note"] = "pending", reason
				task["status"], task["progress"] = "active", reason
				delete(task, "result")
			} else {
				status := firstString(args["status"], item["status"])
				if !slices.Contains([]string{"pending", "working", "reported", "done"}, status) {
					return "", invalid("Unknown stage task status.")
				}
				note := firstString(args["note"], item["note"])
				item["status"], item["note"] = status, note
				task["status"], task["progress"] = "active", note
				if status == "reported" || status == "done" {
					if strings.TrimSpace(note) == "" {
						return "", invalid("Supply a result note.")
					}
					task["status"], task["result"] = "review", note
				}
			}
			task["updatedAt"] = now
		}
		if !matched {
			return "", refused("Member is not assigned here.")
		}
		if action == "rework" {
			stage["feedback"], stage["reworks"] = reason, num(stage["reworks"])+1
			cue = "stage"
		}
	case "pass":
		if !stageReported(stage) || evidence == "" {
			return "", refused("Wait for all reports and provide evidence.")
		}
		for _, item := range objects(stage["tasks"]) {
			task := obj(obj(room["tasks"])[str(item["id"])])
			if task == nil || task["status"] != "review" {
				return "", refused("Review the current task results first.")
			}
			item["status"] = "done"
			task["status"], task["updatedAt"] = "done", now
		}
		stage["status"], stage["evidence"] = "passed", evidence
		if next := int(num(g["current"])) + 1; next < len(objects(g["stages"])) {
			g["current"] = next
			r.activateStage(room)
			cue = "stage"
		}
	case "complete":
		if stage["status"] != "passed" || evidence == "" || strings.TrimSpace(str(args["summary"])) == "" {
			return "", refused("Pass all stages and give evidence and a summary.")
		}
		g["status"], g["summary"], g["evidence"], g["endedAt"] = "complete", args["summary"], evidence, now
	default:
		return "", invalid("Unknown goal action.")
	}
	touchRoomGoal(g, action, firstString(reason, evidence), now)
	return cue, nil
}
