package host

import (
	"errors"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
)

// The owner and paired viewers share one page. Lease tests do not need to
// launch a real browser or connect to an existing user profile.
type workbenchPage struct{ botBrowser }

func (*workbenchPage) Alive() bool  { return true }
func (*workbenchPage) Close() error { return nil }

func TestWorkbenchBrowserScopeAndHandback(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	if err := r.bootstrap(ctx); err != nil {
		t.Fatal(err)
	}
	var botID, part string
	r.read(func(st *teamState) {
		botID = st.mainBotIDs()[0]
		part = currentPart(st.bot(botID))
	})
	page, err := r.browsers.entry(botID)
	if err != nil {
		t.Fatal(err)
	}
	page.page = &workbenchPage{}
	viewer := r.newWorkbenchBrowser()
	t.Cleanup(viewer.Close)
	req := object{"botId": botID, "sessionId": part}
	call := func(action, code string) object {
		t.Helper()
		req["action"] = action
		result, err := viewer.Call(ctx, "browser.call", mustJSON(req))
		var fault *link.CallError
		if (code == "" && err != nil) || (code != "" && (!errors.As(err, &fault) || fault.Code != code)) {
			t.Fatalf("%s: want %q, got %v", action, code, err)
		}
		return obj(result)
	}
	call("browser.teaching.remove", "SCOPE_DENIED")
	call("provider-usage", "SCOPE_DENIED")
	req["sessionId"] = "archived"
	call("browser.status", "BROWSER_ERROR")
	req["sessionId"] = part
	if !yes(call("browser.status", "")["open"]) {
		t.Fatal("target's open page not visible")
	}
	req["botId"] = "another"
	call("browser.status", "SESSION_CLOSED")
	req["botId"] = botID
	local := func(action, lease string) string {
		t.Helper()
		value, err := r.browserDispatch(ctx, object{"botId": botID, "sessionId": part, "action": action, "lease": lease})
		if err != nil {
			t.Fatal(err)
		}
		return str(value["lease"])
	}
	owner := local("browser.take", "")
	req["lease"] = owner
	call("browser.release", "BROWSER_ERROR")
	call("browser.close", "BROWSER_ERROR")
	call("browser.take", "BROWSER_ERROR")
	local("browser.release", owner)
	if call("browser.take", "")["lease"] != true {
		t.Fatal("control receipt must not expose the browser lease")
	}
	call("browser.release", "")
	call("browser.take", "")
	viewer.Close()
	call("browser.take", "SESSION_CLOSED")
	if local("browser.take", "") == "" {
		t.Fatal("ending a remote session must release the page")
	}
}
