package team

import (
	"fmt"
	"slices"
	"strings"
)

func (r *Rounds) currentRoomPosts(room RoundRoom, posts []Post) []Post {
	goalID, status := str(room.Goal["id"]), str(room.Goal["status"])
	kept := posts[:0]
	for _, post := range posts {
		// A queued member reply can outlive its membership. Drop it before
		// choosing the opener, so it cannot displace a pending user message.
		if post.BotID != "" {
			main := slices.Contains(room.MainBotIDs, post.BotID)
			if !room.has(post.BotID) && (!main || post.Member || post.Late || post.Progress || post.event()) {
				continue
			}
			if session := str(post.Work["sessionId"]); session != "" {
				botID, roomID := r.cfg.Store.Owner(session)
				if botID != post.BotID || roomID != room.ID {
					continue
				}
			}
			// An outside post from a former admin can still call named peers.
			if !main && !isAdmin(room, post.BotID) {
				post.Member = true
			}
		}
		switch post.GoalCue {
		case "stage", "review":
			if post.GoalID != goalID || status != "active" || post.GoalStage != str(goalStage(room.Goal)["id"]) {
				continue
			}
		case "resume":
			if post.GoalID != goalID || status != "active" {
				continue
			}
		case "draft":
			if post.GoalID != goalID || status != "drafting" {
				// The user's text remains in the room when a queued draft was
				// superseded. It no longer directs the admin to draft anything.
				post.GoalCue, post.GoalID = "", ""
			}
		}
		kept = append(kept, post)
	}
	return kept
}

func goalStage(g object) object {
	stages := objects(g["stages"])
	i, ok := integer(g["current"])
	if !ok || i < 0 || i >= int64(len(stages)) {
		return nil
	}
	return stages[i]
}
func roomGoalCueNote(cue string) string {
	if cue == "stage" {
		return "Work on your pending stage task now. Use group_task complete with its id and the result."
	}
	if cue == "review" {
		return "Review the reports. Use group_goal pass with evidence or rework with a reason. After the last pass, complete with evidence and summary."
	}
	if cue == "resume" {
		return "the user resumed the goal"
	}
	return "the user wants to set a goal for this group"
}

func roomGoalPrompt(room RoundRoom, member RoundMember) string {
	goal := room.Goal
	status := str(goal["status"])
	admin := isAdmin(room, member.ID)
	var lines []string
	switch status {
	case "drafting":
		brief := str(goal["brief"])
		if admin {
			lines = []string{"The user wants this group to reach a goal: " + brief,
				"When clear, use group_goal start with objective, acceptance and stages. Find the facts and align on the objective and how to check it with the user. Ask only for decisions the user needs to make."}
		} else {
			lines = []string{"The admin is aligning a goal for this group: " + brief, "Help with facts when asked."}
		}
	case "active", "paused":
		lines = []string{"Goal: " + str(goal["title"]), "Objective: " + str(goal["objective"]), "Done when: " + str(goal["acceptance"])}
		if rules := stringsOf(goal["constraints"]); len(rules) > 0 {
			lines = append(lines, "Rules: "+strings.Join(rules, "; "))
		}
		stages := objects(goal["stages"])
		if index := int(number(goal["current"])); index >= 0 && index < len(stages) {
			stage := stages[index]
			lines = append(lines, fmt.Sprintf("Current stage %d: %s. Done when: %s", index+1, str(stage["title"]), str(stage["acceptance"])))
			for _, task := range objects(stage["tasks"]) {
				if admin || str(task["botId"]) == member.ID {
					lines = append(lines, "- "+str(task["task"])+" ["+str(task["id"])+", "+str(task["status"])+"] "+str(task["note"]))
				}
			}
		}
		if admin {
			lines = append(lines, "Use group_goal for stage decisions. Pending members are called automatically. Do not duplicate their assignments.")
		}
		if status == "paused" {
			lines = append(lines, "The user paused the goal. Do not start new stage work.")
		}
	default:
		return ""
	}
	return "<group_goal status=\"" + status + "\">\n" + strings.Join(lines, "\n") + "\n</group_goal>"
}
