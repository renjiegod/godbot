package host

import (
	"regexp"
	"strings"
)

// The fixed grammar is only a fast path. An unrecognised mobile task goes
// to a page-aware, tool-free model, never to the general computer executor.
// Android resolves the actual application locally before submitting a plan.
var (
	appGoal       = regexp.MustCompile(`(?i)帮我|幫我|浏览|瀏覽|看几|看幾|看一下|看看|查看|找|搜|查找|查一下|总结|總結|推荐|评论|評論|阅读|閱讀|筛选|分析|翻一|帮忙|[里裡上]的|\s+(?:to|for|and|browse|find|search|check|read|explore)\b`)
	phoneContinue = regexp.MustCompile(`(?i)^(?:请|你|帮我|给我|再|去|接着|接續|继续|繼續|能不能|麻烦|please\s+|can you\s+)*(?:看|查|选|找|搜|读|翻|刷|浏览|瀏覽|总结|總結|整理|分析|挑|对比|比较|筛选|下一|继续|繼續|接着|热点|热榜|热门|第一|第二|第[三四五六七八九十0-9]|这篇|那篇|刚才|上一|拟|写几|评论|find\b|search\b|browse\b|read\b|show\b|continue\b|summari[sz]e\b|next\b|what.s trending)`)
	stopPhone     = regexp.MustCompile(`(?i)^(?:请|先|给我|帮我|麻烦|please\s+)*(?:停|停止|取消|不要|别|不用|不需要|暂停|结束|算了|stop\b|cancel\b|don.t\b|do not\b)`)
	bareDevice    = regexp.MustCompile(`(?i)^(?:手机|手機|安卓|这部手机|android|phone)[。！？.!? ]*$`)
)

// Only the authenticated Android planner can request this extension. A
// follow-up needs the same live grant and a previous verified foreground.
func agentPhoneIntent(text, target string, recent, asGoal bool) phoneIntent {
	i := parsePhoneIntent(text, target)
	if target == "computer" || i.target == "choose" || bareDevice.MatchString(text) {
		return i
	}
	if stopPhone.MatchString(text) && (recent || i.target == "phone") && !computerTarget.MatchString(text) {
		return phoneIntent{target: "phone", steps: []phoneAction{{name: "handoff", args: object{}}}}
	}
	followUp := recent && phoneContinue.MatchString(text)
	if i.target == "computer" {
		if !followUp || computerTarget.MatchString(text) || phoneQuestion.MatchString(text) || strings.HasPrefix(text, "/") {
			return i
		}
		i = parsePhoneIntent(text, "phone")
	}
	if i.action() == "handoff" {
		return i
	}
	// Keep directly executable commands deterministic. A free-form goal
	// attached to an app name is not part of its launcher label.
	if i.action() != "help" && !(i.action() == "open" && (asGoal || appGoal.MatchString(i.query))) {
		return i
	}
	hint := ""
	first := thenPhone.Split(text, 2)[0]
	if m := openPhone.FindStringSubmatch(phonePrefix.ReplaceAllString(first, "")); m != nil {
		hint = appPrefix.ReplaceAllString(m[1], "")
		if at := appGoal.FindStringIndex(hint); at != nil {
			hint = hint[:at[0]]
		}
		hint = phoneText(appSuffix.ReplaceAllString(strings.TrimSpace(hint), ""))
	}
	return phoneIntent{target: "phone", query: hint, write: true, agent: true, followUp: followUp && hint == ""}
}
