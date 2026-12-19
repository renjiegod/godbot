package host

import (
	"context"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestPhoneIntentRouting(t *testing.T) {
	for _, tc := range []struct{ text, target, action, query string }{
		{"你在哪个目录", "computer", "help", ""},
		{"你能不能打开我的小红书", "phone", "open", "小红书"},
		{"打开我的小红书", "phone", "open", "小红书"},
		{"打开我手机上的小红书 App", "phone", "open", "小红书"},
		{"我说的是我手机上的小红书 App", "phone", "open", "小红书"},
		{"打开小红书，不要用网页版", "choose", "help", ""},
		{"查看手机当前页面", "phone", "screen", ""},
		{"打开小红书网页版", "computer", "help", ""},
		{"请打开电脑项目目录", "computer", "help", ""},
		{"在手机打开小红书，再打开电脑上的网页", "choose", "help", ""},
		{"打开手机应用并登录", "phone", "handoff", ""},
		{"点击发布", "phone", "handoff", ""},
		{"在备注输入 hello", "phone", "type", ""},
		{"Type hello into Note", "phone", "type", ""},
		{"Back", "phone", "back", ""},
		{"Open Test Notebook, then read screen, then type hello into Note, then tap Mark, then read screen", "phone", "open", "Test Notebook"},
		{"打开小红书，然后发起未知操作", "phone", "help", ""},
		{"上滑，上滑，上滑，上滑，上滑，上滑，上滑", "phone", "help", ""},
	} {
		got := parsePhoneIntent(tc.text, "auto")
		if got.target != tc.target || got.action() != tc.action || got.query != tc.query {
			t.Errorf("%s: %+v", tc.text, got)
		}
	}
	if x := parsePhoneIntent("打开小红书", "computer"); x.target != "computer" {
		t.Fatal(x)
	}
	if x := parsePhoneIntent("打开记事本，检查是否出现就绪，在备注输入你好，然后点击标记，向上滑动，读屏", "phone"); len(x.steps) != 6 || x.steps[1].expect != "就绪" || x.steps[2].args["target"] != "备注" || x.steps[4].args["direction"] != "up" {
		t.Fatal(x)
	}
}

func phonePlanFixture(t *testing.T) (*phoneFixture, context.Context) {
	t.Helper()
	f, _ := newPhoneFixture(t)
	f.configure(t, "control")
	f.r.cfg.mobileDevice = f.peer.DeviceID
	ctx := team.WithPhoneTunnel(team.WithPhoneDevice(f.ctx, f.peer.DeviceID), f.peer.TunnelID)
	return f, team.WithRPCCaller(ctx, team.PhoneOwner)
}
func (f *phoneFixture) plan(t *testing.T, text string) string {
	t.Helper()
	view := f.rpc(t, "control.plan", object{"target": "auto", "text": text, "sessionId": f.sid, "botId": f.bot, "requestId": "original"})
	if view["target"] != "phone" || str(view["planId"]) == "" {
		t.Fatal(view)
	}
	return str(view["planId"])
}
func (f *phoneFixture) phoneResult(t *testing.T, want string) string {
	t.Helper()
	var log string
	for end := time.Now().Add(4 * time.Second); time.Now().Before(end); {
		events, err := f.r.db.Read(f.ctx, f.sid, 0)
		if err != nil {
			t.Fatal(err)
		}
		log = string(mustJSON(events))
		if strings.Contains(log, want) && strings.Contains(log, "phone-result") {
			return log
		}
		time.Sleep(10 * time.Millisecond)
	}
	t.Fatalf("missing %q in phone response: %.1200s", want, log)
	return ""
}

func TestPhoneExplicitComputerTarget(t *testing.T) {
	f, ctx := phonePlanFixture(t)
	grant := f.start(t, "control")
	fields := object{"workbenchInput": "phone", "phoneScope": "inert"}
	restricted, err := f.r.routePhoneInput(ctx, object{"phoneTarget": "computer"}, fields, f.sid, "打开小红书", "request")
	if err != nil || restricted || fields["phoneScope"] != nil {
		t.Fatal("computer target retained control")
	}
	msg := llm.Message{Role: llm.RoleUser, Source: mustJSON(turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(fields)})}
	data := f.r.workbenchContext(f.sid, []llm.Message{msg}, true)
	if !strings.Contains(data, "explicitly selected") || strings.Contains(data, grant) {
		t.Fatal("lost user-selected computer target")
	}
}

func TestPhonePlanBindsOneConfirmation(t *testing.T) {
	f, ctx := phonePlanFixture(t)
	text := "打开我的小红书，然后读屏"
	p := f.plan(t, text)
	if _, err := f.r.phoneRPC(ctx, f.peer, "control.plan", mustJSON(object{"sessionId": f.sid, "botId": f.bot, "text": text, "requestId": "original", "target": "auto"})); err == nil {
		t.Fatal("second confirmation for the original message")
	}
	start := object{"planId": p, "botId": f.bot, "mode": "control", "apps": []string{"test.notes"}}
	grant := str(f.rpc(t, "control.start", start)["grantId"])
	body := object{"sessionId": f.sid, "text": text, "requestId": "original", "phonePlanId": p, "phonePackage": "test.notes"}
	reject := func(ctx context.Context) {
		t.Helper()
		if err := f.r.send(ctx, body); err == nil {
			t.Fatal("invalid confirmation accepted")
		}
	}
	reject(ctx)
	body["requestId"] = "confirmed"
	reject(team.WithPhoneTunnel(ctx, "new-tunnel"))
	reject(team.WithRPCCaller(f.ctx, team.BrowserOwner))
	body["text"] = "打开别的应用"
	reject(ctx)
	body["text"] = text
	if err := f.r.send(ctx, body); err != nil {
		t.Fatal(err)
	}
	if err := f.r.send(ctx, body); err != nil {
		t.Fatal("lost receipt must deduplicate", err)
	}
	body["requestId"] = "again"
	reject(ctx)
	id := f.next(t, grant, "open")
	f.rpc(t, "control.result", object{"id": id, "grantId": grant, "ok": true, "result": object{"opened": "test.notes"}})
	log := f.phoneResult(t, "未能确认应用在前台")
	if strings.Contains(log, p) || strings.Contains(log, grant) || strings.Contains(log, "已确认 小红书") || strings.Contains(log, "model/request") {
		t.Fatal("secret leaked, false success or fallback")
	}
	c := &f.r.phoneControl
	c.mu.Lock()
	defer c.mu.Unlock()
	g := c.devices[f.peer.DeviceID].current()
	if g.completed != 1 || g.pending != nil || len(g.inputs) != 0 {
		t.Fatal("unexpected replay after unverified launch")
	}
}

func TestPhonePlanIsolation(t *testing.T) {
	for _, reason := range []string{"expired", "paused", "replacement", "view", "other-app", "disconnected"} {
		t.Run(reason, func(t *testing.T) {
			f, ctx := phonePlanFixture(t)
			mode := "control"
			if reason == "view" {
				mode = "view"
			}
			grant := f.start(t, mode)
			text := "打开记事本"
			id := f.plan(t, text)
			body := object{"sessionId": f.sid, "text": text, "requestId": "confirmation", "phonePlanId": id, "phonePackage": "test.notes"}
			switch reason {
			case "expired":
				c := &f.r.phoneControl
				c.mu.Lock()
				c.devices[f.peer.DeviceID].plan.expires = time.Now()
				c.mu.Unlock()
			case "paused":
				f.rpc(t, "control.pause", object{"grantId": grant})
				f.rpc(t, "control.resume", object{"grantId": grant})
			case "replacement":
				f.rpc(t, "control.stop", object{"grantId": grant})
				f.start(t, "control")
			case "other-app":
				body["phonePackage"] = "other.app"
			case "disconnected":
				f.peer.TunnelID = "another"
				f.rpc(t, "control.info", object{})
			}
			if err := f.r.send(ctx, body); err == nil {
				t.Fatal("invalidated plan was admitted")
			}
		})
	}
}
func TestPhonePlanStopsAtPageMismatchOrTakeover(t *testing.T) {
	for _, takeover := range []bool{true, false} {
		f, ctx := phonePlanFixture(t)
		grant := f.start(t, "control")
		text := "检查页面是否出现就绪，然后点击继续"
		plan := f.plan(t, text)
		if err := f.r.send(ctx, object{"sessionId": f.sid, "text": text, "requestId": "checked", "phonePlanId": plan}); err != nil {
			t.Fatal(err)
		}
		cmd := f.next(t, grant, "screen")
		receipt := object{"id": cmd, "grantId": grant, "ok": !takeover, "result": object{"paused": takeover, "nodes": []object{{"label": "other"}}}}
		f.rpc(t, "control.result", receipt)
		if _, err := f.r.phoneRPC(ctx, f.peer, "control.result", mustJSON(receipt)); err == nil {
			t.Fatal("duplicate completion")
		}
		if takeover {
			f.phoneResult(t, "亲自接管")
		} else {
			f.phoneResult(t, "未找到指定文字")
		}
		if f.r.phoneBinding(f.sid).paused != takeover {
			t.Fatal("takeover lost")
		}
	}
}
func TestPhoneTaskQueueCannotChangeTarget(t *testing.T) {
	f, _ := phonePlanFixture(t)
	src := turns.Source{Kind: turns.KindUser, OwnerInput: true, Principal: mustJSON(object{"phoneTask": "open"})}
	msg := turns.Message{ID: "p", Role: llm.RoleUser, Source: mustJSON(src), Content: []llm.Block{llm.Text("打开记事本")}}
	if turns.IsChatQueueEditable(msg) {
		t.Fatal("confirmed command editable")
	}
	if err := f.r.engine.Queue(f.ctx, f.sid, turns.NextTurn, msg); err != nil {
		t.Fatal(err)
	}
	if err := f.r.engine.UpdateChatInput(f.ctx, f.sid, "p", turns.QueueEdit, []llm.Block{llm.Text("run shell")}); err == nil {
		t.Fatal("edited confirmed request")
	}
	if err := f.r.engine.SteerChatInput(f.ctx, f.sid, "p"); err == nil {
		t.Fatal("steered confirmed request")
	}
}
