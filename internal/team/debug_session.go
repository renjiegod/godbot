package team

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"regexp"
	"slices"
	"strconv"
	"strings"

	"github.com/renjiegod/godbot/internal/memory"
)

const DebugCapability = "godbot-session-debug-v1"

// The link accepts only an exact lookup. In particular a peer which doesn't
// have this session doesn't receive the original session ID or user prompt.
type DebugQuery struct {
	Digest    string `json:"digest"`
	Workspace string `json:"workspace,omitempty"`
	Limit     int    `json:"limit"`
	Before    string `json:"before,omitempty"`
}

var debugHash = regexp.MustCompile(`^[0-9a-f]{64}$`)
var debugWorkspace = regexp.MustCompile(`^(desktop|phone-[0-9a-f]{32})$`)
var debugCursor = regexp.MustCompile(`^[1-9][0-9]{0,5}\.[0-9]{1,15}\.[0-9]{1,6}$`)

func DebugDigest(id string) string {
	sum := sha256.Sum256([]byte(id))
	return hex.EncodeToString(sum[:])
}

func (q DebugQuery) Valid() bool {
	return debugHash.MatchString(q.Digest) && (q.Workspace == "" || debugWorkspace.MatchString(q.Workspace)) &&
		q.Limit >= 0 && q.Limit <= 30 && (q.Before == "" || q.Limit > 0 && debugCursor.MatchString(q.Before))
}

type DebugSearch struct {
	Matches []DebugSession `json:"matches"`
	Partial bool           `json:"partial,omitempty"`
}

// DebugSession contains one exact part, not a neighboring conversation or
// a raw session log. The controlling host supplies the machine identity.
type DebugSession struct {
	Workspace      string      `json:"workspace"`
	SessionID      string      `json:"sessionId"`
	PartID         string      `json:"partId"`
	PartCount      int         `json:"partCount"`
	BotID          string      `json:"botId,omitempty"`
	RoomID         string      `json:"roomId,omitempty"`
	Name           string      `json:"name"`
	ConversationID string      `json:"conversationId,omitempty"`
	Head           string      `json:"head,omitempty"`
	Model          string      `json:"model,omitempty"`
	Version        string      `json:"version"`
	BuildID        string      `json:"buildId,omitempty"`
	Status         string      `json:"status"`
	LastAt         int64       `json:"lastAt,omitempty"`
	Turn           int64       `json:"turn,omitempty"`
	Queued         int         `json:"queued,omitempty"`
	Items          []DebugItem `json:"items,omitempty"`
	Errors         []DebugItem `json:"errors,omitempty"`
	Before         string      `json:"before,omitempty"`
}

type DebugItem struct {
	Seq         int64  `json:"seq,omitempty"`
	At          int64  `json:"at,omitempty"`
	Turn        int64  `json:"turn,omitempty"`
	Kind        string `json:"kind"`
	Name        string `json:"name,omitempty"`
	Status      string `json:"status,omitempty"`
	Cause       string `json:"cause,omitempty"`
	Code        string `json:"code,omitempty"`
	Text        string `json:"text,omitempty"`
	Live        bool   `json:"live,omitempty"`
	DurationMS  int64  `json:"durationMs,omitempty"`
	ExitCode    *int64 `json:"exitCode,omitempty"`
	ResumedTurn int64  `json:"resumedTurn,omitempty"`
}

var debugSensitive = regexp.MustCompile(`(?i)(?:godbot|dsbot)://|\bAQ\.[A-Za-z0-9_-]{20,}|-----BEGIN [^\n]*PRIVATE KEY|(?:token|password|secret|key|authorization|cookie)["']?\s*[:=]`)

// Apply the same stored-secret mask as the workbench, then omit suspicious
// messages entirely. Do this before shortening a message, never after.
func DebugText(text string, redact func(string) string, n int) string {
	text = WorkbenchPublicText(text, redact)
	if debugSensitive.MatchString(text) || memory.LooksSecret(text) {
		return "[Sensitive message omitted]"
	}
	return clippedJS(text, n)
}

// DebugSession is used only after the host has checked the calling owner or
// workbench. It is also safe for an unopened mobile home, without starting it.
func (s *Service) DebugSession(ctx context.Context, q DebugQuery) (*DebugSession, error) {
	if !q.Valid() {
		return nil, fmt.Errorf("invalid session query")
	}
	var found *DebugSession
	mask := s.workbenchVaultRedactor()
	// Preserve source event numbers in room rows, including several member
	// replies projected from the same event, for stable backwards paging.
	ctx = context.WithValue(ctx, workbenchTimelineContextKey{}, true)
	result := s.configuredRead(ctx, func(v *readView) Reply {
		ws := v.workspace()
		var parts []string
		if mask == nil {
			mask = secretRedactor(plaintextSecretValues(v.secretsDocument()))
		}
		clean := func(text string, n int) string { return DebugText(text, mask, n) }
		for _, bot := range ws.all("bots") {
			if !shareableBot(bot, "") {
				continue
			}
			for _, conv := range ownConversations(bot) {
				parts = stringsOf(conv["parts"])
				for _, id := range parts {
					if DebugDigest(id) != q.Digest || ws.protectedParts(parts) {
						continue
					}
					// Both copy buttons use the first part of the logical
					// conversation. Follow automatic splits to its live head.
					if id != conv["id"] {
						parts = []string{id}
					}
					record := obj(obj(obj(ws.fields["localAgents"])["sessions"])[parts[len(parts)-1]])
					found = &DebugSession{SessionID: id, BotID: str(bot["id"]), Name: clean(str(bot["name"]), 96),
						ConversationID: str(conv["id"]), Head: str(conv["head"]),
						Model: clean(firstString(record["model"], bot["appliedModel"], bot["model"]), 128)}
					break
				}
				if found != nil {
					break
				}
			}
			if found != nil {
				break
			}
		}
		if found == nil {
			for _, room := range ws.all("rooms") {
				for _, part := range partsFor(room, "parts", roomPart(room)) {
					if DebugDigest(part.id) == q.Digest && !ws.protectedParts([]string{part.id}) {
						parts = []string{part.id}
						found = &DebugSession{SessionID: part.id, RoomID: str(room["id"]), Name: clean(str(room["name"]), 96), Head: roomPart(room)}
						break
					}
				}
				if found != nil {
					break
				}
			}
		}
		if found == nil {
			return Success(nil)
		}
		part := parts[len(parts)-1]
		found.PartID, found.PartCount = part, len(parts)
		found.Status = "empty"
		for _, row := range v.jsonRows("SELECT line FROM session_events WHERE session_id=? AND type IN ('turn/start','turn/end') ORDER BY seq DESC LIMIT 32", part) {
			data := obj(row["data"])
			turn := number(data["turn"])
			if !v.hiddenTurn(part, turn) {
				found.LastAt, found.Turn = number(row["time"]), turn
				found.Status = "unknown"
				if row["type"] == "turn/end" {
					found.Status = firstString(turnOutcome(obj(data["reason"]))["status"], "ended")
				} else if v.turnRunning != nil && v.turnRunning(part, turn) {
					found.Status = "running"
				}
				break
			}
		}
		if found.RoomID != "" && found.Status == "empty" {
			if row := first(v.rowMap(v.db, "SELECT time FROM session_events WHERE session_id=? AND type IN ('user/message','tool/result') ORDER BY seq DESC LIMIT 1", part)); row != nil {
				found.Status, found.LastAt = "idle", number(row["time"])
			}
		}
		if q.Limit != 0 {
			index := len(parts) - 1
			if q.Before != "" {
				position, cursor, _ := strings.Cut(q.Before, ".")
				n, _ := strconv.Atoi(position)
				if n > len(parts) {
					return Failure("bot/stale", "The conversation changed.")
				}
				index = n - 1
				q.Before = cursor
				if cursor == "0.0" {
					q.Before = ""
				}
			}
			found.PartID = parts[index]
			v.debugItems(found, q, clean)
			if found.Before != "" {
				found.Before = fmt.Sprintf("%d.%s", index+1, found.Before)
			} else if index > 0 {
				found.Before = fmt.Sprintf("%d.0.0", index)
			}
		}
		return Success(true)
	})
	if !result.OK {
		return nil, fmt.Errorf("could not inspect session")
	}
	if found != nil && (found.SessionID == found.Head || found.SessionID == found.ConversationID) {
		if reader, ok := s.config.Writer.(chatQueueReader); ok {
			if queue, err := reader.ChatQueue(ctx, found.Head); err == nil && queue != nil {
				found.Queued = len(objects(queue["items"]))
				if yes(queue["running"]) && found.Turn > 0 && number(queue["turn"]) == found.Turn {
					found.Status = "running"
				}
			}
		}
	}
	return found, nil
}

// A single stored event can represent several chat rows. The second component
// of the cursor preserves the intra-event boundary when paging backwards.
func (v *readView) debugItems(found *DebugSession, q DebugQuery, clean func(string, int) string) {
	part := found.PartID
	before := int64(1<<53 - 1)
	skip := -1
	if q.Before != "" {
		a, b, _ := strings.Cut(q.Before, ".")
		seq, _ := strconv.ParseInt(a, 10, 64)
		before = seq + 1
		skip, _ = strconv.Atoi(b)
	}
	events, more, seed := v.eventPage(part, before)
	if q.Before == "" && found.RoomID == "" {
		events = v.withLiveAttempt(events, part)
	}
	// References and attachments on the selected user message are not a grant
	// to inspect the other chat.
	for _, event := range events {
		if event["type"] == "user/message" {
			if data := obj(event["data"]); data != nil {
				data["content"] = []object{{"type": "text", "text": originalText(data["content"])}}
			}
		}
	}
	var rows []object
	if found.RoomID != "" {
		rows = v.roomItems(events, v.workspace().entity("rooms", found.RoomID), part, false)
	} else {
		rows = v.chatItems(events, part, found.BotID, seed, pageOptions{inline: true, statuses: true, durations: true, debug: true})
	}
	var items []DebugItem
	for _, row := range rows {
		turn := number(row["turn"])
		if v.hiddenTurn(part, turn) {
			continue
		}
		item := DebugItem{Kind: str(row["kind"]), Seq: number(row["seq"]), At: number(row["time"]), Turn: turn,
			Live: yes(row["live"]), DurationMS: number(row["durationMs"])}
		switch item.Kind {
		case "bot", "user", "post":
			item.Text = str(row["text"])
			if found.RoomID != "" {
				item.Name = str(row["name"])
			}
		case "tool":
			item.Name = workbenchToolName(str(row["name"]))
			if item.Name == "" {
				continue
			}
			if exit, ok := integer(row["exitCode"]); ok {
				item.ExitCode = &exit
			}
			item.Status = str(row["status"])
		case "turn-status":
			item.Status, item.Cause, item.Code = str(row["status"]), str(row["cause"]), str(row["code"])
			item.ResumedTurn = number(obj(row["restart"])["turn"])
		case "turn-completion":
			item.Status = "completed"
		default:
			continue
		}
		if skip >= 0 && item.Seq == before-1 {
			if skip == 0 {
				break
			}
			skip--
		}
		items = append(items, item)
	}
	start := max(0, len(items)-q.Limit)
	if start > 0 && items[start].Live {
		// A live answer has no stored sequence. Page back to the last
		// durable event even when the live step alone fills the page.
		for _, event := range slices.Backward(events) {
			if seq, ok := integer(event["seq"]); ok {
				found.Before = fmt.Sprintf("%d.0", seq+1)
				break
			}
		}
	} else if start > 0 && items[start].Seq > 0 {
		seq := items[start].Seq
		i := start
		for i > 0 && items[i-1].Seq == seq {
			i--
		}
		found.Before = fmt.Sprintf("%d.%d", seq, start-i)
	} else if more && len(events) > 0 {
		found.Before = fmt.Sprintf("%d.0", number(events[0]["seq"]))
	}
	found.Items = slices.Clone(items[start:])
	for i := range found.Items {
		row := &found.Items[i]
		row.Text = clean(row.Text, 640)
		row.Name = clean(row.Name, 96)
		row.Code = clean(row.Code, 80)
		row.Cause = clean(row.Cause, 80)
		found.LastAt = max(found.LastAt, row.At)
	}
}

// Sanitize a bounded response from another build before it reaches the UI or
// a model. The controller binds sessionId to the original query separately.
func (m *DebugSession) Sanitize() {
	for _, s := range []*string{&m.Name, &m.PartID, &m.BotID, &m.RoomID, &m.Head, &m.ConversationID, &m.Model, &m.Version, &m.BuildID, &m.Status} {
		*s = DebugText(*s, nil, 160)
	}
	for _, items := range [][]DebugItem{m.Items, m.Errors} {
		for i := range items {
			item := &items[i]
			item.Text = DebugText(item.Text, nil, 640)
			for _, s := range []*string{&item.Kind, &item.Name, &item.Status, &item.Cause, &item.Code} {
				*s = DebugText(*s, nil, 96)
			}
		}
	}
}
