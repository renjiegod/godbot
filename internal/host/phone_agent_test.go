package host

import (
	"context"
	"strings"
	"testing"
	"time"
)

const notebookGoal = "打开我的小红书浏览几篇AI相关内容并评论"

func TestPhoneNaturalTargets(t *testing.T) {
	for _, tc := range []struct {
		text, target, action, query string
		recent                      bool
	}{
		{notebookGoal, "phone", "agent", "小红书", false},
		{"打开小红书，浏览笔记，看看热点，分析趋势，对比数据，整理内容，拟评论", "phone", "agent", "小红书", false},
		{"打开小红书搜AI", "phone", "agent", "小红书", false},
		{"打开小红书找几篇AI笔记", "phone", "agent", "小红书", false},
		{"Open Test Notebook, then explore the page and tell me what it says", "phone", "agent", "Test Notebook", false},
		{"打开小红书，然后读屏", "phone", "open", "小红书", false},
		{"找一下今天的热点", "phone", "agent", "", true},
		{"找一下今天的热点", "computer", "help", "", false},
		{"Find today's trends", "phone", "agent", "", true},
		{"谢谢", "computer", "help", "", true},
		{"停止", "phone", "handoff", "", true},
		{"不要再读屏", "phone", "handoff", "", true},
		{"你运行在哪里", "computer", "help", "", true},
		{"打开小红书网页版", "computer", "help", "", true},
		{"找一下电脑上的项目", "computer", "help", "", true},
		{"打开小红书并登录", "phone", "handoff", "", false},
		{"在手机打开小红书，再打开电脑上的网页", "choose", "help", "", true},
	} {
		i := agentPhoneIntent(tc.text, "auto", tc.recent, false)
		if i.target != tc.target || i.action() != tc.action || i.query != tc.query {
			t.Errorf("%q got %+v", tc.text, i)
		}
	}
	if !agentPhoneIntent("分析这些笔记", "phone", false, false).agent ||
		!agentPhoneIntent("打开小红书挑几篇文章", "auto", false, true).agent ||
		agentPhoneIntent(notebookGoal, "computer", true, false).target != "computer" {
		t.Fatal("user target was lost")
	}
}

func (f *phoneFixture) adaptive(t *testing.T, text string) object {
	t.Helper()
	return f.rpc(t, "control.plan", object{"botId": f.bot, "sessionId": f.sid, "text": text, "target": "auto", "agent": true, "requestId": f.r.cfg.NewID()})
}
func (f *phoneFixture) answerPhone(t *testing.T, grant, action string, result object) {
	t.Helper()
	id := f.next(t, grant, action)
	f.rpc(t, "control.result", object{"grantId": grant, "id": id, "ok": true, "result": result})
}

func TestPhoneAgentReadDecideVerifyAndFollowUp(t *testing.T) {
	f, ctx := phonePlanFixture(t)
	old := f.rpc(t, "control.plan", object{"botId": f.bot, "sessionId": f.sid, "text": notebookGoal, "target": "auto", "requestId": "legacy"})
	if old["action"] != "help" {
		t.Fatal("old phone received a live agent plan")
	}
	p := f.adaptive(t, notebookGoal)
	if p["action"] != "agent" || p["query"] != "小红书" || !yes(p["write"]) || yes(p["active"]) {
		t.Fatal(p)
	}
	grant := str(f.rpc(t, "control.start", object{"planId": p["planId"], "botId": f.bot, "mode": "control", "apps": []string{"test.notes"}})["grantId"])
	body := object{"sessionId": f.sid, "text": notebookGoal, "requestId": "start", "phonePlanId": p["planId"], "phonePackage": "test.notes"}
	records := make(chan string, 5)
	f.r.phoneControl.decide = func(ctx context.Context, sid, system, input string) (string, error) {
		records <- input
		if strings.Contains(input, "热点") {
			return `{"action":"done","message":"热点已整理"}`, nil
		}
		if strings.Contains(input, "正文") {
			return `{"action":"done","message":"评论草稿，等待你发送"}`, nil
		}
		return `{"action":"tap","target":"AI笔记"}`, nil
	}
	if err := f.r.send(ctx, body); err != nil {
		t.Fatal(err)
	}
	body["requestId"] = "replay"
	if err := f.r.send(ctx, body); err == nil {
		t.Fatal("reused agent plan")
	}
	launched := object{"opened": "test.notes", "foreground": true}
	screen := func(id, label string) object {
		return object{"package": "test.notes", "nodes": []object{{"id": id, "label": label, "clickable": true}}}
	}
	f.answerPhone(t, grant, "open", launched)
	f.answerPhone(t, grant, "screen", screen("#a-1", "AI笔记"))
	cmd := obj(f.rpc(t, "control.next", object{"grantId": grant})["command"])
	if cmd["action"] != "tap" || obj(cmd["args"])["target"] != "#a-1" {
		t.Fatal(cmd)
	}
	f.rpc(t, "control.check", object{"grantId": grant, "id": cmd["id"]})
	f.rpc(t, "control.result", object{"grantId": grant, "id": cmd["id"], "ok": true, "result": object{"sent": true}})
	f.answerPhone(t, grant, "screen", screen("#b-1", "正文"))
	log := f.phoneResult(t, "评论草稿")
	if strings.Contains(log, grant) || strings.Contains(log, "test.notes") || strings.Contains(log, "正文") {
		t.Fatal("internal phone data leaked")
	}
	first, second := <-records, <-records
	if strings.Contains(first, grant) || strings.Contains(first, "test.notes") || !strings.Contains(second, "tap") || !strings.Contains(second, "正文") {
		t.Fatal("missing or unscoped page context")
	}
	text := "找一下今天的热点"
	follow := f.adaptive(t, text)
	if follow["action"] != "agent" || !yes(follow["followUp"]) {
		t.Fatal(follow)
	}
	body["requestId"], body["text"], body["phonePlanId"] = "follow", text, follow["planId"]
	if err := f.r.send(ctx, body); err != nil {
		t.Fatal(err)
	}
	f.answerPhone(t, grant, "open", launched)
	f.answerPhone(t, grant, "screen", screen("#a-2", "新内容"))
	f.phoneResult(t, "热点已整理")
	if !strings.Contains(<-records, notebookGoal) {
		t.Fatal("follow-up lost prior context")
	}
	f.rpc(t, "control.stop", object{"grantId": grant})
	if f.adaptive(t, text)["target"] != "computer" {
		t.Fatal("stale context survived revocation")
	}
}

func TestPhoneAgentCannotSubmitOrEscape(t *testing.T) {
	nodes := []object{{"id": "#x", "label": "发送", "clickable": true}, {"id": "#y", "label": "说点什么", "editable": true}, {"id": "#z", "label": "搜索", "editable": true}}
	for _, row := range []struct{ input, want string }{
		{`{"action":"tap","target":"#x"}`, "handoff"},
		{`{"action":"type","target":"#y","text":"hi"}`, "handoff"},
		{`{"action":"type","target":"#z","text":"AI"}`, "type"},
		{`{"action":"tap","target":"#old"}`, ""},
		{`{"action":"open","package":"other"}`, ""},
		{`{"action":"shell","text":"exit"}`, ""},
		{`{"action":"swipe","direction":"up"}{}`, ""},
	} {
		a, _ := phoneNavigation(row.input, nodes)
		if a.name != row.want {
			t.Errorf("%s: %v", row.input, a)
		}
	}
	if _, problem := phonePage(object{"package": "other.app", "nodes": nodes}, "test.notes"); problem == "" {
		t.Fatal("foreign window accepted")
	}
}

func TestPhoneAgentRevocationCancelsDecision(t *testing.T) {
	for _, op := range []string{"pause", "stop", "disconnect"} {
		t.Run(op, func(t *testing.T) {
			f, ctx := phonePlanFixture(t)
			grant := f.start(t, "control")
			started, ended := make(chan struct{}), make(chan struct{})
			f.r.phoneControl.decide = func(ctx context.Context, _, _, input string) (string, error) {
				close(started)
				<-ctx.Done()
				close(ended)
				return `{"action":"swipe","direction":"up"}`, nil
			}
			p := f.adaptive(t, notebookGoal)
			if err := f.r.send(ctx, object{"sessionId": f.sid, "text": notebookGoal, "requestId": "mobile", "phonePlanId": p["planId"], "phonePackage": "test.notes"}); err != nil {
				t.Fatal(err)
			}
			f.answerPhone(t, grant, "open", object{"opened": "test.notes", "foreground": true})
			f.answerPhone(t, grant, "screen", object{"package": "test.notes", "nodes": []object{{"id": "#1", "label": "AI"}}})
			select {
			case <-started:
			case <-time.After(2 * time.Second):
				t.Fatal("no decision")
			}
			if op == "disconnect" {
				f.disconnect()
			} else {
				f.rpc(t, "control."+op, object{"grantId": grant})
			}
			select {
			case <-ended:
			case <-time.After(time.Second):
				t.Fatal("inference survived revocation")
			}
			if b := f.r.phoneBinding(f.sid); b.grant != nil && !b.paused {
				t.Fatal("late decision kept an active grant")
			}
		})
	}
}

func TestPhoneAgentRequiresVerifiedSingleApp(t *testing.T) {
	f, ctx := phonePlanFixture(t)
	grant := f.start(t, "control")
	if yes(f.adaptive(t, "找一下今天的热点")["followUp"]) {
		t.Fatal("a grant alone became conversation context")
	}
	p := f.adaptive(t, "打开小红书")
	if err := f.r.send(ctx, object{"sessionId": f.sid, "text": "打开小红书", "requestId": "simple", "phonePlanId": p["planId"], "phonePackage": "test.notes"}); err != nil {
		t.Fatal(err)
	}
	f.answerPhone(t, grant, "open", object{"opened": "test.notes", "foreground": true})
	f.phoneResult(t, "已确认 小红书")
	if !yes(f.adaptive(t, "找一下今天的热点")["followUp"]) {
		t.Fatal("fixed open did not carry into natural task")
	}
	for _, reason := range []string{"missing", "another", "paused", "multiple", "read-only"} {
		t.Run(reason, func(t *testing.T) {
			if reason == "multiple" || reason == "read-only" {
				f.rpc(t, "control.stop", object{"grantId": grant})
				mode, apps := "control", []string{"test.notes", "other.app"}
				if reason == "read-only" {
					mode, apps = "view", apps[:1]
				}
				grant = str(f.rpc(t, "control.start", object{"botId": f.bot, "mode": mode, "apps": apps})["grantId"])
			}
			a := f.adaptive(t, notebookGoal)
			body := object{"sessionId": f.sid, "text": notebookGoal, "requestId": reason, "phonePlanId": a["planId"], "phonePackage": "test.notes"}
			switch reason {
			case "missing":
				delete(body, "phonePackage")
			case "another":
				body["phonePackage"] = "other.app"
			case "paused":
				f.rpc(t, "control.pause", object{"grantId": grant})
				f.rpc(t, "control.resume", object{"grantId": grant})
				if yes(f.adaptive(t, "找一下今天的热点")["followUp"]) {
					t.Fatal("retained a paused context")
				}
			}
			if err := f.r.send(ctx, body); err == nil {
				t.Fatal("unexpected agent grant")
			}
		})
	}
}
