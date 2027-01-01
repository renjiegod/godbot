package team

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"slices"
	"sort"
	"strings"

	"github.com/renjiegod/godbot/internal/secrets"
)

const workbenchSessionCapability = "workbench-session-v1"
const maxWorkbenchChatFileBytes = 256 << 20
const maxWorkbenchUploadChunkBytes = 512 << 10

type workbenchSessionContextKey struct{}
type workbenchControlsContextKey struct{}

// WorkbenchSession reports a call admitted by the scoped workbench gateway.
func WorkbenchSession(ctx context.Context) bool {
	return ctx.Value(workbenchSessionContextKey{}) == true
}

var workbenchSessionFields = map[string][]string{
	"local-agent-usage":       {"botId", "refreshHistory"},
	"workbench-bot-quota":     {"botId", "kind", "accountId", "refresh"},
	"group-search":            {"roomId", "query", "before", "offset"},
	"bot-new-part":            {"botId"},
	"bot-open-part":           {"botId", "sessionId"},
	"stop-chat":               {"botId", "sessionId"},
	"stop-room-work":          {"roomId"},
	"update-bot":              {"id", "model", "effort", "modelOptions"},
	"models":                  {},
	"efforts":                 {"ref"},
	"local-agent-models":      {"route"},
	"bot-directory":           {"sessionId"},
	"slash-catalog":           {"sessionId", "botId", "probe"},
	"workbench-session-state": {"sessionId"},
	"chat-input-status":       {"sessionId", "requestId"},
	"chat-queue-update":       {"sessionId", "itemId", "action"},
	"chat-queue-steer":        {"sessionId", "itemId"},
	"stage-image":             {"mediaType", "data"},
	"stage-file":              {"name", "data"},
	"stage-file-upload":       {"op", "uploadId", "name", "size", "offset", "data"},
	"file-text":               {"sessionId", "attachmentId"},
	"workbench-chat-file":     {"sessionId", "seq", "path", "attachmentId", "presentedSeq", "index", "offset", "version"},
	"markdown-image":          {"sessionId", "path", "offset", "version"},
	"automation-view":         {"conversation"},
	"automation-create":       {"conversation", "target", "trigger", "title", "instructions", "requestId", "checkOnly"},
	"automation-change":       {"conversation", "source", "operation", "id", "sessionId", "updatedAt", "title", "instructions", "target", "when", "requestId"},
	"automation-history":      {"conversation", "source", "id", "sessionId", "before"},
	"exchange":                {"a", "b", "sessionId", "page", "before"},
	"exchange-text":           {"a", "b", "sessionId", "id"},
	"answer-question":         {"sessionId", "questionId", "answer", "requestId"},
	"dismiss-question":        {"sessionId", "questionId"},
	"view-reply":              {"sessionId", "viewId", "action", "values"},
	"dismiss-view":            {"sessionId"},
	"approval-answer":         {"sessionId", "id", "choice"},
	"secret-set":              {"requestId", "value", "scope"},
	"secret-allow":            {"requestId"},
	"secret-cancel":           {"requestId"},
}

func workbenchReadOnly(state object) bool {
	return state["readOnly"] != nil && state["readOnly"] != false && state["readOnly"] != ""
}

func workbenchEntity(state object, collection, id string) object {
	for _, entity := range objects(state[collection]) {
		if id != "" && str(entity["id"]) == id {
			return entity
		}
	}
	return nil
}

func workbenchPart(entity object, part string) bool {
	if part == "" || entity == nil {
		return false
	}
	if str(entity["sessionId"]) == part || slices.Contains(stringsOf(entity["ownParts"]), part) {
		return true
	}
	for _, conversation := range objects(entity["conversations"]) {
		if slices.Contains(stringsOf(conversation["parts"]), part) {
			return true
		}
	}
	return false
}

func workbenchVisiblePart(state object, part string) bool {
	for _, collection := range []string{"bots", "rooms"} {
		for _, entity := range objects(state[collection]) {
			if workbenchPart(entity, part) {
				return true
			}
		}
	}
	return false
}

func workbenchActiveTarget(entity object, part string) bool {
	return entity != nil && part != "" && slices.Contains(workbenchActiveParts(entity), part)
}

func serveWorkbenchSession(ctx context.Context, call func(context.Context, Caller, Request) Reply, endpoint string, fields object) Reply {
	ctx = context.WithValue(ctx, workbenchSessionContextKey{}, true)
	result := call(ctx, PhoneOwner, Request{Endpoint: "state", Payload: json.RawMessage(`{"avatars":"ref"}`)})
	if !result.OK || result.Value == nil {
		return result
	}
	state := obj(*result.Value)
	if endpoint != "markdown-image" && workbenchReadOnly(state) {
		return Failure("bot/read-only", ReadOnlyReason)
	}
	if fault := validateWorkbenchSession(endpoint, fields, state); fault.Error != nil {
		return fault
	}
	payload, err := json.Marshal(fields)
	if err != nil {
		return Failure("bot/invalid", "Invalid workbench parameters.")
	}
	result = call(ctx, PhoneOwner, Request{Endpoint: endpoint, Payload: payload})
	if !result.OK || result.Value == nil {
		return result
	}
	switch endpoint {
	case "update-bot":
		return Success(selectKeys(obj(*result.Value), "id", "model", "appliedModel", "effort", "appliedEffort", "modelOptions"))
	case "automation-change", "secret-set", "secret-allow":
		// A mutation's local receipt can include device-wide or vault metadata.
		return Success(true)
	}
	return result
}

// Workbench headers and quota requests use the same route and account as
// the target's local Agent usage report, including workspace-bound sandboxes.
func workbenchUsageAgent(bot object) (route string, account any) {
	badge, _, ok := strings.Cut(firstString(bot["model"], bot["appliedModel"]), "/")
	if !ok {
		return "", nil
	}
	route, accountID, _ := localUsageAccount(badge)
	return route, localUsageAccountID(accountID)
}

func validateWorkbenchSession(endpoint string, fields, state object) Reply {
	part := str(fields["sessionId"])
	bot := workbenchEntity(state, "bots", str(fields["botId"]))
	valid := true
	switch endpoint {
	case "bot-new-part", "local-agent-usage":
		// Never let a missing botId select the device-wide usage report.
		valid = bot != nil
	case "workbench-bot-quota":
		// Only the account bound to the visible Bot may be read or refreshed.
		// A tab holding the previous model's quota must reload after a switch.
		route, account := workbenchUsageAgent(bot)
		kind := localQuotaKinds[route]
		valid = kind != "" && fields["kind"] == kind && fields["accountId"] == account
	case "bot-open-part":
		valid = workbenchPart(bot, part)
	case "stop-chat":
		valid = workbenchActiveTarget(bot, part)
	case "stop-room-work", "group-search":
		valid = workbenchEntity(state, "rooms", str(fields["roomId"])) != nil
	case "update-bot":
		valid = workbenchEntity(state, "bots", str(fields["id"])) != nil
	case "local-agent-models":
		route := str(fields["route"])
		valid = strings.HasPrefix(route, "local-") && sendRequestID.MatchString(route)
	case "stage-image", "stage-file":
		// Same maximum as the shared Web composer, encoded as base64.
		valid = len(str(fields["data"])) <= 1_933_336
	case "stage-file-upload":
		valid = validateWorkbenchStageFileUpload(fields)
	case "slash-catalog":
		valid = workbenchChatTarget(state, part) && (str(fields["botId"]) == "" || workbenchPart(bot, part))
	case "bot-directory", "workbench-session-state", "chat-queue-update", "chat-queue-steer",
		"answer-question", "dismiss-question", "view-reply", "dismiss-view":
		valid = workbenchChatTarget(state, part)
	case "file-text", "markdown-image", "workbench-chat-file":
		valid = workbenchVisiblePart(state, part)
	case "chat-input-status":
		valid = sendRequestID.MatchString(str(fields["requestId"])) && workbenchVisiblePart(state, part)
	case "automation-view", "automation-create", "automation-change", "automation-history":
		valid = validateWorkbenchAutomation(endpoint, fields, state)
	case "exchange", "exchange-text":
		a, b := str(fields["a"]), str(fields["b"])
		left, right := workbenchEntity(state, "bots", a), workbenchEntity(state, "bots", b)
		valid = a != b && left != nil && right != nil && (workbenchPart(left, part) || workbenchPart(right, part))
	case "approval-answer":
		id := str(fields["id"])
		approvals := objects(obj(state["work"])["approvals"])
		valid = id != "" && workbenchApprovalPart(state, part) && slices.ContainsFunc(approvals, func(card object) bool {
			return card["id"] == id && card["sessionId"] == part && card["answerable"] != false
		})
	case "secret-set":
		_, hasValue := fields["value"].(string)
		scope, hasScope := fields["scope"]
		valid = workbenchPendingSecretRequest(state, str(fields["requestId"])) && hasValue && (!hasScope || scope == "bot" || scope == "all")
	case "secret-allow", "secret-cancel":
		valid = workbenchPendingSecretRequest(state, str(fields["requestId"]))
	}
	if !valid {
		return Failure("bot/refused", "This operation is unavailable for the selected workbench conversation.")
	}
	return Reply{}
}

func validateWorkbenchStageFileUpload(fields object) bool {
	switch str(fields["op"]) {
	case "start":
		size, ok := integer(fields["size"])
		return strings.TrimSpace(str(fields["name"])) != "" && ok && size >= 0 && size <= maxWorkbenchChatFileBytes
	case "chunk":
		offset, ok := integer(fields["offset"])
		data, isStr := fields["data"].(string)
		return str(fields["uploadId"]) != "" && ok && offset >= 0 && isStr &&
			len(data) > 0 && len(data) <= base64.StdEncoding.EncodedLen(maxWorkbenchUploadChunkBytes)
	case "finish", "abort":
		return str(fields["uploadId"]) != ""
	default:
		return false
	}
}

func validateWorkbenchAutomation(endpoint string, fields, state object) bool {
	scope := obj(fields["conversation"])
	id, part := str(scope["id"]), str(scope["sessionId"])
	if !workbenchActiveTarget(workbenchEntity(state, "bots", id), part) &&
		!workbenchActiveTarget(workbenchEntity(state, "rooms", id), part) {
		return false
	}
	fields["conversation"] = selectKeys(scope, "id", "sessionId")
	switch endpoint {
	case "automation-create":
		target, trigger := obj(fields["target"]), obj(fields["trigger"])
		if target["kind"] != "message" || target["id"] != id || trigger["kind"] != "schedule" {
			return false
		}
		fields["target"] = selectKeys(target, "kind", "id")
		fields["trigger"] = selectKeys(trigger, "kind", "when")
	case "automation-change", "automation-history":
		if fields["source"] != "message" || fields["sessionId"] != part {
			return false
		}
		if target := obj(fields["target"]); target != nil && (target["id"] != id || target["kind"] != "message") {
			return false
		}
		// The task remains bound to the selected part, including during edits.
		delete(fields, "target")
	}
	return true
}

func workbenchApprovalPart(state object, part string) bool {
	if workbenchChatTarget(state, part) {
		return true
	}
	for _, room := range objects(state["rooms"]) {
		if part != "" && slices.Contains(stringsOf(room["parts"]), part) {
			return true
		}
	}
	return false
}

func workbenchModels(value any) []object {
	models := []object{}
	for _, model := range objects(value) {
		models = append(models, selectKeys(model, "id", "ref", "name", "provider", "providerName", "reasoning", "options", "input", "inputModalities", "needsKey"))
	}
	return models
}

func addWorkbenchControls(view, state object) {
	view["capabilities"] = []string{workbenchSessionCapability, workbenchChatInputCapability, workbenchChatFilesCapability, workbenchChatFileChunksCapability, workbenchChatFileCapability, workbenchBotUsageCapability, workbenchGroupSearchCapability, workbenchSecretsCapability}
	for _, key := range []string{"defaultModel", "profileDefaultModel", "modelsKey", "liveKey"} {
		view[key] = state[key]
	}
	view["models"] = workbenchModels(state["models"])
	if yes(state["workbenchNativeTerminal"]) {
		view["capabilities"] = append(stringsOf(view["capabilities"]), "workbench-native-terminal-v1")
		// Live() uses a typed map. Only expose active current Bot chats.
		live, _ := state["nativeTerminals"].(map[string]bool)
		active := object{}
		for _, bot := range objects(view["bots"]) {
			if part := str(bot["sessionId"]); part != "" && (live[part] || yes(obj(state["nativeTerminals"])[part])) {
				active[part] = true
			}
		}
		view["nativeTerminals"] = active
	}
	if yes(state["workbenchBrowser"]) {
		view["capabilities"] = append(stringsOf(view["capabilities"]), "workbench-browser-v1")
	}
	for _, bot := range objects(view["bots"]) {
		source := workbenchEntity(state, "bots", str(bot["id"]))
		if route, _ := workbenchUsageAgent(source); sendRequestID.MatchString(route) {
			bot["engine"] = route
		}
		for key, value := range selectKeys(source, "model", "appliedModel", "effort", "appliedEffort", "modelOptions", "accountProfileId") {
			bot[key] = value
		}
	}
	cards := map[string][]string{
		"questions": {"id", "callId", "callSessionId", "question", "detail", "options", "allowCustom", "multiSelect", "askedAt", "header", "nativeACP", "nativeAsync"},
		"views":     {"id", "callId", "callSessionId", "title", "view", "askedAt"},
	}
	for field, keys := range cards {
		rows := object{}
		for part, raw := range obj(state[field]) {
			if workbenchChatTarget(state, part) {
				rows[part] = selectKeys(obj(raw), keys...)
			}
		}
		view[field] = rows
	}
	closed := object{}
	for part, raw := range obj(state["closedCards"]) {
		if workbenchVisiblePart(state, part) {
			closed[part] = raw
		}
	}
	view["closedCards"] = closed
	approvals := []object{}
	for _, row := range objects(obj(state["work"])["approvals"]) {
		if workbenchApprovalPart(state, str(row["sessionId"])) {
			approvals = append(approvals, selectKeys(row, "id", "sessionId", "botId", "roomId", "tool", "reason", "detail", "at", "answerable"))
		}
	}
	obj(view["work"])["approvals"] = approvals
	view["secretRequests"] = workbenchSecretRequestsView(state, view)
}

type workbenchSecretCard struct {
	id, botID string
	row       object
}

func workbenchSecretCards(raw any) []workbenchSecretCard {
	cardsMap := obj(raw)
	if len(cardsMap) == 0 {
		return nil
	}
	owners := make([]string, 0, len(cardsMap))
	for owner := range cardsMap {
		owners = append(owners, owner)
	}
	sort.Strings(owners)
	var cards []workbenchSecretCard
	for _, owner := range owners {
		stored := cardsMap[owner]
		for _, row := range objects(stored) {
			cards = append(cards, workbenchSecretCard{id: str(row["id"]), botID: owner, row: row})
		}
		if legacy := obj(stored); legacy != nil {
			cards = append(cards, workbenchSecretCard{id: firstString(legacy["id"], owner), botID: str(legacy["botId"]), row: legacy})
		}
	}
	return cards
}

func workbenchPendingSecretRequest(state object, id string) bool {
	if id == "" {
		return false
	}
	matches := 0
	for _, card := range workbenchSecretCards(state["secretRequests"]) {
		if card.id != id || str(card.row["status"]) != "pending" {
			continue
		}
		if workbenchEntity(state, "bots", card.botID) == nil {
			return false
		}
		matches++
	}
	return matches == 1
}

func workbenchSecretScope(raw any, visibleBots map[string]bool) (any, bool) {
	filter := func(ids []string) []string {
		out := []string{}
		for _, id := range ids {
			if visibleBots[id] && !slices.Contains(out, id) {
				out = append(out, id)
			}
		}
		return out
	}
	switch scope := raw.(type) {
	case secrets.Scope:
		if scope.All {
			return "all", true
		}
		return filter(scope.Bots), true
	case *secrets.Scope:
		if scope == nil {
			return nil, false
		}
		if scope.All {
			return "all", true
		}
		return filter(scope.Bots), true
	case string:
		if scope == "all" {
			return "all", true
		}
	case []string:
		return filter(scope), true
	case []any:
		return filter(stringsOf(scope)), true
	}
	return nil, false
}

func workbenchSecretRequestsView(state, view object) object {
	visibleBots := map[string]bool{}
	for _, bot := range objects(view["bots"]) {
		if id := str(bot["id"]); id != "" {
			visibleBots[id] = true
		}
	}
	scopes := map[string]any{}
	for _, entry := range objects(state["secrets"]) {
		name := str(entry["name"])
		if name == "" {
			continue
		}
		if scope, ok := workbenchSecretScope(entry["scope"], visibleBots); ok {
			scopes[name] = scope
		}
	}
	secretRequests := object{}
	for _, card := range workbenchSecretCards(state["secretRequests"]) {
		if card.id == "" || str(card.row["status"]) != "pending" {
			continue
		}
		bot := workbenchEntity(view, "bots", card.botID)
		name := str(card.row["name"])
		if bot == nil || name == "" {
			continue
		}
		kind := str(card.row["kind"])
		if kind != "fill" && kind != "allow" {
			kind = "fill"
		}
		row := object{
			"id":     card.id,
			"name":   name,
			"kind":   kind,
			"status": "pending",
		}
		if purpose := str(card.row["purpose"]); purpose != "" {
			row["purpose"] = purpose
		}
		if part := str(card.row["sessionId"]); workbenchPart(bot, part) {
			row["sessionId"] = part
		}
		if callID := str(card.row["callId"]); callID != "" {
			row["callId"] = callID
		}
		if askedAt, ok := integer(card.row["askedAt"]); ok && askedAt > 0 {
			row["askedAt"] = askedAt
		}
		if kind == "allow" {
			if scope, ok := scopes[name]; ok {
				row["savedScope"] = scope
			}
		}
		secretRequests[card.botID] = append(objects(secretRequests[card.botID]), row)
	}
	return secretRequests
}

func workbenchRedactSecretRequests(cards object, publicText func(string) string) object {
	out := object{}
	for owner, stored := range cards {
		if list := objects(stored); len(list) > 0 {
			rows := make([]object, 0, len(list))
			for _, item := range list {
				row := clone(item)
				copyWorkbenchValue(row, item, "purpose", publicText)
				rows = append(rows, row)
			}
			out[owner] = rows
		} else if legacy := obj(stored); legacy != nil {
			row := clone(legacy)
			copyWorkbenchValue(row, legacy, "purpose", publicText)
			out[owner] = row
		}
	}
	return out
}

func (s *Service) workbenchControlState(ctx context.Context, body object) Reply {
	redact := s.workbenchVaultRedactor()
	return s.configuredRead(ctx, func(v *readView) Reply {
		state := s.state(v, body)
		if source, ok := s.config.Writer.(interface{ WorkbenchBotControls() (native, browser bool) }); ok {
			state["workbenchNativeTerminal"], state["workbenchBrowser"] = source.WorkbenchBotControls()
		}
		publicText := workbenchPublicText(v, redact)
		for _, field := range []string{"questions", "views", "closedCards"} {
			state[field] = workbenchRedactCards(obj(state[field]), publicText)
		}
		state["secretRequests"] = workbenchRedactSecretRequests(obj(state["secretRequests"]), publicText)
		work := clone(obj(state["work"]))
		approvals := []object{}
		for _, approval := range objects(work["approvals"]) {
			row := selectKeys(approval, "id", "sessionId", "botId", "roomId", "tool", "reason", "detail", "at", "answerable")
			for _, field := range []string{"reason", "detail"} {
				copyWorkbenchValue(row, approval, field, publicText)
			}
			approvals = append(approvals, row)
		}
		work["approvals"] = approvals
		state["work"] = work
		return Success(state)
	})
}

func workbenchRedactCards(cards object, publicText func(string) string) object {
	out := object{}
	for part, card := range cards {
		out[part] = workbenchSafeValue(card, publicText)
	}
	return out
}

func (s *Service) workbenchVaultRedactor() func(string) string {
	if source, ok := s.config.Writer.(workbenchTextSource); ok {
		return source.WorkbenchTextRedactor()
	}
	return nil
}

func (s *Service) workbenchSessionState(ctx context.Context, part string) Reply {
	reader, ok := s.config.Writer.(chatQueueReader)
	if !ok {
		return Failure("bot/read-only", ReadOnlyReason)
	}
	queue, err := reader.ChatQueue(ctx, part)
	if err != nil {
		return Failure("bot/unavailable", "Could not read the conversation queue.")
	}
	if queue == nil {
		return Failure("bot/not-found", "Unknown session.")
	}
	status := "idle"
	if yes(queue["running"]) {
		status = "running"
	}
	return Success(object{"sessionId": part, "status": status, "turn": queue["turn"],
		"canSteer": queue["canSteer"], "canSendSteer": queue["canSendSteer"], "queue": object{
			"nextStep": []object{}, "nextTurn": queue["items"],
		}})
}

func (s *Service) workbenchExchange(ctx context.Context, endpoint string, body object) Reply {
	paged, before := yes(body["page"]), str(body["before"])
	if _, hasCursor := body["before"]; hasCursor && (!paged || before == "" || estimateChars(before) > 400) {
		return Failure("bot/invalid", "Invalid exchange cursor.")
	}
	redact := s.workbenchVaultRedactor()
	return s.configuredRead(ctx, func(v *readView) Reply {
		publicText := workbenchPublicText(v, redact)
		result := exchange(v, endpoint, body)
		if !result.OK || result.Value == nil {
			return result
		}
		if endpoint == "exchange-text" {
			row := obj(*result.Value)
			return Success(object{"text": publicText(str(row["text"])), "whole": row["whole"]})
		}
		rows := objects(*result.Value)
		if before != "" {
			end := slices.IndexFunc(rows, func(row object) bool { return row["id"] == before })
			if end < 0 {
				return Failure("bot/stale", "This exchange position is no longer kept.")
			}
			rows = rows[:end]
		}
		out := []object{}
		for _, row := range rows {
			if paged && str(row["id"]) == "" {
				continue
			}
			item := selectKeys(row, "id", "from", "to", "role", "time", "length", "sequence", "replyTo", "audience")
			item["text"] = publicText(str(row["text"]))
			copyWorkbenchValue(item, row, "delivery", publicText)
			out = append(out, item)
		}
		if paged {
			start, size := workbenchTail(out)
			if size > workbenchPageBytes {
				return Failure("bot/unavailable", "This exchange entry is too large to read remotely.")
			}
			page := object{"items": out[start:]}
			if start > 0 {
				page["before"] = out[start]["id"]
			}
			return Success(page)
		}
		return Success(out)
	})
}

func (s *Service) workbenchFileText(ctx context.Context, body object) Reply {
	part, id := str(body["sessionId"]), str(body["attachmentId"])
	if id == "" {
		return Failure("bot/invalid", "No file named")
	}
	redact := s.workbenchVaultRedactor()
	return s.configuredRead(ctx, func(v *readView) Reply {
		// A content hash alone is not a grant. Look for a file actually named
		// by a visible post in the exact part that showed the expansion.
		room := v.workspace().roomOf(part) != nil
		events := v.jsonRows(`SELECT DISTINCT e.line FROM session_events e, json_tree(e.line) t
			WHERE e.session_id=? AND e.type='user/message' AND t.key='attachmentId' AND t.value=?`, part, id)
		for _, event := range events {
			file := obj(projectUser(obj(event["data"]))["file"])
			if room {
				file = obj(obj(roomInput(event, part)["whole"])["file"])
			}
			if str(file["attachmentId"]) != id {
				continue
			}
			result := fileText(v, file)
			if !result.OK || result.Value == nil {
				return result
			}
			row := obj(*result.Value)
			return Success(object{"text": workbenchPublicText(v, redact)(str(row["text"])), "whole": row["whole"]})
		}
		return Failure("bot/not-found", "This file is no longer available in this conversation.")
	})
}
