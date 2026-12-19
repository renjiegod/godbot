package host

import (
	"context"
	"slices"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestPhoneIdentityAndTrustedInput(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	r := f.r
	if p, ok := (prompts{r}).Persona(f.sid); !ok || strings.Contains(agent.BotPrompt(p), "<mobile_workbench>") || r.workbenchContext(f.sid, nil, true) != "" {
		t.Fatal("ordinary desktop Bot acquired a phone identity")
	}
	r.cfg.mobileDevice = f.peer.DeviceID
	p, ok := (prompts{r}).Persona(f.sid)
	if !ok || !p.MobileWorkbench || !strings.Contains(agent.BotPrompt(p), "Android phone workbench") || !strings.Contains(r.local.instructions(f.sid), "ADB") {
		t.Fatal("mobile team identity missing for model or local CLI")
	}
	phone := team.WithPhoneDevice(f.ctx, f.peer.DeviceID)
	if r.workbenchInput(phone, team.PhoneOwner) != "phone" || r.workbenchInput(f.ctx, team.BrowserOwner) != "web" ||
		r.workbenchInput(team.WithPhoneDevice(f.ctx, "another"), team.PhoneOwner) != "unknown" || r.workbenchInput(f.ctx, team.RemotePeer) != "unknown" {
		t.Fatal("trusted source inference crossed a caller boundary")
	}
	user := turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"workbenchInput": "phone"})}
	message := func(s turns.Source) llm.Message { return llm.Message{Role: llm.RoleUser, Source: mustJSON(s)} }
	claimed := []llm.Message{message(turns.Source{Kind: turns.KindRuntimeContext}), message(user)}
	if !r.canQueryPhone(f.sid, claimed) || workbenchSource(claimed) != "phone" {
		t.Fatal("could not discover status in an ungranted mobile turn")
	}
	for _, s := range []turns.Source{
		{Kind: turns.KindUser, Principal: user.Principal},
		{Kind: turns.KindBot, OwnerInput: true, Principal: user.Principal},
		{Kind: turns.KindSchedule, OwnerInput: true, Principal: user.Principal},
		{Kind: turns.KindUser, OwnerInput: true},
		{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"workbenchInput": "web"})},
	} {
		if r.canQueryPhone(f.sid, append(claimed, message(s))) {
			t.Fatal("mixed or untrusted source received mobile tools")
		}
	}
	grant := f.start(t, "control")
	if r.phoneInputScope(phone, team.PhoneOwner, f.sid) != "" || r.phoneInputScope(team.WithPhoneTunnel(phone, "replacement"), team.PhoneOwner, f.sid) != "" {
		t.Fatal("another tunnel borrowed the grant")
	}
	scope := r.phoneInputScope(team.WithPhoneTunnel(phone, f.peer.TunnelID), team.PhoneOwner, f.sid)
	if scope == "" {
		t.Fatal("missing scope on correct tunnel")
	}
	user.Principal = mustJSON(object{"phoneScope": scope, "workbenchInput": "phone"})
	r.phoneControl.admit(f.sid, 4, []llm.Message{message(user)})
	if tools := r.phoneTools(f.sid); len(tools) != 1 || tools[0].Definition().Name != "phone_status" {
		t.Fatal("mobile CLI inherited a phone action")
	}
	status := r.phoneStatus(r.phoneBinding(f.sid), 4)
	if !yes(status["granted"]) || yes(status["active"]) || status["mode"] != "off" || !slices.Equal(strs(status["tools"]), []string{"phone_status"}) {
		t.Fatal("the native Agent can only query status", status)
	}
	raw := string(mustJSON(status))
	for _, private := range []string{grant, scope, f.peer.DeviceID, f.peer.TunnelID, "test.notes", f.bot} {
		if strings.Contains(raw, private) {
			t.Fatal("status leaked private phone fields")
		}
	}
	f.rpc(t, "control.pause", object{"grantId": grant})
	if !yes(r.phoneStatus(r.phoneBinding(f.sid), 4)["paused"]) {
		t.Fatal("the user's pause was hidden")
	}
}

func TestPhoneConnectionIndependentOfRegistration(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	r := phoneBotHost(t, t.TempDir())
	var child *Runtime
	connect := func(tunnel string) context.CancelFunc {
		ctx, cancel := context.WithCancel(team.WithPhoneDevice(t.Context(), "test-device"))
		peer := link.Request{DeviceID: "test-device", TunnelID: tunnel}
		_, err := r.serveMobile(ctx, peer, func(s link.Team, _ link.PhoneControl) (any, error) {
			child = s.(*mobileTeam).runtime
			return nil, nil
		})
		if err != nil {
			cancel()
			t.Fatal(err)
		}
		return cancel
	}
	first := connect("first")
	second := connect("second")
	defer second()
	first()
	if !child.mobileOnline() {
		t.Fatal("one tunnel closing hid a live phone")
	}
	status := child.phoneStatus(phoneBinding{}, 1)
	if !yes(status["online"]) || yes(status["registered"]) || yes(status["active"]) {
		t.Fatal("chat availability was confused with control registration")
	}
	second()
	if child.mobileOnline() {
		t.Fatal("disconnected phone still reported as available")
	}
}
