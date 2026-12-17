package host

import (
	"context"
	"regexp"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/memory"
)

// Read history from the board on demand. Current cards also cover pre-upgrade
// work. Earlier attempts come from the same transaction as the state change,
// with the owner and room at that point, never inferred from a later assignment.
const historySQL = `
WITH cards AS (
 SELECT number, kind, summary, meta,
   coalesce(json_extract(meta,'$.work.attempt'),1) AS attempt
 FROM board_cards
 WHERE summary IS NOT NULL AND
   ((?1<>'' AND json_extract(summary,'$.owner')=?1) OR
    (?1='' AND ?4<>'' AND json_extract(summary,'$.room')=?4))
), history AS (
 SELECT number, summary, attempt, json_extract(summary,'$.updated') AS stamp,
   json_extract(summary,'$.title') AS title,
   coalesce(json_extract(summary,'$.lifecycleState'),json_extract(summary,'$.phase')) AS status,
   coalesce(nullif(json_extract(meta,'$.work.evidence'),''),json_extract(summary,'$.hint'), '') AS result,
   0 AS previous
 FROM cards WHERE json_extract(summary,'$.phase') IN ('review','done','history')
 UNION ALL
 SELECT c.number, c.summary, json_extract(l.data,'$.attempt'), json_extract(l.data,'$.at'),
   json_extract(l.data,'$.history.title'), json_extract(l.data,'$.state'),
   coalesce(json_extract(l.data,'$.history.result'),json_extract(l.data,'$.text'),''), 1
 FROM cards c JOIN board_work_log l ON l.number=c.number
 WHERE c.kind='work' AND c.attempt>1
   AND json_extract(l.data,'$.attempt')<c.attempt
   AND (?1='' OR json_extract(l.data,'$.history.owner')=?2)
   AND coalesce(json_extract(l.data,'$.history.room'),'')=coalesce(json_extract(c.summary,'$.room'),'')
   AND NOT EXISTS (SELECT 1 FROM board_work_log newer WHERE newer.number=l.number AND newer.seq>l.seq
      AND json_extract(newer.data,'$.attempt')=json_extract(l.data,'$.attempt')
      AND json_extract(newer.data,'$.history') IS NOT NULL)
)
SELECT number,summary,attempt,stamp,title,status,result,previous,
  printf('%016d/%016d/%016d',stamp,number,attempt) AS cursor
FROM history WHERE cursor < ?3 ORDER BY cursor DESC`

var historyCursor = regexp.MustCompile(`^[0-9]{16}/[0-9]{16}/[0-9]{16}$`)

const historyPageSize = 10

// A nil room is reserved for the workspace owner. Bot scope comes from the
// active conversation, even if the caller supplies extra request fields.
func (b *board) history(ctx context.Context, owner string, room *string, query, before string) (object, error) {
	if before == "" {
		before = "~"
	} else if !historyCursor.MatchString(before) {
		return nil, refused("Invalid work history cursor.")
	}
	terms := strings.Fields(strings.ToLower(query))
	if len(terms) > 10 || len([]rune(query)) > 160 {
		return nil, refused("Use at most 10 words and 160 characters.")
	}
	b.flush()
	b.mu.Lock()
	b.warm()
	env := b.env()
	b.mu.Unlock()
	// The owner UI may request an entire visible room. A Bot caller always
	// supplies its actual owner ID and its current room, never this selector.
	wholeRoom := room == nil && strings.HasPrefix(owner, "room/")
	filter := ""
	if wholeRoom {
		filter = strings.TrimPrefix(owner, "room/")
		if filter == "" || env.visibleRoom(filter) == nil {
			return nil, refused("Unknown group chat")
		}
		room = &filter
		owner = ""
	} else if env.visibleBot(owner) == nil {
		return nil, refused("This Bot is unavailable.")
	}
	if !wholeRoom && room != nil && *room != "" && !slices.Contains(strs(env.visibleRoom(*room)["members"]), owner) {
		return nil, refused("This group is unavailable.")
	}
	rows, err := b.r.home.Main.QueryContext(ctx, historySQL, owner, owner, before, filter)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []object{}
	last := ""
	page := object{"workHistory": items, "next": nil}
	for rows.Next() {
		var number, attempt, at int64
		var summary, title, state, result, cursor string
		var previous bool
		if err := rows.Scan(&number, &summary, &attempt, &at, &title, &state, &result, &previous, &cursor); err != nil {
			return nil, err
		}
		card := parseObject(summary)
		group := str(card["room"])
		if room != nil && group != *room || group != "" && env.visibleRoom(group) == nil ||
			!env.cardAllowed(&cardRow{summaryJS: summary}) {
			continue
		}
		id := cardID(number)
		if memory.LooksSecret(title) {
			title = id
		}
		if memory.LooksSecret(result) {
			result = ""
		}
		full := strings.ToLower(id + " " + title + " " + result)
		if slices.ContainsFunc(terms, func(term string) bool { return !strings.Contains(full, term) }) {
			continue
		}
		if len(items) == historyPageSize {
			page["next"] = last
			break
		}
		items = append(items, object{"id": id, "title": textField(title, 160), "state": state, "at": at, "attempt": attempt,
			"previous": previous, "result": historyExcerpt(result, terms)})
		last = cursor
	}
	page["workHistory"] = items
	return page, rows.Err()
}

// Show why a result matched even when the matching text is deep in a report.
func historyExcerpt(text string, terms []string) string {
	chars := []rune(strings.Join(strings.Fields(text), " "))
	const size = 320
	if len(chars) <= size {
		return string(chars)
	}
	lower := strings.ToLower(string(chars))
	start := 0
	for _, term := range terms {
		if i := strings.Index(lower, term); i >= 0 {
			start = max(0, len([]rune(lower[:i]))-64)
			break
		}
	}
	end := min(start+size, len(chars))
	out := string(chars[start:end])
	if start > 0 {
		out = "…" + out
	}
	if end < len(chars) {
		out += "…"
	}
	return out
}
