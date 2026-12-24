package host

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

type testBotLink struct {
	receiver       *Runtime
	machine        workbench.BotMachine
	lost           bool
	admitted       []string
	machineLookups int
	delivered      []turns.RemoteBotRequest
}

const testBotLinkPeerDevice = "d-bbbbbbbbbbbbbbbbbbbbbb"

func (l *testBotLink) BotMachines(context.Context) ([]workbench.BotMachine, error) {
	l.machineLookups++
	return []workbench.BotMachine{l.machine}, nil
}

func (l *testBotLink) CallBots(ctx context.Context, m workbench.BotMachine, action string, payload json.RawMessage) (json.RawMessage, error) {
	if m.ID != l.machine.ID || m.Grant != l.machine.Grant {
		return nil, workbench.ErrBotGrantUnavailable
	}
	value, err := l.receiver.incomingBotCall(ctx, link.Request{DeviceID: testBotLinkPeerDevice}, action, payload)
	if err != nil {
		return nil, err
	}
	if action == "deliver" {
		id := value.(turns.RemoteBotReceipt).ID
		l.admitted = append(l.admitted, id)
		var request turns.RemoteBotRequest
		if err := json.Unmarshal(payload, &request); err != nil {
			return nil, err
		}
		l.delivered = append(l.delivered, request)
		if l.lost {
			l.lost = false
			return nil, errors.New("test: acceptance response lost")
		}
	}
	return json.Marshal(value)
}

func TestCrossMachineAddressRoundTrip(t *testing.T) {
	machine := "d-aaaaaaaaaaaaaaaaaaaaaa"
	for _, bot := range []string{"bot-example", "legacy/part", "bot%20x", "测试"} {
		target := botAddress(machine, bot)
		for _, input := range []string{target, "@[Read-only · Office](" + target + ")"} {
			m, b, remote := remoteAddress(input)
			if !remote || m != machine || b != bot {
				t.Fatalf("address roundtrip %q: %q, %q", input, m, b)
			}
		}
	}
	if _, _, remote := remoteAddress("Review Bot"); remote {
		t.Fatal("local name treated as remote")
	}
	for _, input := range []string{botAddressPrefix + "invalid/bot", botAddressPrefix + machine + "/%00", botAddressPrefix + machine + "/", botAddressPrefix + machine + "/a/b"} {
		if m, _, remote := remoteAddress(input); m != "" || !remote {
			t.Fatalf("invalid remote address accepted: %q", input)
		}
	}
}

func TestCrossMachinePreUpgradeHistoryFindsSenderConversation(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	bot, err := r.createBot(ctx, botOptions{name: "Receiver"})
	if err != nil {
		t.Fatal(err)
	}
	// Query from the receiver's local chat. The incoming conversation can
	// already be running as a remote Bot, which cannot call read_own_chat.
	local := teamView{r}.ChatOf(str(bot["id"]))
	req := turns.RemoteBotRequest{ID: "prior", BotID: str(bot["id"]), FromBotID: "session-bot", FromName: "Dispatch",
		Thread: "session-original", Message: "Prior request"}
	accepted, err := r.engine.ReceiveRemoteBot(ctx, "account:private:peer", req)
	if err != nil {
		t.Fatal(err)
	}
	row := r.engine.InboxRows()[0]
	// This is what the old host wrote before it included senderConversation.
	before := "[Message from Dispatch]\nPrior request"
	_, err = r.db.Append(ctx, accepted.Conversation, session.Draft{Type: session.TypeUserMessage, SurfaceOp: session.Append, Data: llm.Message{
		ID: r.cfg.NewID(), Role: llm.RoleUser, Content: []llm.Block{llm.Text(before)},
		Source: mustJSON(turns.Source{Kind: turns.KindBot, Form: "relay", Role: "request", SenderName: "Dispatch", SenderSessionID: row.Args.From, ExchangeID: row.ID}),
	}})
	if err != nil {
		t.Fatal(err)
	}
	history, err := chatTool(t, r, local, "read_own_chat", object{"conversation": accepted.Conversation, "query": req.Thread})
	if err != nil || !strings.Contains(history, before) || !strings.Contains(history, "sender conversation "+req.Thread) ||
		strings.Contains(history, "account:private") || strings.Contains(history, req.FromBotID) {
		t.Fatalf("legacy chat: %q %v", history, err)
	}
	events, err := r.db.ChatEvents(ctx, accepted.Conversation, 0)
	if err != nil || strings.Contains(string(mustJSON(events)), req.Thread) {
		t.Fatalf("the historical log changed: %v", err)
	}
}

func TestCrossMachineMessageRejectsBotIDAsConversation(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	target, _ := openConnectorRuntime(t)
	ctx := t.Context()
	sender, err := source.createBot(ctx, botOptions{name: "Dispatch"})
	if err != nil {
		t.Fatal(err)
	}
	receiver, err := target.createBot(ctx, botOptions{name: "Reviewer"})
	if err != nil {
		t.Fatal(err)
	}
	senderID, receiverID := str(sender["id"]), str(receiver["id"])
	transport := &testBotLink{receiver: target, machine: workbench.BotMachine{ID: "d-aaaaaaaaaaaaaaaaaaaaaa", Name: "Office", Grant: "pair:original"}}
	source.remoteBots.links = transport
	args := turns.MessageBotArgs{
		To: botAddress(transport.machine.ID, receiverID), Message: "Please review this.",
		RequestID: "review-draft", Conversation: " " + receiverID + " ",
	}
	send := func(sessionID string) (agent.ToolResult, error) {
		return source.messageBot(ctx, agent.ToolCall{SessionID: sessionID, Name: "message_bot", Arguments: mustJSON(args)})
	}
	var toolErr *agent.ToolError
	if got, err := send(senderID); !errors.As(err, &toolErr) || !strings.Contains(toolErr.Message, "Omit conversation") || !strings.Contains(toolErr.Message, "delivery receipt") {
		t.Fatalf("Bot ID as conversation: %+v, %v", got, err)
	}
	if transport.machineLookups != 0 || len(target.engine.InboxRows()) != 0 || len(source.engine.InboxRows()) != 0 {
		t.Fatal("invalid conversation contacted the target or changed an inbox")
	}
	for _, collection := range []string{remotePending, remoteReceipts} {
		if rows, err := source.home.ReadRecords(ctx, collection); err != nil || len(rows) != 0 {
			t.Fatalf("invalid conversation wrote to %s: %v, %v", collection, rows, err)
		}
	}
	args.Conversation = ""
	receipt, err := send(senderID)
	rows := target.engine.InboxRows()
	if err != nil || len(receipt.Content) != 1 || len(rows) != 1 || rows[0].Args.To != receiverID || rows[0].Conversation == "" || rows[0].Conversation == receiverID ||
		!strings.Contains(receipt.Content[0].Text, "Accepted by Reviewer") || !strings.Contains(receipt.Content[0].Text, rows[0].Conversation) {
		t.Fatalf("retry with the same request_id and no conversation: %+v, %v, rows: %+v", receipt, err, rows)
	}
	// A different source thread can name the original recipient conversation using its receipt ID.
	other, err := (teamView{source}).NewBackgroundConversation(ctx, senderID, "New source conversation")
	if err != nil {
		t.Fatal(err)
	}
	args.Conversation = rows[0].Conversation
	args.RequestID = "follow-up"
	if got, err := send(other); err != nil || len(got.Content) != 1 || !strings.Contains(got.Content[0].Text, "Accepted by Reviewer") ||
		!strings.Contains(got.Content[0].Text, args.Conversation) {
		t.Fatalf("follow-up with recipient conversation from receipt: %+v, %v", got, err)
	}
}

func TestCrossMachineOutboxHandlesLostAcceptanceAndGrantReplacement(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	target, _ := openConnectorRuntime(t)
	ctx := t.Context()
	create := func(r *Runtime, name string) string {
		t.Helper()
		row, err := r.createBot(ctx, botOptions{name: name})
		if err != nil {
			t.Fatal(err)
		}
		return str(row["id"])
	}
	sender := create(source, "Dispatch")
	localTwin := create(source, "Reviewer")
	receiver := create(target, "Reviewer")
	private := create(target, "Private")
	if err := target.change(ctx, func(st *teamState) error {
		st.bot(private)["private"] = true
		st.touchEntity("bots", private)
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	l := &testBotLink{receiver: target, machine: workbench.BotMachine{ID: "d-aaaaaaaaaaaaaaaaaaaaaa", Name: "Office", Grant: "pair:original"}, lost: true}
	p := source.remoteBots
	p.links = l
	if got := source.botDirectoryForChat(ctx, team.RemotePeer, sender); got.OK {
		t.Fatal("unauthorized directory request")
	}
	if got := source.botDirectoryForChat(ctx, team.PhoneOwner, sender); got.OK {
		t.Fatal("unverified phone enumerated peers")
	}
	got := source.botDirectoryForChat(team.WithPhoneDevice(ctx, "phone"), team.PhoneOwner, sender)
	if !got.OK || !strings.Contains(string(mustJSON(*got.Value)), receiver) || strings.Contains(string(mustJSON(*got.Value)), private) {
		t.Fatalf("authenticated directory: %v", got)
	}
	call := agent.ToolCall{SessionID: sender, Name: "message_bot"}
	args := turns.MessageBotArgs{To: botAddress(l.machine.ID, receiver), Message: "Please review this.", RequestID: "test-once", ReplyTo: "user"}
	send := func(body turns.MessageBotArgs) (agent.ToolResult, error) {
		call.Arguments = mustJSON(body)
		return source.messageBot(ctx, call)
	}
	receipt, err := send(args)
	if err != nil || !strings.Contains(receipt.Content[0].Text, "unconfirmed") || len(l.admitted) != 1 {
		t.Fatalf("first send: %+v, %v", receipt, err)
	}
	id := l.admitted[0]
	fresh := newRemoteBotMail(source, l)
	defer fresh.close()
	if _, err = fresh.attempt(ctx, id); err != nil {
		t.Fatal(err)
	}
	if len(l.admitted) != 2 || l.admitted[1] != id {
		t.Fatal("retry changed wire ID")
	}
	rows := target.engine.InboxRows()
	if len(rows) != 1 || rows[0].Args.To != receiver || rows[0].Args.To == localTwin {
		t.Fatalf("duplicate or misrouted request: %v", rows)
	}
	replayed, err := send(args)
	if err != nil || !strings.Contains(replayed.Content[0].Text, "Accepted") || len(l.admitted) != 2 {
		t.Fatalf("named retry: %+v %v", replayed, err)
	}
	args.Message = "different"
	if _, err := send(args); err == nil {
		t.Fatal("named request reused with different content")
	}
	args.RequestID = "test-revoke"
	l.lost = true
	if _, err := send(args); err != nil {
		t.Fatal(err)
	}
	id = l.admitted[len(l.admitted)-1]
	l.machine.Grant = "pair:replacement"
	if info, err := fresh.attempt(ctx, id); err != nil || !strings.Contains(info, "ended") {
		t.Fatalf("replay after replacing grant: %q,%v", info, err)
	}
	if len(l.admitted) != 3 {
		t.Fatal("retried after source grant changed")
	}
}

func TestCrossMachineReplyContinuesOnlyItsAcceptedConversation(t *testing.T) {
	ctx, cancel := context.WithTimeout(t.Context(), 10*time.Second)
	defer cancel()
	model := fakemessages.Start(t)
	open := func() *Runtime {
		t.Helper()
		home, err := store.OpenHome(ctx, t.TempDir())
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { home.Close() })
		if err := home.Write(ctx, func(tx *store.WriteTx) error {
			return tx.PutModelConfig("llm-deepseek", mustJSON(object{"id": "llm-deepseek", "config": object{"baseURL": model.URL}}))
		}); err != nil {
			t.Fatal(err)
		}
		r, err := Open(ctx, Config{Home: home, Keys: VaultKeys{Home: home, Env: func(name string) (string, bool) {
			return "fixture-key", name == "DEEPSEEK_API_KEY"
		}}})
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(r.Close)
		r.SetTeam(telegramIMTeam(r))
		// Poll the remote outbox explicitly so the reply arrives after the owner turn.
		if err := r.engine.Start(ctx); err != nil {
			t.Fatal(err)
		}
		return r
	}
	create := func(r *Runtime, name string) string {
		t.Helper()
		bot, err := r.createBot(ctx, botOptions{name: name, model: "deepseek-official/deepseek-flash", workDir: t.TempDir()})
		if err != nil {
			t.Fatal(err)
		}
		return str(bot["id"])
	}
	source, target := open(), open()
	sender := create(source, "Dispatch")
	receiver := create(target, "Reviewer")
	other := create(target, "Other reviewer")
	part := (teamView{source}).ChatOf(sender)
	const machineID = "d-aaaaaaaaaaaaaaaaaaaaaa"
	const originalGrant = "pair:original"
	transport := &testBotLink{receiver: target, machine: workbench.BotMachine{ID: machineID, Name: "Office", Grant: originalGrant}}
	source.remoteBots.links = transport
	reverse := &testBotLink{receiver: source, machine: workbench.BotMachine{ID: testBotLinkPeerDevice, Name: "Home", Grant: originalGrant}}
	target.remoteBots.links = reverse
	address := botAddress(machineID, receiver)
	requests := make(chan fakemessages.Call)
	responses := make(chan any, 1)
	incomingResult := make(chan string, 1)
	const inboundToolID = "toolu_inbound_message"
	const reviewReply = "The package passed the first check."
	model.Respond(func(callCtx context.Context, call fakemessages.Call) any {
		input := call.LastUserInput()
		if call.Session() != part {
			switch {
			case strings.Contains(input, "[Message from Dispatch") && strings.Contains(input, "Review the package."):
				args := turns.MessageBotArgs{To: botAddress(testBotLinkPeerDevice, sender), Message: "An inbound request must not grant an outbound call."}
				return []map[string]any{fakemessages.ToolUse(inboundToolID, "message_bot", args)}
			case strings.Contains(input, inboundToolID):
				incomingResult <- input
			}
			return reviewReply
		}
		if !slices.Contains(call.ToolNames(), "message_bot") || strings.Contains(input, "[Bot team setup]") {
			return reviewReply
		}
		select {
		case requests <- call:
		case <-callCtx.Done():
			return "Fixture stopped."
		case <-ctx.Done():
			return "Fixture stopped."
		}
		select {
		case response := <-responses:
			return response
		case <-callCtx.Done():
			return "Fixture stopped."
		case <-ctx.Done():
			return "Fixture stopped."
		}
	})
	next := func() fakemessages.Call {
		t.Helper()
		select {
		case req := <-requests:
			return req
		case <-ctx.Done():
			t.Fatalf("waiting for source model: %v", ctx.Err())
			return fakemessages.Call{}
		}
	}
	step := 0
	message := func(args turns.MessageBotArgs, reject bool) string {
		t.Helper()
		step++
		id := fmt.Sprintf("toolu_remote_reply_%d", step)
		responses <- []map[string]any{fakemessages.ToolUse(id, "message_bot", args)}
		input := next().LastUserInput()
		var results []struct {
			ID      string `json:"tool_use_id"`
			IsError bool   `json:"is_error"`
			Content []struct{ Text string }
		}
		if err := json.Unmarshal([]byte(input), &results); err != nil || len(results) != 1 || results[0].ID != id ||
			results[0].IsError != reject || len(results[0].Content) != 1 {
			t.Fatalf("message_bot(%+v), want rejected=%v, got %s", args, reject, input)
		}
		return results[0].Content[0].Text
	}
	owner := imTestOwnerRPC(t, source, func([]byte) bool { return true })
	owner("session/prompt", object{"sessionId": part, "requestId": "cross-machine-review", "mode": "queue",
		"content": []llm.Block{llm.Text("Ask @[Reviewer · Office](" + address + ") to review the package.")}})
	next()
	initial := message(turns.MessageBotArgs{To: address, Message: "Review the package.", RequestID: "first-check"}, false)
	responses <- "Waiting for the review."
	if err := source.engine.WaitIdle(ctx, part); err != nil {
		t.Fatalf("owner turn did not finish: %v", err)
	}
	if len(transport.admitted) != 1 {
		t.Fatalf("initial request did not reach the other host: %v", transport.admitted)
	}
	firstID := transport.admitted[0]
	peerID := (link.Request{DeviceID: testBotLinkPeerDevice}).BotSenderID()
	var receipt turns.RemoteBotReceipt
	for {
		var err error
		receipt, err = target.engine.RemoteBotStatus(peerID, firstID)
		if err != nil {
			t.Fatal(err)
		}
		if receipt.State == turns.RowReplied {
			break
		}
		select {
		case <-ctx.Done():
			t.Fatalf("initial remote turn did not reply: %+v", receipt)
		case <-time.After(5 * time.Millisecond):
		}
	}
	if receipt.Reply != reviewReply || !strings.Contains(initial, receipt.Conversation) {
		t.Fatalf("initial accepted conversation or reply missing: %q %+v", initial, receipt)
	}
	select {
	case input := <-incomingResult:
		if !strings.Contains(input, `"is_error":true`) || len(reverse.admitted) != 0 {
			t.Fatalf("incoming request sent an outbound message: %s", input)
		}
	default:
		t.Fatal("missing tool result from the incoming request turn")
	}
	if _, err := source.remoteBots.attempt(ctx, firstID); err != nil {
		t.Fatal(err)
	}
	if input := next().LastUserInput(); !strings.Contains(input, "[Reply from Reviewer") || !strings.Contains(input, reviewReply) {
		t.Fatalf("expected the source continuation to be a remote reply: %s", input)
	}
	request := turns.MessageBotArgs{To: address, Message: "Check the package signature as well.", RequestID: "signature-check"}
	for _, test := range []struct {
		name   string
		change func(*turns.MessageBotArgs)
	}{
		{"different machine", func(a *turns.MessageBotArgs) { a.To = botAddress("d-cccccccccccccccccccccc", receiver) }},
		{"different Bot", func(a *turns.MessageBotArgs) { a.To = botAddress(machineID, other) }},
		{"different conversation", func(a *turns.MessageBotArgs) { a.Conversation = (teamView{target}).ChatOf(receiver) }},
		{"new conversation", func(a *turns.MessageBotArgs) { a.NewConversation = true }},
		{"work delegation", func(a *turns.MessageBotArgs) { a.WorkIntent = "delegate" }},
		{"different reply audience", func(a *turns.MessageBotArgs) { a.ReplyTo = "user" }},
	} {
		args := request
		test.change(&args)
		if result := message(args, true); len(transport.admitted) != 1 {
			t.Fatalf("%s reached the other host: %v (%s)", test.name, transport.admitted, result)
		}
	}
	transport.machine.Grant = "pair:replacement"
	message(request, true)
	if len(transport.admitted) != 1 {
		t.Fatalf("replacement enrollment accepted the request: %v", transport.admitted)
	}
	transport.machine.Grant = originalGrant
	continued := message(request, false)
	if len(transport.admitted) != 2 || !strings.Contains(continued, receipt.Conversation) {
		t.Fatalf("follow-up did not reach the accepted conversation: %q %v", continued, transport.admitted)
	}
	if got := transport.delivered[1].Conversation; got != receipt.Conversation {
		t.Fatalf("wire request targeted %q, want %q", got, receipt.Conversation)
	}
	followup, err := target.engine.RemoteBotStatus(peerID, transport.admitted[1])
	if err != nil || followup.Conversation != receipt.Conversation || len(target.engine.InboxRows()) != 2 {
		t.Fatalf("receiver history did not retain the conversation: %+v %v", followup, err)
	}
	request.Conversation = receipt.Conversation
	if replay := message(request, false); len(transport.admitted) != 2 || !strings.Contains(replay, receipt.Conversation) {
		t.Fatalf("named retry changed delivery: %q %v", replay, transport.admitted)
	}
	responses <- "The follow-up was sent."
	if err := source.engine.WaitIdle(ctx, part); err != nil {
		t.Fatal(err)
	}
}
