// Ported from src/host/team-runtime/core/local-agents/adapter.js (renderReplay,
// renderDelta, mergeTextBlocks). See THIRD_PARTY_NOTICES.

package cli

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"strings"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/turns"
)

// Message source kinds the replay reads.
const (
	sourceRuntimeContext = "runtime-context"
	sourceSkillCatalog   = "skill-catalog"
)

type messageSource struct {
	Kind      string          `json:"kind"`
	Name      string          `json:"name"`
	Handoff   bool            `json:"handoff"`
	Principal json.RawMessage `json:"principal"`
}

type principalSlashRef struct {
	Source string `json:"source"`
	Name   string `json:"name"`
}

type messagePrincipal struct {
	SlashSkills  []principalSlashRef `json:"slashSkills"`
	SlashCommand *principalSlashRef  `json:"slashCommand"`
}

func principalOf(m llm.Message) messagePrincipal {
	raw := sourceOf(m).Principal
	if len(raw) == 0 {
		return messagePrincipal{}
	}
	return decode[messagePrincipal](raw)
}

// extractNativeSlash reports whether claimed messages represent an explicit CLI slash command turn.
func extractNativeSlash(claimed []llm.Message) (name, args string, ok bool) {
	for i := len(claimed) - 1; i >= 0; i-- {
		m := claimed[i]
		if m.Role != llm.RoleUser || isRuntimeContext(m) {
			continue
		}
		p := principalOf(m)
		if p.SlashCommand != nil && p.SlashCommand.Source == "cli-command" && ValidSlashName(p.SlashCommand.Name) {
			cmd := p.SlashCommand.Name
			raw := strings.TrimSpace(messageText(m))
			prefix := "/" + cmd
			if strings.HasPrefix(raw, prefix) {
				raw = strings.TrimSpace(strings.TrimPrefix(raw, prefix))
			}
			return cmd, raw, true
		}
		break
	}
	return "", "", false
}

// codexSkillBlocks resolves server-validated cli-skill references on the current turn's input into Codex skill items.
func codexSkillBlocks(claimed []llm.Message, sessionID, route, cwd string, resolve func(string, string, string, string) string) []Input {
	if resolve == nil {
		return nil
	}
	var out []Input
	seen := map[string]bool{}
	for _, m := range claimed {
		if m.Role != llm.RoleUser || isRuntimeContext(m) {
			continue
		}
		for _, ref := range principalOf(m).SlashSkills {
			if ref.Source != "cli-skill" || !ValidSlashName(ref.Name) {
				continue
			}
			key := strings.ToLower(ref.Name)
			if seen[key] {
				continue
			}
			path := strings.TrimSpace(resolve(sessionID, route, cwd, ref.Name))
			if path == "" {
				continue
			}
			seen[key] = true
			out = append(out, Input{Type: "skill", SkillName: ref.Name, SkillPath: path})
		}
	}
	return out
}

func sourceOf(m llm.Message) messageSource { return decode[messageSource](m.Source) }

func isRuntimeContext(m llm.Message) bool {
	return m.Role == llm.RoleUser && sourceOf(m).Kind == sourceRuntimeContext
}

// messageText is a message's text blocks, joined.
func messageText(m llm.Message) string {
	var parts []string
	for _, block := range m.Content {
		if block.Type == llm.BlockText {
			parts = append(parts, block.ModelText())
		}
	}
	return strings.TrimSpace(strings.Join(parts, "\n"))
}

// Runtime snapshots replace only the entry of the same name. Unnamed
// snapshots from older hosts share a single slot. Preserve chronological order.
func latestContext(messages []llm.Message) string {
	last := map[string]int{}
	for i, m := range messages {
		if isRuntimeContext(m) {
			last[sourceOf(m).Name] = i
		}
	}
	var out []string
	for i, m := range messages {
		if !isRuntimeContext(m) {
			continue
		}
		src := sourceOf(m)
		if last[src.Name] != i {
			continue
		}
		if text := messageText(m); text != "" {
			out = append(out, text)
		}
	}
	return strings.Join(out, "\n")
}

type attachmentResolver func(context.Context, llm.Block) Input

func encodeBase64(data []byte) string { return base64.StdEncoding.EncodeToString(data) }

// blocksOfMessage renders a message and its attachments; maxText < 0 keeps all of
// its text.
func blocksOfMessage(ctx context.Context, m llm.Message, maxText int, resolve attachmentResolver) []Input {
	var out []Input
	var text []string
	left := maxText
	flush := func() {
		joined := strings.TrimSpace(strings.Join(text, "\n"))
		text = nil
		if joined != "" {
			out = append(out, TextInput(joined))
		}
	}
	for _, block := range m.Content {
		switch block.Type {
		case llm.BlockText:
			piece := block.ModelText()
			if left >= 0 {
				if runes := []rune(piece); len(runes) > left {
					piece = string(runes[:left])
				}
				left = max(0, left-len([]rune(piece)))
			}
			text = append(text, piece)
		case llm.BlockImage, llm.BlockFile:
			flush()
			if resolve != nil {
				out = append(out, resolve(ctx, block))
			}
		}
	}
	flush()
	return out
}

// mergeTextBlocks joins consecutive text blocks with paragraph breaks and keeps
// other blocks in place.
func mergeTextBlocks(blocks []Input) []Input {
	var out []Input
	for _, block := range blocks {
		if block.Type == "text" || block.Type == "" {
			if block.Text == "" {
				continue
			}
			if n := len(out); n > 0 && out[n-1].Type == "text" {
				out[n-1].Text += "\n\n" + block.Text
				continue
			}
			out = append(out, TextInput(block.Text))
			continue
		}
		out = append(out, block)
	}
	return out
}

// conversation drops what the CLI has its own of: the skill catalog lists skills
// loaded with a tool the CLI is not given.
func conversation(messages []llm.Message) []llm.Message {
	out := make([]llm.Message, 0, len(messages))
	for _, m := range messages {
		if m.Role == llm.RoleUser && sourceOf(m).Kind == sourceSkillCatalog {
			continue
		}
		out = append(out, m)
	}
	return out
}

// renderDelta is what follows the last message the CLI read: the latest runtime
// context, then the user's messages.
func renderDelta(ctx context.Context, messages []llm.Message, resolve attachmentResolver) []Input {
	messages = conversation(messages)
	var parts []Input
	if text := latestContext(messages); text != "" {
		parts = append(parts, TextInput(text))
	}
	for _, m := range messages {
		if m.Role != llm.RoleUser || isRuntimeContext(m) {
			continue
		}
		parts = append(parts, blocksOfMessage(ctx, m, -1, resolve)...)
	}
	return mergeTextBlocks(parts)
}

// renderReplay is what a new CLI session stands up on: the team instructions when
// the CLI has no other place for them, the latest runtime context, then the recent
// messages, oldest first, at most ReplayMessages or about ReplayBytes of them. The
// latest input and a handoff note always come whole.
func renderReplay(ctx context.Context, messages []llm.Message, instructions string, resolve attachmentResolver) []Input {
	messages = conversation(messages)
	contextText := latestContext(messages)
	var body []llm.Message
	for _, m := range messages {
		if m.Role != llm.RoleSystem && !isRuntimeContext(m) {
			body = append(body, m)
		}
	}
	var picked [][]Input
	used := 0
	full := false
	for i := len(body) - 1; i >= 0; i-- {
		m := body[i]
		whole := i == len(body)-1 || sourceOf(m).Handoff
		text := messageText(m)
		prefix := "User:"
		switch m.Role {
		case llm.RoleAssistant:
			prefix = "You:"
		case llm.RoleTool:
			prefix = "Tool result (" + firstNonEmpty(m.ToolCallID, "call") + "):"
		}
		size := len(prefix) + 1 + len(text)
		if !whole {
			size = len(prefix) + 1 + min(len(text), replayTextCap)
			full = full || len(picked) >= ReplayMessages || used+size > ReplayBytes
			if full {
				continue
			}
		}
		limit := -1
		if !whole {
			limit = replayTextCap
		}
		blocks := blocksOfMessage(ctx, m, limit, resolve)
		var entry []Input
		switch {
		case len(blocks) > 0 && blocks[0].Type == "text":
			entry = append([]Input{TextInput(prefix + " " + blocks[0].Text)}, blocks[1:]...)
		case len(blocks) > 0:
			entry = append([]Input{TextInput(prefix)}, blocks...)
		default:
			entry = []Input{TextInput(prefix + " ")}
		}
		picked = append([][]Input{entry}, picked...)
		used += size
	}
	if len(picked) == 0 {
		if contextText == "" {
			return nil
		}
		return []Input{TextInput(contextText)}
	}
	head := ""
	if instructions != "" {
		head = "The team instructions for this conversation:\n" + instructions + "\n\n"
	}
	if contextText != "" {
		head += contextText + "\n\n"
	}
	out := []Input{TextInput(head + "The conversation so far (oldest first):")}
	for _, entry := range picked {
		out = append(out, entry...)
	}
	return mergeTextBlocks(out)
}

// WithoutMemory removes obsolete host snapshots before rebuilding a request.
// A user's own text is never matched by content.
func WithoutMemory(messages []llm.Message) []llm.Message {
	out := make([]llm.Message, 0, len(messages))
	for _, m := range messages {
		src := sourceOf(m)
		switch src.Kind {
		case "godbot-group-memory", "godbot-memory-update", "godbot-memory-recall", "ds-bot-group-memory", "ds-bot-memory-update", "ds-bot-memory-recall", "godbot-memory-data":
			continue
		case sourceRuntimeContext:
			if src.Name == "godbot-memory" || src.Name == "ds-bot-memory" {
				continue
			}
		}
		out = append(out, m)
	}
	return out
}

// A new policy normally starts at the current request. When the owner answers
// a Bot's response to a receipt, keep just that response, never the receipt or
// the command that caused the delegation. Strict ACP admits only claimed input.
func (t Turn) replayStart(previous Record) string {
	for _, m := range t.claimed {
		if m.Role != llm.RoleUser || m.ID == "" || isRuntimeContext(m) {
			continue
		}
		if t.ACPProfileKey != "" || t.context.SharedKey == "" || previous.ContextKey != t.context.SharedKey {
			return m.ID
		}
		return ownerReplayStart(t.Messages, previous, m)
	}
	return previous.ContextStart
}

func ownerReplayStart(messages []llm.Message, previous Record, input llm.Message) string {
	src := decode[turns.Source](input.Source)
	if src.Kind != turns.KindUser || !src.OwnerInput || previous.ContextStart == "" || previous.Handed == "" {
		return input.ID
	}
	// Match the actual delivered input, not a reply header quoted in chat.
	// Another Bot's request and replies for its nested work can be hidden.
	var last llm.Message
	receipt := false
	for _, m := range replayWindow(messages, previous.ContextStart, nil) {
		if isRuntimeContext(m) {
			continue
		}
		if m.ID == input.ID {
			if receipt && last.ID != "" && last.Role == llm.RoleAssistant && sourceOf(last).Kind == "model" {
				return last.ID
			}
			break
		}
		if m.Role == llm.RoleUser {
			receipt = false
			if m.ID == previous.Handed {
				s := decode[turns.Source](m.Source)
				receipt = s.Kind == turns.KindBot && s.Role == "reply" && s.Work == "" && s.RoomID == "" && s.SenderRoomID == ""
			}
		}
		last = m
	}
	return input.ID
}

// The question is often at the end of a long response. Only visible text
// may cross the boundary, even when rebuilding the session after a restart.
func replyText(m llm.Message) string {
	var parts []string
	for _, block := range m.Content {
		if block.Type == llm.BlockText {
			parts = append(parts, block.Text)
		}
	}
	text := []rune(strings.TrimSpace(strings.Join(parts, "\n")))
	if len(text) > replayTextCap {
		return "…" + string(text[len(text)-replayTextCap+1:])
	}
	return string(text)
}

// Keep current named snapshots plus messages inside this visibility boundary.
// If compaction removed the boundary itself, use only the newly claimed input.
func replayWindow(messages []llm.Message, start string, claimed []llm.Message) []llm.Message {
	if start == "" {
		return messages
	}
	var out []llm.Message
	for i, m := range messages {
		if m.ID == start {
			if m.Role == llm.RoleAssistant {
				if text := replyText(m); text != "" {
					out = append(out, llm.Message{ID: m.ID, Role: m.Role, Content: []llm.Block{llm.Text(text)}})
				}
				return append(out, messages[i+1:]...)
			}
			return append(out, messages[i:]...)
		}
		if isRuntimeContext(m) {
			out = append(out, m)
		}
	}
	return append(out, claimed...)
}
