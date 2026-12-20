package host

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/browser"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/team"
)

func TestBrowserGrantScope(t *testing.T) {
	bot := object{}
	for _, bad := range []any{true, []any{nil}, []any{object{"site": "bad/path", "kinds": []string{"post"}}}, []any{object{"site": "*", "kinds": []string{"payment"}}}} {
		if err := setBrowserGrants(bot, bad); err == nil {
			t.Fatalf("accepted %v", bad)
		}
	}
	if err := setBrowserGrants(bot, []any{object{"site": "Example.COM", "kinds": []any{"post"}, "until": 123}}); err != nil {
		t.Fatal(err)
	}
	a := browser.Action{Host: "sub.example.com", Kind: "post"}
	if !browserGranted(bot, a, 122) || browserGranted(bot, a, 123) {
		t.Fatal("grant time")
	}
	a.Host = "notexample.com"
	if browserGranted(bot, a, 122) {
		t.Fatal("matched outside the granted site")
	}
	a.Host = "example.com"
	a.Kind = "upload"
	if browserGranted(bot, a, 122) {
		t.Fatal("grant allowed wrong kind")
	}
	if err := setBrowserGrants(bot, nil); err != nil || bot["browserGrants"] != nil {
		t.Fatal("grant was not removed")
	}
}

func TestBrowserToolsOnIsolatedPage(t *testing.T) {
	if browser.FindExecutable() == "" {
		t.Skip("Chromium is required")
	}
	t.Setenv("GODBOT_TEST", "1")
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, req *http.Request) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		if req.URL.Path == "/other" {
			fmt.Fprint(w, "<title>Other page</title><h2>Next page</h2>")
			return
		}
		fmt.Fprint(w, `<!doctype html><title>Fixture</title>
			<input aria-label="Name" oninput="document.title = this.value">
			<select aria-label="Color" onchange="document.title=this.value"><option>red</option><option value="b">blue</option></select>
			<input aria-label="File" type="file" onchange="document.title=this.files[0].name+':'+this.files[0].size">
			<button onclick="document.title='clicked'">Test</button>
			<button onclick="document.title='deleted'">Delete</button>
			<button onclick="document.title='paid'">Pay</button>
			<input placeholder="Password" type="password">
			<a href="/other" target="_blank">New tab</a>
			<a href="/other">Follow</a>
			<button onclick="document.title='sent'">Send</button>
			<input aria-label="Trap" oninput="document.querySelector('button').focus()">
			<a href="file:///invalid">Unsafe</a>
			<form method="post"><input placeholder="Order name"><button>Pay</button></form>`)
	}))
	defer server.Close()
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	if err := r.bootstrap(ctx); err != nil {
		t.Fatal(err)
	}
	dir := filepath.Join(r.home.Dir, "workspace")
	if err := os.MkdirAll(dir, 0700); err != nil {
		t.Fatal(err)
	}
	var botID, part string
	if err := r.change(ctx, func(st *teamState) error {
		botID = st.mainBotIDs()[0]
		bot := st.bot(botID)
		part = currentPart(bot)
		bot["workDir"] = dir
		st.touchEntity("bots", botID)
		return setBrowserGrants(bot, []any{object{"site": "127.0.0.1", "kinds": []string{"upload", "delete"}}})
	}); err != nil {
		t.Fatal(err)
	}
	tool := func(name string, args object) (agent.ToolResult, error) {
		return (teamTools{r}).RunTeamTool(ctx, agent.ToolCall{SessionID: part, Name: "browser_" + name, CallID: "test-" + name, Arguments: mustJSON(args)})
	}
	call := func(name string, args object, want string) string {
		t.Helper()
		result, err := tool(name, args)
		if err != nil || len(result.Content) == 0 || !strings.Contains(result.Content[0].Text, want) {
			t.Fatalf("%s wanted %q: %+v %v", name, want, result.Content, err)
		}
		return result.Content[0].Text
	}
	reject := func(name string, args object, want string) {
		t.Helper()
		if _, err := tool(name, args); err == nil || !strings.Contains(err.Error(), want) {
			t.Fatalf("%s expected %s, got %v", name, want, err)
		}
	}
	call("snapshot", object{}, "BROWSER_NOT_ENABLED")
	if _, err := r.browserDispatch(ctx, object{"action": "browser.open", "botId": botID, "sessionId": part, "target": "local"}); err != nil {
		t.Fatal(err)
	}
	call("status", object{}, "BROWSER_READY")
	page := call("open", object{"url": server.URL}, "Fixture")
	ref := func(name string) string {
		t.Helper()
		m := regexp.MustCompile(`"` + name + `" \[ref=(e\d+)\]`).FindStringSubmatch(page)
		if len(m) == 0 {
			t.Fatalf("missing %s: %s", name, page)
		}
		return m[1]
	}
	reject("type", object{"ref": ref("Password"), "text": "fixture"}, "browser_handoff")
	reject("click", object{"ref": ref("Pay")}, "browser_handoff")
	reject("click", object{"ref": ref("Unsafe")}, "HTTP")
	reject("type", object{"ref": ref("Trap"), "text": "test", "submit": true}, "Enter was not pressed")
	reject("click", object{"ref": ref("Test")}, "Check browser_snapshot")
	page = call("snapshot", object{}, "Title: Fixture")
	reject("type", object{"ref": ref("Order name"), "text": "test", "submit": true}, "browser_handoff")
	reject("click", object{"ref": ref("Send")}, "not approved")
	old := ref("Name")
	page = call("type", object{"ref": old[1:], "text": "typed"}, "Title: typed")
	reject("type", object{"ref": old, "text": "stale"}, "snapshot")
	page = call("type", object{"ref": ref("Name"), "text": "entered", "submit": true}, "Title: entered")
	page = call("press", object{"key": "Tab"}, "[ref=")
	page = call("select", object{"ref": ref("Color"), "values": []string{"b"}}, "Title: b")
	file := filepath.Join(dir, "fixture.txt")
	if err := os.WriteFile(file, []byte("test"), 0600); err != nil {
		t.Fatal(err)
	}
	reject("upload", object{"ref": ref("File"), "paths": []string{"relative"}}, "workspace")
	outside := filepath.Join(t.TempDir(), "outside")
	if err := os.WriteFile(outside, []byte("outside"), 0600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(dir, "link")
	if err := os.Symlink(outside, link); err == nil {
		reject("upload", object{"ref": ref("File"), "paths": []string{link}}, "workspace")
	}
	page = call("upload", object{"ref": ref("File"), "paths": []string{file}}, "Title: fixture.txt:4")
	page = call("click", object{"ref": ref("Test")}, "Title: clicked")
	call("click", object{"ref": ref("Delete"), "confirm": true}, "Nothing deleted")
	page = call("snapshot", object{}, "Title: clicked")
	page = call("click", object{"ref": ref("Delete"), "confirm": true}, "Title: deleted")
	shot, err := tool("screenshot", object{})
	if err != nil || len(shot.Content) != 2 || shot.Content[1].Type != llm.BlockImage || len(shot.Content[1].Attachment) == 0 {
		t.Fatalf("missing screenshot: %v", err)
	}
	reject("tabs", object{"action": "close", "index": 0}, "last")
	call("click", object{"ref": ref("New tab")}, "Title: deleted")
	call("tabs", object{"action": "list"}, "[1]")
	call("tabs", object{"action": "select", "index": 1}, "Next page")
	page = call("tabs", object{"action": "close", "index": 1}, "Title: deleted")
	call("click", object{"ref": ref("Follow")}, "Next page")
	page = call("back", object{}, "New tab")
	call("handoff", object{"reason": "captcha", "note": "Help"}, "Waiting")
	if hold := obj(r.browsers.legacyHolds()[botID]); hold["callId"] != "test-handoff" || hold["by"] != "bot" {
		t.Fatalf("missing handoff: %v", hold)
	}
	call("click", object{"ref": ref("Test")}, "Waiting")
	reply := r.legacyBrowserEndpoint(ctx, team.BrowserOwner, "browser-give-back", object{"botId": botID, "callId": "stale", "outcome": "skip"})
	if reply.Error == nil || reply.Error.Code != "bot/stale" {
		t.Fatal("answered a different card")
	}
	call("resume", object{}, "yours")
	if r.browsers.legacyHolds()[botID] != nil {
		t.Fatal("still held")
	}
	call("snapshot", object{}, "[ref=")
	call("handoff", object{"reason": "login"}, "Waiting")
	if reply := r.legacyBrowserEndpoint(ctx, team.BrowserOwner, "browser-takeover", object{"botId": botID}); !reply.OK {
		t.Fatal(reply.Error)
	}
	call("resume", object{}, "BROWSER_TAKEN_OVER")
	if obj(r.browsers.legacyHolds()[botID])["by"] != "user" {
		t.Fatal("user hold was lost")
	}
	if reply := r.legacyBrowserEndpoint(ctx, team.BrowserOwner, "browser-give-back", object{"botId": botID, "callId": "test-handoff", "outcome": "done"}); !reply.OK {
		t.Fatal(reply.Error)
	}
	if reply := r.legacyBrowserEndpoint(ctx, team.BrowserOwner, "browser-give-back", object{"botId": botID, "callId": "test-handoff", "outcome": "done"}); reply.Error == nil || reply.Error.Code != "bot/stale" {
		t.Fatal("duplicate handoff was accepted")
	}
}
