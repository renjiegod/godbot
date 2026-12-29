package host

import (
	"context"
	"encoding/json"
	"fmt"
	"path/filepath"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

// The host's toolset is internal/tools.Set (P2.5) over the team: what each
// session is (Sessions), the team tools (Team), the approval cards (Approvals),
// the jobs' notices and the steers that move a shell to the background (the turn
// engine), the images read_image keeps (the session attachments) and the GODBOT_TEST
// approval-policy file. Local agents receive their own filtered MCP list.

// newToolSet builds the Set; the agent loop and the engine are bound lazily, as
// both are built after it.
func (r *Runtime) newToolSet() *tools.Set {
	var vaultKeyDirectory string
	if r.cfg.Vault != nil {
		vaultKeyDirectory = r.cfg.Vault.LocalKeyDirectory()
	}
	return tools.New(tools.Config{
		Transferred:       func(id string, turn int64) bool { return r.engine != nil && r.engine.Transferred(id, turn) },
		Sessions:          toolSessions{r},
		Log:               r.db,
		Presets:           tools.NewPresets(r.db, tools.PresetOptions{Default: r.defaultPreset()}),
		Approvals:         r.toolApprovals,
		Governance:        r.toolGovernance(),
		Jobs:              tools.NewJobs(tools.JobsConfig{Notifier: engineHooks{r}, Now: r.cfg.Now, Warn: r.warn}),
		Sandbox:           r.cfg.Sandbox,
		VaultKeyDirectory: vaultKeyDirectory,
		Secrets:           hostSecrets{r},
		// Match the CLI base environment. A locked store or a deleted key must
		// not make a host credential with the same name visible to a shell.
		Env: func() []string {
			base, _ := cli.Environment("", nil, nil, nil)
			return base
		},
		Team:       teamTools{r},
		Desktop:    r.desktopToolset(),
		Phone:      r.phoneTools,
		Connectors: r.connectors,
		Subagent:   subagentTool{r},
		Inbox:      engineHooks{r},
		Images:     r.files,
		Search:     tools.ServiceFunc(r.searchWeb),
		Skills:     tools.ServiceFunc(r.loadSkill),
		TestPolicy: tools.TestPolicyPath(r.home.Dir),
		SpillDir:   filepath.Join(r.home.Dir, "tool-output"),
		Now:        r.cfg.Now,
	})
}

// newApprovals is the approval service the tools and the team channel share:
// cards for a Bot's sessions, answered by approval-answer; the policy of the
// session's preset (never refuses without a card).
func (r *Runtime) newApprovals() *tools.Approvals {
	approvals := tools.NewApprovals(tools.ApprovalConfig{
		AgentPending: func(sessionID, callID string) bool {
			if r.local != nil {
				for _, req := range r.local.exec.Runner().Pending(sessionID) {
					if req.ID == callID {
						return true
					}
				}
			}
			return false
		},
		Owner: func(sessionID string) (tools.Owner, bool) {
			owner := teamView{r}.Owner(sessionID)
			if owner.BotID == "" || (owner.Kind != turns.PrivateChat && owner.Kind != turns.GroupMember) {
				return tools.Owner{}, false
			}
			out := tools.Owner{BotID: owner.BotID}
			if owner.Kind == turns.GroupMember {
				out.RoomID = owner.RoomID
			}
			return out, true
		},
		Policy: func(_ context.Context, sessionID string) (tools.Policy, error) {
			return tools.Policy(r.approvalPolicy(teamView{r}.PermissionPreset(sessionID))), nil
		},
		Note: func(sessionID string, approval *turns.Approval) {
			if r.engine != nil {
				r.engine.NoteApproval(sessionID, approval)
			}
		},
		Waiting: func(card tools.Card) {
			entry := object{"kind": "approval", "sessionId": card.SessionID, "text": card.Tool}
			if card.RoomID != "" {
				entry["roomId"], entry["title"] = card.RoomID, (teamView{r}).RoomName(card.RoomID)
			}
			r.botNotice(card.BotID, entry)
		},
		Now:   r.cfg.Now,
		NewID: r.cfg.NewID,
	})
	approvals.Subscribe(func(tools.ApprovalEvent) { r.liveChanged() })
	return approvals
}

// toolSessions tells the tools what a session is, from the team.
type toolSessions struct{ r *Runtime }

func (s toolSessions) Session(ctx context.Context, sessionID string) (tools.SessionInfo, error) {
	owner := teamView(s).Owner(sessionID)
	info := tools.SessionInfo{Kind: tools.Plain, Cwd: s.r.cwdFor(sessionID)}
	switch owner.Kind {
	case turns.NotTeam:
		dir, err := s.r.agentRootCwd(ctx, sessionID)
		if err != nil {
			return tools.SessionInfo{}, err
		}
		if dir != "" {
			info.Cwd = dir
		}
	case turns.GroupRoom:
		info.Kind = tools.Relay
	case turns.PrivateChat, turns.GroupMember, turns.PastPart:
		if owner.BotID == "" {
			return info, nil
		}
		info.Kind, info.BotID = tools.Bot, owner.BotID
		s.r.read(func(st *teamState) {
			bot := st.bot(owner.BotID)
			info.MemoryOff = yes(bot["memoryOff"])
			info.SearchOff = bot["webSearchMode"] == "off"
		})
		if owner.Kind == turns.GroupMember {
			info.RoomID = owner.RoomID
		}
		if bot, ok := teamView(s).Bot(owner.BotID); ok {
			info.Local = strings.HasPrefix(bot.Model, "local-")
		}
		if s.r.board != nil {
			info.WorkItemID, info.WorkItemDir = s.r.board.activeWorkItemForEnv(sessionID, info.Cwd)
		}
	}
	return info, nil
}

// engineHooks is the engine as the tools see it: jobs' notices and the input
// waiting in a session.
type engineHooks struct{ r *Runtime }

func (e engineHooks) JobSettled(ctx context.Context, sessionID string, notice turns.Message) error {
	return e.r.engine.JobSettled(ctx, sessionID, notice)
}

func (e engineHooks) Pending(ctx context.Context, sessionID string) ([]turns.Message, []turns.Message, error) {
	return e.r.engine.Pending(ctx, sessionID)
}

// subagentTool is the agent loop's subagent tool, bound after the loop is built.
type subagentTool struct{ r *Runtime }

func (s subagentTool) Definition() llm.ToolSchema { return s.r.loop.SubagentTool().Definition() }
func (s subagentTool) Execute(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	return s.r.loop.SubagentTool().Execute(ctx, call)
}

// botOfSession names a session's Bot.
func (r *Runtime) botOfSession(sessionID string) string { return teamView{r}.Owner(sessionID).BotID }

// --- team tools ------------------------------------------------------------------

// teamTools dispatches Bot and browser tools. Group relays run in rounds.Step.
type teamTools struct{ r *Runtime }

func (t teamTools) RunTeamTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	switch call.Name {
	case "godbot_doctor", "godbot_debug":
		return t.r.doctorTool(ctx, call)
	case "request_secret", "list_secrets":
		return t.r.secretTool(ctx, call)
	case "save_secret":
		return t.r.saveSecretTool(ctx, call)
	case "ask_user":
		return t.r.AskUserTool().Execute(ctx, call)
	case "browser_status", "browser_open", "browser_snapshot", "browser_press", "browser_click", "browser_type",
		"browser_select", "browser_tabs", "browser_back", "browser_upload", "browser_screenshot", "browser_handoff", "browser_resume":
		return t.r.browserTool(ctx, call)
	case "list_components", "show_component":
		return t.r.componentTool(ctx, call)
	case "show_view":
		return t.r.showViewTool(ctx, call)
	case "read_own_chat":
		return t.r.readOwnChat(ctx, call)
	case "route_to_session", "list_sessions", "list_pending_tasks":
		return t.r.sessionRoutingTool(ctx, call)
	case "create_bot", "update_bot", "list_bot_models", "stop_bot":
		return t.r.botManagementTool(ctx, call)
	case "list_bots":
		return t.r.listBotsWithMachines(ctx, call)
	case "read_group_chat", "post_to_group":
		return t.r.groupChatTool(ctx, call)
	case "group_task", "group_goal":
		return t.r.groupWorkTool(ctx, call)
	case "create_group", "delete_group":
		return t.r.groupAdminTool(ctx, call)
	case "group_todo":
		return t.r.groupTodoTool(ctx, call)
	case "update_group":
		return t.r.updateGroupTool(ctx, call)
	case "message_bot":
		return t.r.messageBot(ctx, call)
	case "attach_bot_reply":
		return t.r.attachBotReply(ctx, call)
	case "remember":
		return t.r.memory.remember(ctx, call)
	case "forget":
		return t.r.memory.forget(ctx, call)
	case "recall":
		return t.r.memory.recall(ctx, call)
	case "list_connectors":
		return t.r.connectors.listConnectors(call)
	case "request_connector":
		return t.r.connectors.requestConnector(ctx, call)
	case "automation":
		return t.r.automationTool(ctx, call)
	case "report_bot_goal":
		return t.r.goals.report(call)
	case "read_bot_skill":
		return t.r.readBotSkill(call)
	case "save_bot_skill":
		return t.r.saveBotSkill(ctx, call)
	case "list_capabilities", "save_capability", "delete_capability", "attach_capability", "detach_capability":
		return t.r.capabilityTool(ctx, call)
	case "work_context", "work_open", "work_link", "work_progress", "work_submit":
		return t.r.workTool(ctx, call, call.Name[len("work_"):])
	}
	return agent.ToolResult{}, &agent.ToolError{Name: "ToolContextUnavailableError", Code: tools.CodeUnavailable,
		Message: call.Name + " is not available in this conversation."}
}

// listBots is core/tools.js list_bots for the team this host runs: every Bot
// with its role, model and what it does now, and the group chats the caller sees.
func (r *Runtime) listBots(call agent.ToolCall) (agent.ToolResult, error) {
	var args struct {
		Bot   string `json:"bot"`
		Group string `json:"group"`
	}
	_ = json.Unmarshal(call.Arguments, &args)
	self := r.botOfSession(call.SessionID)
	type row struct {
		id, name, role, model, workDir, instructions, section string
		main, private                                         bool
	}
	var bots []row
	var rooms []object
	var sections map[string]string
	r.read(func(st *teamState) {
		sections = map[string]string{}
		for _, section := range objects(st.fields["sections"]) {
			sections[str(section["id"])] = str(section["name"])
		}
		for _, bot := range st.all("bots") {
			bots = append(bots, row{id: str(bot["id"]), name: str(bot["name"]), role: str(bot["role"]),
				model: firstString(bot["appliedModel"], bot["model"]), workDir: str(bot["workDir"]), section: sections[str(bot["sectionId"])],
				instructions: str(bot["instructions"]), main: st.isMain(str(bot["id"])), private: yes(bot["private"])})
		}
		for _, room := range st.all("rooms") {
			if st.isMain(self) || containsID(strs(room["members"]), self) {
				rooms = append(rooms, cloneObject(pick(room, []string{"id", "name", "sectionId", "mode", "godbotAutoRoute", "admin", "notice", "members", "remoteMembers", "workDir", "permission"})))
			}
		}
	})
	if len(bots) == 0 {
		return agent.TextResult("No Bots yet."), nil
	}
	names := map[string]string{}
	for _, bot := range bots {
		names[bot.id] = bot.name
	}
	if ref := unquote(args.Group); args.Group != "" {
		var matches []object
		var visible []string
		for _, room := range rooms {
			visible = append(visible, "\""+str(room["name"])+"\"")
			if normalize(str(room["name"])) == normalize(ref) {
				matches = append(matches, room)
			}
		}
		switch {
		case len(matches) > 1:
			return agent.TextResult("Several group chats are called \"" + ref + "\". Rename one first."), nil
		case len(matches) == 0:
			groups := strings.Join(visible, ", ")
			if groups == "" {
				groups = "none"
			}
			return agent.TextResult("No group chat called \"" + ref + "\" that you can see. Groups: " + groups + "."), nil
		}
		room := matches[0]
		members := strs(room["members"])
		var kept []row
		var memberNames []string
		for _, bot := range bots {
			if containsID(members, bot.id) {
				kept = append(kept, bot)
				memberNames = append(memberNames, bot.name)
			}
		}
		for _, target := range members {
			if remote := obj(obj(room["remoteMembers"])[target]); remote != nil {
				name := str(remote["name"])
				memberNames = append(memberNames, name)
				kept = append(kept, row{id: target, name: name})
			}
		}
		if args.Bot != "" {
			found := false
			for _, bot := range kept {
				found = found || bot.name == strings.TrimSpace(args.Bot)
			}
			if !found {
				return agent.TextResult(strings.TrimSpace(args.Bot) + " is not in group \"" + str(room["name"]) + "\". Members: " + strings.Join(memberNames, ", ")), nil
			}
		}
		bots, rooms = kept, []object{room}
	}
	none := "Group chats: none you can see."
	if args.Bot != "" {
		var picked []row
		names := make([]string, 0, len(bots))
		for _, bot := range bots {
			names = append(names, bot.name)
			if bot.name == strings.TrimSpace(args.Bot) {
				picked = append(picked, bot)
			}
		}
		if len(picked) == 0 {
			return agent.TextResult("No Bot named " + args.Bot + ". Team: " + strings.Join(names, ", ")), nil
		}
		bots = picked
		none = "Group chats: " + picked[0].name + " is in none you can see."
		var kept []object
		for _, room := range rooms {
			if containsID(strs(room["members"]), picked[0].id) {
				kept = append(kept, room)
			}
		}
		rooms = kept
	}
	lines := []string{"Bots:"}
	for _, bot := range bots {
		if strings.HasPrefix(bot.id, botAddressPrefix) {
			lines = append(lines, "- "+bot.name+" (remote group member)")
			continue
		}
		if bot.private && bot.id != self {
			tags := []string{}
			if bot.role != "" {
				tags = append(tags, bot.role)
			}
			lines = append(lines, "- "+bot.name+" ("+strings.Join(append(tags, "private Bot, closed to other Bots"), ", ")+")")
			continue
		}
		var tags []string
		for _, tag := range []string{bot.role, sectionTag(bot.section), modelTag(bot.model), workTag(bot.workDir),
			flag(bot.main, "Main Bot"), flag(bot.private, "private"), flag(bot.id == self, "you")} {
			if tag != "" {
				tags = append(tags, tag)
			}
		}
		line := "- " + bot.name
		if len(tags) > 0 {
			line += " (" + strings.Join(tags, ", ") + ")"
		}
		if bot.instructions != "" {
			first, _, _ := strings.Cut(bot.instructions, "\n")
			line += " — " + clip(first, 120)
		}
		if bot.id != self {
			line += "\n  now: " + r.statusOf(bot.id)
		}
		for _, delivery := range r.engine.InboxStatusForBot(bot.id, self) {
			line += "\n" + delivery
		}
		lines = append(lines, line)
	}
	lines = append(lines, "")
	if len(rooms) == 0 {
		lines = append(lines, none)
	} else {
		lines = append(lines, "Group chats:")
		for _, room := range rooms {
			lines = append(lines, roomLine(room, self, names, sections))
		}
	}
	return agent.TextResult(strings.Join(lines, "\n")), nil
}

// roomLine is core/tools.js roomLine.
func roomLine(room object, self string, names, sections map[string]string) string {
	var members []string
	for _, id := range strs(room["members"]) {
		name := firstString(obj(obj(room["remoteMembers"])[id])["name"], names[id])
		if name == "" {
			continue
		}
		if id == str(room["admin"]) {
			name += " (admin)"
		}
		if id == self {
			name += " (you)"
		}
		members = append(members, name)
	}
	parts := []string{"members: " + strings.Join(members, ", ")}
	if section := sections[str(room["sectionId"])]; section != "" {
		parts = append(parts, "section: "+section)
	}
	if team.RoomMode(room) == "smart" {
		parts = append(parts, "smart routing selects respondents")
	} else if team.RoomMode(room) == "mentions" {
		parts = append(parts, "only explicitly addressed members reply")
	} else if str(room["mode"]) == "admin" && str(room["admin"]) != "" {
		parts = append(parts, "plain messages go to the admin first")
	} else {
		parts = append(parts, "every member replies in turn")
	}
	if notice := str(room["notice"]); notice != "" {
		first, _, _ := strings.Cut(notice, "\n")
		parts = append(parts, "notice: "+clip(first, 100))
	}
	scope := "members"
	if len(obj(room["remoteMembers"])) > 0 {
		scope = "local members"
	}
	if dir := str(room["workDir"]); dir != "" {
		parts = append(parts, scope+" work in "+dir+" here")
	}
	if permission := str(room["permission"]); permission != "" {
		parts = append(parts, scope+" work with the "+permission+" permissions here")
	}
	return "- \"" + str(room["name"]) + "\" — " + strings.Join(parts, "; ")
}

func sectionTag(name string) string {
	if name == "" {
		return ""
	}
	return "section \"" + name + "\""
}

func modelTag(model string) string {
	if model == "" {
		return ""
	}
	return "model " + model
}

func workTag(dir string) string {
	if dir == "" {
		return ""
	}
	return "works in " + dir
}

func flag(on bool, text string) string {
	if on {
		return text
	}
	return ""
}

func containsID(list []string, id string) bool {
	for _, item := range list {
		if item == id {
			return true
		}
	}
	return false
}

// statusOf is handoffs.js statusOf for a Bot's own chats: waiting for an
// approval, working, or idle.
func (r *Runtime) statusOf(botID string) string {
	sessions := teamView{r}.SessionsOf(botID)
	for _, card := range r.toolApprovals.View() {
		if card.BotID == botID {
			tool := card.Tool
			if tool == "" {
				tool = "a tool"
			}
			return fmt.Sprintf("waiting for the user's approval to run %s %s (%s)", tool, r.placeOf(botID, card.SessionID), minutesSince(r.cfg.Now(), card.At))
		}
	}
	var lines []string
	for _, sessionID := range sessions {
		view, running := r.engine.Turn(sessionID)
		if !running {
			continue
		}
		line := "working " + r.placeOf(botID, sessionID) + " " + minutesSince(r.cfg.Now(), view.Since)
		r.mu.Lock()
		tool := r.running[sessionID]
		r.mu.Unlock()
		if tool != "" {
			line += ": running " + tool
		}
		lines = append(lines, line)
	}
	if len(lines) == 0 {
		return "idle"
	}
	return strings.Join(lines, "; ")
}

func (r *Runtime) placeOf(botID, sessionID string) string {
	owner := teamView{r}.Owner(sessionID)
	if owner.Kind == turns.GroupMember {
		return "in group \"" + owner.RoomName + "\""
	}
	if owner.Background {
		return "in another of its conversations"
	}
	return "in its own chat"
}

// minutesSince is handoffs.js minutes: how long ago, in whole minutes.
func minutesSince(now time.Time, at int64) string {
	minutes := int(now.Sub(time.UnixMilli(at)).Minutes())
	if minutes < 1 {
		return "for less than a minute"
	}
	return fmt.Sprintf("for %d min", minutes)
}
