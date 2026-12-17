package cli

import (
	"encoding/json"
	"fmt"
	"strings"
)

// Translate protocol questions without treating a choice as an approval.
func nativeQuestions(rows []map[string]json.RawMessage, claude, async bool) []Question {
	if len(rows) == 0 || len(rows) > 12 {
		return nil
	}
	list := make([]Question, 0, len(rows))
	seen := map[string]bool{}
	for i, row := range rows {
		title := decode[string](row["question"])
		id := decode[string](row["id"])
		if claude {
			id = title
		}
		if async {
			title = decode[string](row["title"])
			id = fmt.Sprint(i)
		}
		if id == "" || seen[id] || strings.TrimSpace(title) == "" || decode[bool](row["isSecret"]) {
			return nil
		}
		seen[id] = true
		q := Question{ID: id, Question: clipText(title, 8000), Header: clipText(decode[string](row["header"]), 180),
			MultiSelect: claude && decode[bool](row["multiSelect"]), AllowCustom: claude || async || decode[bool](row["isOther"])}
		opts := decode[[]json.RawMessage](row["options"])
		if len(opts) > 64 {
			return nil
		}
		for _, raw := range opts {
			var opt struct{ Label, Description string }
			if async {
				opt.Label = decode[string](raw)
			} else if json.Unmarshal(raw, &opt) != nil {
				return nil
			}
			if strings.TrimSpace(opt.Label) == "" || len(opt.Label) > 4096 {
				return nil
			}
			q.Choices = append(q.Choices, Option{ID: opt.Label, Name: opt.Label, Description: clipText(opt.Description, 1000)})
		}
		if len(q.Choices) == 0 {
			q.AllowCustom = true
		}
		list = append(list, q)
	}
	return list
}

func oneTimeApproval(action, detail string) Request {
	return Request{Kind: RequestPermission, Action: action, Detail: detail, Explicit: true, Changes: true,
		Options: []Option{{ID: "allow", Kind: "allow_once", Name: "Allow once"}, {ID: "deny", Kind: "reject_once", Name: "Deny"}}}
}
