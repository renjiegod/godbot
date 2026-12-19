package host

import (
	"context"
	"encoding/json"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

// Keep only the surface in queued input. A browser viewing this mobile
// workbench also passes the team gateway as PhoneOwner, without a device.
func (r *Runtime) workbenchInput(ctx context.Context, caller team.Caller) string {
	switch {
	case caller == team.PhoneOwner && !team.WorkbenchSession(ctx) && team.PhoneDevice(ctx) != "" && team.PhoneDevice(ctx) == r.cfg.mobileDevice:
		return "phone"
	case caller.IsOwner() && (caller == team.BrowserOwner || team.WorkbenchSession(ctx)) && team.PhoneDevice(ctx) == "":
		return "web"
	}
	return "unknown"
}

// Use the input just admitted, never a past user message from native replay.
func workbenchSource(claimed []llm.Message) string {
	surface := ""
	for _, m := range claimed {
		var s turns.Source
		if json.Unmarshal(m.Source, &s) != nil {
			return "unknown"
		}
		if s.Kind == turns.KindRuntimeContext {
			continue
		}
		var p struct {
			Surface string `json:"workbenchInput"`
		}
		if s.Kind != turns.KindUser || !s.OwnerInput || json.Unmarshal(s.Principal, &p) != nil ||
			(p.Surface != "phone" && p.Surface != "web") || (surface != "" && surface != p.Surface) {
			return "unknown"
		}
		surface = p.Surface
	}
	if surface == "" {
		return "unknown"
	}
	return surface
}

func (r *Runtime) canQueryPhone(sid string, claimed []llm.Message) bool {
	// MCP selection precedes AppendInput, so CurrentOrigin can still be
	// the previous turn. The tool checks the live origin again on use.
	return r.cfg.mobileDevice != "" && workbenchSource(claimed) != "unknown" && r.phoneBinding(sid).device == r.cfg.mobileDevice
}

func directPhoneOrigin(o turns.Origin) bool {
	return o.Kind == "person" && !o.Unattended && !o.RemoteBot && o.DelegatedBy == ""
}

func (r *Runtime) mobileOnline() (online bool) {
	r.mobileLinks.Range(func(_, value any) bool {
		select {
		case <-value.(<-chan struct{}):
			return true
		default:
			online = true
			return false
		}
	})
	return
}

func (b phoneBinding) offers(op phoneOperation) bool {
	return op.action == "status" || (b.grant != nil && b.turn > 0 && !b.paused &&
		(!op.write || b.mode == "control") && (op.action != "screenshot" || b.visual))
}

// This is a capability view for the caller. The configured ceiling is not
// a grant, and an active grant belonging to another turn is never reported
// as usable. Do not serialize the binding or any app or device identifiers.
func (r *Runtime) phoneStatus(b phoneBinding, turn int64) object {
	active := r.cfg.mobileDevice == "" && b.grant != nil && !b.paused && turn > 0 && b.turn == turn
	connected := b.online
	if r.cfg.mobileDevice != "" {
		connected = r.mobileOnline()
	}
	status := object{"active": active, "granted": b.grant != nil, "online": connected, "registered": b.online, "paused": b.paused,
		"mode": "off", "visual": false, "tools": []string{"phone_status"}}
	switch {
	case active:
		names := []string{}
		for _, op := range phoneOperations {
			if b.offers(op) {
				names = append(names, "phone_"+op.action)
			}
		}
		status["mode"], status["visual"], status["tools"] = b.mode, b.visual, names
		status["expiresAt"] = b.grant.expires.UnixMilli()
		status["next"] = "Use only the allowed apps for the current request. Hand sensitive steps back to the user."
	case !connected:
		status["next"] = "Reconnect this Android phone to its workbench and confirm on the phone."
	case b.paused:
		status["next"] = "The user paused control. Wait for the user to resume and send a new request on the phone."
	case b.grant != nil:
		status["next"] = "This request cannot use the grant. Ask the user to send a phone command from this chat on Android."
	default:
		status["next"] = "Confirm in the Android chat or use Chat tools > Phone control. Check accessibility, select the app, allow once and unlock. Send a new request from that phone after a manual grant."
	}
	return status
}

// Dispatch data is ephemeral and separate from the memory/instruction hashes.
func (r *Runtime) workbenchContext(sid string, claimed []llm.Message, teamTools bool) string {
	if r.cfg.mobileDevice == "" {
		return ""
	}
	source := workbenchSource(claimed)
	data := object{"workbench": "android", "executionHost": platformFact(), "input": source, "appTarget": "associated Android phone",
		"online": r.mobileOnline(), "tools": []string{}, "active": false, "mode": "off"}
	if source == "phone" {
		for _, m := range claimed {
			var src turns.Source
			var fields object
			if json.Unmarshal(m.Source, &src) == nil && src.Kind == turns.KindUser && json.Unmarshal(src.Principal, &fields) == nil && fields["phoneTarget"] == "computer" {
				data["appTarget"] = "execution computer (explicitly selected by the user for this request)"
				break
			}
		}
	}
	if b := r.phoneBinding(sid); b.device == r.cfg.mobileDevice && source != "unknown" && directPhoneOrigin(r.engine.CurrentOrigin(sid)) {
		if teamTools {
			for k, v := range r.phoneStatus(b, b.turn) {
				data[k] = v
			}
		} else {
			data["next"] = "This Agent did not accept Godbot MCP. Phone tools are unavailable. Never substitute computer tools."
		}
	}
	return "<godbot_workbench>\n" + string(mustJSON(data)) + "\n</godbot_workbench>"
}
