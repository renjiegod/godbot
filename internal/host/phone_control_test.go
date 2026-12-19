package host

import (
	"bytes"
	"context"
	"encoding/base64"
	"image"
	"image/png"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/turns"
)

type phoneFixture struct {
	r          *Runtime
	peer       link.Request
	bot, sid   string
	ctx        context.Context
	disconnect context.CancelFunc
}

func newPhoneFixture(t *testing.T) (*phoneFixture, *fakemessages.Model) {
	t.Helper()
	model := fakemessages.Start(t)
	ctx, cancel := context.WithCancel(t.Context())
	t.Cleanup(cancel)
	home, err := store.OpenHome(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { home.Close() })
	profile := object{"api": "anthropic-messages", "baseURL": model.URL, "apiKeyEnv": "PHONE_TEST_KEY",
		"models": []object{{"id": "vision", "input": []string{"text", "image"}}}}
	if err = home.Write(ctx, func(tx *store.WriteTx) error {
		return tx.PutModelConfig("llm-pi-ai", mustJSON(object{"id": "llm-pi-ai", "config": object{"providers": object{"fixture": profile}}}))
	}); err != nil {
		t.Fatal(err)
	}
	r, err := Open(ctx, Config{Home: home, AccountPhone: link.NewPhone(link.PhoneOptions{}), Keys: VaultKeys{Home: home, Env: func(k string) (string, bool) { return "fixture", k == "PHONE_TEST_KEY" }}})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(r.Close)
	bot, err := r.createBot(ctx, botOptions{name: "Phone fixture", model: "fixture/vision", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	id := str(bot["id"])
	f := &phoneFixture{r: r, peer: link.Request{DeviceID: "test-phone", TunnelID: "tunnel"}, bot: id, sid: (teamView{r}).ChatOf(id), ctx: ctx, disconnect: cancel}
	f.rpc(t, "control.info", object{"name": "Pixel"})
	return f, model
}

func (f *phoneFixture) rpc(t *testing.T, method string, args object) object {
	t.Helper()
	v, err := f.r.phoneRPC(f.ctx, f.peer, method, mustJSON(args))
	if err != nil {
		t.Fatalf("%s: %v", method, err)
	}
	return obj(v)
}

func (f *phoneFixture) configure(t *testing.T, mode string) {
	t.Helper()
	a := object{"action": "configure", "botId": f.bot, "deviceId": f.peer.DeviceID, "mode": mode}
	for _, caller := range []team.Caller{team.PhoneOwner, team.RemotePeer} {
		if v := f.r.phoneControlSettings(f.ctx, caller, a); v.OK {
			t.Fatal("non-browser changed ceiling")
		}
	}
	if v := f.r.phoneControlSettings(f.ctx, team.BrowserOwner, a); !v.OK {
		t.Fatal(v.Error)
	}
}
func (f *phoneFixture) start(t *testing.T, mode string) string {
	return str(f.rpc(t, "control.start", object{"mode": mode, "botId": f.bot, "visual": true, "apps": []string{"test.notes"}})["grantId"])
}
func (f *phoneFixture) ownerPrompt(turn int64) phoneBinding {
	scope := f.r.phoneInputScope(f.ctx, team.BrowserOwner, f.sid)
	src := turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"phoneScope": scope})}
	f.r.phoneControl.admit(f.sid, turn, []turns.Message{{Source: mustJSON(src)}})
	return f.r.phoneBinding(f.sid)
}

func (f *phoneFixture) next(t *testing.T, id, action string) string {
	t.Helper()
	ctx, cancel := context.WithTimeout(f.ctx, 4*time.Second)
	defer cancel()
	answer, err := f.r.phoneRPC(ctx, f.peer, "control.next", mustJSON(object{"grantId": id}))
	cmd := obj(obj(answer)["command"])
	if err != nil || cmd["action"] != action {
		t.Fatalf("wanted %s, got %+v (%v)", action, answer, err)
	}
	receipt := f.rpc(t, "control.check", object{"grantId": id, "id": cmd["id"]})
	if ttl, ok := receipt["ttlMs"].(int64); !ok || ttl <= 0 || ttl > cmd["ttlMs"].(int64) {
		t.Fatal("invalid or extended deadline", receipt)
	}
	return str(cmd["id"])
}

func TestPhonePermissionsNoReplayAndRevocation(t *testing.T) {
	f, _ := newPhoneFixture(t)
	r := f.r
	deny := func(peer link.Request, method string, args object) {
		t.Helper()
		if _, err := r.phoneRPC(f.ctx, peer, method, mustJSON(args)); err == nil {
			t.Fatalf("accepted %s", method)
		}
	}
	start := object{"mode": "control", "botId": f.bot, "apps": []string{"test.notes"}}
	deny(f.peer, "control.start", start)
	if len(r.phoneTools(f.sid)) != 0 {
		t.Fatal("tools available when off")
	}
	f.configure(t, "view")
	deny(f.peer, "control.start", start)
	id := f.start(t, "view")
	if tools := r.phoneTools(f.sid); len(tools) != 1 || tools[0].Definition().Name != "phone_status" {
		t.Fatal("unadmitted input offered phone actions")
	}
	b := f.ownerPrompt(1)
	if b.grant == nil || !b.online || b.mode != "view" {
		t.Fatal("grant missing")
	}
	if b.validate(*phoneOp("phone_open"), object{"package": "test.notes"}) == nil {
		t.Fatal("view allowed input")
	}
	for _, tool := range r.phoneTools(f.sid) {
		if phoneOp(tool.Definition().Name).write {
			t.Fatal("view offered a write tool")
		}
	}
	wrong := link.Request{DeviceID: "other", TunnelID: f.peer.TunnelID}
	args := object{"grantId": id}
	deny(wrong, "control.next", args)
	deny(link.Request{DeviceID: f.peer.DeviceID, TunnelID: "replacement"}, "control.stop", args)
	f.configure(t, "control")
	deny(f.peer, "control.next", args)
	id = f.start(t, "control")
	b = f.ownerPrompt(1)
	if len(r.phoneTools(f.sid)) != 11 {
		t.Fatal("expected the control toolset")
	}
	if b.validate(*phoneOp("phone_open"), object{"package": "other.app"}) == nil {
		t.Fatal("opened app outside allowlist")
	}
	send := func(ctx context.Context) chan error {
		result := make(chan error, 1)
		go func() { _, err := r.phoneControl.execute(ctx, b, "tap", object{"target": "test"}); result <- err }()
		return result
	}
	done := send(f.ctx)
	cmd := f.next(t, id, "tap")
	a := object{"grantId": id, "id": cmd, "ok": true, "result": object{"ok": true}}
	deny(wrong, "control.result", a)
	deny(f.peer, "control.check", a)
	f.rpc(t, "control.result", a)
	if err := <-done; err != nil {
		t.Fatal(err)
	}
	deny(f.peer, "control.result", a)
	f.rpc(t, "control.pause", object{"grantId": id})
	if err := <-send(f.ctx); err == nil {
		t.Fatal("acted after pause")
	}
	f.rpc(t, "control.resume", object{"grantId": id})
	if err := <-send(f.ctx); err == nil {
		t.Fatal("acted on an old prompt after resume")
	}
	b = f.ownerPrompt(2)
	done = send(f.ctx)
	f.next(t, id, "tap")
	f.disconnect()
	select {
	case err := <-done:
		if err == nil {
			t.Fatal("unconfirmed action succeeded")
		}
	case <-time.After(time.Second):
		t.Fatal("disconnect did not release action")
	}
	if r.phoneBinding(f.sid).grant != nil {
		t.Fatal("grant survived loss of tunnel")
	}
}

func TestPhoneModelUsesBoundedStepsAndPrivateVision(t *testing.T) {
	f, model := newPhoneFixture(t)
	f.configure(t, "control")
	grant := f.start(t, "control")
	observed := make(chan string, 4)
	model.Respond(func(ctx context.Context, req fakemessages.Call) any {
		input := req.LastUserInput()
		switch {
		case strings.Contains(input, "[Bot team setup]"):
			return "Ready."
		case strings.Contains(input, "use test phone"):
			if !slices.Contains(req.ToolNames(), "phone_run") {
				t.Error("missing phone tools")
			}
			return []object{fakemessages.ToolUse("run-test", "phone_run", object{"steps": []object{{"action": "open", "package": "test.notes"}, {"action": "screen"}}})}
		case strings.Contains(input, "seen-marker"):
			return []object{fakemessages.ToolUse("vision-test", "phone_screenshot", object{})}
		default:
			if !strings.Contains(input, `"type":"image"`) || !slices.Contains(req.ToolNames(), "phone_tap") || slices.Contains(req.ToolNames(), "bash") {
				t.Errorf("expected a private phone-only vision step: %s", input)
			}
			observed <- input
			return "Done."
		}
	})
	if v, _ := f.r.Write(f.ctx, team.BrowserOwner, "send", object{"sessionId": f.sid, "text": "use test phone"}); !v.OK {
		t.Fatal(v.Error)
	}
	var frame bytes.Buffer
	if err := png.Encode(&frame, image.NewRGBA(image.Rect(0, 0, 4, 4))); err != nil {
		t.Fatal(err)
	}
	data := base64.StdEncoding.EncodeToString(frame.Bytes())
	for _, action := range []string{"open", "screen", "screenshot"} {
		id := f.next(t, grant, action)
		result := object{"name": "seen-marker"}
		if action == "open" {
			result = object{"opened": "test.notes", "foreground": true}
		}
		if action == "screenshot" {
			result = object{"png": data}
		}
		f.rpc(t, "control.result", object{"id": id, "grantId": grant, "ok": true, "result": result})
	}
	select {
	case msg := <-observed:
		if !strings.Contains(msg, data) {
			t.Fatal("PNG did not reach model")
		}
	case <-time.After(5 * time.Second):
		t.Fatal("no model reply")
	}
	var count int
	if err := f.r.home.Main.QueryRowContext(f.ctx, "SELECT count(*) FROM session_events WHERE session_id=? AND instr(line,?)>0", f.sid, data).Scan(&count); err != nil || count != 0 {
		t.Fatalf("private frame reached history: %d, %v", count, err)
	}
}

func TestPhoneCannotBorrowPriorConsentOrOtherSources(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	first := f.start(t, "control")
	scope := f.r.phoneInputScope(f.ctx, team.BrowserOwner, f.sid)
	if scope == "" || scope == first {
		t.Fatal("missing input marker or grant secret in prompt")
	}
	if f.r.phoneInputScope(team.WithPhoneDevice(f.ctx, "other"), team.PhoneOwner, f.sid) != "" ||
		f.r.phoneInputScope(f.ctx, team.RemotePeer, f.sid) != "" ||
		f.r.phoneInputScope(team.WithPhoneTunnel(team.WithPhoneDevice(f.ctx, f.peer.DeviceID), f.peer.TunnelID), team.PhoneOwner, f.sid) != scope {
		t.Fatal("input from wrong caller")
	}
	source := turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"phoneScope": scope})}
	admit := func(s turns.Source) int64 {
		f.r.phoneControl.admit(f.sid, 7, []turns.Message{{Source: mustJSON(s)}})
		return f.r.phoneBinding(f.sid).turn
	}
	if admit(source) != 7 {
		t.Fatal("direct prompt not admitted")
	}
	external := source
	external.OwnerInput = false
	if admit(external) != 0 {
		t.Fatal("external prompt borrowed an owner grant")
	}
	f.rpc(t, "control.pause", object{"grantId": first})
	f.rpc(t, "control.resume", object{"grantId": first})
	if admit(source) != 0 {
		t.Fatal("queued prompt survived manual takeover")
	}
	f.rpc(t, "control.stop", object{"grantId": first})
	f.start(t, "view")
	if admit(source) != 0 {
		t.Fatal("queued prompt gained access to a new grant")
	}
}

func TestPhoneSequenceEnforcesIndividualToolPolicies(t *testing.T) {
	f, model := newPhoneFixture(t)
	f.configure(t, "control")
	f.start(t, "control")
	if err := f.r.changeExecutionRule(f.ctx, object{"action": "governance.save", "rule": object{
		"name": "Deny phone taps", "tool": "phone_tap", "botId": f.bot, "origin": "any", "effect": "deny",
	}}); err != nil {
		t.Fatal(err)
	}
	result := make(chan string, 1)
	model.Respond(func(ctx context.Context, req fakemessages.Call) any {
		input := req.LastUserInput()
		if strings.Contains(input, "try nested tap") {
			return []object{fakemessages.ToolUse("nested-tap", "phone_run", object{"steps": []object{{"action": "tap", "target": "Mark"}}})}
		}
		if strings.Contains(input, "nested-tap") {
			result <- input
		}
		return "Ready."
	})
	if v, _ := f.r.Write(f.ctx, team.BrowserOwner, "send", object{"sessionId": f.sid, "text": "try nested tap"}); !v.OK {
		t.Fatal(v.Error)
	}
	select {
	case receipt := <-result:
		if !strings.Contains(receipt, "Deny phone taps") || !strings.Contains(receipt, "0 completed") {
			t.Fatal(receipt)
		}
	case <-time.After(3 * time.Second):
		t.Fatal("nested tap ignored the denial and waited on a phone")
	}
}

func TestPhoneCancellingAnUnconfirmedActionEndsTheGrant(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	grant := f.start(t, "control")
	b := f.ownerPrompt(1)
	ctx, cancel := context.WithCancel(f.ctx)
	defer cancel()
	done := make(chan error, 1)
	go func() { _, err := f.r.phoneControl.execute(ctx, b, "back", object{}); done <- err }()
	id := f.next(t, grant, "back")
	cancel()
	if err := <-done; err == nil {
		t.Fatal("cancelled action reported success")
	}
	if _, err := f.r.phoneRPC(f.ctx, f.peer, "control.result", mustJSON(object{"grantId": grant, "id": id, "ok": true, "result": object{}})); err == nil {
		t.Fatal("late receipt was accepted")
	}
	if f.r.phoneBinding(f.sid).grant != nil {
		t.Fatal("ambiguous action did not revoke the grant")
	}
}

func TestPhoneGrantEndsWithTheCurrentConversationOrMissedPoll(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	first := f.start(t, "control")
	c := &f.r.phoneControl
	c.mu.Lock()
	c.devices[f.peer.DeviceID].grant.lastPoll = time.Now().Add(-phoneIdle)
	c.mu.Unlock()
	if _, err := f.r.phoneRPC(f.ctx, f.peer, "control.next", mustJSON(object{"grantId": first})); err == nil {
		t.Fatal("stale polling session revived")
	}
	second := f.start(t, "view")
	if err := f.r.change(f.ctx, func(st *teamState) error {
		st.bot(f.bot)["sessionId"] = "another-private-conversation"
		st.touchEntity("bots", f.bot)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	if _, err := f.r.phoneRPC(f.ctx, f.peer, "control.resume", mustJSON(object{"grantId": second})); err == nil {
		t.Fatal("switching chats retained phone control")
	}
}

func TestPhoneInputPreflight(t *testing.T) {
	r, _ := openConnectorRuntime(t) // Temporary encrypted vault with an in-memory keyring.
	b := phoneBinding{mode: "control"}
	const fixtureValue = "synthetic-credential-never-send"
	if err := r.setSecret(t.Context(), "TEST_PHONE_FIELD", fixtureValue, "Fixture"); err != nil {
		t.Fatal(err)
	}
	validate := func(text string) error {
		return r.validatePhone(b, *phoneOp("phone_type"), object{"target": "Search", "text": text})
	}
	if err := validate("Taipei Main Station"); err != nil {
		t.Fatal(err)
	}
	for _, text := range []string{"123456", "1111 2222 3333 4444", fixtureValue} {
		if err := validate(text); err == nil || strings.Contains(err.Error(), text) {
			t.Fatal("sensitive input allowed or echoed")
		}
	}
}

func TestPhoneDelayedCommandDoesNotCrossTurns(t *testing.T) {
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	grant := f.start(t, "control")
	b := f.ownerPrompt(1)
	ctx, cancel := context.WithCancel(f.ctx)
	defer cancel()
	done := make(chan error, 1)
	go func() { _, err := f.r.phoneControl.execute(ctx, b, "back", object{}); done <- err }()
	poll, stop := context.WithTimeout(f.ctx, 3*time.Second)
	defer stop()
	next, err := f.r.phoneRPC(poll, f.peer, "control.next", mustJSON(object{"grantId": grant}))
	if err != nil {
		t.Fatal(err)
	}
	id := str(obj(obj(next)["command"])["id"])
	if id == "" {
		t.Fatal("no command")
	}
	f.ownerPrompt(2)
	if _, err := f.r.phoneRPC(f.ctx, f.peer, "control.check", mustJSON(object{"grantId": grant, "id": id})); err == nil {
		t.Fatal("command crossed a turn boundary")
	}
	cancel()
	if err := <-done; err == nil {
		t.Fatal("late action succeeded")
	}
}
