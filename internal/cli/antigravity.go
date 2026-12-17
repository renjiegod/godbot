package cli

import (
	"bytes"
	"context"
	"encoding/json"
	"net/url"
	"path/filepath"
	"strconv"
	"strings"
	"unicode/utf8"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
)

func acpSupported(raw json.RawMessage) bool {
	return string(raw) == "true" || decode[map[string]json.RawMessage](raw) != nil
}

// Older agy queues a second prompt as an independent turn. Unknown and
// pre-release versions therefore keep the ordinary Godbot queue.
func agyAtLeast(version string, major, minor, patch int) bool {
	core, _, _ := strings.Cut(strings.TrimPrefix(strings.TrimSpace(version), "v"), "+")
	parts := strings.Split(core, ".")
	if len(parts) != 3 {
		return false
	}
	var v [3]int
	for i, part := range parts {
		n, err := strconv.ParseUint(part, 10, 31)
		if err != nil {
			return false
		}
		v[i] = int(n)
	}
	return v[0] > major || v[0] == major && (v[1] > minor || v[1] == minor && v[2] >= patch)
}

// Only session/new receives the append. The native session keeps it across
// resume, while subsequent team instruction changes use a normal delta.
func (a *acpProto) creationParams(o OpenOptions, mode string) (map[string]any, bool) {
	servers := a.serversFor(o.MCP, mode)
	params := map[string]any{"cwd": o.Cwd, "mcpServers": servers}
	a.mu.Lock()
	caps := a.caps
	a.mu.Unlock()
	meta := map[string]any{}
	appended := caps.systemAppend && o.Instructions != ""
	if appended {
		meta["systemPrompt"] = map[string]string{"append": o.Instructions}
	}
	if caps.eager && len(servers) > 0 {
		meta["eagerMcpServers"] = []string{acpMCPServer}
	}
	if len(meta) > 0 {
		params["_meta"] = map[string]any{"antigravity": meta}
	}
	return params, appended
}

const nativeFileBudget = 5 << 20

// Resolve only admitted, content-checked attachments. Unsupported files keep
// their existing handle, staged in the guest for sandbox conversations.
func (r *Runner) attachmentResolver(s *Session, strict bool) attachmentResolver {
	var caps acpCaps
	if a, ok := s.native.(*acpSession); ok {
		a.proto.mu.Lock()
		caps = a.proto.caps
		a.proto.mu.Unlock()
	}
	remaining := int64(nativeFileBudget)
	return func(ctx context.Context, b llm.Block) Input {
		if b.Type == llm.BlockFile {
			if ctx.Err() == nil && (caps.audio || caps.embedded) && r.cfg.ReadFile != nil {
				ref := decode[session.FileRef](b.Attachment)
				if ref.Bytes > 0 && ref.Bytes <= remaining && ref.Name != "" && ref.Name == session.FileLeafName(ref.Name) {
					if file, ok := r.acpFile(ref, caps); ok {
						remaining -= ref.Bytes
						return file
					}
				}
			}
			return r.resolveFile(ctx, b.Attachment, s.engine.Launch.guest)
		}
		resolved := r.resolveImage(ctx, b)
		if strict && resolved.Type != "image" {
			return Input{Type: "image"}
		}
		return resolved
	}
}

func (r *Runner) acpFile(ref session.FileRef, caps acpCaps) (Input, bool) {
	ext := strings.ToLower(filepath.Ext(ref.Name))
	media := map[string]string{
		".mp3": "audio/mpeg", ".wav": "audio/wav", ".ogg": "audio/ogg", ".flac": "audio/flac", ".m4a": "audio/mp4",
		".txt": "text/plain", ".md": "text/markdown", ".csv": "text/csv", ".pdf": "application/pdf",
	}[ext]
	audio := strings.HasPrefix(media, "audio/")
	if media == "" || audio && !caps.audio || !audio && !caps.embedded || !strings.HasPrefix(ref.AttachmentID, "sha256:") {
		return Input{}, false
	}
	data, err := r.cfg.ReadFile(ref)
	if err != nil || int64(len(data)) != ref.Bytes {
		return Input{}, false
	}
	if audio {
		return Input{Type: "audio", Data: encodeBase64(data), MediaType: media}, true
	}
	// A private attachment URI, never a host path supplied by the model.
	uri := "godbot://attachment/" + url.PathEscape(ref.AttachmentID) + "/" + url.PathEscape(ref.Name)
	file := Input{Type: "resource", MediaType: media, URI: uri}
	if ext == ".pdf" {
		if !bytes.HasPrefix(data, []byte("%PDF-")) {
			return Input{}, false
		}
		file.Data = encodeBase64(data)
	} else {
		if !utf8.Valid(data) || bytes.IndexByte(data, 0) >= 0 {
			return Input{}, false
		}
		file.Text = string(data)
	}
	return file, true
}

// The first part of a forwarded tool ID is a child conversation UUID. Keep
// that relationship on the receipt and retain the original ID for approvals.
// No forwarded identifier is a grant to open a native session from disk.
func (s *acpSession) antigravityChild(p acpUpdate) ([]rawEvent, bool) {
	switch decode[string](p.Update["sessionUpdate"]) {
	case "tool_call", "tool_call_update", "tool_call_content_chunk":
	default:
		return nil, false
	}
	id := decode[string](p.Update["toolCallId"])
	child, tool, ok := strings.Cut(id, ":")
	if !ok || strings.TrimSpace(tool) == "" || !nativeUUID.MatchString(child) || strings.EqualFold(child, s.sessionID) {
		return nil, false
	}
	if !s.isRunning || s.loading || len(tool) > 512 {
		return nil, true
	}
	p.Update["toolCallId"], _ = json.Marshal(tool)
	events := s.childEvents(p, child, s.sessionID, "", "")
	if call := s.calls["child/"+child+"/"+tool]; call != nil {
		s.calls[id] = call
	}
	return events, true
}

func (s *acpSession) antigravityAgent(call map[string]json.RawMessage) *ToolAgent {
	if s.proto.engine.Def.Route() != antigravityRoute || !s.isRunning {
		return nil
	}
	meta := decode[map[string]json.RawMessage](call["_meta"])
	if decode[bool](meta["is_mcp_tool_call"]) || decode[bool](meta["isMcpToolCall"]) || ownToolCall(call) {
		return nil
	}
	name := firstNonEmpty(decode[string](call["name"]), decode[string](call["toolName"]), decode[string](call["title"]))
	name = strings.TrimSuffix(strings.TrimPrefix(strings.TrimPrefix(name, "Running "), "Run "), "?")
	in, out := acpInput(call), decode[map[string]json.RawMessage](call["rawOutput"])
	act := strings.ToLower(decode[string](in["action"]))
	action := ""
	switch name {
	case "swarm", "manage_subagents":
		switch act {
		case "add", "start":
			action = "spawnAgent"
		case "stop", "kill", "remove", "close":
			action = "closeAgent"
		case "interrupt", "park", "pause":
			action = "interruptAgent"
		case "resume", "wake":
			action = "resumeAgent"
		case "list":
			action = "listAgents"
		}
	case "invoke_subagent", "start_subagent":
		action = "spawnAgent"
	case "post_message", "send_message":
		action = "sendMessage"
	case "swarm_wait":
		action = "wait"
	case "read_board":
		action = "listAgents"
	}
	if action == "" {
		return nil
	}
	id := firstNonEmpty(decode[string](out["conversation_id"]), decode[string](in["conversation_id"]), decode[string](in["target_conversation_id"]))
	if !nativeUUID.MatchString(id) || strings.EqualFold(id, s.sessionID) {
		return nil
	}
	if s.children == nil {
		s.children = map[string]*acpChild{}
	}
	c := s.children[id]
	if c == nil {
		if len(s.children) >= 128 {
			return nil
		}
		c = &acpChild{id: id, parent: s.sessionID, status: "running"}
		s.children[id] = c
	}
	c.title = firstNonEmpty(clipText(decode[string](out["name"]), 160), clipText(decode[string](in["name"]), 160), c.title, "Antigravity")
	if acpToolStatus(call, acpExitCode(call)) == "completed" {
		switch action {
		case "closeAgent":
			c.status = "shutdown"
		case "interruptAgent":
			c.status = "interrupted"
		case "resumeAgent", "spawnAgent":
			c.status = "running"
		}
	}
	a := c.snapshot()
	a.Action = action
	a.Model = clipText(firstNonEmpty(decode[string](out["model"]), decode[string](in["model"])), 120)
	a.Prompt = clipText(firstNonEmpty(decode[string](in["prompt"]), decode[string](in["message"])), 4096)
	return a
}
