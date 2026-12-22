package team

import (
	"context"
	"encoding/json"
	"regexp"
	"slices"
	"strings"
)

type workbenchTextSource interface {
	WorkbenchTextRedactor() func(string) string
}

type workbenchDelegationSource interface {
	WorkbenchDelegated(string) map[string]any
}

// These reads are reached only through ServeWorkbench's authenticated, endpoint-
// specific context. A payload cannot promote a phone or shared chat into a
// workbench, or turn a workbench into a general-purpose browser RPC.
func (s *Service) workbenchTimeline(ctx context.Context, endpoint string, fields object) Reply {
	full := s.writable() && yes(fields["full"])
	var redact func(string) string
	if source, ok := s.config.Writer.(workbenchTextSource); ok && (endpoint != "workbench-execution" || full) {
		redact = source.WorkbenchTextRedactor()
	}
	return s.configuredRead(ctx, func(v *readView) Reply {
		if endpoint == "workbench-execution" && !full {
			return v.workbenchExecution(fields, s.writable(), nil)
		}
		publicText := workbenchPublicText(v, redact)
		switch endpoint {
		case "workbench-execution":
			return v.workbenchExecution(fields, s.writable(), publicText)
		case "chat", "room-chat":
			return s.workbenchChat(v, fields, endpoint == "room-chat", full, publicText)
		}
		return Failure("bot/forbidden", "This operation is outside the workbench grant.")
	})
}

func workbenchPublicText(v *readView, redact func(string) string) func(string) string {
	if redact == nil {
		redact = secretRedactor(plaintextSecretValues(v.secretsDocument()))
	}
	return func(text string) string { return WorkbenchPublicText(text, redact) }
}

// WorkbenchPublicText applies the same secret and credential filtering to text
// sent to another workbench as to reads of the paired timeline.
func WorkbenchPublicText(text string, redact func(string) string) string {
	if redact != nil {
		text = redact(text)
	}
	for _, entry := range credentialPatterns {
		text = entry.pattern.ReplaceAllString(text, entry.replacement)
	}
	return text
}

func (s *Service) workbenchChat(v *readView, fields object, room, full bool, publicText func(string) string) Reply {
	if head := str(fields["threadHead"]); head != "" {
		if part := str(fields["partId"]); part != "" && part != head {
			return Failure("bot/invalid", "Conflicting conversation parts.")
		}
		fields["partId"] = head
	}
	fields["inlineTools"], fields["turnStatuses"], fields["turnDurations"] = true, true, true
	fields["includeDelegated"], fields["backgroundEvents"], fields["includePartStart"] = s.writable(), true, true
	fields["includeRequestIds"] = full
	var result Reply
	if room {
		result = roomChat(v, fields)
	} else {
		result = chat(v, fields, s.writable())
	}
	if !result.OK || result.Value == nil {
		return result
	}
	page := obj(*result.Value)
	view := selectKeys(page, "roomId", "sessionId", "cursor", "inlineTools")
	view["timeline"] = true
	if head := str(fields["threadHead"]); head != "" && page["sessionId"] == head {
		view["threadHead"] = head
	}
	if start := obj(page["partStart"]); start != nil {
		view["partStart"] = selectKeys(start, "time", "opening")
	}
	rows := []object{}
	for _, item := range objects(page["items"]) {
		if row := workbenchChatRow(item, str(page["workbenchSessionId"]), full, publicText); row != nil {
			if detail := obj(row["delegatedTools"]); detail != nil && (!s.writable() || !v.privateDelegationFromBot(str(detail["botId"]), str(detail["sessionId"]), number(detail["turn"]), true)) {
				delete(row, "delegatedTools")
			}
			rows = append(rows, workbenchTextRows(row)...)
		}
	}
	workbenchWindow(view, page, obj(fields["cursor"]), rows)
	if !room && fields["cursor"] == nil {
		part := str(page["sessionId"])
		if source, ok := s.config.Writer.(workbenchDelegationSource); ok {
			current := source.WorkbenchDelegated(part)
			if current != nil && v.privateDelegationFromBot(str(fields["botId"]), part, number(current["turn"]), true) {
				delegated := selectKeys(current, "turn", "since", "lastActivityAt", "count", "canInspect")
				if name := workbenchToolName(str(current["tool"])); name != "" {
					delegated["tool"] = name
				}
				if progress := obj(current["progress"]); progress != nil {
					delegated["progress"] = object{"at": number(progress["at"]), "blocked": yes(progress["blocked"]), "text": clippedJS(publicText(str(progress["text"])), 4000)}
				}
				view["delegated"] = delegated
			}
		}
	}
	return Success(view)
}

var workbenchName = regexp.MustCompile(`^[\p{L}\p{N}_.:-]{1,180}$`)

func workbenchToolName(name string) string {
	short := strings.TrimPrefix(strings.TrimPrefix(name, "mcp__godbot__"), "mcp_godbot_")
	if interactiveTool(short) || !workbenchName.MatchString(name) {
		return ""
	}
	return name
}

func workbenchChatRow(item object, part string, full bool, publicText func(string) string) object {
	row := selectKeys(item, "kind", "timelineId", "seq", "time", "id", "turn", "live", "sessionId", "botId", "roomId")
	switch item["kind"] {
	case "tool":
		name := workbenchToolName(str(item["name"]))
		if name == "" {
			return nil
		}
		row["name"] = name
		if full {
			for _, key := range []string{"text", "botTarget", "agent"} {
				copyWorkbenchValue(row, item, key, publicText)
			}
		} else {
			row["summaryOnly"] = true
		}
		workbenchToolFields(row, item)
		if id := str(item["toolId"]); id != "" && estimateChars(id) <= 400 {
			row["toolId"] = id
		}
	case "bot", "user", "post", "event", "divider", "turn-status", "turn-completion":
		if images, ok := integer(item["images"]); item["kind"] == "user" && ok && images > 0 {
			row["images"] = images
		}
		for key, value := range selectKeys(item, "role", "event", "name", "color", "status", "cause", "code", "duration", "durationMs") {
			row[key] = value
		}
		if text, ok := item["text"].(string); ok {
			row["text"] = publicText(text)
		}
		// Allow the standard tool sheet only on the matching, visible opening;
		// the execution read independently checks ownership and turn visibility.
		if tools := obj(item["delegatedTools"]); tools != nil {
			row["delegatedTools"] = selectKeys(tools, "botId", "sessionId", "turn")
		}
		if item["role"] == "routed" && full {
			row["targetSessionId"] = item["targetSessionId"]
		}
		if full {
			for _, key := range []string{"requestId", "via", "duration", "length", "restart", "automationReceipts"} {
				copyWorkbenchValue(row, item, key, publicText)
			}
			addWorkbenchMessageRefs(row, item, part)
			workbenchChatFiles(row, item, part, publicText)
		}
	case "answer", "closed", "view":
		if !full {
			return nil
		}
		for _, key := range []string{"questions", "question", "answers", "views", "view", "title", "callId", "closed"} {
			copyWorkbenchValue(row, item, key, publicText)
		}
	default:
		return nil
	}
	if id := str(item["workItemId"]); boardID.MatchString(id) {
		row["workItemId"] = id
	}
	return row
}

func workbenchToolFields(row, event object) {
	for _, key := range []string{"exitCode", "durationMs"} {
		if n, ok := integer(event[key]); ok {
			row[key] = n
		}
	}
	switch status := str(event["status"]); status {
	case "running", "pending", "completed", "failed", "declined", "interrupted", "unknown":
		row["status"] = status
	}
	switch kind := str(event["activityKind"]); kind {
	case "command", "code", "read", "search", "edit", "skill", "webSearch", "webFetch", "agent", "plan", "image":
		row["activityKind"] = kind
	}
}

// The selected part and turn must be visible from this Bot's conversation.
// A writable workbench can opt into detail reads without changing old clients'
// summary shape. Interactive approvals are rendered from their own state.
func (v *readView) workbenchExecution(body object, writable bool, publicText func(string) string) Reply {
	bot, part := str(body["botId"]), str(body["sessionId"])
	if bot == "" || part == "" || threadAt(botThreads(v.workspace().entity("bots", bot)), part) == nil {
		return Failure("bot/refused", "Work process unavailable")
	}
	wanted := str(body["toolId"])
	if body["toolId"] != nil && (wanted == "" || estimateChars(wanted) > 400) {
		return Failure("bot/invalid", "Invalid tool reference.")
	}
	before, hasBefore := integer(body["before"])
	if body["before"] != nil && (!hasBefore || before < 1 || wanted != "" || body["turns"] != nil) {
		return Failure("bot/invalid", "Invalid tool page cursor.")
	}
	read := func(turn int64) object {
		result := object{"events": []object{}, "running": false}
		if v.hiddenTurn(part, turn) && !(writable && v.privateDelegationFromBot(bot, part, turn, true)) {
			return result
		}
		result["running"] = v.turnRunning != nil && v.turnRunning(part, turn)
		var events []object
		for _, event := range v.executionToolEvents(part, turn) {
			if event["type"] != "tool" || workbenchToolName(str(event["name"])) == "" || (wanted != "" && event["id"] != wanted) {
				continue
			}
			row := selectKeys(event, "name")
			if id := str(event["id"]); id != "" && estimateChars(id) <= 400 {
				row["id"] = id
			}
			workbenchToolFields(row, event)
			row["type"], row["summaryOnly"] = "tool", true
			if id := firstString(event["workItemId"], workToolReceipt(str(event["name"]), str(event["status"]), event["output"])); boardID.MatchString(id) {
				row["workItemId"] = id
			}
			if publicText != nil {
				if wanted == "" {
					preview := executionToolPreview(event)
					for _, key := range []string{"text", "locations", "target", "parentId", "agent", "detailAvailable"} {
						copyWorkbenchValue(row, preview, key, publicText)
					}
				} else {
					addWorkbenchToolDetail(row, v.withNativeAgentDetail(part, turn, event), publicText)
				}
				delete(row, "summaryOnly")
			}
			events = append(events, row)
			if wanted != "" {
				break
			}
		}
		if hasBefore && before < int64(len(events)) {
			events = events[:before]
		}
		if len(events) > 0 {
			start, _ := workbenchTail(events)
			result["events"] = events[start:]
			if start > 0 {
				result["before"] = start
			}
		}
		return result
	}
	if turns := array(body["turns"]); turns != nil {
		if wanted != "" || len(turns) > 200 {
			return Failure("bot/invalid", "Invalid tool list request.")
		}
		batch := map[int64]object{}
		bytes := 0
		for _, value := range turns {
			turn, ok := integer(value)
			if !ok || turn < 1 {
				return Failure("bot/invalid", "A turn number is required.")
			}
			if batch[turn] == nil {
				entry := read(turn)
				data, _ := json.Marshal(entry)
				if entry["before"] != nil || bytes+len(data)+32 > workbenchPageBytes {
					// Omitted keys use the standard client's individual-turn fallback.
					break
				}
				bytes += len(data) + 32
				batch[turn] = entry
			}
		}
		return Success(object{"byTurn": batch})
	}
	turn, ok := integer(body["turn"])
	if !ok || turn < 1 {
		return Failure("bot/invalid", "A turn number is required.")
	}
	result := read(turn)
	if wanted != "" && len(objects(result["events"])) == 0 {
		return Failure("bot/refused", "Tool call unavailable")
	}
	return Success(result)
}

func copyWorkbenchValue(row, source object, key string, publicText func(string) string) {
	if value := source[key]; value != nil {
		row[key] = workbenchSafeValue(value, publicText)
	}
}

func workbenchSafeValue(value any, publicText func(string) string) any {
	if row := obj(value); row != nil {
		out := make(object, len(row))
		for key, member := range row {
			if key == "data" && row["type"] == "base64" {
				out[key] = "…"
				continue
			}
			if workbenchCredentialKey(key) && str(member) != "" {
				out[key] = "[hidden]"
				continue
			}
			out[publicText(key)] = workbenchSafeValue(member, publicText)
		}
		return out
	}
	switch value := value.(type) {
	case []any:
		out := make([]any, len(value))
		for i, member := range value {
			out[i] = workbenchSafeValue(member, publicText)
		}
		return out
	case []object:
		out := make([]any, len(value))
		for i, member := range value {
			out[i] = workbenchSafeValue(member, publicText)
		}
		return out
	case string:
		return publicText(value)
	default:
		return value
	}
}

func workbenchCredentialKey(key string) bool {
	switch strings.ToLower(key) {
	case "api_key", "api-key", "apikey", "x-api-key", "authorization", "password", "secret", "token", "access_token", "access-token", "accesstoken", "refresh_token", "refreshtoken", "clientsecret", "client_secret":
		return true
	default:
		return false
	}
}

func addWorkbenchToolDetail(row, event object, publicText func(string) string) {
	truncated := slices.Clone(stringsOf(event["truncatedFields"]))
	const fieldBytes = workbenchPageBytes / 12
	for _, key := range []string{"text", "target", "cwd", "locations", "parentId", "input", "output", "outputDelta", "error", "changes", "agent"} {
		copyWorkbenchValue(row, event, key, publicText)
		encoded, _ := json.Marshal(row[key])
		if len(encoded) <= fieldBytes {
			continue
		}
		text, ok := row[key].(string)
		if !ok {
			text = string(encoded)
		}
		// Leave space for JSON escaping and keep the response inside one link page.
		row[key] = clippedJS(text, fieldBytes/6)
		if !slices.Contains(truncated, key) {
			truncated = append(truncated, key)
		}
	}
	if len(truncated) != 0 {
		row["truncatedFields"] = truncated
	}
}

func addWorkbenchMessageRefs(row, item object, part string) {
	if file := workbenchFileRef(obj(item["file"]), part); file != nil {
		row["file"] = file
	}
	if whole := obj(item["whole"]); whole != nil {
		if file := workbenchFileRef(obj(whole["file"]), part); file != nil {
			row["whole"] = object{"length": whole["length"], "file": file}
		}
	}
}

func workbenchFileRef(file object, part string) object {
	id := str(file["attachmentId"])
	if part == "" || attachmentDigest(id) == "" || estimateChars(id) > 200 {
		return nil
	}
	return object{"sessionId": part, "attachmentId": id}
}
