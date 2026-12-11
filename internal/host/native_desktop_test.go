package host

import (
	"bytes"
	"context"
	"encoding/base64"
	"image"
	"image/png"
	"os"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/computer"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func TestNativeDesktopCarriesTheApprovedWindowThroughTheOwnerTurn(t *testing.T) {
	ctx := t.Context()
	model := fakemessages.Start(t)
	home, err := store.OpenHome(ctx, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer home.Close()
	profile := object{"api": "anthropic-messages", "baseURL": model.URL, "apiKeyEnv": "FIXTURE_KEY",
		"models": []object{{"id": "image-model", "input": []string{"text", "image"}}}}
	if err := home.Write(ctx, func(tx *store.WriteTx) error {
		return tx.PutModelConfig("llm-pi-ai", mustJSON(object{"id": "llm-pi-ai",
			"config": object{"providers": object{"fixture": profile}}}))
	}); err != nil {
		t.Fatal(err)
	}
	var encoded bytes.Buffer
	if err := png.Encode(&encoded, image.NewRGBA(image.Rect(0, 0, 2, 2))); err != nil {
		t.Fatal(err)
	}
	const (
		observeCall = "toolu_desktop_fixture_observe"
		inputCall   = "toolu_desktop_fixture_input"
		prompt      = "Use my desktop fixture for one operation."
		remote      = "Request the desktop fixture through the shared route."
		answer      = "The control in the selected window changed."
	)
	window := strings.Repeat("a", 64)
	requests := make(chan computer.BotWindowObservationRequest, 2)
	observer := &fixtureWindowObserver{observe: func(_ context.Context, req computer.BotWindowObservationRequest) (computer.BotWindowObservationResult, error) {
		requests <- req
		return computer.BotWindowObservationResult{Window: window, PNG: bytes.Clone(encoded.Bytes()), Width: 2, Height: 2}, nil
	}}
	r, err := Open(ctx, Config{Home: home, ComputerService: observer,
		Keys: VaultKeys{Home: home, Env: func(name string) (string, bool) { return "fixture-key", name == "FIXTURE_KEY" }}})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	bot, err := r.createBot(ctx, botOptions{name: "Native desktop fixture", model: "fixture/image-model", workDir: t.TempDir()})
	if err != nil {
		t.Fatal(err)
	}
	botID := str(bot["id"])
	sid := (teamView{r}).ChatOf(botID)
	root, err := os.OpenRoot(home.Dir)
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	service := team.NewService(team.NewRepository(home, root), team.Config{Writer: r})
	r.SetTeam(service)
	call := func(caller team.Caller, endpoint string, body object) team.Reply {
		return service.Call(ctx, caller, team.Request{Endpoint: endpoint, Payload: mustJSON(body)})
	}
	ownerCall := func(endpoint string, body object) {
		t.Helper()
		if result := call(team.BrowserOwner, endpoint, body); !result.OK {
			t.Fatalf("%s: %+v", endpoint, result.Error)
		}
	}
	ownerCall("update-bot", object{"id": botID, "private": true, "permission": "workspace-write"})
	ownerCall("computer-set-level", object{"botId": botID, "level": "background", "perBot": true})
	model.Respond(func(_ context.Context, req fakemessages.Call) any {
		input := req.LastUserInput()
		if strings.Contains(input, remote) {
			if slices.Contains(req.ToolNames(), nativeDesktopToolName) || strings.Contains(string(req.Body), base64.StdEncoding.EncodeToString(encoded.Bytes())) {
				t.Error("desktop evidence or its tool escaped the owner turn")
			}
			return "Shared reply."
		}
		if strings.Contains(input, `"type":"image"`) {
			if !slices.Equal(req.ToolNames(), []string{nativeDesktopToolName}) {
				t.Errorf("unexpected tools on a model request containing a window frame: %v", req.ToolNames())
			}
			if strings.Contains(input, inputCall) {
				return answer
			}
			return []map[string]any{fakemessages.ToolUse(inputCall, nativeDesktopToolName, object{
				"action": object{"kind": "pressElement", "x": 0.4, "y": 0.6},
			})}
		}
		if strings.Contains(input, prompt) && slices.Contains(req.ToolNames(), nativeDesktopToolName) {
			return []map[string]any{fakemessages.ToolUse(observeCall, nativeDesktopToolName, object{})}
		}
		return "Desktop fixture was unavailable."
	})
	wait := func(name string, condition func() bool) {
		t.Helper()
		for deadline := time.Now().Add(5 * time.Second); !condition(); {
			if time.Now().After(deadline) {
				t.Fatalf("timed out waiting for %s", name)
			}
			time.Sleep(10 * time.Millisecond)
		}
	}
	approve := func() computer.BotWindowObservationRequest {
		t.Helper()
		var id any
		wait("desktop approval", func() bool {
			for _, row := range r.approvalsView() {
				card := obj(row)
				if card["tool"] == nativeDesktopToolName && card["answerable"] == true {
					id = card["id"]
					return true
				}
			}
			return false
		})
		body := object{"id": id, "choice": "allow"}
		if call(team.PhoneOwner, "approval-answer", body).OK {
			t.Fatal("a phone caller without a paired device approved local input")
		}
		ownerCall("approval-answer", body)
		select {
		case request := <-requests:
			return request
		case <-time.After(5 * time.Second):
			t.Fatal("approval did not reach the provider")
			return computer.BotWindowObservationRequest{}
		}
	}
	ownerCall("send", object{"sessionId": sid, "text": prompt})
	first, second := approve(), approve()
	if first.CallID != observeCall || first.Action != nil || first.Window != "" ||
		second.CallID != inputCall || second.Window != window || second.Action == nil || !second.Action.Background() ||
		first.Turn != second.Turn || second.Step <= first.Step || second.BotID != botID || second.SessionID != sid {
		t.Fatalf("action did not use the previous window from the same owner turn: %+v %+v", first, second)
	}
	wait("Bot desktop result", func() bool {
		events, err := r.db.Read(ctx, sid, 0)
		if err != nil {
			t.Fatal(err)
		}
		log := mustJSON(events)
		if bytes.Contains(log, []byte(base64.StdEncoding.EncodeToString(encoded.Bytes()))) || bytes.Contains(log, []byte(window)) {
			t.Fatal("the desktop frame or selection token was persisted")
		}
		return bytes.Contains(log, []byte(answer))
	})
	if err := r.send(team.WithRPCCaller(ctx, team.RemotePeer), object{"sessionId": sid, "text": remote}); err != nil {
		t.Fatal(err)
	}
	wait("shared turn", func() bool {
		for _, req := range model.Calls() {
			if strings.Contains(req.LastUserInput(), remote) {
				return true
			}
		}
		return false
	})
}
