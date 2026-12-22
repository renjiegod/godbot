package workbench

import (
	"context"
	"encoding/json"
	"slices"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
)

// DebugSession revalidates the saved enrollment on both the lookup and the
// detail read. A reply can name only a session matching the owner's exact ID.
func (c *Controller) DebugSession(ctx context.Context, machine BotMachine, q team.DebugQuery) (team.DebugSearch, error) {
	var empty team.DebugSearch
	if !deviceID.MatchString(machine.ID) || machine.Grant == "" || !q.Valid() {
		return empty, doctor.ErrInvalid
	}
	raw, err := c.background(ctx, machine, func(ctx context.Context, conn connection) (json.RawMessage, error) {
		if !slices.Contains(conn.hello.Capabilities, team.DebugCapability) {
			return nil, &link.CallError{Code: "METHOD_NOT_FOUND", Message: "Update Godbot on the remote computer."}
		}
		return conn.client.Call(ctx, link.WorkbenchSessionDebug, q)
	})
	if err != nil {
		return empty, err
	}
	var page team.DebugSearch
	if len(raw) > 192<<10 || json.Unmarshal(raw, &page) != nil || page.Matches == nil || len(page.Matches) > 32 {
		return empty, doctor.ErrInvalid
	}
	for i := range page.Matches {
		m := &page.Matches[i]
		if team.DebugDigest(m.SessionID) != q.Digest || m.Workspace == "" || q.Workspace != "" && q.Workspace != m.Workspace ||
			len(m.Items) > q.Limit || len(m.Errors) > min(q.Limit, 8) ||
			!(team.DebugQuery{Digest: q.Digest, Workspace: m.Workspace, Limit: q.Limit, Before: m.Before}).Valid() {
			return empty, doctor.ErrInvalid
		}
		// Do not trust a peer to have applied this build's redaction rules.
		m.Sanitize()
	}
	return page, nil
}
