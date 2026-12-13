package team

import (
	"encoding/json"
	"math"
	"unicode/utf8"

	"github.com/renjiegod/godbot/pkg/linkproto"
)

// Leave room for the encrypted RPC envelope, cursor and live activity card.
// The ordinary history cursor continues to work on smaller pages.
const workbenchPageBytes = linkproto.MaxSecureMessageBytes * 3 / 4

func (v *readView) workbenchStepBoundary(part string, cursor object) (int64, bool) {
	step := obj(cursor["workbenchStep"])
	turn, slot := number(step["turn"]), number(step["step"])
	if turn > 0 {
		if v.liveAttempt != nil {
			if live, ok := v.liveAttempt(part); ok && live.Turn == turn && live.Step == slot {
				return math.MaxInt64, true
			}
		}
		row := first(v.rowMap(v.db, `SELECT seq FROM session_events WHERE session_id=? AND type='assistant/message'
			AND json_extract(line,'$.data.turn')=? AND json_extract(line,'$.data.step')=? ORDER BY seq DESC LIMIT 1`, part, turn, slot))
		if seq := number(row["seq"]); seq > 0 {
			return seq + 1, true
		}
	}
	// A discarded attempt no longer has rows of its own.
	return max(int64(1), number(cursor["beforeSeq"])), false
}

// Split only an individual row too large for the link. The client rejoins
// these UTF-8 pieces by message identity before rendering Markdown.
func workbenchTextRows(row object) []object {
	text := str(row["text"])
	if len(text) <= workbenchPageBytes/6 {
		return []object{row}
	}
	if data, _ := json.Marshal(row); len(data) <= workbenchPageBytes-1024 {
		return []object{row}
	}
	key := firstString(row["timelineId"], row["id"], timelineID(row["sessionId"], row["seq"], row["kind"]))
	rows := []object{}
	const chunk = workbenchPageBytes / 8
	for at := 0; at < len(text); {
		end := min(at+chunk, len(text))
		for end < len(text) && !utf8.RuneStart(text[end]) {
			end--
		}
		piece := clone(row)
		piece["text"] = text[at:end]
		piece["workbenchTextKey"], piece["workbenchTextOffset"] = key, at
		piece["timelineId"] = timelineID(key, "chunk", at)
		rows = append(rows, piece)
		at = end
	}
	return rows
}

// The continuation identifies the first retained event and its row within that
// event. An event can contain a whole room round or interleaved text and tools.
// New events on a subsequent poll do not move that boundary.
func workbenchWindow(view, page, cursor object, rows []object) {
	if skip, ok := integer(cursor["workbenchBeforeRow"]); ok && skip >= 0 && page["workbenchStepMissing"] != true {
		boundary := number(page["workbenchBefore"]) - 1
		live := page["workbenchStep"] != nil && cursor["workbenchStep"] != nil
		for i, row := range rows {
			if seq, saved := integer(row["seq"]); live && !saved || !live && saved && seq == boundary {
				if skip == 0 {
					rows = rows[:i]
					break
				}
				skip--
			}
		}
	}
	start, _ := workbenchTail(rows)
	view["items"] = rows[start:]
	if start == 0 {
		return
	}
	seq, persisted := integer(rows[start]["seq"])
	ordinal := 0
	for i := start - 1; i >= 0; i-- {
		n, saved := integer(rows[i]["seq"])
		if n != seq || saved != persisted {
			break
		}
		ordinal++
	}
	next := object{"part": page["workbenchPart"], "beforeSeq": seq}
	if ordinal > 0 {
		next["beforeSeq"], next["workbenchBeforeRow"] = seq+1, ordinal
	}
	if !persisted {
		next["beforeSeq"] = max(int64(1), number(page["workbenchSaved"]))
		if ordinal > 0 {
			next["workbenchStep"] = page["workbenchStep"]
		}
	}
	view["cursor"] = next
}

func workbenchTail(rows []object) (int, int) {
	start, bytes := len(rows), 0
	for start > 0 {
		data, _ := json.Marshal(rows[start-1])
		if bytes+len(data)+1 > workbenchPageBytes && start != len(rows) {
			break
		}
		bytes += len(data) + 1
		start--
	}
	return start, bytes
}
