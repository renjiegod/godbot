package team

import (
	"context"
	"encoding/json"
	"maps"
	"reflect"
	"regexp"
	"slices"
	"strings"
)

// WorkbenchScope is attached by the target owner to the one-time pairing offer.
const WorkbenchScope = "workbench"

type workbenchStateContextKey struct{}
type workbenchTimelineContextKey struct{}

const workbenchTimelineCapability = "workbench-timeline-v1"
const workbenchChatInputCapability = "workbench-chat-input-status-v1"
const workbenchChatFilesCapability = "workbench-chat-files-v1"
const workbenchChatFileChunksCapability = "workbench-chat-file-chunks-v1"
const workbenchChatFileCapability = "workbench-chat-file-v1"
const workbenchMarkdownImagesCapability = "workbench-markdown-images-v1"
const workbenchBotUsageCapability = "workbench-bot-usage-v1"
const workbenchGroupSearchCapability = "workbench-group-search-v1"
const workbenchSecretsCapability = "workbench-secrets-v1"
const slashSkillsCapability = "slash-skills-v1"

// WorkbenchRequestCapability includes permissions negotiated by a request's
// selected features, as well as the endpoint's minimum capability.
func WorkbenchRequestCapability(req Request) string {
	if req.Endpoint == "send" {
		var fields object
		if json.Unmarshal(req.Payload, &fields) == nil {
			if len(array(fields["files"])) != 0 {
				return workbenchChatFilesCapability
			}
			if len(array(fields["images"])) != 0 {
				return workbenchSessionCapability
			}
		}
	}
	return WorkbenchCapability(req.Endpoint)
}

var workbenchCapabilities = map[string]string{
	"workbench-bot-details": workbenchBotDetailsCapability,
	"workbench-avatar":      "state",
	"hello":                 "state", "state": "state", "chat": "chat", "room-chat": "room-chat",
	"workbench-execution": workbenchTimelineCapability,
	"chat-input-status":   workbenchChatInputCapability,
	"stage-file":          workbenchChatFilesCapability,
	"stage-file-upload":   workbenchChatFileChunksCapability,
	"markdown-image":      workbenchMarkdownImagesCapability,
	"workbench-chat-file": workbenchChatFileCapability,
	"local-agent-usage":   workbenchBotUsageCapability,
	"workbench-bot-quota": workbenchBotUsageCapability,
	"group-search":        workbenchGroupSearchCapability,
	"secret-set":          workbenchSecretsCapability,
	"secret-allow":        workbenchSecretsCapability,
	"secret-cancel":       workbenchSecretsCapability,
	"send":                "send", "board-view": "work-board-v1", "board-action": "work-board-v1",
	"board-discussion": "work-board-discussion-v1", "board-comment": "work-board-discussion-v1",
}

func WorkbenchCapability(endpoint string) string {
	if capability := workbenchCapabilities[endpoint]; capability != "" {
		return capability
	}
	if _, ok := workbenchSessionFields[endpoint]; ok {
		return workbenchSessionCapability
	}
	return ""
}

// WithHelloCapability advertises a capability available only on this transport.
func WithHelloCapability(reply Reply, capability string) Reply {
	if !reply.OK || reply.Value == nil {
		return reply
	}
	fields := maps.Clone(obj(*reply.Value))
	if fields == nil {
		return reply
	}
	capabilities := slices.Clone(stringsOf(fields["capabilities"]))
	if !slices.Contains(capabilities, capability) {
		fields["capabilities"] = append(capabilities, capability)
	}
	return Success(fields)
}

// ServeWorkbench bounds what even a modified controller can request. The device's
// saved enrollment on this computer is the authority for reaching this path.
func ServeWorkbench(ctx context.Context, call func(context.Context, Caller, Request) Reply, req Request) Reply {
	return serveWorkbench(ctx, call, req, false)
}

// PhoneWorkbenchAction identifies extra session operations for a browser
// authorized to manage a specific mobile home. Ordinary workbench sessions
// do not get these operations on the desktop team.
func PhoneWorkbenchAction(endpoint string) bool {
	switch endpoint {
	case "bot-fork-part", "resume", "bot-goal-command", "bot-goal-control", "conversation-references", "send-with-references",
		"side-ask", "side-cancel":
		return true
	}
	return false
}

// ServePhoneWorkbench uses the original team's validation for owner operations.
// The scoped gateway handles the remaining requests without a phone identity.
func (s *Service) ServePhoneWorkbench(ctx context.Context, req Request) Reply {
	if !s.mobileWorkspace || PhoneDevice(ctx) != "" || WorkbenchSession(ctx) {
		return Failure("bot/forbidden", "Open this phone workspace on the execution computer.")
	}
	if PhoneWorkbenchAction(req.Endpoint) {
		return s.Call(ctx, BrowserOwner, req)
	}
	return serveWorkbench(ctx, s.Call, req, true)
}

func serveWorkbench(ctx context.Context, call func(context.Context, Caller, Request) Reply, req Request, phoneWorkspace bool) Reply {
	if WorkbenchCapability(req.Endpoint) == "" {
		return Failure("bot/forbidden", "This operation is outside the workbench grant.")
	}
	var fields object
	if len(req.Payload) > 0 && json.Unmarshal(req.Payload, &fields) != nil {
		return Failure("bot/invalid", "Invalid workbench parameters.")
	}
	liveStatus := req.Endpoint == "state" && yes(fields["liveStatus"])
	display := liveStatus && yes(fields["display"])
	controls := display && yes(fields["controls"])
	syncRequest := obj(fields["sync"])
	if req.Endpoint == "workbench-bot-details" {
		if phoneWorkspace || !workbenchBotManagement(ctx) {
			return Failure("bot/forbidden", "Bot management is not granted on this computer.")
		}
		ctx = context.WithValue(ctx, workbenchSessionContextKey{}, true)
		return call(ctx, PhoneOwner, req)
	}
	if req.Endpoint == "workbench-avatar" {
		return workbenchAvatar(ctx, call, fields)
	}
	if allowed, ok := workbenchSessionFields[req.Endpoint]; ok {
		return serveWorkbenchSession(ctx, call, req.Endpoint, selectKeys(fields, allowed...))
	}
	switch req.Endpoint {
	case "hello":
		fields = object{"api": []int{1}}
	case "state":
		fields = object{"avatars": "ref"}
		if liveStatus {
			ctx = context.WithValue(ctx, workbenchStateContextKey{}, true)
		}
		if controls {
			ctx = context.WithValue(ctx, workbenchControlsContextKey{}, true)
		}
	case "chat", "room-chat":
		if yes(fields["timeline"]) {
			ctx = context.WithValue(ctx, workbenchTimelineContextKey{}, true)
			fields = selectKeys(fields, "botId", "roomId", "partId", "cursor", "threadHead", "full")
		} else {
			fields = selectKeys(fields, "botId", "roomId", "partId", "cursor")
			syncRequest = nil
		}
		if fields["cursor"] != nil {
			syncRequest = nil
		}
	case "workbench-execution":
		ctx = context.WithValue(ctx, workbenchTimelineContextKey{}, true)
		fields = selectKeys(fields, "botId", "sessionId", "turn", "turns", "toolId", "before", "full")
	case "send":
		fields = selectKeys(fields, "sessionId", "text", "requestId", "images", "files", "mode", "expectedTurn", "skills", "slashCommand")
		if !sendRequestID.MatchString(str(fields["requestId"])) {
			return Failure("bot/invalid", "Sending requires a request ID.")
		}
		state := call(ctx, PhoneOwner, Request{Endpoint: "state", Payload: json.RawMessage(`{"avatars":"ref"}`)})
		if !state.OK || state.Value == nil {
			return state
		}
		view := obj(*state.Value)
		part := str(fields["sessionId"])
		ctx = context.WithValue(ctx, workbenchSessionContextKey{}, true)
		if !workbenchChatTarget(view, part) {
			// An ACK can be lost just as its part becomes historical. Prove
			// that the request already exists without giving that part a new
			// send capability.
			if workbenchVisiblePart(view, part) && !workbenchReadOnly(view) {
				payload, _ := json.Marshal(selectKeys(fields, "sessionId", "requestId"))
				status := call(ctx, PhoneOwner, Request{Endpoint: "chat-input-status", Payload: payload})
				if status.OK && status.Value != nil {
					if name := str(obj(*status.Value)["status"]); name != "" && name != "unknown" {
						return Success(true)
					}
				}
			}
			return Failure("bot/not-found", "The selected conversation is no longer active on this computer.")
		}
	case "board-action":
		if fields["op"] != "create" {
			return Failure("bot/forbidden", "Only creating a work item is available here.")
		}
		fields = selectKeys(fields, "op", "title", "requestId")
	case "board-comment":
		if fields["op"] != "post" {
			return Failure("bot/forbidden", "Only posting a comment is available here.")
		}
		fields = selectKeys(fields, "op", "id", "body", "requestId")
	case "board-view":
		fields = selectKeys(fields, "limit", "phase", "after", "id", "owner", "section")
	case "board-discussion":
		fields = selectKeys(fields, "id", "before", "limit")
	}
	req.Payload, _ = json.Marshal(fields)
	result := call(ctx, PhoneOwner, req)
	if !result.OK || result.Value == nil {
		return result
	}
	switch req.Endpoint {
	case "hello":
		hello := selectKeys(obj(*result.Value), "api", "plugin", "readOnly", "capabilities", "boot")
		hello["capabilities"] = slices.DeleteFunc(stringsOf(hello["capabilities"]), func(name string) bool {
			return name == "agent-routing" || name == "chat-queue" || name == "chat-queue-update"
		})
		hello["scope"] = WorkbenchScope
		reply := WithHelloCapability(Success(hello), workbenchTimelineCapability)
		reply = WithHelloCapability(reply, workbenchSyncCapability)
		reply = WithHelloCapability(reply, workbenchMarkdownImagesCapability)
		if !workbenchReadOnly(hello) {
			if !phoneWorkspace {
				reply = WithHelloCapability(reply, workbenchBotDetailsCapability)
			}
			reply = WithHelloCapability(reply, workbenchSessionCapability)
			reply = WithHelloCapability(reply, workbenchChatInputCapability)
			reply = WithHelloCapability(reply, workbenchChatFilesCapability)
			reply = WithHelloCapability(reply, workbenchChatFileChunksCapability)
			reply = WithHelloCapability(reply, workbenchChatFileCapability)
			reply = WithHelloCapability(reply, workbenchBotUsageCapability)
			reply = WithHelloCapability(reply, workbenchGroupSearchCapability)
			reply = WithHelloCapability(reply, workbenchSecretsCapability)
			reply = WithHelloCapability(reply, slashSkillsCapability)
		}
		return reply
	case "state":
		state := obj(*result.Value)
		fullControls := controls && !workbenchReadOnly(state)
		view := workbenchState(state, liveStatus, fullControls)
		if display {
			addWorkbenchDisplay(view, state)
		}
		if fullControls {
			addWorkbenchControls(view, state)
			if !phoneWorkspace {
				view["capabilities"] = append(stringsOf(view["capabilities"]), workbenchBotDetailsCapability)
				view["botManagement"] = workbenchBotManagement(ctx)
				if workbenchBotManagement(ctx) {
					view["mainBotIds"] = state["mainBotIds"]
				}
			}
			if phoneWorkspace {
				for _, field := range []string{"sessionForks", "forkModes", "botGoals", "botGoalWaits", "sideChats"} {
					view[field] = state[field]
				}
			}
		}
		if display {
			view["capabilities"] = append(stringsOf(view["capabilities"]), workbenchSyncCapability, workbenchMarkdownImagesCapability)
		}
		if syncRequest != nil {
			return workbenchSyncReply(view, syncRequest, false)
		}
		return Success(view)
	case "chat", "room-chat":
		if view := obj(*result.Value); syncRequest != nil && yes(view["timeline"]) {
			return workbenchSyncReply(view, syncRequest, true)
		}
	}
	return result
}

var workbenchSectionID = regexp.MustCompile(`^[A-Za-z0-9_-]{1,160}$`)
var workbenchHexColor = regexp.MustCompile(`^#[0-9A-Fa-f]{6}$`)

func workbenchState(state object, liveStatus, fullControls bool) object {
	view := selectKeys(state, "readOnly", "mainBotId", "partTitles", "revision")
	sectionIDs := map[string]bool{}
	if liveStatus {
		sections := []object{}
		for _, section := range objects(state["sections"]) {
			id := str(section["id"])
			name := []rune(strings.Join(strings.Fields(str(section["name"])), " "))
			if !workbenchSectionID.MatchString(id) || len(name) == 0 || sectionIDs[id] {
				continue
			}
			sectionIDs[id] = true
			row := object{"id": id, "name": string(name[:min(len(name), 32)])}
			if yes(section["collapsed"]) {
				row["collapsed"] = true
			}
			switch color := str(section["color"]); color {
			case "blue", "orange", "green", "violet", "rose":
				row["color"] = color
			}
			sections = append(sections, row)
		}
		view["sections"] = sections
	}
	botIDs := map[string]bool{}
	partActivity := obj(state["partActivity"])
	for _, collection := range []string{"bots", "rooms"} {
		rows := []object{}
		for _, entity := range objects(state[collection]) {
			row := selectKeys(entity, "id", "name", "sessionId", "conversations")
			if liveStatus {
				if id := str(entity["sectionId"]); sectionIDs[id] {
					row["sectionId"] = id
				}
				for _, flag := range []string{"pinned", "hidden"} {
					if yes(entity[flag]) {
						row[flag] = true
					}
				}
				if collection == "bots" {
					botIDs[str(entity["id"])] = true
					addWorkbenchBotDisplay(row, entity, partActivity)
				} else {
					members := []string{}
					remote := object{}
					for _, id := range stringsOf(entity["members"]) {
						if id != "" && botIDs[id] {
							members = append(members, id)
						} else if m := obj(obj(entity["remoteMembers"])[id]); strings.HasPrefix(id, "godbot://bot/") && str(m["id"]) == id {
							members = append(members, id)
							remote[id] = selectKeys(m, "id", "name", "botName", "machineName", "machineId", "phone")
						}
					}
					row["members"] = members
					if len(remote) > 0 {
						row["remoteMembers"] = remote
					}
					row["sortAt"] = max(number(entity["lastAt"]), number(entity["createdAt"]))
				}
			}
			rows = append(rows, row)
		}
		view[collection] = rows
	}
	if liveStatus {
		addWorkbenchLiveStatus(view, state, fullControls)
	}
	return view
}

func addWorkbenchBotDisplay(row, bot, partActivity object) {
	if color := str(bot["color"]); slices.Contains(colors, color) || workbenchHexColor.MatchString(color) {
		row["color"] = color
	}
	switch shape := str(obj(bot["avatar"])["shape"]); shape {
	case "godbot", "whale", "star", "moon", "wave", "squircle", "zed", "hex", "gumdrop", "peanut", "saucer",
		"bunny", "kitty", "beacon", "plus", "magnet", "acorn", "pebbles", "cushion", "ring", "gem":
		row["avatar"] = object{"shape": shape}
	}
	lastActive := max(number(partActivity[str(bot["id"])]), number(partActivity[str(bot["sessionId"])]))
	for _, conversation := range objects(bot["conversations"]) {
		for _, id := range stringsOf(conversation["parts"]) {
			lastActive = max(lastActive, number(partActivity[id]))
		}
	}
	row["sortAt"] = max(lastActive, number(bot["createdAt"]))
}

var activeToolName = regexp.MustCompile(`^[\p{L}\p{N}][\p{L}\p{M}\p{N}_:.\-]{0,95}$`)
var activeToolSummary = regexp.MustCompile(`^[\p{L}\p{M}\p{N} .,_()'’-]{1,120}$`)

// ActiveToolStatus is the bounded display metadata shared with paired clients.
// Summaries are explicit provider labels. Arguments and tool output do not belong here.
func ActiveToolStatus(name, summary string, since int64, redact func(string) string) map[string]any {
	short := strings.TrimPrefix(strings.TrimPrefix(name, "mcp__godbot__"), "mcp_godbot_")
	if since <= 0 || name == "" || interactiveTool(short) || short == "approve_agent_action" {
		return nil
	}
	if !activeToolName.MatchString(name) || cleanDiagnosticText(name, redact, "") != name {
		name = "tool"
	}
	row := map[string]any{"name": name, "since": since}
	if activeToolSummary.MatchString(summary) && cleanDiagnosticText(summary, redact, "") == summary {
		row["summary"] = summary
	}
	return row
}

// Workbench viewers only receive activity for sessions already exposed in their
// roster. A restricted viewer sees tool names and timing only. Full controls
// also include the host-filtered summary for an active tool.
func addWorkbenchLiveStatus(view, state object, fullControls bool) {
	stateWork := obj(state["work"])
	stateRunning := obj(state["partsRunning"])
	stateActivity := obj(state["activity"])
	stateTurns := obj(stateWork["turns"])
	stateBackground := obj(stateWork["background"])
	stateTools := obj(stateWork["activeTools"])
	stateWaits := obj(stateWork["replyWaits"])
	activity, running, turns, background, rooms := object{}, object{}, object{}, object{}, object{}
	activeTools, replyWaits := object{}, object{}
	partStatus := func(id string) (object, string) {
		tool := obj(stateTools[id])
		if str(tool["name"]) != "" && number(tool["since"]) > 0 {
			fields := []string{"name", "since"}
			if fullControls {
				fields = append(fields, "summary")
			}
			tool = selectKeys(tool, fields...)
		} else {
			tool = nil
		}
		wait := str(stateWaits[id])
		if wait != "waiting" && wait != "retrying" {
			wait = ""
		}
		return tool, wait
	}
	for _, bot := range objects(view["bots"]) {
		if id := str(bot["id"]); id != "" {
			switch kind := str(stateActivity[id]); kind {
			case "thinking", "working", "sending", "searching", "orbit":
				activity[id] = kind
			}
		}
		for _, id := range workbenchActiveParts(bot) {
			if yes(stateRunning[id]) {
				running[id] = true
			}
			if since := number(stateTurns[id]); since > 0 {
				turns[id] = since
				tool, wait := partStatus(id)
				if tool != nil {
					activeTools[id] = tool
				}
				if wait != "" {
					replyWaits[id] = wait
				}
			}
			// Runtime.Live holds native tasks in a concrete slice. The count is
			// all this grant exposes, so the task records need no conversion.
			if tasks := reflect.ValueOf(stateBackground[id]); tasks.Kind() == reflect.Slice && tasks.Len() > 0 {
				background[id] = tasks.Len()
			}
		}
	}
	for _, room := range objects(view["rooms"]) {
		id := str(room["id"])
		if id == "" {
			continue
		}
		members := []object{}
		roomMembers := stringsOf(room["members"])
		for _, member := range workbenchRoomActivity(stateWork["rooms"], id) {
			if botID := str(member["botId"]); slices.Contains(roomMembers, botID) {
				row := object{"botId": botID, "since": number(member["since"])}
				tool, wait := partStatus(str(member["sessionId"]))
				if tool != nil {
					row["activeTool"] = tool
				}
				if wait != "" {
					row["replyWait"] = wait
				}
				members = append(members, row)
			}
		}
		if len(members) > 0 {
			rooms[id] = members
		}
	}
	view["activity"] = activity
	view["partsRunning"] = running
	work := object{"turns": turns, "background": background, "rooms": rooms}
	if len(activeTools) > 0 {
		work["activeTools"] = activeTools
	}
	if len(replyWaits) > 0 {
		work["replyWaits"] = replyWaits
	}
	view["work"] = work
}

func workbenchRoomActivity(activity any, roomID string) []object {
	if typed, ok := activity.(map[string][]map[string]any); ok {
		rows := make([]object, 0, len(typed[roomID]))
		for _, member := range typed[roomID] {
			rows = append(rows, member)
		}
		return rows
	}
	return objects(obj(activity)[roomID])
}

func workbenchActiveParts(entity object) []string {
	var parts []string
	if id := str(entity["sessionId"]); id != "" {
		parts = append(parts, id)
	}
	for _, conversation := range objects(entity["conversations"]) {
		if id := str(conversation["head"]); id != "" && yes(conversation["background"]) {
			parts = append(parts, id)
		}
	}
	return parts
}

// Hidden native sessions and archived conversations are never prompt destinations.
func workbenchChatTarget(state object, id string) bool {
	for _, kind := range []string{"bots", "rooms"} {
		for _, entity := range objects(state[kind]) {
			if slices.Contains(workbenchActiveParts(entity), id) {
				return true
			}
		}
	}
	return false
}
