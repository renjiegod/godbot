package host

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/computer"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

const nativeDesktopToolName = agent.DesktopWindowToolName

type nativeControlScope struct {
	permit    nativeWindowPermit
	sessionID string
	route     string
	turn      int64
	gateway   *agent.Gateway
}

type nativeControlTurn struct {
	scope        nativeControlScope
	window       string
	windowCallID string
	activeCallID string
}

func isNativeDesktopTool(name string) bool {
	return name == nativeWindowToolName || name == nativeDesktopToolName
}

func (r *Runtime) nativeDesktopTools(step *turns.Step, externalRoute string) []agent.Tool {
	permit := r.nativeWindowPermit(step.SessionID)
	if permit.botID == "" || r.nativeWindowObserver() == nil {
		return nil
	}
	scope := nativeControlScope{permit: permit, sessionID: step.SessionID, turn: step.Turn,
		route: externalRoute, gateway: r.models.snapshot()}
	if !r.admitNativeControl(scope, step.Messages) {
		return nil
	}

	schema := llm.ToolSchema{
		Name:        nativeDesktopToolName,
		Description: "Ask the owner to share a frame of one local Mac window. The owner picks the window in the local Godbot app.",
		Parameters:  json.RawMessage(`{"type":"object","properties":{},"additionalProperties":false}`),
	}
	if permit.level == "background" || permit.level == "foreground" {
		actions := []string{"pressElement", "setElementText"}
		schema.Description += " Call with no arguments to observe first. For input, use the latest image and request one action on that exact window. The owner locally approves each action. x and y are normalized to the attached image. pressElement activates an accessible control at that point, and setElementText sets the value of a plain text control."
		if permit.level == "foreground" {
			actions = append(actions, "click", "doubleClick", "rightClick", "scroll", "pressKey", "typeText", "drag")
			schema.Description += " For drag use x, y, toX and toY within the same window. Use KeyboardEvent.code for an unmodified key."
		}
		kinds, _ := json.Marshal(actions)
		schema.Parameters = json.RawMessage(fmt.Sprintf(`{
			"type":"object","additionalProperties":false,"properties":{"action":{"type":"object","required":["kind"],"additionalProperties":false,
				"properties":{"kind":{"enum":%s},
				"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1},
				"toX":{"type":"number","minimum":0,"maximum":1},"toY":{"type":"number","minimum":0,"maximum":1},
				"deltaX":{"type":"integer","minimum":-1000,"maximum":1000},"deltaY":{"type":"integer","minimum":-1000,"maximum":1000},
				"key":{"type":"string"},"text":{"type":"string","minLength":1,"maxLength":256}}}}}`, kinds))
	}
	return []agent.Tool{agent.ToolFunc{Schema: schema, Run: func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
		if call.SessionID != scope.sessionID || call.Turn != scope.turn || call.Step != step.Number || call.CallID == "" {
			return agent.ToolResult{}, refused("Desktop control requires the original Bot turn.")
		}
		return r.runNativeDesktop(ctx, call, scope)
	}}}
}

func (r *Runtime) admitNativeControl(scope nativeControlScope, messages []turns.Message) bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.nativeWindowPermitLocked(r.st, scope.sessionID) != scope.permit {
		return false
	}
	botID := scope.permit.botID
	current := r.windowPolicy.control[botID]
	if len(messages) > 0 && !nativeWindowOwnerInput(messages) {
		delete(r.windowPolicy.control, botID)
		return false
	}
	if current.scope == scope {
		return true
	}
	if !nativeWindowOwnerInput(messages) {
		return false
	}
	if r.windowPolicy.control == nil {
		r.windowPolicy.control = make(map[string]nativeControlTurn)
	}
	r.windowPolicy.control[botID] = nativeControlTurn{scope: scope}
	return true
}

func (r *Runtime) runNativeDesktop(parent context.Context, call agent.ToolCall, scope nativeControlScope) (agent.ToolResult, error) {
	var args *struct {
		Action *computer.BotWindowAction `json:"action"`
	}
	decode := json.NewDecoder(bytes.NewReader(call.Arguments))
	decode.DisallowUnknownFields()
	if err := decode.Decode(&args); err != nil || args == nil || decode.Decode(new(any)) != io.EOF {
		return agent.ToolResult{}, invalid("Choose observation or provide one valid local window action.")
	}
	if args.Action != nil {
		if scope.permit.level != "foreground" && (scope.permit.level != "background" || !args.Action.Background()) {
			return agent.ToolResult{}, refused("This action exceeds the Bot's computer use level.")
		}
		if err := args.Action.Validate(); err != nil {
			return agent.ToolResult{}, invalid(err.Error())
		}
	}
	botID := scope.permit.botID
	policyAction := tools.Action{SessionID: call.SessionID, BotID: botID, Name: call.Name, ReadOnly: args.Action == nil,
		Origin: r.engine.CurrentOrigin(call.SessionID)}
	// Each action can return a frame, so existing rules for window observation
	// also apply to the combined tool.
	legacyObservation := policyAction
	legacyObservation.Name, legacyObservation.ReadOnly = nativeWindowToolName, true
	allowed := func() bool {
		if parent.Err() != nil || r.models.snapshot() != scope.gateway {
			return false
		}
		turn, running := r.engine.Turn(call.SessionID)
		if !running || turn.Turn != scope.turn {
			return false
		}
		r.mu.Lock()
		validScope := r.nativeWindowPermitLocked(r.st, call.SessionID) == scope.permit && r.windowPolicy.control[botID].scope == scope
		r.mu.Unlock()
		if !validScope {
			return false
		}
		rules := r.executionPolicies()
		return tools.Decide(rules, policyAction).Decision != "deny" &&
			tools.Decide(rules, legacyObservation).Decision != "deny"
	}
	if !allowed() {
		return agent.ToolResult{}, refused("Local window control is unavailable for this turn.")
	}
	r.mu.Lock()
	control := r.windowPolicy.control[botID]
	if control.scope != scope || control.activeCallID != "" || r.nativeWindowPermitLocked(r.st, call.SessionID) != scope.permit {
		r.mu.Unlock()
		return agent.ToolResult{}, refused("A local window request is already active or was cancelled.")
	}
	if args.Action != nil && control.window == "" {
		r.mu.Unlock()
		return agent.ToolResult{}, refused("Observe the window before requesting input.")
	}
	control.activeCallID = call.CallID
	r.windowPolicy.control[botID] = control
	r.mu.Unlock()
	defer func() {
		r.mu.Lock()
		current := r.windowPolicy.control[botID]
		if current.scope == scope && current.activeCallID == call.CallID {
			current.activeCallID = ""
			r.windowPolicy.control[botID] = current
		}
		r.mu.Unlock()
	}()

	native := computer.BotWindowObservationRequest{
		BotID: botID, SessionID: call.SessionID, CallID: call.CallID, Turn: call.Turn, Step: call.Step, Action: args.Action,
	}
	reason := "允许此 Bot 请求查看一个本机窗口。请在 Mac 上选择窗口并批准。"
	if args.Action != nil {
		native.Window = control.window
		reason = "允许此 Bot 在刚才选定的本机窗口请求一次操作。请在 Mac 上核对窗口和操作后批准。"
	}
	if scope.route != "" {
		reason += " 窗口图像会交给这个 Bot 使用的本地 Agent，可能记录在该 Agent 自己的会话历史中。"
	}
	prepare := func() bool {
		r.mu.Lock()
		defer r.mu.Unlock()
		current := r.windowPolicy.control[botID]
		if current.scope != scope || current.activeCallID != call.CallID || r.nativeWindowPermitLocked(r.st, call.SessionID) != scope.permit {
			return false
		}
		// A native call can have acted even when its reply is lost. Require a
		// fresh frame before another input if this call does not return one.
		current.window, current.windowCallID = "", ""
		r.windowPolicy.control[botID] = current
		return true
	}
	frame, err := r.approveNativeWindow(parent, call, reason, allowed, prepare, native)
	if err != nil {
		return agent.ToolResult{}, err
	}
	defer clear(frame.PNG)
	if len(frame.PNG) > agent.MaxDesktopImageBytes || frame.Window == "" {
		return agent.ToolResult{}, refused("No usable updated window frame was returned. Observe again before trying input.")
	}
	image, err := nativeWindowImage(frame)
	if err != nil {
		return agent.ToolResult{}, err
	}
	r.mu.Lock()
	current := r.windowPolicy.control[botID]
	if current.scope != scope || current.activeCallID != call.CallID {
		r.mu.Unlock()
		clear(image.Data)
		return agent.ToolResult{}, refused("Local window control was cancelled.")
	}
	current.window, current.windowCallID = frame.Window, call.CallID
	r.windowPolicy.control[botID] = current
	r.mu.Unlock()

	imageAllowed := func() bool {
		if !allowed() {
			return false
		}
		r.mu.Lock()
		defer r.mu.Unlock()
		current := r.windowPolicy.control[botID]
		return current.scope == scope && current.windowCallID == call.CallID
	}
	message := "The approved local window frame follows. Use its coordinates for this window only."
	if args.Action != nil {
		message = "The approved input was sent. Use the updated local window frame to verify its effect."
	}
	return agent.ToolResult{Content: []llm.Block{llm.Text(message)},
		DesktopImage: &agent.ToolImage{Image: image, Allowed: imageAllowed}}, nil
}
