package host

import (
	"regexp"
	"strings"
)

// Mobile app operations have a small, deterministic grammar. Unknown phone
// requests stop at help, including mixed instructions with an unsupported step.
// Only the user can resolve a conflict between device targets.
type phoneAction struct {
	name   string
	args   object
	expect string
}
type phoneIntent struct {
	target, query string
	write         bool
	steps         []phoneAction
}

func (i phoneIntent) action() string {
	if len(i.steps) == 0 {
		return "help"
	}
	return i.steps[0].name
}

var (
	mixedTarget    = regexp.MustCompile(`(?i)(?:别|不要|不用|禁止|不使用|而非|不是).{0,5}(?:电脑|网页|浏览器|mac|web)|(?:打开|启动|launch|open).+(?:然后|接着|再打开|then|[，,；;])`)
	phoneQuestion  = regexp.MustCompile(`(?i)运行在哪里|运行在哪|你在哪|在哪个目录|什么系统|设备状态|授权状态|工具列表|能操控手机吗|为什么.*不在线|手机.*权限|手机.*状态|phone_status|phone (?:tools|control status)|what (?:device|system)|where (?:do you run|are you running)`)
	computerTarget = regexp.MustCompile("(?i)电脑版|電腦版|电脑|電腦|桌面版|网页|網頁|網站|网站|浏览器|瀏覽器|https?://|项目|项目目录|專案|文件|檔案|资料夹|資料夾|仓库|倉庫|路径|路徑|终端|終端|代码库|代码文件|工作目录|(?i:\\b(?:mac|macos|desktop|computer|web|website|browser|terminal|directory|repository|folder|project|file)\\b)")
	mobileTarget   = regexp.MustCompile(`(?i)手机|手機|安卓|行動裝置|当前页面|当前屏幕|目前畫面|读屏|讀屏|触屏|\b(?:android|phone|mobile|smartphone)\b`)
	appRequest     = regexp.MustCompile(`(?i)打开|打開|启动|啟動|开启|開啟|运行应用|点开|點開|拉起|切换到|进入|進入|小红书|小紅書|\b(?:launch|open|app)\b`)
	phoneOpRequest = regexp.MustCompile(`(?i)点击|點擊|点按|點按|^返回$|^返回上一頁|^back$|^type .+ (?:in|into) |^(?:在|向).+输入|滑动|滑動|上滑|下滑|左滑|右滑|划屏|查看屏幕|查看页面|查看畫面|\b(?:tap|swipe|screen)\b`)
	phoneSensitive = regexp.MustCompile(`(?i)验证码|驗證碼|登录|登入|密码|密碼|支付|付款|转账|轉帳|发布|發佈|發布|删除|刪除|交还|接管|\b(?:otp|password|sign in|log ?in|payment|pay|publish|delete|handoff|hand off|take over)\b`)
	phonePrefix    = regexp.MustCompile(`(?i)^(?:(?:麻烦|麻煩|请|請|能不能|能否|可以|你|帮我|幫我|给我|給我|在|用|我的|这部|這部|这台|這台|手机上|手機上|手机|手機|安卓|上的|的|please\b|can you\b|could you\b|on my phone\b|android\b)\s*)+`)
	openPhone      = regexp.MustCompile(`(?i)^(?:打开|打開|启动|啟動|开启|開啟|点开|點開|拉起|进入|進入|我说的是我手机上的|我說的是我手機上的|open\b|launch\b)\s*(.*)$`)
	appPrefix      = regexp.MustCompile(`(?i)^(?:(?:一下|我的|我|这部|這部|手机上的|手機上的|手机的|手機的|手机|手機|安卓|应用|應用|android\b|my\b|the\b|app\b)\s*)+`)
	appSuffix      = regexp.MustCompile(`(?i)\s*(?:应用程序|应用|應用|客户端|客戶端|app|on (?:my |the )?phone)$`)
	checkPhone     = regexp.MustCompile(`(?i)^(?:检查(?:页面)?是否(?:出现|显示|包含|有)|确认页面有|check (?:the )?screen for |check for )(.+)$`)
	screenPhone    = regexp.MustCompile(`(?i)^(?:查看|看看|看一下|读取|讀取|查看一下|显示|顯示|读取一下)?(?:手机|手機)?(?:当前|當前|目前)?(?:的)?(?:页面|頁面|屏幕|螢幕|画面|畫面|读屏|讀屏)(?:内容|內容)?$|^(?:(?:read|show|check) )?(?:(?:the|its) )?(?:current )?(?:phone )?screen$`)
	tapPhone       = regexp.MustCompile(`(?i)^(?:点击|點擊|点按|點按|tap\b)\s*(.+)$`)
	typePhone      = regexp.MustCompile(`(?i)^(?:在|向)?(.+?)(?:中|里|裡)?输入\s*(.+)$`)
	typeEnglish    = regexp.MustCompile(`(?i)^type (.+) (?:into|in) (.+)$`)
	swipePhone     = regexp.MustCompile(`(?i)^(?:向|往)?([上下左右])滑[动動]?$|^swipe (up|down|left|right)$`)
	thenPhone      = regexp.MustCompile(`(?i)\s*(?:[，,；;\n]\s*(?:(?:然后|然後|再|then\b)\s*)?|然后|然後|接着|接著|并且|並且|并|並|\b(?:and then|then|and)\b)\s*`)
)

func phoneText(s string) string {
	return strings.Trim(strings.TrimSpace(s), "「」『』“”\"‘’'《》 ")
}
func parsePhoneIntent(text, target string) phoneIntent {
	text = strings.TrimSpace(text)
	mobile, computer := mobileTarget.MatchString(text), computerTarget.MatchString(text)
	if target == "computer" {
		return phoneIntent{target: "computer"}
	}
	if target != "phone" {
		// Questions about the workbench and phone tools need the normal
		// Agent with phone_status only, never an application launch.
		if !appRequest.MatchString(text) && !phoneOpRequest.MatchString(text) && phoneQuestion.MatchString(text) {
			return phoneIntent{target: "computer"}
		}
		switch {
		case computer && (mobile || mixedTarget.MatchString(text)):
			return phoneIntent{target: "choose"}
		case computer:
			return phoneIntent{target: "computer"}
		case !mobile && !appRequest.MatchString(text) && !phoneOpRequest.MatchString(text) && !checkPhone.MatchString(text) && !strings.HasPrefix(text, "输入") && !strings.HasPrefix(text, "返回上一页") && !strings.HasPrefix(text, "交还"):
			return phoneIntent{target: "computer"}
		}
	}
	help := phoneIntent{target: "phone"}
	if phoneSensitive.MatchString(text) {
		return phoneIntent{target: "phone", steps: []phoneAction{{name: "handoff", args: object{}}}}
	}
	text = strings.TrimRight(text, "。.!！?？嘛吗嗎吧 ")
	segments := thenPhone.Split(text, 7)
	if len(segments) > 6 {
		return help
	}
	result := help
	for j, s := range segments {
		part := phonePrefix.ReplaceAllString(strings.TrimSpace(s), "")
		a := phoneAction{args: object{}}
		switch {
		case openPhone.MatchString(part) && j == 0:
			query := appPrefix.ReplaceAllString(openPhone.FindStringSubmatch(part)[1], "")
			query = phoneText(appSuffix.ReplaceAllString(query, ""))
			if query == "" || len([]rune(query)) > 100 || strings.ContainsAny(query, "/\\\x00") {
				return help
			}
			a.name, result.query = "open", query
		case checkPhone.MatchString(part):
			a.name, a.expect = "screen", phoneText(checkPhone.FindStringSubmatch(part)[1])
			if a.expect == "" {
				return help
			}
		case screenPhone.MatchString(part):
			a.name = "screen"
		case swipePhone.MatchString(part):
			match := swipePhone.FindStringSubmatch(part)
			direction := strings.ToLower(match[2])
			if direction == "" {
				direction = map[string]string{"上": "up", "下": "down", "左": "left", "右": "right"}[match[1]]
			}
			a.name, a.args["direction"] = "swipe", direction
		case typeEnglish.MatchString(part):
			m := typeEnglish.FindStringSubmatch(part)
			a.name, a.args["target"], a.args["text"] = "type", phoneText(m[2]), phoneText(m[1])
		case typePhone.MatchString(part):
			m := typePhone.FindStringSubmatch(part)
			a.name, a.args["target"], a.args["text"] = "type", phoneText(m[1]), phoneText(m[2])
		case tapPhone.MatchString(part):
			a.name, a.args["target"] = "tap", phoneText(tapPhone.FindStringSubmatch(part)[1])
		case part == "返回" || part == "返回上一页" || part == "返回上一頁" || strings.EqualFold(part, "back"):
			a.name = "back"
		default:
			return help
		}
		result.write = result.write || phoneOp("phone_"+a.name).write
		result.steps = append(result.steps, a)
	}
	return result
}
