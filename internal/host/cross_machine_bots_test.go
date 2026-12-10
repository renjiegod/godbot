package host

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

type testBotLink struct {
	receiver       *Runtime
	machine        workbench.BotMachine
	lost           bool
	admitted       []string
	machineLookups int
}

func (l *testBotLink) BotMachines(context.Context) ([]workbench.BotMachine, error) {
	l.machineLookups++
	return []workbench.BotMachine{l.machine}, nil
}

func (l *testBotLink) CallBots(ctx context.Context, m workbench.BotMachine, action string, payload json.RawMessage) (json.RawMessage, error) {
	if m.ID != l.machine.ID || m.Grant != l.machine.Grant {
		return nil, workbench.ErrBotGrantUnavailable
	}
	value, err := l.receiver.incomingBotCall(ctx, link.Request{DeviceID: "d-bbbbbbbbbbbbbbbbbbbbbb"}, action, payload)
	if err != nil {
		return nil, err
	}
	if action == "deliver" {
		id := value.(turns.RemoteBotReceipt).ID
		l.admitted = append(l.admitted, id)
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
