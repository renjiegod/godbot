package host

import (
	"context"
	"encoding/json"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/computer"
	"github.com/renjiegod/godbot/internal/link"
)

// Each approved viewer is pinned to the first current Bot conversation it
// opens. A browser lease stays on the target and is released with that viewer.
type workbenchBrowser struct {
	r                *Runtime
	mu               sync.Mutex
	bot, part, lease string
	closed           bool
}

func (r *Runtime) newWorkbenchBrowser() computer.WorkbenchControl {
	return &workbenchBrowser{r: r}
}

func (b *workbenchBrowser) Call(ctx context.Context, method string, raw json.RawMessage) (any, error) {
	var req object
	if method != "browser.call" || json.Unmarshal(raw, &req) != nil {
		return nil, &link.CallError{Code: "INVALID_PARAMS", Message: "Invalid browser request"}
	}
	action := str(req["action"])
	switch action {
	case "browser.status", "browser.open", "browser.frame", "browser.take", "browser.input", "browser.release", "browser.close":
	default:
		return nil, &link.CallError{Code: "SCOPE_DENIED", Message: "This browser action is unavailable"}
	}
	b.r.updateDrain.RLock()
	defer b.r.updateDrain.RUnlock()
	if b.r.updateDraining {
		return nil, &link.CallError{Code: "SESSION_CLOSED", Message: "Godbot is restarting after an update."}
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	bot, part := str(req["botId"]), str(req["sessionId"])
	if b.closed || ctx.Err() != nil || (b.bot != "" && (bot != b.bot || part != b.part)) {
		return nil, &link.CallError{Code: "SESSION_CLOSED", Message: "Reopen this Bot's browser"}
	}
	// Never accept a lease supplied by another page or session.
	req["lease"] = b.lease
	result, err := b.r.browserDispatch(ctx, req)
	if err != nil {
		return nil, &link.CallError{Code: "BROWSER_ERROR", Message: err.Error()}
	}
	b.bot, b.part = bot, part
	switch action {
	case "browser.take":
		b.lease = str(result["lease"])
		result["lease"] = true
	case "browser.close", "browser.release":
		b.lease = ""
	case "browser.frame":
		if result["control"] != "mine" {
			b.lease = ""
		}
	}
	return result, nil
}

func (b *workbenchBrowser) Close() {
	b.mu.Lock()
	defer b.mu.Unlock()
	b.closed = true
	if b.lease != "" {
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer cancel()
		_, _ = b.r.browserDispatch(ctx, object{"action": "browser.release", "botId": b.bot, "sessionId": b.part, "lease": b.lease})
		b.lease = ""
	}
}
