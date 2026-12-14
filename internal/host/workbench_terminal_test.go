package host

import (
	"encoding/base64"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/link"
)

func TestWorkbenchTerminalBoundToOneBotAndOneViewer(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	r, _ := openConnectorRuntime(t)
	dir, err := realDir(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	const script = `#!/bin/sh
[ "$1" = resume ] || exit 1
printf 'Resumed %s %s\n' "$1" "$2"
while IFS= read -r msg; do printf 'Received %s\n' "$msg"; done
`
	if err := os.WriteFile(filepath.Join(dir, "codex"), []byte(script), 0o700); err != nil {
		t.Fatal(err)
	}
	t.Setenv("PATH", dir)
	bot, err := r.createBot(t.Context(), botOptions{name: "Coder", workDir: dir})
	if err != nil {
		t.Fatal(err)
	}
	id, part := str(bot["id"]), currentPart(bot)
	const nativeID = "0f8fad5b-d9cb-469f-a165-70867728950e"
	const route = "local-codex-cli"
	if err := r.change(t.Context(), func(st *teamState) error {
		st.bot(id)["model"] = route + "/default"
		st.touchEntity("bots", id)
		st.fields["localAgents"] = object{"sessions": object{part: object{"route": route, "cliSessionId": nativeID, "cwd": dir}}}
		st.touch("localAgents")
		return nil
	}); err != nil {
		t.Fatal(err)
	}

	view := &workbenchTerminal{r: r}
	t.Cleanup(view.Close)
	other := &workbenchTerminal{r: r}
	t.Cleanup(other.Close)
	call := func(viewer *workbenchTerminal, method string, req object, want string) any {
		t.Helper()
		result, err := viewer.Call(t.Context(), method, mustJSON(req))
		var fault *link.CallError
		if (want == "" && err != nil) || (want != "" && (!errors.As(err, &fault) || fault.Code != want)) {
			t.Fatalf("%s: want %q, got %v", method, want, err)
		}
		return result
	}
	open := object{"botId": id, "sessionId": part, "agent": route, "cwd": "/", "command": "/bin/false"}
	call(view, "native.open", object{"botId": id, "sessionId": "other", "agent": route}, "bot/refused")
	call(view, "native.open", object{"botId": id, "sessionId": part, "agent": "local-claude-code"}, "bot/refused")
	call(view, "native.open", object{"botId": id, "sessionId": part, "agent": route, "workItemId": "unexpected"}, "INVALID_PARAMS")
	info := obj(call(view, "native.open", open, ""))
	terminal := str(info["terminalId"])
	if terminal == "" || info["nativeId"] != nil || info["cwd"] != dir || !r.terminals.holds(part) {
		t.Fatalf("did not open the bound terminal: %+v", info)
	}
	if again := obj(call(view, "native.open", open, "")); again["terminalId"] != terminal || !yes(again["reused"]) {
		t.Fatalf("failed to reattach: %+v", again)
	}
	call(view, "native.open", object{"botId": id, "sessionId": "other", "agent": route}, "SCOPE_DENIED")
	call(other, "native.open", open, "bot/refused")
	for _, method := range []string{"native.read", "native.write", "native.resize", "native.history", "native.close"} {
		call(other, method, object{"terminalId": terminal}, "SCOPE_DENIED")
		call(view, method, object{"terminalId": "unrelated"}, "SCOPE_DENIED")
	}
	call(view, "native.resize", object{"terminalId": terminal, "cols": 120, "rows": 42}, "")
	call(view, "native.write", object{"terminalId": terminal, "data": "remote input\r"}, "")
	var output strings.Builder
	cursor := 0
	for deadline := time.Now().Add(3 * time.Second); time.Now().Before(deadline); {
		frame := call(view, "native.read", object{"terminalId": terminal, "cursor": cursor, "waitMs": 300}, "").(cli.TerminalRead)
		data, err := base64.StdEncoding.DecodeString(frame.Data)
		if err != nil || frame.Start != cursor || frame.Cols != 120 || frame.Rows != 42 {
			t.Fatalf("invalid terminal read: %+v, %v", frame, err)
		}
		cursor = frame.Cursor
		output.Write(data)
		if strings.Contains(output.String(), "Received remote input") {
			break
		}
	}
	if !strings.Contains(output.String(), "Received remote input") || !strings.Contains(output.String(), "Resumed resume "+nativeID) {
		t.Fatalf("wrong native session output %q", output.String())
	}
	call(view, "native.history", object{"terminalId": terminal}, "")
	call(view, "native.close", object{"terminalId": terminal}, "")
	call(view, "native.close", object{"terminalId": terminal}, "")
	call(view, "native.open", open, "SESSION_CLOSED")
	if r.terminals.holds(part) {
		t.Fatal("handback left the chat blocked")
	}
	call(other, "native.open", open, "")
	other.Close()
	if r.terminals.holds(part) {
		t.Fatal("revocation left the chat blocked")
	}
	call(other, "native.open", open, "SESSION_CLOSED")
	changed := &workbenchTerminal{r: r}
	t.Cleanup(changed.Close)
	info = obj(call(changed, "native.open", open, ""))
	if err := r.change(t.Context(), func(st *teamState) error {
		st.bot(id)["permission"] = "read-only"
		st.touchEntity("bots", id)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	call(changed, "native.write", object{"terminalId": info["terminalId"], "data": "after permission change"}, "SESSION_CLOSED")
	if r.terminals.holds(part) {
		t.Fatal("permission change did not release the remote PTY")
	}
}
