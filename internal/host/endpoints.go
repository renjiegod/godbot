package host

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"regexp"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

var (
	_                team.Writer            = (*Runtime)(nil)
	_                team.ConversationClock = (*Runtime)(nil)
	slashChatCommand                        = regexp.MustCompile(`^/[\pL\pN_:-]+(?:[\s\pZ]|$)`)
)

// refusal is an error with the team channel code it answers with
// (core/channel.js errorCode: bot/* codes pass through, others are refusals).
type refusal struct{ code, message string }

func (e refusal) Error() string { return e.message }

func invalid(message string) error { return refusal{"bot/invalid", message} }
func refused(message string) error { return refusal{"bot/refused", message} }

func refusedf(format string, args ...any) error { return refused(fmt.Sprintf(format, args...)) }

func reply(value any, err error) team.Reply {
	if err == nil {
		return team.Success(value)
	}
	var r refusal
	if errors.As(err, &r) {
		return team.Failure(r.code, r.message)
	}
	var te *turns.Error
	if errors.As(err, &te) {
		return team.Failure("bot/refused", te.Message)
	}
	return team.Failure("bot/internal", "Godbot could not change the team: "+err.Error())
}

// Write serves the team channel's write endpoints (core/channel.js handle). It
// reports false for an endpoint the read path answers.
func (r *Runtime) Write(ctx context.Context, caller team.Caller, endpoint string, body map[string]any) (team.Reply, bool) {
	switch endpoint {
	case "godbot-doctor":
		return r.doctorEndpoint(ctx, caller, body), true
	case "phone-control":
		return r.phoneControlSettings(ctx, caller, body), true
	case "bot-directory":
		if yes(body["group"]) {
			return r.groupDirectory(ctx, caller), true
		}
		return r.botDirectoryForChat(ctx, caller, str(body["sessionId"])), true
	case "chat-input-status":
		if caller != team.PhoneOwner || !team.WorkbenchSession(ctx) {
			return team.Failure("bot/forbidden", "This receipt is available to the paired workbench."), true
		}
		receipt, err := r.workbenchChatInput(ctx, str(body["sessionId"]), str(body["requestId"]))
		return reply(receipt, err), true
	case "update-check", "update-settings", "update-install", "update-restart", "update-restart-cancel", "host-restart":
		return r.update(ctx, caller, endpoint, body)
	case "computer-system-status", "computer-provider-retry":
		return r.desktopPermissionEndpoint(ctx, caller, endpoint, body), true
	case "folder-pick":
		if caller != team.BrowserOwner {
			return team.Failure("bot/refused", "Choosing a folder requires the profile browser."), true
		}
		path, err := r.pickFolder(ctx)
		return reply(path, err), true
	}
	r.updateDrain.RLock()
	defer r.updateDrain.RUnlock()
	if r.updateDraining {
		return team.Failure("bot/refused", "Godbot is restarting after an update."), true
	}
	switch endpoint {
	case "workbench-connector.tools", "workbench-provider-accounts", "workbench-sandbox-bot-bind", "workbench-connector-set", "workbench-phone-control":
		if caller != team.PhoneOwner || !team.WorkbenchBotManager(ctx) || r.cfg.mobileDevice != "" {
			return team.Failure("bot/forbidden", "Bot management is not granted on this computer."), true
		}
		switch endpoint {
		case "workbench-connector.tools":
			view, err := r.connectors.toolsView(ctx, str(body["botId"]), str(body["sessionId"]))
			return reply(view, err), true
		case "workbench-connector-set":
			return reply(true, r.connectors.setBotEnabled(ctx, str(body["id"]), str(body["botId"]), yes(body["enabled"]))), true
		case "workbench-phone-control":
			return r.botPhonePolicy(ctx, body), true
		case "workbench-provider-accounts":
			view, err := r.local.providerAccounts(ctx)
			return reply(view, err), true
		default:
			view, err := r.local.bindSandboxBot(ctx, body)
			return reply(view, err), true
		}
	case "phone-bots", "phone-bot-update", "phone-workbench", "phone-bot-access":
		return r.phoneBots(ctx, caller, endpoint, body), true
	case "browser-frame", "browser-takeover", "browser-give-back", "browser-stop":
		return r.legacyBrowserEndpoint(ctx, caller, endpoint, body), true
	case "board-view", "board-item", "board-runs", "board-artifacts", "board-discussion", "board-comment-file", "board-action", "board-comment":
		if endpoint == "board-view" && body["workHistory"] == true {
			if !caller.IsOwner() {
				return reply(nil, refused("Work history requires the profile owner.")), true
			}
			page, err := r.board.history(ctx, str(body["owner"]), nil, str(body["search"]), str(body["before"]))
			return reply(page, err), true
		}
		return r.board.endpoint(ctx, endpoint, body)
	case "group-route-preview":
		if !caller.IsOwner() {
			return reply(nil, refused("Group routing requires the profile owner.")), true
		}
		route, err := r.planGroupRoute(ctx, str(body["roomId"]), str(body["text"]), nil, yes(body["decide"]))
		return reply(route, err), true
	case "send":
		return reply(true, r.send(team.WithRPCCaller(ctx, caller), body)), true
	case "chat-queue-steer":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Steering a queued message requires the profile owner."), true
		}
		part, item := str(body["sessionId"]), str(body["itemId"])
		if part == "" || item == "" {
			return team.Failure("bot/invalid", "A session ID and queued item ID are required."), true
		}
		if err := r.engine.SteerChatInput(ctx, part, item); err != nil {
			return engineFailure(err), true
		}
		return team.Success(object{"accepted": true}), true
	case "chat-queue-update":
		return r.chatQueueUpdate(ctx, caller, body), true
	case "stage-image":
		return r.stageImage(body), true
	case "stage-file":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Chat attachments require the profile owner."), true
		}
		return r.stageFile(body), true
	case "side-new", "side-ask", "side-cancel", "side-close":
		return r.sideEndpoint(ctx, caller, endpoint, body), true
	case "background-output", "background-stop":
		return r.backgroundTask(ctx, caller, endpoint, body)
	case "add-agent":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Adding the DSH Agent requires the profile owner."), true
		}
		entry, err := r.addAgent(ctx)
		return reply(entry, err), true
	case "agent-session":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Creating a DSH Agent session requires the profile owner."), true
		}
		id, err := r.createAgentSession(ctx, str(body["agentId"]), str(body["workspaceId"]))
		return reply(object{"sessionId": id}, err), true
	case "agent-adopt":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Adopting a DSH Agent session requires the profile owner."), true
		}
		id := str(body["sessionId"])
		return reply(object{"sessionId": id}, r.adoptAgentSession(ctx, str(body["agentId"]), id)), true
	case "agent-archive":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Archiving a DSH Agent session requires the profile owner."), true
		}
		return reply(true, r.archiveAgentSession(ctx, str(body["agentId"]), str(body["sessionId"]))), true
	case "remove-agent":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Removing a DSH Agent requires the profile owner."), true
		}
		if err := r.removeAgent(ctx, str(body["agentId"])); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	case "agent-rename":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Renaming a DSH Agent session requires the profile owner."), true
		}
		return reply(true, r.renameAgentSession(ctx, str(body["agentId"]), str(body["sessionId"]), body["title"])), true
	case "bot-fork-part":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the profile owner can fork a conversation."), true
		}
		result, err := r.forkConversation(ctx, str(body["botId"]), str(body["sessionId"]), str(body["mode"]))
		return reply(result, err), true
	case "bot-new-part":
		// New session in a Bot's own chat (parts.js newPart): false when its
		// conversation has no talk yet, so the fresh part it has is reused.
		part := teamView{r}.ChatOf(str(body["botId"]))
		if part == "" {
			return team.Failure("bot/refused", "Unknown Bot"), true
		}
		if err := r.ensureSession(ctx, part); err != nil {
			return reply(nil, err), true
		}
		started, err := r.loop.NewSession(ctx, part)
		if errors.Is(err, agent.ErrNotOwnChat) {
			return team.Failure("bot/refused", err.Error()), true
		}
		return reply(started, err), true
	case "create-bot":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Creating a Bot requires the profile owner."), true
		}
		if err := r.bootstrap(ctx); err != nil {
			return reply(nil, err), true
		}
		modelOptions := obj(body["modelOptions"])
		if body["modelOptions"] != nil && modelOptions == nil {
			return reply(nil, invalid("Model options must be an object")), true
		}
		bot, err := r.createBot(ctx, botOptions{memoryMode: str(body["memoryMode"]), permission: str(body["permission"]), name: str(body["name"]), role: str(body["role"]), color: str(body["color"]),
			instructions: str(body["instructions"]), brief: str(body["brief"]), avatar: obj(body["avatar"]), model: str(body["model"]),
			effort: str(body["effort"]), workDir: str(body["workDir"]), modelOptions: modelOptions})
		return reply(bot, err), true
	case "secret-set", "secret-update", "secret-delete":
		return r.secretEndpoint(ctx, caller, endpoint, body), true
	case "secret-encrypt", "secret-decrypt":
		return r.changeTeamSecretMode(ctx, caller, endpoint == "secret-encrypt", str(body["passphrase"])), true
	case "secret-unlock":
		return r.unlockSecrets(ctx, caller, str(body["passphrase"]))
	case "secret-cancel":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Secret settings require the profile owner."), true
		}
		return reply(true, r.cancelSecretRequest(ctx, str(body["requestId"]))), true
	case "secret-allow":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Secret settings require the profile owner."), true
		}
		view, err := r.allowSecretRequest(ctx, str(body["requestId"]))
		return reply(view, err), true
	case "computer-permission", "computer-open-settings":
		return r.desktopPermissionEndpoint(ctx, caller, endpoint, body), true
	case "computer-set-enabled", "computer-set-level", "computer-revoke-app":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Computer settings require the profile owner."), true
		}
		if endpoint == "computer-set-enabled" {
			return team.Failure("bot/refused", "Set computer access in each Bot's details."), true
		}
		if endpoint == "computer-revoke-app" {
			return reply(true, r.revokeComputerApp(ctx, str(body["botId"]), str(body["appKey"]))), true
		}
		return reply(true, r.setNativeComputerLevel(ctx, str(body["botId"]), str(body["level"]))), true
	case "computer-stop":
		return r.stopDesktopInput(ctx, caller, body), true
	case "computer-takeover", "computer-handback", "computer-hold-answer":
		return r.nativeWindowControl(ctx, caller, endpoint, body), true
	case "folders", "folder-list", "team-workspace":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Working folders require the profile owner."), true
		}
		switch endpoint {
		case "folder-list":
			listing, err := r.listFolders(ctx, str(body["path"]))
			return reply(listing, err), true
		case "team-workspace":
			dir, err := r.setTeamWorkspace(ctx, str(body["path"]))
			return reply(object{"team": dir}, err), true
		default:
			return team.Success(r.knownFolders(caller == team.BrowserOwner)), true
		}
	case "duplicate-bot", "delete-bot":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Bot settings require the profile owner."), true
		}
		id := str(body["id"])
		if endpoint == "delete-bot" {
			return reply(true, r.deleteBot(ctx, id)), true
		}
		bot, err := r.duplicateBot(ctx, id, str(body["model"]), str(body["memoryMode"]))
		return reply(bot, err), true
	case "private-release":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Private archive settings require the profile owner."), true
		}
		if err := r.releasePrivateArchive(ctx, str(body["id"])); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	case "btw-delete":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Side chat settings require the profile owner."), true
		}
		deleted, err := r.deleteAside(ctx, str(body["sessionId"]), str(body["cardId"]))
		return reply(object{"deleted": deleted}, err), true
	case "create-room":
		if !groupDirectoryOwner(ctx, caller) && len(remoteGroupTargets(body)) > 0 {
			return team.Failure("bot/forbidden", "Only a workbench owner can invite remote Bots."), true
		}
		room, err := r.createRoom(team.WithRPCCaller(ctx, caller), body)
		return reply(room, err), true
	case "update-room":
		if !groupDirectoryOwner(ctx, caller) && len(remoteGroupTargets(body)) > 0 {
			return team.Failure("bot/forbidden", "Only a workbench owner can invite remote Bots."), true
		}
		if _, moving := body["workDir"]; moving && !caller.IsOwner() {
			return team.Failure("bot/refused", "Working folders require the profile owner."), true
		}
		if _, changesPermission := body["permission"]; changesPermission && !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the user can set a group's permissions."), true
		}
		if !caller.IsOwner() {
			for _, field := range []string{"admin", "add", "remove", "members", "mode"} {
				if _, ok := body[field]; ok {
					return team.Failure("bot/refused", "Group membership and reply settings require the profile owner."), true
				}
			}
		}
		updated, err := r.updateRoom(team.WithRPCCaller(ctx, caller), body)
		return reply(updated, err), true
	case "room-todo":
		value, err := r.roomTodoEndpoint(ctx, body)
		return reply(value, err), true
	case "task-note", "task-cancel":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Group task changes require the profile owner."), true
		}
		if err := r.changeGroupTask(ctx, endpoint, body); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	case "goal-draft", "goal-control":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Group goals require the profile owner."), true
		}
		if err := r.roomGoalEndpoint(ctx, endpoint, body); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	case "delete-room":
		if err := r.deleteRoom(ctx, str(body["id"])); err != nil {
			return reply(nil, err), true
		}
		// The answer is the team view, which the read path draws.
		return team.Reply{}, false
	case "stop-room-work":
		stopped, err := r.stopRoomWork(ctx, str(body["roomId"]))
		return reply(stopped, err), true
	case "stop-member-work":
		return reply(r.stopMemberWork(ctx, str(body["roomId"]), str(body["botId"])), nil), true
	case "abandon-work":
		if err := r.engine.AbandonWork(str(body["id"])); err != nil {
			return team.Failure("bot/stale", "That wait is no longer open"), true
		}
		return reply(true, nil), true
	case "bot-open-part":
		opened, err := r.openPart(ctx, str(body["botId"]), str(body["sessionId"]))
		return reply(opened, err), true
	case "bot-delivery-stop":
		if !caller.IsOwner() || team.WorkbenchSession(ctx) {
			return team.Failure("bot/refused", "Only the profile owner can resolve an unconfirmed delivery."), true
		}
		actor := "browser"
		if caller == team.PhoneOwner {
			actor = "phone"
		}
		err := r.engine.StopInboxHead(str(body["botId"]), str(body["sessionId"]), str(body["id"]), str(body["attemptToken"]), actor)
		var stale *turns.Error
		if errors.As(err, &stale) {
			return team.Failure(stale.Code, stale.Message), true
		}
		return reply(true, err), true
	case "stop-chat":
		stopped, err := r.engine.StopChat(ctx, str(body["botId"]), str(body["sessionId"]))
		return reply(stopped, err), true
	case "approval-answer":
		return r.answerApproval(ctx, caller, str(body["id"]), str(body["choice"])), true
	case "view-reply", "dismiss-view":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "A profile owner must answer the Bot's view."), true
		}
		if endpoint == "view-reply" {
			return reply(true, r.answerComponentView(ctx, body)), true
		}
		return reply(true, r.dismissComponentView(ctx, str(body["sessionId"]))), true
	case "answer-question":
		sessionID, ok := body["sessionId"].(string)
		if !ok {
			return team.Failure("bot/invalid", "Nothing to send"), true
		}
		return reply(true, r.answerQuestion(team.WithRPCCaller(ctx, caller), sessionID, str(body["questionId"]), obj(body["answer"]), body["requestId"])), true
	case "dismiss-question":
		return reply(true, r.dismissQuestion(team.WithRPCCaller(ctx, caller), str(body["sessionId"]), str(body["questionId"]))), true
	case "set-prefs":
		prefs, err := r.setPrefs(ctx, body)
		return reply(prefs, err), true
	case "set-main":
		if err := r.setMain(ctx, str(body["id"]), body["main"] != false, yes(body["primary"]), body["replace"]); err != nil {
			return reply(nil, err), true
		}
		// The answer is the team view, which the read path draws.
		return team.Reply{}, false
	case "set-flags":
		entry, err := r.setFlags(ctx, str(body["id"]), body)
		return reply(entry, err), true
	case "section-save":
		section, err := r.saveSection(ctx, body)
		return reply(section, err), true
	case "section-delete", "section-order":
		if err := r.changeSections(ctx, endpoint, body); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	case "provider-key", "provider-add", "provider-models-save", "provider-remove":
		if err := r.providerWrite(ctx, endpoint, body); err != nil {
			return reply(nil, err), true
		}
		// The providers view is the read path's, over the new configuration.
		return team.Reply{}, false
	case "set-agent-route":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the user can change a conversation's Agent route."), true
		}
		value, err := r.setAgentRoute(ctx, body)
		return reply(value, err), true
	case "update-bot":
		if _, set := body["webSearchMode"]; set && !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the owner may set web search."), true
		}
		if _, changesGrants := body["browserGrants"]; changesGrants && !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the user can grant browser access."), true
		}
		if !caller.IsOwner() {
			for _, k := range []string{"memoryMode", "memoryOff", "memoryUpkeepOff"} {
				if _, ok := body[k]; ok {
					return team.Failure("bot/refused", "Only the user can change memory settings."), true
				}
			}
		}
		if _, changesRouting := body["agentRouting"]; changesRouting && !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the user can set a Bot's Agent routing."), true
		}
		if _, changesPermission := body["permission"]; changesPermission && !caller.IsOwner() {
			return team.Failure("bot/refused", "Only the user can set a Bot's permissions."), true
		}
		// A browser's in-chat model menu has already been restricted to
		// model, effort and options by the workbench gateway. Engine changes
		// still require the versioned phone Bot editor and confirmation.
		if r.cfg.mobileDevice != "" && team.WorkbenchSession(ctx) {
			if model, supplied := body["model"]; supplied {
				if err := r.local.mobileModel(ctx, str(model), false, ""); err != nil {
					return reply(nil, err), true
				}
			}
			bot, err := r.updateBotChecked(ctx, body, botUpdateOptions{phoneSettings: true})
			return reply(bot, err), true
		}
		bot, err := r.updateBot(ctx, body)
		return reply(bot, err), true
	case "resume":
		if r.cfg.mobileDevice != "" && caller == team.BrowserOwner {
			id, part := str(body["botId"]), str(body["sessionId"])
			if id == "" || part == "" {
				return reply(nil, invalid("Choose a conversation to retry.")), true
			}
			err := r.engine.ResumeConversation(id, part)
			var failure turns.ErrRefused
			if errors.As(err, &failure) {
				err = refused(failure.Error())
			}
			return reply(true, err), true
		}
		return reply(true, r.resumeBot(str(body["botId"]))), true
	case "efforts":
		if ref := str(body["ref"]); isLocalRef(ref) {
			route, model := splitRef(ref)
			r.local.probeModels(ctx, route)
			row := modelRow(r.local.modelInfo(route, model))
			traits := obj(row["reasoning"])
			if traits == nil {
				traits = object{"efforts": []any{}}
			}
			if options := row["options"]; options != nil {
				traits["options"] = options
			}
			return reply(traits, nil), true
		}
		return team.Reply{}, false
	case "local-agents", "local-agent-refresh", "local-agent-models":
		value, err := r.local.endpoint(ctx, endpoint, body)
		return reply(value, err), true
	case "local-agent-add", "local-agent-update", "local-agent-remove":
		value, err := r.local.customEndpoint(ctx, endpoint, body)
		return reply(value, err), true
	case "local-agent-usage":
		return r.local.usage(ctx, caller, body), true
	case "workbench-bot-quota":
		if caller != team.PhoneOwner || !team.WorkbenchSession(ctx) {
			return team.Failure("bot/forbidden", "This quota request requires a paired workbench."), true
		}
		// ServeWorkbench checked the Bot's current provider and account. Never
		// dispatch a user-supplied action, and only probe on an explicit refresh.
		request := object{"kind": body["kind"], "accountId": body["accountId"]}
		if body["refresh"] == true {
			request["action"] = "provider-usage-refresh"
		}
		value, err := r.local.providerQuota(ctx, request)
		if err != nil {
			return team.Failure("bot/unavailable", "This Bot's account quota is unavailable."), true
		}
		return team.Success(value), true
	case "local-agent-quota":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Local agent quota is available to the profile owner."), true
		}
		var kind string
		for _, entry := range accountKinds {
			if entry.route == str(body["route"]) {
				kind = entry.kind
				break
			}
		}
		if kind == "" {
			return reply(nil, invalid("This local agent has no quota source.")), true
		}
		// A normal read only returns the saved snapshot. Use the same
		// account-scoped probe as Web, never a caller-supplied action.
		request := object{"kind": kind, "accountId": body["accountId"]}
		if body["refresh"] == true {
			if team.WorkbenchSession(ctx) || (caller == team.PhoneOwner && team.PhoneDevice(ctx) == "") {
				return team.Failure("bot/refused", "Refreshing quota requires the profile browser or a paired phone."), true
			}
			request["action"] = "provider-usage-refresh"
		}
		value, err := r.local.providerQuota(ctx, request)
		return reply(value, err), true
	case "local-agent-login-start", "local-agent-login-wait", "local-agent-login-input", "local-agent-login-check",
		"local-agent-login-cancel", "local-agent-login-term-read", "local-agent-login-term-write", "local-agent-login-term-resize":
		value, err := r.local.login(ctx, endpoint, body)
		return reply(value, err), true
	case "im-add":
		value, err := r.addIM(ctx, caller, body)
		return reply(value, err), true
	case "im-login-start", "im-login-wait":
		value, err := r.weixinLoginEndpoint(ctx, caller, endpoint, body)
		return reply(value, err), true
	case "im-remove", "im-chat", "im-pair", "im-unpair", "im-update", "im-retry":
		value, err := r.telegramIM.change(ctx, caller, endpoint, body)
		return reply(value, err), true
	case "mail-account-add", "mail-account-remove", "mail-rule-set", "mail-sign-in-code":
		if caller != team.BrowserOwner {
			return team.Failure("bot/forbidden", "Mailbox settings require the profile browser."), true
		}
		value, err := r.connectors.mailEndpoint(ctx, endpoint, body)
		return reply(value, err), true
	case "mail-send-answer":
		value, err := r.connectors.answerMailSend(ctx, caller, body)
		return reply(value, err), true
	case "connector-connect", "connector-disconnect", "connector-retry", "connector-sign-in-code", "connector-cancel",
		"connector-client", "connector-set", "connector-add", "connector-remove", "connector-import-scan", "connector-import",
		"connector-request-cancel":
		if str(body["id"]) == "mail" && caller != team.BrowserOwner {
			return team.Failure("bot/forbidden", "Mailbox settings require the profile browser."), true
		}
		value, err := r.connectors.endpoint(ctx, endpoint, body)
		return reply(value, err), true
	case "schedules", "schedule-create", "schedule-delete":
		value, err := r.scheduleEndpoint(ctx, endpoint, body)
		return reply(value, err), true
	case "automation-view", "automation-create", "automation-change", "automation-history":
		if !caller.IsOwner() {
			return team.Failure("bot/refused", "Automation is available to the profile owner."), true
		}
		body["action"] = "automation.setup." + strings.TrimPrefix(endpoint, "automation-")
		value, _, err := r.automationDispatch(ctx, body)
		return reply(value, err), true
	case "bot-goal-get":
		return team.Success(r.goals.read(str(body["botId"]), str(body["sessionId"]))), true
	case "bot-goal-control":
		value, err := r.goals.control(ctx, str(body["botId"]), str(body["sessionId"]), body)
		return reply(value, err), true
	case "bot-goal-command":
		value, err := r.goals.command(ctx, str(body["botId"]), str(body["sessionId"]), str(body["input"]), body["requestId"])
		return reply(value, err), true
	case "capability-save", "capability-delete", "capability-approve", "bot-capability":
		value, err := r.capabilityEndpoint(ctx, endpoint, body)
		if err == nil && endpoint == "capability-delete" {
			r.learning.forget(str(body["name"]))
		}
		return reply(value, err), true
	case "learning-answer":
		value, err := r.learning.answer(ctx, str(body["id"]), body["approve"] == true)
		return reply(value, err), true
	case "bot-skill-set":
		value, err := r.setBotSkill(ctx, body)
		return reply(value, err), true
	case "memory-tidy":
		if !caller.IsOwner() {
			return reply(nil, refused("Only the user can start a memory review.")), true
		}
		report, err := r.memory.tidy(ctx, str(body["botId"]), true)
		return reply(panelReply(report, err)), true
	case "memory-history":
		value, err := r.memory.history50(body)
		return reply(panelReply(value, err)), true
	case "memory-view", "memory-add", "memory-edit", "memory-forget", "memory-pin", "memory-layer", "memory-move",
		"memory-restore", "memory-ask", "memory-tidy-undo":
		if !caller.IsOwner() {
			return reply(nil, refused("Memory settings require the profile owner.")), true
		}
		value, err := r.memory.endpoint(ctx, endpoint, body)
		return reply(panelReply(value, err)), true
	case "chat":
		// An older host's marker that hid a user's follow-up is repaired before the
		// chat is read (parts.js partPage).
		part := str(body["partId"])
		if part == "" {
			part = teamView{r}.ChatOf(str(body["botId"]))
		}
		r.restoreUserTurnVisibility(ctx, part)
		return team.Reply{}, false
	case "state":
		if id := str(body["chatSessionId"]); id != "" {
			r.restoreUserTurnVisibility(ctx, id)
		}
		return team.Reply{}, false
	case "models":
		// A fresh catalog: the configuration may have changed under the host.
		if err := r.reloadModels(ctx); err != nil {
			return reply(nil, err), true
		}
		return team.Reply{}, false
	}
	return team.Reply{}, false
}

func (r *Runtime) backgroundTask(ctx context.Context, caller team.Caller, endpoint string, body object) (team.Reply, bool) {
	if !caller.IsOwner() {
		return team.Failure("bot/refused", "Background tasks require the profile owner."), true
	}
	part, task := str(body["sessionId"]), str(body["taskId"])
	if endpoint == "background-output" {
		out, err := r.local.exec.Runner().TaskOutput(ctx, part, task)
		if errors.Is(err, cli.ErrTaskEnded) {
			return team.Reply{}, false // The read path can still have an imported receipt.
		}
		return reply(out, err), true
	}
	err := r.local.exec.Runner().StopTask(ctx, part, task)
	if errors.Is(err, cli.ErrTaskEnded) {
		return team.Failure("bot/stale", err.Error()), true
	}
	r.liveChanged()
	return reply(true, err), true
}

// KeyPresent reports a provider credential reference that resolves, for the
// catalog's needsKey marks.
// Answers are remembered until the configuration or a key changes: every state
// poll asks, and the vault answers from the system keyring.
func (r *Runtime) KeyPresent(ref string) bool {
	r.keysMu.Lock()
	defer r.keysMu.Unlock()
	if present, ok := r.present[ref]; ok {
		return present
	}
	_, ok := r.cfg.Keys.Key(ref)
	if r.present == nil {
		r.present = map[string]bool{}
	}
	r.present[ref] = ok
	return ok
}

// --- send -------------------------------------------------------------------------

var stagedTypes = map[string]bool{"image/jpeg": true, "image/png": true, "image/webp": true, "image/gif": true}

const stagedFor = 30 * time.Minute

type stagedAttachment struct {
	name      string
	mediaType string
	data      []byte
	at        time.Time
}

var base64Shape = regexp.MustCompile(`^[A-Za-z0-9+/]+={0,2}$`)

// stageImage keeps a photo for the next send, one per call (core/channel.js
// stage-image).
func (r *Runtime) stageImage(body map[string]any) team.Reply {
	mediaType := str(body["mediaType"])
	data, _ := body["data"].(string)
	if !stagedTypes[mediaType] || data == "" || !base64Shape.MatchString(data) {
		return team.Failure("bot/invalid", "This is not a photo Godbot can send")
	}
	bytes, err := base64.StdEncoding.DecodeString(data)
	if err != nil {
		return team.Failure("bot/invalid", "This is not a photo Godbot can send")
	}
	return r.stageAttachment(stagedAttachment{mediaType: mediaType, data: bytes})
}

// Keep one file under the team channel's request body limit after base64 encoding.
const maxStageFileBytes = 1_450_000
const maxChatAttachments = 8

func (r *Runtime) stageFile(body object) team.Reply {
	name, raw := str(body["name"]), body["data"]
	data, ok := raw.(string)
	if name == "" || !ok || len(data) > base64.StdEncoding.EncodedLen(maxStageFileBytes) {
		return team.Failure("bot/invalid", "This file is too large or could not be read.")
	}
	bytes, err := base64.StdEncoding.DecodeString(data)
	if err != nil || len(bytes) > maxStageFileBytes {
		return team.Failure("bot/invalid", "This file is too large or could not be read.")
	}
	return r.stageAttachment(stagedAttachment{name: session.FileLeafName(name), data: bytes})
}

func (r *Runtime) stageAttachment(attachment stagedAttachment) team.Reply {
	now := r.cfg.Now()
	id := r.cfg.NewID()
	attachment.at = now
	r.mu.Lock()
	for key, entry := range r.staged {
		if now.Sub(entry.at) > stagedFor {
			delete(r.staged, key)
		}
	}
	r.staged[id] = attachment
	r.mu.Unlock()
	return team.Success(map[string]any{"id": id})
}

// target resolves what a message is sent to (ownThreadTarget): a Bot id or an
// earlier part of its own chat means the part its thread goes on in now.
func (r *Runtime) target(ref string) (string, error) {
	var out string
	var group bool
	r.read(func(st *teamState) {
		if bot := st.bot(ref); bot != nil {
			out = currentPart(bot)
			return
		}
		if place, ok := st.idx.past[ref]; ok && place.RoomID == "" {
			out = st.threadCurrent(ref)
			if out == "" {
				out = currentPart(st.bot(place.BotID))
			}
			return
		}
		if room := st.room(ref); room != nil {
			out = roomPart(room)
			return
		}
		if place, ok := st.idx.past[ref]; ok && place.RoomID != "" {
			group = true
			return
		}
		if owner := st.idx.owners[ref]; owner.Kind == turns.GroupMember {
			group = true
			return
		}
		out = ref
	})
	if group {
		return "", refusal{"bot/unavailable", "Group chats run on a later Godbot host; this one runs Bots' own chats."}
	}
	return out, nil
}

// send is the team channel's send: a user message for a Bot's chat
// (core/channel.js send and sendUser). The request id was checked by the channel
// (SEM-REQ-006).
func (r *Runtime) send(ctx context.Context, body map[string]any) error {
	text := strings.TrimSpace(str(body["text"]))
	mode := turns.ModeQueue
	if raw := body["mode"]; raw != nil {
		mode = turns.Mode(str(raw))
		if mode != turns.ModeQueue && mode != turns.ModeSteer {
			return invalid("Send mode must be queue or steer.")
		}
	}
	var expectedTurn int64
	if raw := body["expectedTurn"]; raw != nil {
		var ok bool
		if expectedTurn, ok = integer(raw); !ok || expectedTurn <= 0 {
			return invalid("The expected turn must be a positive integer.")
		}
	}
	var imageIDs []string
	if list, ok := body["images"].([]any); ok {
		for _, id := range list {
			imageIDs = append(imageIDs, fmt.Sprint(id))
		}
	}
	var fileIDs []string
	if body["files"] != nil {
		list, ok := body["files"].([]any)
		if !ok || len(list)+len(imageIDs) > maxChatAttachments {
			return invalid("A message can include up to eight attachments.")
		}
		if len(list) > 0 && !team.RPCCaller(ctx).IsOwner() {
			return refused("Chat attachments require the profile owner.")
		}
		fileIDs = make([]string, 0, len(list))
		for _, raw := range list {
			id, ok := raw.(string)
			if !ok || id == "" {
				return invalid("Invalid file attachment.")
			}
			fileIDs = append(fileIDs, id)
		}
	}
	ref, ok := body["sessionId"].(string)
	snapshot := team.ConversationContext(ctx)
	if (text == "" && snapshot.Text == "" && len(imageIDs) == 0 && len(fileIDs) == 0) || !ok {
		return invalid("Nothing to send")
	}
	requestID := str(body["requestId"])
	if requestID == "" {
		requestID = r.cfg.NewID()
	}
	var sessionID string
	// On a mobile team the other screen may have switched sessions while
	// the user was typing. The first session ID is also the Bot ID: never
	// resolve it as an alias for an unrelated, newly selected conversation.
	if team.WorkbenchSession(ctx) || r.cfg.mobileDevice != "" {
		r.workbenchSendMu.Lock()
		defer r.workbenchSendMu.Unlock()
		scope := r.workbenchInputScope(ref)
		if scope.head == "" {
			return refusal{"bot/not-found", "The selected conversation is no longer available."}
		}
		status, err := r.engine.ChatInput(ctx, scope.parts, requestID)
		if err != nil {
			return err
		}
		if status.Status != "unknown" {
			return nil
		}
		if !scope.open {
			return refusal{"bot/not-found", "The selected conversation is no longer active on this computer."}
		}
		sessionID = scope.head
	} else {
		var err error
		sessionID, err = r.target(ref)
		if err != nil {
			return err
		}
	}
	owner := (teamView{r}).Owner(sessionID)
	if owner.Kind == turns.GroupRoom {
		release, err := r.beginGroupInput(ctx, owner.RoomID, sessionID, requestID)
		if err != nil || release == nil {
			return err
		}
		defer release()
	}
	if snapshot.Text != "" && (sessionID != ref || owner.Kind != turns.PrivateChat) {
		return refusal{"bot/not-found", "The selected conversation is no longer active."}
	}
	r.mu.Lock()
	images := make([]stagedAttachment, 0, len(imageIDs))
	missingImage := false
	for _, id := range imageIDs {
		entry, ok := r.staged[id]
		missingImage = missingImage || !ok || entry.name != ""
		images = append(images, entry)
	}
	files := make([]stagedAttachment, 0, len(fileIDs))
	missingFile := false
	now := r.cfg.Now()
	for _, id := range fileIDs {
		entry, ok := r.staged[id]
		missingFile = missingFile || !ok || entry.name == "" || now.Sub(entry.at) > stagedFor
		files = append(files, entry)
	}
	r.mu.Unlock()
	if missingImage {
		return refusal{"bot/stale", "A photo did not arrive. Send it again."}
	}
	if missingFile {
		return refusal{"bot/stale", "A file did not arrive. Send it again."}
	}
	if err := r.ensureSession(ctx, sessionID); err != nil {
		return err
	}
	var content []llm.Block
	if text != "" {
		content = append(content, llm.Text(text))
	}
	if snapshot.Text != "" {
		content = append(content, snapshot)
	}
	for _, image := range images {
		saved, err := r.files.SaveImage(ctx, image.data, image.mediaType, "")
		if err != nil {
			if errors.Is(err, session.ErrAttachment) {
				return invalid("This is not a photo Godbot can send")
			}
			return err
		}
		content = append(content, llm.Block{Type: llm.BlockImage, Attachment: mustJSON(saved)})
	}
	for _, file := range files {
		saved, err := r.files.SaveFile(ctx, file.data, file.name)
		if err != nil {
			return err
		}
		content = append(content, llm.Block{Type: llm.BlockFile, Attachment: mustJSON(saved)})
	}
	var route *turns.GroupRoute
	if owner.Kind == turns.GroupRoom {
		if _, selected := body["groupRecipients"]; selected && !team.RPCCaller(ctx).IsOwner() {
			return refused("Only the owner can change recipients.")
		}
		var err error
		route, err = r.planGroupRoute(ctx, owner.RoomID, text, body, true)
		if err != nil {
			return err
		}
	} else if _, selected := body["groupRecipients"]; selected {
		return invalid("Recipients require a group chat.")
	}
	var principal json.RawMessage
	caller := team.RPCCaller(ctx)
	if nativeWindowOwner(ctx, caller) && r.nativeWindowObserver() != nil && r.nativeWindowBot(sessionID) != "" {
		principal = mustJSON(object{"userId": nativeWindowOwnerID})
	}
	// Record the verified input surface, not a target from the composer.
	// A paired workbench uses PhoneOwner without a phone identity.
	doctorScope := ""
	if owner.Kind == turns.PrivateChat && nativeWindowOwner(ctx, caller) {
		if caller == team.BrowserOwner && r.cfg.mobileDevice == "" {
			doctorScope = "desktop"
		}
		if caller == team.PhoneOwner {
			doctorScope = link.PhoneHome(ctx)
		}
	}
	if scope := r.phoneInputScope(ctx, caller, sessionID); scope != "" || r.cfg.mobileDevice != "" || doctorScope != "" {
		fields := object{}
		if len(principal) > 0 {
			_ = json.Unmarshal(principal, &fields)
		}
		if scope != "" {
			fields["phoneScope"] = scope
		}
		if doctorScope != "" {
			fields["doctorScope"] = doctorScope
		}
		if r.cfg.mobileDevice != "" {
			fields["workbenchInput"] = r.workbenchInput(ctx, caller)
			restricted, err := r.routePhoneInput(ctx, body, fields, sessionID, text, requestID)
			if err != nil {
				return err
			}
			if restricted {
				if len(content) != 1 || snapshot.Text != "" || len(imageIDs)+len(fileIDs) > 0 {
					return invalid("Send phone commands separately from photos and references.")
				}
				mode = turns.ModeQueue
			}
		}
		principal = mustJSON(fields)
	}
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	// The composer targets a top-level turn of the part it displayed. If that
	// part rolled over, a turn with the same number in the new part is unrelated.
	if !caller.IsOwner() || expectedTurn == 0 || ref != sessionID || len(imageIDs)+len(fileIDs) != 0 || slashChatCommand.MatchString(text) {
		mode = turns.ModeQueue
	}
	if err := r.engine.Prompt(ctx, turns.PromptRequest{RequestID: requestID, SessionID: sessionID, Mode: mode, ExpectedTurn: expectedTurn,
		Content: content, GroupRoute: route, Principal: principal, OwnerInput: caller.IsOwner()}); err != nil {
		return err
	}
	r.mu.Lock()
	for _, id := range imageIDs {
		delete(r.staged, id)
	}
	for _, id := range fileIDs {
		delete(r.staged, id)
	}
	r.mu.Unlock()
	return nil
}

// --- question cards ---------------------------------------------------------------

// questionReply is core/parts.js questionReply: the answer carries its question,
// so it still reads after a checkpoint drops the card.
func questionReply(question, answer object) (string, object, bool) {
	labels := map[string]bool{}
	for _, option := range objects(question["options"]) {
		labels[str(option["label"])] = true
	}
	var picked []string
	for _, label := range listOf(answer["selected"]) {
		if s, ok := label.(string); ok && labels[s] {
			picked = append(picked, s)
		}
	}
	selected := []string{}
	if yes(question["multiSelect"]) {
		for _, label := range picked {
			if !slices.Contains(selected, label) {
				selected = append(selected, label)
			}
		}
	} else if len(picked) > 0 {
		selected = picked[:1]
	}
	custom := strings.TrimSpace(str(answer["custom"]))
	if len(selected) == 0 && custom == "" {
		return "", nil, false
	}
	callID := firstString(question["callId"], question["id"])
	// JSON.stringify's key order and escaping: the model reads this text.
	type option struct {
		Label       string `json:"label"`
		Description string `json:"description,omitempty"`
	}
	var options []option
	for _, raw := range objects(question["options"]) {
		options = append(options, option{Label: str(raw["label"]), Description: str(raw["description"])})
	}
	type asked struct {
		ID          any      `json:"id"`
		Question    any      `json:"question"`
		Detail      any      `json:"detail,omitempty"`
		Options     []option `json:"options"`
		MultiSelect bool     `json:"multiSelect"`
	}
	type given struct {
		ID       any      `json:"id"`
		Selected []string `json:"selected"`
		Custom   string   `json:"custom,omitempty"`
	}
	payload := struct {
		Kind      string  `json:"kind"`
		Tool      string  `json:"tool"`
		CallID    string  `json:"callId"`
		Questions []asked `json:"questions"`
		Answers   []given `json:"answers"`
	}{"answer_to_pending_question", "ask_user", callID,
		[]asked{{question["id"], question["question"], question["detail"], options, yes(question["multiSelect"])}},
		[]given{{question["id"], selected, custom}}}
	text := jsStringify(payload)
	source := object{"kind": turns.KindQuestionReply, "callId": callID, "questionId": question["id"], "outcome": "answered"}
	return text, source, true
}

// answerQuestion answers an ask_user card: claimed first, so a second answer is
// refused, and queued as the Bot's next turn.
func (r *Runtime) answerQuestion(ctx context.Context, ref, questionID string, answer object, requestID any) error {
	sessionID, err := r.target(ref)
	if err != nil {
		return err
	}
	var question object
	var text string
	var source object
	var native *nativeQuestionWaiter
	var choice []string
	err = r.change(ctx, func(st *teamState) error {
		questions := obj(st.fields["questions"])
		question = obj(questions[sessionID])
		if question == nil || str(question["id"]) != questionID {
			return refusal{"bot/stale", "This question is no longer open"}
		}
		if yes(question["nativeAsync"]) && !team.RPCCaller(ctx).IsOwner() {
			return refused("A profile owner must answer the Agent's question.")
		}
		if yes(question["nativeACP"]) {
			if !team.RPCCaller(ctx).IsOwner() {
				return refused("A profile owner must answer the Agent's question.")
			}
			native = r.nativeQuestions[sessionID]
			if native == nil || native.id != questionID {
				return refusal{"bot/stale", "This question is no longer open"}
			}
			selected := listOf(answer["selected"])
			custom := strings.TrimSpace(str(answer["custom"]))
			if len(selected) > len(native.choices) || len(custom) > 8192 || custom != "" && !native.custom {
				return invalid("Choose one of the options offered by the Agent.")
			}
			seen := map[string]bool{}
			for _, label := range selected {
				value := native.choices[str(label)]
				if value == "" || seen[value] {
					return invalid("Invalid or duplicate choice.")
				}
				seen[value] = true
				choice = append(choice, value)
			}
			if custom != "" {
				choice = append(choice, custom)
			}
			if len(choice) == 0 || !native.multi && len(choice) != 1 {
				return invalid("Check the number of selected choices.")
			}
		} else {
			var ok bool
			if text, source, ok = questionReply(question, answer); !ok {
				return invalid("Nothing to send")
			}
		}
		delete(questions, sessionID)
		st.touch("questions")
		return nil
	})
	if err != nil {
		return err
	}
	if native != nil {
		native.reply <- choice
		return nil
	}
	if id, ok := requestID.(string); ok {
		source["rpcId"] = id
	}
	message := llm.Message{ID: r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(text)}, Source: mustJSON(source)}
	if err := r.engine.Followup(ctx, sessionID, message); err != nil {
		_ = r.change(ctx, func(st *teamState) error {
			questions := st.objectField("questions")
			if questions[sessionID] == nil {
				questions[sessionID] = question
				st.touch("questions")
			}
			return nil
		})
		return err
	}
	return nil
}

func (r *Runtime) dismissQuestion(ctx context.Context, sessionID, questionID string) error {
	var native *nativeQuestionWaiter
	err := r.change(ctx, func(st *teamState) error {
		questions := obj(st.fields["questions"])
		card := obj(questions[sessionID])
		if card == nil {
			return nil
		}
		if questionID != "" && str(card["id"]) != questionID {
			return refusal{"bot/stale", "This question is no longer open"}
		}
		if yes(card["nativeAsync"]) && !team.RPCCaller(ctx).IsOwner() {
			return refused("A profile owner must dismiss the Agent's question.")
		}
		if yes(card["nativeACP"]) {
			if !team.RPCCaller(ctx).IsOwner() {
				return refused("A profile owner must dismiss the Agent's question.")
			}
			native = r.nativeQuestions[sessionID]
		}
		closed := st.objectField("closedCards")
		closed[sessionID] = object{"id": card["id"], "kind": "question", "outcome": "dismissed", "at": r.now()}
		delete(questions, sessionID)
		st.touch("questions")
		st.touch("closedCards")
		return nil
	})
	if err == nil && native != nil {
		native.reply <- nil
	}
	return err
}

// --- settings: prefs, Main Bots, flags, sections -------------------------------------

const (
	memoryLimitMin = 1_000
	memoryLimitMax = 200_000
)

var (
	themeName   = regexp.MustCompile(`^[a-z][\w-]{0,31}$`)
	accentColor = regexp.MustCompile(`(?i)^#[0-9a-f]{6}$`)
)

func wholePercent(value any) (int64, bool) {
	n, ok := integer(value)
	return n, ok && n >= 50 && n <= 100
}

// setPrefs is core/channel.js setPrefs: each named preference is checked, and a
// default value is stored as its absence.
func (r *Runtime) setPrefs(ctx context.Context, body map[string]any) (object, error) {
	var model string
	if value, ok := body["defaultBotModel"]; ok && value != nil && value != "" {
		ref := fmt.Sprint(value)
		if strings.HasPrefix(ref, "local-") {
			return nil, invalid("A local agent cannot be the default model: a new Bot chooses to run on one when it is created")
		}
		resolved, err := r.resolveModel(ctx, ref)
		if err != nil {
			return nil, err
		}
		model = resolved
	}
	return r.editPreferences(ctx, func(prefs object) error {
		set := func(key string, value any) { prefs[key] = value }
		drop := func(key string) { delete(prefs, key) }
		if value, ok := body["theme"]; ok {
			theme, _ := value.(string)
			if !themeName.MatchString(theme) {
				return invalid("Unknown theme")
			}
			set("theme", theme)
		}
		if value, ok := body["accent"]; ok {
			switch accent, _ := value.(string); {
			case value == nil || accent == "":
				drop("accent")
			case accentColor.MatchString(accent):
				set("accent", accent)
			default:
				return invalid("Accent must be a #rrggbb color")
			}
		}
		choice := func(key string, plain string, allowed []string, message string) error {
			value, ok := body[key]
			if !ok {
				return nil
			}
			text, _ := value.(string)
			switch {
			case value == nil || text == plain:
				drop(key)
			case slices.Contains(allowed, text):
				set(key, text)
			default:
				return invalid(message)
			}
			return nil
		}
		if err := choice("motion", "normal", []string{"quiet", "lively"}, "Motion must be quiet, normal or lively"); err != nil {
			return err
		}
		if err := choice("effects", "full", []string{"reduced", "off"}, "Effects must be full, reduced or off"); err != nil {
			return err
		}
		if err := choice("layout", "conversation", []string{"bubble", "flat"}, "Layout must be conversation, bubble or flat"); err != nil {
			return err
		}
		percent := func(key string, plain int64, message string) error {
			value, ok := body[key]
			if !ok {
				return nil
			}
			n, whole := wholePercent(value)
			switch {
			case value == nil || (whole && n == plain):
				drop(key)
			case whole:
				set(key, json.Number(fmt.Sprint(n)))
			default:
				return invalid(message)
			}
			return nil
		}
		if err := percent("width", 80, "Width must be a whole percent from 50 to 100"); err != nil {
			return err
		}
		if err := percent("flatWidth", 100, "Flat text width must be a whole percent from 50 to 100"); err != nil {
			return err
		}
		if value, ok := body["defaultBotModel"]; ok {
			if value == nil || value == "" {
				drop("defaultBotModel")
			} else {
				set("defaultBotModel", model)
			}
		}
		if value, ok := body["thinking"]; ok {
			// A value this version does not know is ignored, not refused.
			if value == true {
				set("thinking", true)
			} else if value == false || value == nil {
				drop("thinking")
			}
		}
		if value, ok := body["enterToSend"]; ok {
			if value == false {
				set("enterToSend", false)
			} else if value == true || value == nil {
				drop("enterToSend")
			}
		}
		for _, key := range []string{"memoryAutoRecall", "learnSkills", "learnAgentsMd"} {
			if value, ok := body[key]; ok {
				if value == false {
					set(key, false)
				} else {
					drop(key)
				}
			}
		}
		if value, ok := body["memoryLimits"]; ok {
			sizes := object{}
			for scope, size := range obj(value) {
				n, whole := integer(size)
				if (scope == "group" || scope == "bot" || scope == "team") && whole && n >= memoryLimitMin && n <= memoryLimitMax {
					sizes[scope] = json.Number(fmt.Sprint(n))
				}
			}
			if len(sizes) == 0 {
				drop("memoryLimits")
			} else {
				limits := obj(prefs["memoryLimits"])
				if limits == nil {
					limits = object{}
				}
				for scope, size := range sizes {
					limits[scope] = size
				}
				set("memoryLimits", limits)
			}
		}
		return nil
	})
}

// editPreferences publishes a private copy only after its transaction commits.
func (r *Runtime) editPreferences(ctx context.Context, edit func(object) error) (object, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	prefs := cloneObject(obj(r.st.fields["prefs"]))
	if prefs == nil {
		prefs = object{}
	}
	if err := edit(prefs); err != nil {
		return nil, err
	}
	if err := r.replaceTeamFieldLocked(ctx, "prefs", prefs); err != nil {
		return nil, err
	}
	return cloneObject(prefs), nil
}

// resolveModel is core/models.js resolveModel: an exact ref, else a model id or
// name only one provider serves.
func (r *Runtime) resolveModel(ctx context.Context, wanted string) (string, error) {
	wanted = strings.TrimSpace(wanted)
	if isLocalRef(wanted) {
		return r.local.resolveLocalModel(ctx, wanted)
	}
	if remoteRef(wanted) {
		provider, model := splitRef(wanted)
		if _, ok := r.remoteEntry(provider); ok && model == remoteModel {
			return wanted, nil
		}
		return "", refused("远程 Agent 已移除或模型不存在")
	}
	catalog := r.currentCatalog()
	type entry struct{ ref, id, name string }
	var entries []entry
	for _, provider := range catalog.Providers() {
		models, err := catalog.Models(ctx, provider.ID)
		if err != nil {
			continue
		}
		for _, model := range models {
			entries = append(entries, entry{provider.ID + "/" + model.ID, model.ID, model.Name})
		}
	}
	r.read(func(st *teamState) {
		for _, remote := range st.remoteAgents() {
			entries = append(entries, entry{remote.ref(), remoteModel, remote.Name})
		}
	})
	var refs, named []string
	for _, e := range entries {
		if e.ref == wanted {
			return e.ref, nil
		}
		refs = append(refs, e.ref)
		if normalize(e.id) == normalize(wanted) || normalize(e.name) == normalize(wanted) {
			named = append(named, e.ref)
		}
	}
	if len(named) == 1 {
		return named[0], nil
	}
	if len(named) > 1 {
		return "", refused(fmt.Sprintf("Model %s is served by more than one provider; use one of %s", wanted, strings.Join(named, ", ")))
	}
	known := strings.Join(refs, ", ")
	if known == "" {
		known = "none"
	}
	return "", refused(fmt.Sprintf("Model %s is not available. Available models: %s", wanted, known))
}

// setMain is roster.js setMain: the first Main Bot is the sidebar tile;
// replace hands a Main Bot's place to another in one step, primary moves a Bot
// to the front.
func (r *Runtime) setMain(ctx context.Context, id string, main, primary bool, replace any) error {
	return r.change(ctx, func(st *teamState) error {
		bot := st.bot(id)
		if bot == nil {
			return refused("Unknown Bot")
		}
		if main && yes(bot["private"]) {
			return refused(str(bot["name"]) + " is private, so it cannot be a Main Bot")
		}
		current := st.mainBotIDs()
		others := slices.DeleteFunc(slices.Clone(current), func(other string) bool { return other == id })
		var next []string
		replaced, named := replace.(string)
		switch {
		case !main:
			if !st.isMain(id) {
				return nil
			}
			if len(others) == 0 {
				return refused("The team needs at least one Main Bot")
			}
			next = others
		case named && replaced != id:
			at := slices.Index(others, replaced)
			if at < 0 {
				return refused("Only a Main Bot can be replaced")
			}
			next = slices.Clone(others)
			next[at] = id
		case primary:
			next = append([]string{id}, others...)
		case st.isMain(id):
			next = current
		default:
			next = append(others, id)
		}
		if main {
			delete(bot, "hidden")
			st.touchEntity("bots", id)
		}
		for _, other := range current {
			if slices.Contains(next, other) {
				continue
			}
			if demoted := st.bot(other); demoted != nil && yes(obj(demoted["kickoff"])["main"]) {
				delete(demoted, "kickoff")
				st.touchEntity("bots", other)
			}
		}
		st.fields["mainBotIds"] = anyList(next)
		st.touch("mainBotIds")
		if len(next) > 0 {
			if first := st.bot(next[0]); first != nil {
				if _, ok := first["sectionId"]; ok {
					delete(first, "sectionId")
					st.touchEntity("bots", next[0])
				}
			}
		}
		return nil
	})
}

func sectionExists(st *teamState, id string) bool {
	for _, section := range objects(st.fields["sections"]) {
		if str(section["id"]) == id {
			return true
		}
	}
	return false
}

// entryKind finds a Bot, group or DSH Agent session entry.
func entryKind(st *teamState, id string) (string, object) {
	for _, kind := range []string{"bots", "rooms", "agents"} {
		if entry := st.entity(kind, id); entry != nil {
			return kind, entry
		}
	}
	return "", nil
}

// setFlags is roster.js setFlags: pin, hide or file a conversation.
func (r *Runtime) setFlags(ctx context.Context, id string, body map[string]any) (object, error) {
	var out object
	err := r.change(ctx, func(st *teamState) error {
		kind, entry := entryKind(st, id)
		if entry == nil {
			return refused("Unknown conversation")
		}
		if pinned, ok := body["pinned"].(bool); ok {
			entry["pinned"] = pinned
		}
		if hidden, ok := body["hidden"].(bool); ok {
			entry["hidden"] = hidden
		}
		if value, ok := body["sectionId"]; ok {
			main := st.mainBotIDs()
			section, isText := value.(string)
			switch {
			case value == nil || section == "" || (len(main) > 0 && id == main[0]):
				delete(entry, "sectionId")
			case isText && sectionExists(st, section):
				entry["sectionId"] = section
			default:
				return refused("Unknown section")
			}
		}
		st.touchEntity(kind, id)
		out = entry
		return nil
	})
	return out, err
}

func (r *Runtime) changeSections(ctx context.Context, endpoint string, body map[string]any) error {
	return r.change(ctx, func(st *teamState) error {
		sections := objects(listOf(st.fields["sections"]))
		next := make([]any, 0, len(sections))
		if endpoint == "section-delete" {
			id := str(body["id"])
			for _, section := range sections {
				if section["id"] != id {
					next = append(next, section)
				}
			}
			if len(next) == len(sections) {
				return refused("Unknown section")
			}
			for _, kind := range []string{"bots", "rooms", "agents"} {
				for _, entry := range st.all(kind) {
					if entry["sectionId"] == id {
						delete(entry, "sectionId")
						st.touchEntity(kind, str(entry["id"]))
					}
				}
			}
		} else {
			ids, ok := body["ids"].([]any)
			if !ok {
				return refused("Section order must be an array of section ids")
			}
			byID := make(map[string]object, len(sections))
			for _, section := range sections {
				byID[str(section["id"])] = section
			}
			for _, value := range ids {
				id := str(value)
				if section := byID[id]; section != nil {
					next = append(next, section)
					delete(byID, id)
				}
			}
			for _, section := range sections {
				if byID[str(section["id"])] != nil {
					next = append(next, section)
				}
			}
		}
		st.fields["sections"] = next
		st.touch("sections")
		return nil
	})
}

const (
	sectionNameMax        = 32
	sectionDescriptionMax = 4000
)

var sectionColors = []string{"blue", "orange", "green", "violet", "rose"}

func runesPrefix(text string, n int) string {
	runes := []rune(text)
	if len(runes) > n {
		runes = runes[:n]
	}
	return string(runes)
}

var spaces = regexp.MustCompile(`\s+`)

// saveSection is roster.js saveSection: create or edit a sidebar section and
// file conversations into it.
func (r *Runtime) saveSection(ctx context.Context, body map[string]any) (object, error) {
	description, hasDescription := body["description"]
	text, isText := description.(string)
	if hasDescription && (!isText || len([]rune(text)) > sectionDescriptionMax) {
		return nil, refused(fmt.Sprintf("A section description can have at most %d characters", sectionDescriptionMax))
	}
	color, hasColor := body["color"]
	colorText, _ := color.(string)
	if hasColor && color != nil && colorText != "" && !slices.Contains(sectionColors, colorText) {
		return nil, refused("Unknown section color")
	}
	var out object
	err := r.change(ctx, func(st *teamState) error {
		list := listOf(st.fields["sections"])
		taken := func(name, self string) bool {
			for _, section := range objects(list) {
				if str(section["id"]) != self && normalize(str(section["name"])) == normalize(name) {
					return true
				}
			}
			return false
		}
		clean := func(value any, self string) (string, error) {
			next := runesPrefix(spaces.ReplaceAllString(unquote(fmt.Sprint(value)), " "), sectionNameMax)
			if next == "" {
				return "", refused("Enter a section name")
			}
			if taken(next, self) {
				return "", refused(fmt.Sprintf("Another section is already called %q", next))
			}
			return next, nil
		}
		var section object
		id, _ := body["id"].(string)
		if id != "" {
			for _, entry := range objects(list) {
				if str(entry["id"]) == id {
					section = entry
				}
			}
			if section == nil {
				return refused("Unknown section")
			}
			if name, ok := body["name"]; ok {
				cleaned, err := clean(name, id)
				if err != nil {
					return err
				}
				section["name"] = cleaned
			}
			if collapsed, ok := body["collapsed"].(bool); ok {
				if collapsed {
					section["collapsed"] = true
				} else {
					delete(section, "collapsed")
				}
			}
			if hasColor {
				if color == nil || colorText == "" {
					delete(section, "color")
				} else {
					section["color"] = colorText
				}
			}
		} else {
			name := ""
			if value, ok := body["name"]; ok && value != nil && strings.TrimSpace(fmt.Sprint(value)) != "" {
				cleaned, err := clean(value, "")
				if err != nil {
					return err
				}
				name = cleaned
			} else {
				stem := runesPrefix("New section", sectionNameMax-4)
				name = stem
				for index := 2; taken(name, ""); index++ {
					name = fmt.Sprintf("%s %d", stem, index)
				}
			}
			section = object{"id": "sec-" + r.cfg.NewID()[:8], "name": name}
			if body["collapsed"] == true {
				section["collapsed"] = true
			}
			if slices.Contains(sectionColors, colorText) {
				section["color"] = colorText
			}
			list = append(list, section)
		}
		if hasDescription {
			if trimmed := strings.TrimSpace(text); trimmed != "" {
				section["description"] = trimmed
			} else {
				delete(section, "description")
			}
		}
		st.fields["sections"] = list
		st.touch("sections")
		sectionID := str(section["id"])
		main := st.mainBotIDs()
		entryOf := func(itemID string) (string, object) {
			if len(main) > 0 && itemID == main[0] {
				return "", nil
			}
			return entryKind(st, itemID)
		}
		if items, ok := body["items"].([]any); ok {
			keep := map[string]bool{}
			for _, item := range items {
				keep[fmt.Sprint(item)] = true
			}
			for _, kind := range []string{"bots", "rooms", "agents"} {
				for _, entry := range st.all(kind) {
					if str(entry["sectionId"]) == sectionID && !keep[str(entry["id"])] {
						delete(entry, "sectionId")
						st.touchEntity(kind, str(entry["id"]))
					}
				}
			}
			for itemID := range keep {
				if kind, entry := entryOf(itemID); entry != nil {
					entry["sectionId"] = sectionID
					st.touchEntity(kind, itemID)
				}
			}
		}
		for _, item := range listOf(body["add"]) {
			if kind, entry := entryOf(fmt.Sprint(item)); entry != nil {
				entry["sectionId"] = sectionID
				st.touchEntity(kind, fmt.Sprint(item))
			}
		}
		for _, item := range listOf(body["remove"]) {
			if kind, entry := entryOf(fmt.Sprint(item)); entry != nil && str(entry["sectionId"]) == sectionID {
				delete(entry, "sectionId")
				st.touchEntity(kind, fmt.Sprint(item))
			}
		}
		out = section
		return nil
	})
	return out, err
}
