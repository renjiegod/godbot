package host

import (
	"context"
	"encoding/json"
	"fmt"
	"slices"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

// The phone executor owns the entire step. It cannot run the general
// computer executor, even for follow-ups. Recovered input, edited
// queues and mixed-origin batches cannot replay an old action.
func (r *Runtime) phoneStep(ctx context.Context, step *turns.Step) (bool, error) {
	if r.cfg.mobileDevice == "" {
		return false, nil
	}
	var task, surface, id, text string
	count := 0
	for _, m := range step.Messages {
		var s turns.Source
		var fields object
		if json.Unmarshal(m.Source, &s) != nil || s.Kind != turns.KindUser {
			continue
		}
		count++
		_ = json.Unmarshal(s.Principal, &fields)
		if str(fields["phoneTask"]) != "" {
			task, surface, id = str(fields["phoneTask"]), str(fields["workbenchInput"]), s.RPCID
			if len(m.Content) == 1 {
				text = m.Content[0].Text
			}
		}
	}
	if task == "" {
		return false, nil
	}
	if err := step.AppendInput(ctx); err != nil {
		return true, err
	}
	reply := func(message string) (bool, error) {
		assistant := llm.Message{ID: r.cfg.NewID(), Role: llm.RoleAssistant, Source: mustJSON(object{"kind": "phone-result"}), Content: []llm.Block{llm.Text(message)}}
		_, err := step.Append(ctx, session.Draft{Type: session.TypeAssistantMessage, SurfaceOp: session.Append, Data: object{"turn": step.Turn, "step": step.Number, "message": assistant}})
		return true, err
	}
	switch {
	case count != 1 || step.Number != 1:
		return reply("请在手机当前私聊中单独发送一条手机指令。没有执行操作。")
	case task == "choose":
		return reply("请指定操作目标。这部 Android 手机，还是执行电脑上的应用或网页？")
	case surface != "phone":
		if !r.mobileOnline() {
			return reply("关联的 Android 手机未连接。请先在手机上重新连接，再从当前私聊确认操作。")
		}
		return reply("请在关联的 Android 手机私聊里确认操作。电脑端不能使用手机授权。")
	case task == "help":
		if bareDevice.MatchString(text) {
			return reply("目标是这部 Android 手机。请发完整任务，例如「打开小红书，找几篇 AI 相关笔记并拟评论」。不会自动重放之前的操作。")
		}
		return reply("请指定手机操作，例如「打开小红书」「打开记事本，然后读屏」「打开记事本，点击搜索」。最多六步。若要操作电脑，请明确指定电脑或网页。")
	case task == "package":
		return reply("当前手机端仅支持按已授权的包名打开应用。请更新 Android 客户端以按应用名称选择。")
	}
	b := r.phoneBinding(step.SessionID)
	p, ok := r.phoneControl.claimPlan(b, step.Turn, id, text)
	if !ok {
		if task == "handoff" {
			return reply("这一步需要你在手机上亲自完成。没有执行手机操作。")
		}
		if b.paused {
			return reply("手机操控已暂停。请在手机悬浮条上恢复后重新发送。")
		}
		if !r.mobileOnline() {
			return reply("手机已断开。请在手机工作台重新连接并确认操作。")
		}
		return reply("本条消息没有有效的手机授权。请在 Android 当前私聊确认，或打开「聊天工具 → 手机操控」，检查无障碍、选择应用并解锁，随后重新发送。")
	}
	if p.agent {
		return reply(r.executePhoneAgent(ctx, step, b, p))
	}
	return reply(r.executePhonePlan(ctx, step, b, p))
}

func (r *Runtime) executePhonePlan(ctx context.Context, step *turns.Step, b phoneBinding, p phonePlan) string {
	for _, a := range p.steps {
		if err := r.validatePhone(b, *phoneOp("phone_" + a.name), a.args); err != nil {
			return "手机没有执行操作。" + err.Error()
		}
	}
	var lines []string
	for i, a := range p.steps {
		if i != 0 {
			select {
			case <-ctx.Done():
				return strings.Join(append(lines, "手机操作已停止。"), "\n")
			case <-time.After(350 * time.Millisecond):
			}
		}
		data, problem := r.runPhoneAction(ctx, step, b, a)
		if problem != "" {
			lines = append(lines, fmt.Sprintf("手机操作在第 %d 步停止。%s", i+1, problem))
			break
		}
		switch a.name {
		case "open":
			lines = append(lines, "已确认 "+p.query+" 在 Android 手机前台。")
			redact := r.storedSecretRedactor()
			r.phoneControl.rememberTask(b, redact(p.text), redact(lines[0]))
		case "screen":
			var labels []string
			for _, node := range objects(data["nodes"]) {
				if label := str(node["label"]); label != "" {
					labels = append(labels, strings.Join(strings.Fields(label), " "))
				}
			}
			if a.expect != "" {
				if !slices.Contains(labels, a.expect) {
					return strings.Join(append(lines, "当前页面未找到指定文字，已停止后续操作。"), "\n")
				}
				lines = append(lines, "已在当前页面找到指定文字。")
				continue
			}
			if len(labels) == 0 {
				lines = append(lines, "当前页面没有可读取的文字。")
			} else {
				lines = append(lines, "当前页面可见文字（来自应用）\n    "+strings.Join(labels, "\n    "))
			}
			if yes(data["truncated"]) {
				lines = append(lines, "仅显示部分页面。")
			}
		case "handoff":
			lines = append(lines, "已暂停手机操控，请在手机上亲自完成这一步。")
		default:
			lines = append(lines, map[string]string{"tap": "已点击。", "type": "已输入。", "swipe": "已滑动。", "back": "已返回。"}[a.name])
		}
	}
	return strings.Join(lines, "\n")
}

func phoneReason(reason string) string {
	switch {
	case strings.Contains(reason, "user takeover"):
		return "手机已暂停操控，请亲自接管。"
	case strings.Contains(reason, "foreground not confirmed"):
		return "已请求启动，但未能确认应用在前台。请在手机上检查，没有重试。"
	case strings.Contains(reason, "Android refused"):
		return "Android 系统拒绝打开应用。"
	case strings.Contains(reason, "App unavailable"):
		return "应用不可用，请检查安装状态。"
	case strings.Contains(reason, "selected apps"), strings.Contains(reason, "allowed app first"):
		return "请让已授权应用处于前台，或明确要求先打开应用再读屏。"
	case strings.Contains(reason, "paused"):
		return "手机操控已暂停。"
	case strings.Contains(reason, "control ended"):
		return "手机连接或授权已结束。请检查手机上的实际结果。"
	case strings.Contains(reason, "timed out"):
		return "未收到手机回执，请检查结果。没有自动重试。"
	}
	return reason
}

// All phone actions pass through the same policy, revocation and receipt checks.
func (r *Runtime) runPhoneAction(ctx context.Context, step *turns.Step, b phoneBinding, a phoneAction) (object, string) {
	op := phoneOp("phone_" + a.name)
	if op == nil || ctx.Err() != nil {
		return nil, "手机操作已停止。"
	}
	call := agent.ToolCall{SessionID: step.SessionID, Turn: step.Turn, Step: step.Number, CallID: r.cfg.NewID(), Name: "phone_" + a.name, Arguments: mustJSON(a.args)}
	result, err := r.set.RunPhoneStep(ctx, call, func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
		return r.phoneTool(ctx, call, b, *op)
	})
	if err != nil {
		return nil, phoneReason(err.Error())
	}
	if result.IsError {
		return nil, phoneReason(agent.ResultText(result))
	}
	var data object
	if json.Unmarshal([]byte(agent.ResultText(result)), &data) != nil || data == nil {
		return nil, "手机回执无法确认，已停止。"
	}
	return data, ""
}
