package host

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
	"github.com/renjiegod/godbot/internal/turns"
	"github.com/renjiegod/godbot/internal/workbench"
)

func TestRemoteGroupDeliveryRecoversReceiptAndIsolatesMemberships(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	dest, model := newPhoneFixture(t)
	ctx, cancel := context.WithTimeout(t.Context(), 15*time.Second)
	defer cancel()
	dest.r.SetTeam(telegramIMTeam(dest.r))
	if err := dest.r.engine.Start(ctx); err != nil {
		t.Fatal(err)
	}
	model.Respond(func(_ context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), "group question") {
			return "group answer"
		}
		return "Ready."
	})
	transport := &testBotLink{receiver: dest.r, machine: workbench.BotMachine{ID: "d-aaaaaaaaaaaaaaaaaaaaaa", Name: "Office", Grant: "pair:original"}, lost: true}
	source.remoteBots.links = transport
	target, grant := botAddress(transport.machine.ID, dest.bot), remoteGroupGrant(transport.machine)
	const marker = "synthetic-private-group-983"
	if err := source.setSecret(ctx, "FIXTURE", marker, "Fixture"); err != nil {
		t.Fatal(err)
	}
	for _, membership := range []string{"first", "first", "rejoined"} {
		text := "group question " + marker + " ?token=fake-test-token " + source.home.Dir
		answer, err := source.deliverRemoteGroup(ctx, "room", target, membership, grant, text)
		if err != nil || answer != "group answer" {
			t.Fatalf("group reply %q, %v", answer, err)
		}
	}
	requests := transport.delivered
	rows := dest.r.engine.InboxRows()
	if len(requests) != 3 || len(rows) != 3 || rows[0].Conversation == dest.sid ||
		rows[0].Conversation != rows[1].Conversation || rows[1].Conversation == rows[2].Conversation {
		t.Fatal("lost receipt duplicated delivery or group membership crossed conversations")
	}
	for _, req := range requests {
		if req.ReplyToUser || req.AcceptsReplyFiles || len(req.AttachmentIDs) > 0 ||
			strings.Contains(req.Message, marker) || strings.Contains(req.Message, "fake-test-token") ||
			strings.Contains(req.Message, source.home.Dir) {
			t.Fatal("remote group delivery leaked local data or enabled attachments")
		}
	}
}

type groupReceiptLink struct {
	testBotLink
	call func(action string, raw json.RawMessage) (json.RawMessage, error)
}

func (l *groupReceiptLink) CallBots(_ context.Context, machine workbench.BotMachine, action string, raw json.RawMessage) (json.RawMessage, error) {
	if machine != l.machine {
		return nil, workbench.ErrBotGrantUnavailable
	}
	return l.call(action, raw)
}

func TestRemoteGroupDeliveryChecksEnrollmentAndVisibilityBeforeSending(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	transport := &groupReceiptLink{testBotLink: testBotLink{machine: workbench.BotMachine{
		ID: testBotLinkPeerDevice, Grant: "account:original", AccountDeviceID: "peer",
	}}}
	source.remoteBots.links = transport
	address := botAddress(transport.machine.ID, "reviewer")
	grant := remoteGroupGrant(transport.machine)
	transport.call = func(string, json.RawMessage) (json.RawMessage, error) {
		t.Fatal("contacted a different enrollment")
		return nil, nil
	}
	reject := func() {
		t.Helper()
		if got, err := source.deliverRemoteGroup(t.Context(), "room", address, "joined", grant, "question"); err == nil || got != "" {
			t.Fatal("accepted an unavailable member")
		}
	}
	transport.machine.Grant = "account:replacement"
	reject()
	transport.machine.Grant = "account:original"
	transport.machine.AccountDeviceID = "other"
	reject()
	transport.machine.AccountDeviceID = "peer"
	for _, failure := range []error{nil, errors.New("offline")} {
		transport.call = func(action string, _ json.RawMessage) (json.RawMessage, error) {
			if action != "directory" {
				t.Fatal("sent group text to a missing or hidden member")
			}
			return json.RawMessage(`{"bots":[]}`), failure
		}
		reject()
	}
}

func TestRemoteGroupDeliveryRejectsInvalidReceipts(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	l := &groupReceiptLink{}
	source.remoteBots.links = l
	request := turns.RemoteBotRequest{ID: "test-request"}
	for _, bad := range []turns.RemoteBotReceipt{
		{ID: "other", Conversation: "c", State: turns.RowReplied},
		{ID: request.ID, State: turns.RowReplied},
		{ID: request.ID, Conversation: "c", State: turns.RowReplied, AttachmentIDs: []string{"unexpected"}},
		{ID: request.ID, Conversation: "c", State: "unknown"},
		{ID: request.ID, Conversation: "c", State: turns.RowBlocked},
		{ID: request.ID, Conversation: "c", State: turns.RowStopped},
	} {
		l.call = func(string, json.RawMessage) (json.RawMessage, error) {
			bad.Reply = "untrusted"
			return mustJSON(bad), nil
		}
		if reply, err := source.remoteBots.groupReply(ctx, l.machine, request); err == nil || ctx.Err() != nil || reply != "" {
			t.Fatalf("accepted invalid receipt %+v", bad)
		}
	}
	l.call = func(action string, _ json.RawMessage) (json.RawMessage, error) {
		if action == "deliver" {
			return mustJSON(turns.RemoteBotReceipt{ID: request.ID, Conversation: "c", State: turns.RowAccepted}), nil
		}
		return mustJSON(turns.RemoteBotReceipt{ID: request.ID, Conversation: "other", State: turns.RowReplied, Reply: "untrusted"}), nil
	}
	if reply, err := source.remoteBots.groupReply(ctx, l.machine, request); err == nil || ctx.Err() != nil || reply != "" {
		t.Fatal("accepted a reply from a different conversation")
	}
}

func TestRemoteGroupDeliveryCancellationAndRefusal(t *testing.T) {
	source, _ := openConnectorRuntime(t)
	l := &groupReceiptLink{}
	source.remoteBots.links = l
	ctx, cancel := context.WithCancel(t.Context())
	defer cancel()
	req := turns.RemoteBotRequest{ID: "test-request"}
	l.call = func(string, json.RawMessage) (json.RawMessage, error) {
		cancel()
		return mustJSON(turns.RemoteBotReceipt{ID: req.ID, Conversation: "c", State: turns.RowReplied, Reply: "late"}), nil
	}
	if reply, err := source.remoteBots.groupReply(ctx, l.machine, req); !errors.Is(err, context.Canceled) || reply != "" {
		t.Fatal("accepted reply after cancellation")
	}
	l.call = func(action string, _ json.RawMessage) (json.RawMessage, error) {
		if action != "deliver" {
			t.Fatal("retried a refused message")
		}
		return nil, &link.CallError{Code: "FORBIDDEN", Message: "unsafe text"}
	}
	if reply, err := source.remoteBots.groupReply(t.Context(), l.machine, req); err == nil || reply != "" || strings.Contains(err.Error(), "unsafe text") {
		t.Fatal("did not stop safely after refusal")
	}
}
