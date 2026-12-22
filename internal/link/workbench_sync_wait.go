package link

import (
	"context"
	"encoding/json"
	"time"

	"github.com/renjiegod/godbot/internal/httpapi"
	"github.com/renjiegod/godbot/internal/team"
)

const (
	workbenchWaitLimit = 10 * time.Second
	workbenchWaitBatch = 75 * time.Millisecond
	// Canceling a browser RPC does not cancel the corresponding target RPC.
	// Reserve the other tunnel call slots for sends, receipts, and ordinary reads.
	maxWorkbenchWaitsPerTunnel = 4
)

type workbenchReadWatch struct {
	endpoint  string
	sessionID string
	roomID    string
}

func workbenchWatchFor(req team.Request) (workbenchReadWatch, bool) {
	switch req.Endpoint {
	case "state", "chat", "room-chat":
	default:
		return workbenchReadWatch{}, false
	}
	var body struct {
		Sync struct {
			Token string `json:"token"`
			Wait  bool   `json:"wait"`
		} `json:"sync"`
		Cursor     json.RawMessage `json:"cursor"`
		Timeline   bool            `json:"timeline"`
		PartID     string          `json:"partId"`
		ThreadHead string          `json:"threadHead"`
		RoomID     string          `json:"roomId"`
	}
	if json.Unmarshal(req.Payload, &body) != nil || !body.Sync.Wait || len(body.Sync.Token) == 0 || len(body.Sync.Token) > 128 {
		return workbenchReadWatch{}, false
	}
	watch := workbenchReadWatch{endpoint: req.Endpoint}
	if req.Endpoint == "state" {
		return watch, true
	}
	if !body.Timeline || (len(body.Cursor) != 0 && string(body.Cursor) != "null") {
		return workbenchReadWatch{}, false
	}
	watch.sessionID = body.ThreadHead
	if watch.sessionID == "" {
		watch.sessionID = body.PartID
	}
	watch.roomID = body.RoomID
	return watch, watch.sessionID != "" || (req.Endpoint == "room-chat" && watch.roomID != "")
}

func (w workbenchReadWatch) interested(event httpapi.Event) bool {
	// Delegated tool activity can change a projected chat without adding a
	// timeline event. The resulting read still checks its visible snapshot.
	if event.Name == "revision" || event.Name == "live" {
		return true
	}
	if w.endpoint == "state" {
		switch event.Name {
		case "message", "room":
			return true
		default:
			return false
		}
	}
	switch event.Name {
	case "message", "stream", "chat-timeline", "room":
	default:
		return false
	}
	var target struct {
		SessionID string `json:"sessionId"`
		RoomID    string `json:"roomId"`
	}
	if json.Unmarshal(event.Data, &target) != nil {
		return false
	}
	return (w.sessionID != "" && target.SessionID == w.sessionID) ||
		(w.endpoint == "room-chat" && w.roomID != "" && target.RoomID == w.roomID)
}

func (p *Phone) callWorkbench(ctx context.Context, req team.Request, peer Request) team.Reply {
	p.mu.Lock()
	host := p.team
	p.mu.Unlock()
	read := func() team.Reply {
		requestCtx := ctx
		if (req.Endpoint == "state" || req.Endpoint == "workbench-bot-details") && p.canManageBots(peer) {
			requestCtx = team.WithWorkbenchBotManagement(ctx)
		}
		return team.ServeWorkbench(requestCtx, host.Call, req)
	}
	watch, ok := workbenchWatchFor(req)
	if !ok || ctx.Err() != nil {
		return read()
	}
	feed, release := p.acquireWorkbenchFeed(peer.TunnelID)
	if feed == nil {
		return read()
	}
	defer release()
	return waitForWorkbenchRead(ctx, feed, watch, read)
}

func (p *Phone) acquireWorkbenchFeed(tunnelID string) (Feed, func()) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.feed == nil || p.workbenchWaits[tunnelID] >= maxWorkbenchWaitsPerTunnel {
		return nil, nil
	}
	if p.workbenchWaits == nil {
		p.workbenchWaits = make(map[string]int)
	}
	p.workbenchWaits[tunnelID]++
	return p.feed, func() {
		p.mu.Lock()
		defer p.mu.Unlock()
		if p.workbenchWaits[tunnelID] == 1 {
			delete(p.workbenchWaits, tunnelID)
		} else {
			p.workbenchWaits[tunnelID]--
		}
	}
}

// The feed is an invalidation hint. Each retry still passes through the scoped
// projection; neither the event payload nor its arrival is sent to the peer.
func waitForWorkbenchRead(ctx context.Context, feed Feed, watch workbenchReadWatch, read func() team.Reply) team.Reply {
	events, dropped, unsubscribe := feed.Subscribe()
	defer unsubscribe()
	reply := read()
	if !team.WorkbenchReadUnchanged(reply) {
		return reply
	}

	deadline := time.NewTimer(workbenchWaitLimit)
	defer deadline.Stop()
	batch := time.NewTimer(workbenchWaitBatch)
	batch.Stop()
	defer batch.Stop()
	var ready <-chan time.Time
	for {
		select {
		case <-ctx.Done():
			return reply
		case <-deadline.C:
			// Some changes have no feed event. Check them at the end of the wait.
			return team.WorkbenchWaited(read())
		case <-dropped:
			// Re-read the snapshot if the event reader fell behind.
			return read()
		case event, open := <-events:
			if !open {
				return read()
			}
			if ready == nil && watch.interested(event) {
				batch.Reset(workbenchWaitBatch)
				ready = batch.C
			}
		case <-ready:
			ready = nil
			reply = read()
			if !team.WorkbenchReadUnchanged(reply) {
				return reply
			}
		}
	}
}
