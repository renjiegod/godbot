package cli

import (
	"encoding/json"
	"fmt"
	"net/url"
	"regexp"
	"slices"
	"sort"
	"strconv"
	"strings"
)

// ACP, Codex and Claude carry a restricted MCP elicitation schema. Only
// public field titles and local choice IDs are exposed to the question UI.
type formPrompt struct {
	RequestID                                 string `json:"-"`
	SessionID, Mode, URL, Message, ServerName string
	RequestedSchema                           formSchema
	LegacySchema                              formSchema `json:"requested_schema"`
	LegacyServer                              string     `json:"server_name"`
}
type formSchema struct {
	Type       string
	Required   []string
	Properties map[string]formField
}
type formField struct {
	Type, Title, Description, Format         string
	Enum, EnumNames                          []string
	OneOf, AnyOf                             []struct{ Const, Title string }
	Items                                    *formField
	MinLength, MaxLength, MinItems, MaxItems *int
	Minimum, Maximum                         *float64
	WriteOnly                                bool
}
type formBinding struct {
	key    string
	kind   string
	values map[string]string
	other  string
	field  formField
	omit   string
}

var privateField = regexp.MustCompile(`(?i)pass(word|phrase)|(?:^|[^a-z])(?:secret|token|otp|pin)(?:$|[^a-z])|(?:access|refresh|auth|session)[ _-]?token|api[ _-]?key|private[ _-]?key|client[ _-]?secret|credit[ _-]?card|security[ _-]?code|bearer|credentials?|密[码钥]|令牌|口令|验证码`)

func (f formField) options() ([]Option, map[string]string, bool) {
	opts := []Option{}
	values := map[string]string{}
	if f.Type == "array" {
		if f.Items == nil || f.Items.Type != "string" {
			return nil, nil, false
		}
		f = *f.Items
	}
	if f.Type == "boolean" {
		f.Enum = []string{"true", "false"}
	}
	add := func(value, label string) bool {
		if value == "" || len(value) > 4096 || len(opts) >= 64 {
			return false
		}
		// A write-in may literally be "omit" or "option-0". Keep protocol
		// choices distinct from arbitrary owner-entered text.
		id := newID()
		values[id] = value
		opts = append(opts, Option{ID: id, Name: clipText(firstNonEmpty(label, value), 512)})
		return true
	}
	for i, v := range f.Enum {
		name := ""
		if i < len(f.EnumNames) {
			name = f.EnumNames[i]
		}
		if !add(v, name) {
			return nil, nil, false
		}
	}
	for _, v := range append(slices.Clone(f.OneOf), f.AnyOf...) {
		if !add(v.Const, v.Title) {
			return nil, nil, false
		}
	}
	return opts, values, true
}

func (f formPrompt) fields() ([]Question, []formBinding) {
	schema := f.RequestedSchema
	if schema.Type == "" {
		schema = f.LegacySchema
	}
	if schema.Type != "object" || len(schema.Properties) == 0 || len(schema.Properties) > 24 {
		return nil, nil
	}
	keys := slices.Clone(schema.Required)
	seen := map[string]bool{}
	for _, k := range keys {
		if _, ok := schema.Properties[k]; !ok || seen[k] {
			return nil, nil
		}
		seen[k] = true
	}
	var extra []string
	for k := range schema.Properties {
		if !seen[k] {
			extra = append(extra, k)
		}
	}
	sort.Strings(extra)
	keys = append(keys, extra...)
	folded := map[string]string{}
	for _, key := range keys {
		for _, suffix := range []string{"_other", "_custom"} {
			p := schema.Properties[key+suffix]
			if p.Type == "string" && !seen[key+suffix] && (len(schema.Properties[key].Enum) > 0 || len(schema.Properties[key].OneOf) > 0 || len(schema.Properties[key].AnyOf) > 0 || schema.Properties[key].Type == "array") {
				folded[key+suffix] = key
			}
		}
	}
	var qs []Question
	var bindings []formBinding
	for _, key := range keys {
		field := schema.Properties[key]
		if key == "" || field.WriteOnly || privateField.MatchString(key+" "+field.Title+" "+field.Format+" "+field.Description) {
			return nil, nil
		}
		if _, ok := folded[key]; ok {
			continue
		}
		switch field.Type {
		case "string", "array", "boolean", "integer", "number":
		default:
			return nil, nil
		}
		options, values, ok := field.options()
		if !ok || field.Type == "array" && len(options) == 0 {
			return nil, nil
		}
		other := ""
		for _, suffix := range []string{"_other", "_custom"} {
			if folded[key+suffix] == key {
				other = key + suffix
				break
			}
		}
		omit := ""
		if !seen[key] {
			omit = newID()
			options = append(options, Option{ID: omit, Name: "Skip this field"})
		}
		q := Question{ID: fmt.Sprint(len(qs)), Question: clipText(firstNonEmpty(field.Title, field.Description, key), 2000),
			Header: clipText(firstNonEmpty(f.ServerName, f.LegacyServer), 180), Choices: options, MultiSelect: field.Type == "array",
			AllowCustom: len(values) == 0 || other != ""}
		qs = append(qs, q)
		bindings = append(bindings, formBinding{key: key, kind: field.Type, field: field, values: values, other: other, omit: omit})
	}
	if len(qs) > 12 {
		return nil, nil
	}
	return qs, bindings
}

func (b formBinding) fill(out map[string]any, values []string) bool {
	if len(values) == 0 || b.kind != "array" && len(values) != 1 {
		return false
	}
	var choices []string
	for _, v := range values {
		if b.omit != "" && v == b.omit {
			return len(values) == 1
		}
		if value, ok := b.values[v]; ok {
			choices = append(choices, value)
			continue
		}
		if b.other != "" {
			out[b.other] = v
			continue
		}
		if len(b.values) > 0 || v == "" || len(v) > 8192 {
			return false
		}
		f := b.field
		switch b.kind {
		case "string":
			n := len([]rune(v))
			if f.MinLength != nil && n < *f.MinLength || f.MaxLength != nil && n > *f.MaxLength {
				return false
			}
			out[b.key] = v
		case "integer", "number":
			var x any
			if json.Unmarshal([]byte(v), &x) != nil {
				return false
			}
			n, ok := x.(float64)
			if !ok || f.Minimum != nil && n < *f.Minimum || f.Maximum != nil && n > *f.Maximum {
				return false
			}
			if b.kind == "integer" {
				i, err := strconv.ParseInt(v, 10, 64)
				if err != nil {
					return false
				}
				out[b.key] = i
			} else {
				out[b.key] = n
			}
		default:
			return false
		}
	}
	if b.kind == "array" {
		n := len(choices)
		if b.field.MinItems != nil && n < *b.field.MinItems || b.field.MaxItems != nil && n > *b.field.MaxItems {
			return false
		}
		out[b.key] = append([]string{}, choices...)
	} else if len(choices) == 1 {
		if b.kind == "boolean" {
			out[b.key] = choices[0] == "true"
		} else {
			out[b.key] = choices[0]
		}
	}
	_, ok := out[b.key]
	return ok || b.other != "" && out[b.other] != nil
}

func handleForm(push func(rawEvent), turn string, f formPrompt, respond func(any)) {
	decline := func() { respond(map[string]any{"action": "cancel"}) }
	if f.Mode == "url" {
		u, err := url.Parse(f.URL)
		if err != nil || u.Scheme != "https" || u.User != nil || u.Hostname() == "" || len(f.URL) > 4096 || privateField.MatchString(u.RawQuery) {
			decline()
			return
		}
		request := Request{ID: f.RequestID, Kind: RequestQuestion, Detail: clipText(f.Message, 2000), Questions: []Question{{ID: "confirm", Question: "MCP · " + firstNonEmpty(f.ServerName, f.LegacyServer) + " · " + u.Hostname(), URL: u.String(), Choices: []Option{{ID: "confirm", Name: "Continue after sign-in"}, {ID: "deny", Name: "Decline"}}}}}
		ask(push, turn, request, func(answer *Answer) {
			if answer == nil {
				decline()
				return
			}
			decision := "decline"
			if slices.Equal(answer.Answers["confirm"], []string{"confirm"}) {
				decision = "accept"
			}
			respond(map[string]any{"action": decision})
		})
		return
	}
	if f.Mode != "" && f.Mode != "form" && f.Mode != "openai/form" && f.Mode != "openaiForm" || privateField.MatchString(f.Message) {
		decline()
		return
	}
	qs, bindings := f.fields()
	if len(qs) == 0 {
		decline()
		return
	}
	ask(push, turn, Request{ID: f.RequestID, Kind: RequestQuestion, Questions: qs, Detail: clipText(strings.TrimSpace(f.Message), 2000)}, func(answer *Answer) {
		if answer == nil {
			decline()
			return
		}
		content := map[string]any{}
		for i, b := range bindings {
			if !b.fill(content, answer.Answers[qs[i].ID]) {
				decline()
				return
			}
		}
		respond(map[string]any{"action": "accept", "content": content})
	})
}
