package team

import (
	"slices"
	"sort"
	"strings"
	"unicode/utf16"
)

func head(text string, limit int) string {
	runes := utf16.Encode([]rune(text))
	if len(runes) <= limit {
		return text
	}
	return string(utf16.Decode(runes[:limit]))
}

func inboxStatus(row object) object {
	status := selectKeys(row, "state", "reason", "acceptedAt", "repliedAt", "progress", "resolution")
	if str(row["reason"]) == "ENGINE_RECEIPT_UNKNOWN" || row["resolution"] != nil {
		for k, v := range selectKeys(obj(row["attempt"]), "failureCode", "failureStatus") {
			status[k] = v
		}
	}
	if state := str(status["state"]); state == "staged" || state == "sending" {
		status["state"] = "queued"
	}
	if status["acceptedAt"] == nil {
		if at := obj(row["resume"])["acceptedAt"]; at != nil {
			status["acceptedAt"] = at
		}
	}
	return status
}

func conversationID(bot object, part string) string {
	for _, row := range ownConversations(bot) {
		if slices.Contains(stringsOf(row["parts"]), part) {
			return str(row["id"])
		}
	}
	return ""
}

// Only the owner's full snapshot carries action selectors, never prompt
// contents. Match the pump's first awaiting row, even beyond the recent list.
func inboxBlocks(w *workspace) object {
	first := map[string]object{}
	count := map[string]int{}
	rows := w.all("botInbox")
	// Match turns.inboxPump: a serial request waiting for a child result
	// holds new requests, even ones queued before that result arrived.
	held := map[string]bool{}
	for _, row := range rows {
		if row["route"] != nil && str(row["state"]) == "accepted" && len(stringsOf(w.entity("works", str(row["id"]))["open"])) != 0 {
			held[str(row["conversation"])] = true
		}
	}
	for _, row := range rows {
		state, key := str(row["state"]), str(row["conversation"])
		if key == "" || number(row["acceptedAt"]) != 0 || state == "stopped" || state == "replied" {
			continue
		}
		count[key]++
		if args := obj(row["args"]); held[key] && str(args["role"]) == "request" && str(args["workIntent"]) != "follow-up" {
			continue
		}
		if first[key] == nil || number(row["sequence"]) < number(first[key]["sequence"]) {
			first[key] = row
		}
	}
	var result object
	for key, row := range first {
		if str(row["state"]) != "blocked" || str(row["reason"]) != "ENGINE_RECEIPT_UNKNOWN" || number(row["retryAt"]) != 0 || yes(row["done"]) {
			continue
		}
		botID := str(obj(row["args"])["toId"])
		attempt := obj(row["attempt"])
		for _, thread := range ownConversations(w.entity("bots", botID)) {
			if str(thread["id"]) != key || !yes(thread["current"]) && !yes(thread["background"]) {
				continue
			}
			block := selectKeys(row, "id", "sequence", "reason")
			block["botId"], block["waiting"] = botID, count[key]-1
			for k, v := range selectKeys(attempt, "failureCode", "failureStatus") {
				block[k] = v
			}
			if token := str(attempt["token"]); token != "" {
				block["attemptToken"] = token
			} else if yes(attempt["legacy"]) {
				block["attemptToken"] = "legacy"
			}
			if result == nil {
				result = object{}
			}
			result[str(thread["head"])] = block
			break
		}
	}
	return result
}

func botDeliveries(w *workspace, body object, owner bool) Reply {
	botID := str(body["botId"])
	bot := w.entity("bots", botID)
	part := firstString(body["sessionId"], currentPart(bot))
	thread := conversationID(bot, part)
	if bot == nil || thread == "" {
		return Failure("bot/stale", "Unknown Bot conversation")
	}
	result := []object{}
	var pinned object
	for _, row := range w.all("botInbox") {
		args := obj(row["args"])
		incoming := str(args["toId"]) == botID && str(row["conversation"]) == thread
		unknown := owner && incoming && str(row["reason"]) == "ENGINE_RECEIPT_UNKNOWN"
		exception := unknown || owner && incoming && row["resolution"] != nil
		request := str(args["role"]) == "request" && !yes(obj(row["route"])["direct"])
		from, to := str(args["fromId"]), str(args["toId"])
		if !exception && !(request && (incoming || from == botID && conversationID(bot, str(args["fromPart"])) == thread)) {
			continue
		}
		item := inboxStatus(row)
		item["id"], item["sequence"], item["from"], item["to"] = row["id"], row["sequence"], from, to
		item["text"] = head(str(args["text"]), 2000)
		if unknown && (pinned == nil || number(item["sequence"]) < number(pinned["sequence"])) {
			pinned = item
		}
		result = append(result, item)
	}
	result = result[max(0, len(result)-20):]
	if pinned != nil && !slices.ContainsFunc(result, func(item object) bool { return item["id"] == pinned["id"] }) {
		result = append([]object{pinned}, result[1:]...)
	}
	return Success(result)
}

func (v *readView) exchanges(a, b string) []object {
	ws := v.workspace()
	isPair := func(from, to string) bool { return a == from && b == to || a == to && b == from }
	if a > b {
		a, b = b, a
	}
	book, found := v.book("ledger", safeLedgerName("pair-"+a+"-"+b, 160))
	if !found {
		for _, row := range ws.all("exchanges") {
			if isPair(str(row["from"]), str(row["to"])) {
				entry := clone(row)
				entry["delivered"] = true
				book = append(book, entry)
			}
		}
	}
	written, shown := map[string]object{}, map[string]object{}
	ids := []string{}
	show := func(id string, item object) {
		if _, known := shown[id]; !known {
			ids = append(ids, id)
		}
		shown[id] = item
	}
	for _, row := range book {
		id := str(row["id"])
		switch str(row["event"]) {
		case "":
			written[id] = row
			if yes(row["delivered"]) {
				show(id, row)
			}
		case "delivered":
			if record := written[id]; record != nil {
				show(id, record)
			}
		}
	}
	for _, row := range ws.all("botInbox") {
		args := obj(row["args"])
		from, to := str(args["fromId"]), str(args["toId"])
		if !isPair(from, to) {
			continue
		}
		id := str(row["id"])
		entry := selectKeys(args, "role", "text", "audience", "length", "replyTo")
		if args["length"] != nil {
			entry["files"] = args["files"]
		}
		entry["id"], entry["from"], entry["to"] = id, from, to
		entry["time"], entry["sequence"], entry["delivery"] = row["at"], row["sequence"], inboxStatus(row)
		show(id, entry)
	}
	result := make([]object, 0, len(ids))
	for _, id := range ids {
		result = append(result, shown[id])
	}
	sort.SliceStable(result, func(i, j int) bool { return number(result[i]["time"]) < number(result[j]["time"]) })
	return result
}

func exchange(v *readView, endpoint string, body object) Reply {
	a, b, id := str(body["a"]), str(body["b"]), str(body["id"])
	var rows []object
	if a != "" && b != "" {
		rows = v.exchanges(a, b)
	}
	if endpoint == "exchange" {
		items := []object{}
		for _, row := range rows {
			item := clone(row)
			delete(item, "delivered")
			text := str(row["text"])
			kept := head(text, 2000)
			item["text"] = kept
			if item["length"] == nil && kept != text {
				item["length"] = len(utf16.Encode([]rune(text)))
			}
			items = append(items, item)
		}
		return Success(items)
	}
	var item object
	for _, row := range rows {
		if str(row["id"]) == id {
			item = row
			break
		}
	}
	ledger := item != nil && item["sessionId"] == nil && (item["length"] == nil || len(array(item["files"])) != 0)
	if item == nil && !WorkbenchSession(v.ctx) {
		for _, row := range v.workspace().all("exchanges") {
			if str(row["id"]) == id {
				item = row
				break
			}
		}
	}
	if item == nil {
		return Failure("bot/stale", "This message is no longer kept")
	}
	text := str(item["text"])
	files := objects(item["files"])
	if len(files) > 0 && (ledger || item["length"] != nil) {
		if result := fileText(v, files[0]); result.OK {
			return result
		}
		return Success(object{"text": head(text, 200000), "whole": false})
	}
	if ledger {
		shown := head(text, 200000)
		return Success(object{"text": shown, "whole": shown == text})
	}
	if item["length"] == nil {
		return Success(object{"text": text, "whole": true})
	}
	dest := firstString(item["sessionId"], currentPart(v.workspace().entity("bots", str(item["to"]))))
	event := first(v.jsonRows(`SELECT line FROM session_events WHERE session_id = ? AND type = 'user/message'
		AND json_extract(line, '$.data.source.exchangeId') = ? ORDER BY seq DESC LIMIT 1`, dest, id))
	if event == nil {
		return Success(object{"text": text, "whole": false})
	}
	text = contentText(obj(event["data"])["content"])
	if _, rest, ok := strings.Cut(text, "\n"); ok {
		text = rest
	}
	shown := head(text, 200000)
	return Success(object{"text": shown, "whole": text == shown})
}

func botGoal(v *readView, body object) Reply {
	ws := v.workspace()
	botID, part := str(body["botId"]), str(body["sessionId"])
	result := object{"available": false, "goal": nil}
	for _, conversation := range ownConversations(ws.entity("bots", botID)) {
		if !slices.Contains(stringsOf(conversation["parts"]), part) {
			continue
		}
		tip := str(conversation["head"])
		archived := first(v.rowMap(v.db, "SELECT archived FROM sessions WHERE id = ?", tip))
		result["available"] = (yes(conversation["current"]) || yes(conversation["background"])) && number(archived["archived"]) == 0
		goal := ws.entity("botGoals", str(conversation["id"]))
		if str(goal["botId"]) == botID && botID != "" {
			result["goal"] = formatBotGoal(ws, goal, conversation)
		}
		break
	}
	return Success(result)
}

func formatBotGoal(ws *workspace, goal, conversation object) object {
	tip := str(conversation["head"])
	view := selectKeys(goal, "id", "botId", "objective", "acceptance", "status", "turns", "checkpoint", "reason", "revision", "history")
	view["conversationId"], view["sessionId"], view["activity"] = conversation["id"], tip, nil
	switch {
	case str(goal["status"]) == "active" && ws.entity("questions", tip) != nil:
		view["activity"] = "waiting"
	case obj(goal["attempt"])["startedAt"] != nil:
		view["activity"] = "running"
	case str(goal["status"]) == "active":
		view["activity"] = "queued"
	}
	return view
}
