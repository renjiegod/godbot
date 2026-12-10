package link

import (
	"context"
	"encoding/json"

	"github.com/renjiegod/godbot/internal/team"
)

const (
	WorkbenchBotsMethod     = "workbench.bots"
	WorkbenchBotsCapability = "workbench-bots-v1"
)

// WorkbenchBots handles only the messaging operations granted to a workbench.
type WorkbenchBots func(context.Context, Request, string, json.RawMessage) (any, error)

type WorkbenchBotRequest struct {
	Action  string          `json:"action"`
	Payload json.RawMessage `json:"payload"`
}

func (r WorkbenchBotRequest) Valid() bool {
	switch r.Action {
	case "directory", "deliver", "status", "deliver-files", "status-files":
		return true
	}
	return false
}

// BotSenderID identifies the authenticated peer, independent of its current
// tunnel. Both account workbench credentials identify the same login device.
func (r Request) BotSenderID() string {
	if r.AccountDeviceID != "" {
		return "account:" + r.accountRealm + ":" + r.AccountDeviceID
	}
	return "pair:" + r.DeviceID
}

func (p *Phone) SetWorkbenchBots(handler WorkbenchBots) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.workbenchBots = handler
}

func (p *Phone) botHandler() WorkbenchBots {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.workbenchBots
}

func (p *Phone) advertiseWorkbenchBots(endpoint string, reply team.Reply) team.Reply {
	if endpoint == "hello" && p.botHandler() != nil {
		return team.WithHelloCapability(reply, WorkbenchBotsCapability)
	}
	return reply
}

func (p *Phone) callWorkbenchBots(ctx context.Context, params json.RawMessage, peer Request) (any, error) {
	handler := p.botHandler()
	if handler == nil {
		return nil, &CallError{"METHOD_NOT_FOUND", "This workbench does not support cross-machine bot messages."}
	}
	var req WorkbenchBotRequest
	if json.Unmarshal(params, &req) != nil || !req.Valid() {
		return nil, &CallError{"INVALID_PARAMS", "Unknown cross-machine bot operation."}
	}
	return handler(ctx, peer, req.Action, req.Payload)
}
