package team

import (
	"context"
	"encoding/json"
	"slices"
	"strings"
)

const workbenchBotDetailsCapability = "workbench-bot-details-v1"

type workbenchBotManagementKey struct{}

// WithWorkbenchBotManagement is set by the link after verifying the account
// or the target owner's decision for the current invitation enrollment.
func WithWorkbenchBotManagement(ctx context.Context) context.Context {
	return context.WithValue(ctx, workbenchBotManagementKey{}, true)
}

// WorkbenchBotManager restricts host-only adapters to the management gateway.
func WorkbenchBotManager(ctx context.Context) bool {
	return WorkbenchSession(ctx) && workbenchBotManagement(ctx) && PhoneDevice(ctx) == ""
}

func workbenchBotManagement(ctx context.Context) bool {
	return ctx.Value(workbenchBotManagementKey{}) == true
}

// The original session grant still permits only model edits. Each operation
// below additionally requires Bot management and a live desktop team member.
// Never proxy arbitrary team endpoints, dispatch actions or their receipts.
var botDetailFields = map[string][]string{
	"view": {},
	"update-bot": {
		"id", "name", "role", "instructions", "avatar", "color", "model", "effort", "modelOptions",
		"changeEngine", "agentRouting", "permission", "workDir", "private", "webSearchMode",
		"memoryMode", "memoryOff", "memoryUpkeepOff",
	},
	"set-flags":           {"id", "pinned", "hidden"},
	"set-main":            {"id", "main", "primary", "replace"},
	"duplicate-bot":       {"id", "model", "memoryMode"},
	"delete-bot":          {"id"},
	"bot-skills":          {"botId"},
	"bot-skill-set":       {"botId", "name", "enabled"},
	"bot-capability":      {"botId", "name", "attached"},
	"connector-set":       {"id", "enabled"},
	"connector.tools":     {"botId", "sessionId"},
	"provider-accounts":   {},
	"sandbox-bot-bind":    {"botId", "kind", "accountProfileId", "cwd"},
	"models":              {},
	"local-agent-models":  {"route"},
	"local-agents":        {},
	"local-agent-refresh": {},
	"folders":             {},
	"folder-list":         {"path"},
	"avatar-library":      {"offset", "limit"},
	"avatar-import":       {"items"},
	"avatar-delete":       {"id"},
	"run-stats":           {"botId"},
	"section-save":        {"id", "description"},
	"board-view":          {"workHistory", "owner", "search", "before"},
	"memory-view":         {"botId", "sectionId", "scope", "summarize", "regenerate"},
	"memory-add":          {"sectionId", "scope", "text", "topic"},
	"memory-edit":         {"sectionId", "scope", "text", "topic", "next"},
	"memory-ask":          {"botId", "text"},
	"memory-layer":        {"botId", "topic", "text", "always"},
	"memory-move":         {"botId", "scope", "topic", "text", "to"},
	"memory-tidy":         {"botId"},
	"memory-tidy-undo":    {"botId", "scope", "batch"},
	"memory-pin":          {"botId", "scope", "topic", "text", "pin"},
	"memory-forget":       {"botId", "sectionId", "scope", "topic", "text"},
	"memory-history":      {"botId", "before"},
	"memory-restore":      {"botId", "id"},
	"phone-control":       {"botId", "action", "mode", "deviceId"},
	"computer-set-level":  {"botId", "level", "perBot"},
	"computer-revoke-app": {"botId", "appKey"},
	"side-new":            {"sessionId"},
	"side-ask":            {"sessionId", "chatId", "text"},
	"side-close":          {"chatId"},
	"side-cancel":         {"chatId", "entryId"},
}

func (s *Service) workbenchBotDetails(ctx context.Context, body object) Reply {
	if !s.writable() {
		return Failure("bot/read-only", ReadOnlyReason)
	}
	id, op, params := str(body["botId"]), str(body["op"]), obj(body["params"])
	fields, ok := botDetailFields[op]
	if !ok || id == "" || len(params) != len(selectKeys(params, fields...)) || (body["params"] != nil && params == nil) {
		return Failure("bot/forbidden", "This operation is outside Bot details.")
	}
	redact := s.workbenchVaultRedactor()
	var publicText func(string) string
	checked := s.configuredRead(ctx, func(v *readView) Reply {
		ws := v.workspace()
		bot := ws.entity("bots", id)
		if bot == nil || str(bot["id"]) != id {
			return Failure("bot/not-found", "Unknown Bot")
		}
		publicText = workbenchPublicText(v, redact)
		if op == "view" {
			state := s.state(v, object{"avatars": "ref", "agentRouting": true})
			return Success(workbenchBotDetailView(state, id, publicText))
		}
		if !botDetailTarget(v, bot, op, params, publicText) {
			return Failure("bot/refused", "This operation is unavailable for the selected Bot.")
		}
		return Success(true)
	})
	if !checked.OK || op == "view" {
		return checked
	}
	endpoint := op
	switch op {
	case "models":
		params = object{"includeModels": true}
	case "local-agent-models":
		params["fresh"] = true
	case "connector.tools", "provider-accounts", "sandbox-bot-bind", "connector-set", "phone-control":
		endpoint = "workbench-" + op
		if params == nil {
			params = object{}
		}
		params["botId"] = id
	}
	result := s.Call(ctx, PhoneOwner, Request{Endpoint: endpoint, Payload: encodeJSJSON(params)})
	if result.Error != nil {
		return Failure(result.Error.Code, publicText(result.Error.Message))
	}
	if !result.OK || result.Value == nil {
		return result
	}
	value := *result.Value
	switch op {
	case "update-bot", "set-main", "set-flags", "bot-skill-set", "bot-capability", "delete-bot", "connector-set", "sandbox-bot-bind", "computer-set-level", "computer-revoke-app", "side-ask", "side-close", "side-cancel", "avatar-delete":
		return Success(true)
	case "duplicate-bot":
		return Success(selectKeys(obj(value), "id"))
	case "section-save":
		return Success(workbenchSafeValue(selectKeys(obj(value), "id", "description"), publicText))
	case "side-new":
		return Success(selectKeys(obj(value), "chatId"))
	case "avatar-library", "avatar-import":
		return result
	case "models":
		catalog := obj(value)
		value = object{"models": workbenchModels(catalog["models"]), "defaultModel": catalog["defaultModel"]}
	case "local-agent-models":
		value = workbenchModels(value)
	case "local-agents", "local-agent-refresh":
		value = workbenchAgentChoices(obj(value))
	case "provider-accounts":
		value = workbenchProviderChoices(obj(value))
	}
	// Normalize concrete Go rows before applying the workbench text filter.
	var normalized any
	if json.Unmarshal(encodeJSJSON(value), &normalized) != nil {
		return Failure("bot/unavailable", "Could not read Bot details.")
	}
	return Success(workbenchSafeValue(normalized, publicText))
}

func botDetailTarget(v *readView, bot object, op string, p object, publicText func(string) string) bool {
	id := str(bot["id"])
	if _, ok := p["botId"]; ok && str(p["botId"]) != id {
		return false
	}
	section := str(bot["sectionId"])
	switch op {
	case "update-bot":
		for _, key := range []string{"name", "role", "instructions", "workDir"} {
			if _, changing := p[key]; changing && publicText(str(bot[key])) != str(bot[key]) {
				return false
			}
		}
		return str(p["id"]) == id && len(p) > 1
	case "delete-bot", "duplicate-bot", "set-flags":
		return str(p["id"]) == id
	case "set-main":
		return str(p["id"]) == id && (p["replace"] == nil || v.workspace().entity("bots", str(p["replace"])) != nil)
	case "section-save":
		if section == "" || str(p["id"]) != section || p["description"] == nil {
			return false
		}
		for _, row := range objects(v.workspace().fields["sections"]) {
			if str(row["id"]) == section {
				return publicText(str(row["description"])) == str(row["description"])
			}
		}
		return false
	case "local-agent-models":
		route := str(p["route"])
		return strings.HasPrefix(route, "local-") && sendRequestID.MatchString(route)
	case "connector.tools":
		return str(p["botId"]) == id && str(p["sessionId"]) == currentPart(bot)
	case "connector-set":
		_, ok := p["enabled"].(bool)
		return ok && str(p["id"]) != ""
	case "board-view":
		return yes(p["workHistory"]) && str(p["owner"]) == id
	case "side-new", "side-ask", "side-close", "side-cancel":
		if (op == "side-new" || op == "side-ask") && str(p["sessionId"]) != currentPart(bot) {
			return false
		}
		if op == "side-new" {
			return true
		}
		_, sides := botStateFiles(v, v.workspace())
		return str(p["chatId"]) != "" && slices.ContainsFunc(objects(sides[id]), func(chat object) bool { return chat["id"] == p["chatId"] })
	}
	if strings.HasPrefix(op, "memory-") && (p["sectionId"] != nil || op == "memory-add" || op == "memory-edit") {
		return section != "" && str(p["sectionId"]) == section && p["scope"] == "section" && p["botId"] == nil
	}
	return !slices.Contains(botDetailFields[op], "botId") || str(p["botId"]) == id
}

func workbenchBotDetailView(state object, id string, publicText func(string) string) object {
	bot := workbenchEntity(state, "bots", id)
	row := selectKeys(bot,
		"id", "name", "role", "instructions", "workDir", "permission", "private", "model", "appliedModel",
		"effort", "appliedEffort", "modelOptions", "engine", "sandboxKind", "accountProfileId",
		"agentRouting", "agentRoutingDraft", "agentRoutingMigration", "failoverHistory", "capabilities",
		"disabledSkills", "webSearchMode", "memoryOff", "memoryMode", "memoryUpkeepOff", "pinned", "hidden",
		"sectionId", "sessionId")
	view := selectKeys(state, "revision", "modelsKey", "mainBotIds", "permissions", "memory", "agentRoutingAvailable")
	view["bot"] = row
	view["sideChats"] = selectKeys(obj(state["sideChats"]), id)
	view["capabilityStatuses"] = selectKeys(obj(state["capabilityStatuses"]), id)
	capabilities := []object{}
	for _, item := range objects(state["capabilities"]) {
		capabilities = append(capabilities, selectKeys(item, "name", "kind", "description"))
	}
	view["capabilities"] = capabilities
	eligible := []string{}
	for _, model := range objects(state["models"]) {
		if yes(model["agentRoutingEligible"]) {
			eligible = append(eligible, str(model["ref"]))
		}
	}
	view["routingModels"] = eligible
	if section := workbenchEntity(state, "sections", str(bot["sectionId"])); section != nil {
		view["section"] = selectKeys(section, "id", "name", "description")
	}
	connectors := obj(state["connectors"])
	rows := []object{}
	for _, c := range objects(connectors["connectors"]) {
		if c["state"] != "ready" {
			continue
		}
		entry := selectKeys(c, "name", "state", "id")
		if slices.Contains(stringsOf(c["offFor"]), id) {
			entry["offFor"] = []string{id}
		}
		rows = append(rows, entry)
	}
	mail := obj(connectors["mail"])
	if len(objects(mail["accounts"])) > 0 {
		row := object{"id": "mail", "state": "ready"}
		if slices.Contains(stringsOf(mail["offFor"]), id) {
			row["offFor"] = []string{id}
		}
		rows = append(rows, row)
	}
	view["connectors"] = object{"connectors": rows}
	computer := obj(state["computer"])
	controls := selectKeys(computer, "perBot", "levels", "macos", "provider")
	controls["bots"] = selectKeys(obj(computer["bots"]), id)
	view["computer"] = controls
	return obj(workbenchSafeValue(view, publicText))
}

func workbenchAgentChoices(data object) object {
	view := object{}
	for _, key := range []string{"detected", "custom"} {
		rows := []object{}
		for _, row := range objects(data[key]) {
			rows = append(rows, selectKeys(row, "route", "name", "kind", "version", "signedIn", "sandbox", "accountProfileId", "requiresNativeMemory"))
		}
		view[key] = rows
	}
	return view
}

func workbenchProviderChoices(catalog object) object {
	providers := []object{}
	for _, provider := range objects(catalog["providers"]) {
		row := selectKeys(provider, "kind", "defaultAccountId", "defaultAvailable")
		accounts := []object{}
		for _, account := range objects(provider["accounts"]) {
			entry := selectKeys(account, "id", "name", "available", "local", "slotName", "removed")
			entry["identity"] = selectKeys(obj(account["identity"]), "status")
			dirs := []object{}
			for _, folder := range objects(account["workspaces"]) {
				dirs = append(dirs, selectKeys(folder, "hostPath", "guestPath", "readOnly"))
			}
			entry["workspaces"] = dirs
			accounts = append(accounts, entry)
		}
		row["accounts"] = accounts
		providers = append(providers, row)
	}
	return object{"providers": providers, "enabled": yes(catalog["enabled"])}
}
