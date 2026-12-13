package link

import (
	"context"
	"encoding/json"
	"regexp"

	"github.com/renjiegod/godbot/internal/team"
)

const WorkbenchMachineMethod = "workbench.machine"
const WorkbenchMachineCapability = "workbench-machine-v1"

var WorkbenchMachineViewID = regexp.MustCompile(`^[a-zA-Z0-9-]{16,80}$`)

type WorkbenchMachine interface {
	Call(ctx context.Context, method string, payload json.RawMessage, peer Request) (any, error)
	Disconnected(deviceID, tunnelID string)
}

// SetWorkbenchMachine installs the writable host's local control runtime.
func (p *Phone) SetWorkbenchMachine(machine WorkbenchMachine) {
	p.mu.Lock()
	p.workbenchMachine = machine
	p.mu.Unlock()
}

func (p *Phone) machineHost() WorkbenchMachine {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.workbenchMachine
}

func (p *Phone) advertiseWorkbenchMachine(endpoint string, reply team.Reply) team.Reply {
	if endpoint == "hello" && p.machineHost() != nil {
		return team.WithHelloCapability(reply, WorkbenchMachineCapability)
	}
	return reply
}

func (p *Phone) callWorkbenchMachine(ctx context.Context, raw json.RawMessage, peer Request) (any, error) {
	machine := p.machineHost()
	if machine == nil {
		return nil, &CallError{"METHOD_NOT_FOUND", "The target does not support Remote Workbench control"}
	}
	var req struct {
		Method  string          `json:"method"`
		Payload json.RawMessage `json:"payload"`
		ViewID  string          `json:"viewId"`
	}
	if json.Unmarshal(raw, &req) != nil || req.Method == "" ||
		(req.ViewID != "" && !WorkbenchMachineViewID.MatchString(req.ViewID)) {
		return nil, &CallError{"INVALID_PARAMS", "Invalid Remote Workbench control request"}
	}
	peer.SessionView = req.ViewID
	return machine.Call(ctx, req.Method, req.Payload, peer)
}

func (p *Phone) workbenchMachineDisconnected(deviceID, tunnelID string) {
	if machine := p.machineHost(); machine != nil {
		machine.Disconnected(deviceID, tunnelID)
	}
}
