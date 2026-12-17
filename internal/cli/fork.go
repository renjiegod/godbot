package cli

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"time"
)

// ClaudeFork is materialized when the first prompt starts. The target UUID
// and assistant boundary are both pinned before a user can change branches.
type ClaudeFork struct {
	From string `json:"from"`
	At   string `json:"at"`
}

type ForkResult struct {
	NativeID string
	Claude   *ClaudeFork
}

var ErrForkUnavailable = errors.New("no confirmed native fork is available for this session")

// ForkHistory runs only on an explicit owner request. Never resume a source
// as a side effect of a fork, never copy a team MCP endpoint. The new
// session negotiates its own permissions and tools on its first real turn.
func (e *Engine) ForkHistory(ctx context.Context, id, cwd string) (ForkResult, error) {
	if e.Launch.guest != nil || !filepath.IsAbs(cwd) {
		return ForkResult{}, ErrForkUnavailable
	}
	if stat, err := os.Stat(cwd); err != nil || !stat.IsDir() {
		return ForkResult{}, ErrForkUnavailable
	}
	switch e.Def.Route() {
	case "local-claude-code":
		if !nativeUUID.MatchString(id) {
			return ForkResult{}, ErrForkUnavailable
		}
		turns, err := e.ReadHistory(ctx, id, cwd)
		if err != nil {
			return ForkResult{}, err
		}
		if len(turns) == 0 || !nativeUUID.MatchString(turns[len(turns)-1].boundary) {
			return ForkResult{}, ErrForkUnavailable
		}
		return ForkResult{NativeID: newID(), Claude: &ClaudeFork{From: id, At: turns[len(turns)-1].boundary}}, nil
	case "local-codex-cli":
		if !nativeUUID.MatchString(id) {
			return ForkResult{}, ErrForkUnavailable
		}
		p, err := e.proto.(*codexProto).ensure(ctx)
		if err != nil {
			return ForkResult{}, err
		}
		// thread/read establishes both ownership and the absence of live work.
		history, err := readCodexTurns(ctx, p, id, cwd)
		if err != nil {
			return ForkResult{}, err
		}
		if len(history) == 0 || history[len(history)-1].Status == "inProgress" {
			return ForkResult{}, ErrForkUnavailable
		}
		reply, err := p.request(ctx, "thread/fork", map[string]any{"threadId": id, "cwd": cwd, "sandbox": "read-only", "approvalPolicy": "on-request", "ephemeral": false}, 20*time.Second)
		if err != nil {
			return ForkResult{}, err
		}
		result := decode[struct {
			Thread struct {
				ID, Cwd   string
				Ephemeral bool
			}
		}](reply).Thread
		if !nativeUUID.MatchString(result.ID) || result.ID == id || result.Ephemeral || !sameNativeWorkspace(result.Cwd, cwd) {
			return ForkResult{}, ErrForkUnavailable
		}
		return ForkResult{NativeID: result.ID}, nil
	case antigravityRoute, OpenCodeRoute:
		valid := nativeUUID
		if e.Def.Route() == OpenCodeRoute {
			valid = openCodeSessionID
		}
		if !valid.MatchString(id) {
			return ForkResult{}, ErrForkUnavailable
		}
		a := newACPProto(e, cwd)
		defer a.close(context.Background(), true)
		p, err := a.ensure(ctx)
		if err != nil {
			return ForkResult{}, err
		}
		a.mu.Lock()
		caps := a.caps
		a.mu.Unlock()
		if caps.version != 1 || !caps.fork || !caps.list || (!caps.load && !caps.resume) || !acpWorkspaceContains(ctx, p, cwd, id) {
			return ForkResult{}, ErrForkUnavailable
		}
		raw, err := p.request(ctx, "session/fork", map[string]any{"cwd": cwd, "sessionId": id, "mcpServers": []any{}}, 20*time.Second)
		if err != nil {
			return ForkResult{}, err
		}
		child := decode[acpSessionInfo](raw).SessionID
		if !valid.MatchString(child) || child == id || !acpWorkspaceContains(ctx, p, cwd, child) {
			return ForkResult{}, ErrForkUnavailable
		}
		if caps.close {
			_, _ = p.request(ctx, "session/close", map[string]any{"sessionId": child}, time.Second)
		}
		return ForkResult{NativeID: child}, nil
	}
	return ForkResult{}, ErrForkUnavailable
}

func acpWorkspaceContains(ctx context.Context, p *peer, cwd, id string) bool {
	params := map[string]any{"cwd": cwd}
	for range 16 {
		raw, err := p.request(ctx, "session/list", params, 5*time.Second)
		if err != nil {
			return false
		}
		var page struct {
			Sessions   []struct{ SessionID, Cwd string }
			NextCursor string
		}
		if json.Unmarshal(raw, &page) != nil {
			return false
		}
		for _, s := range page.Sessions {
			if s.SessionID == id {
				return sameNativeWorkspace(cwd, s.Cwd)
			}
		}
		if page.NextCursor == "" || params["cursor"] == page.NextCursor {
			return false
		}
		params["cursor"] = page.NextCursor
	}
	return false
}
