package turns

import (
	"context"
	"strings"
	"testing"
)

func remoteTestRequest() RemoteBotRequest {
	return RemoteBotRequest{ID: "request-1", FromBotID: "A", FromName: "Ann", FromMachine: "Other Mac", BotID: "B",
		Thread: "source-chat", Title: "Remote count", Message: "Count the scanners"}
}

func TestRemoteBotAdmissionReplyAndRestart(t *testing.T) {
	h, _, env, _, foreground := inboxPair(t)
	req := remoteTestRequest()
	ctx := t.Context()
	first, err := h.e.ReceiveRemoteBot(ctx, "account:verified-peer", req)
	if err != nil || first.State != RowQueued || first.Conversation == "" || first.Conversation == foreground || first.BotName != "Bea" {
		t.Fatalf("admission %#v %v", first, err)
	}
	replay, err := h.e.ReceiveRemoteBot(ctx, "account:verified-peer", req)
	if err != nil || replay != first || len(h.rows()) != 1 {
		t.Fatalf("idempotent admission %#v %v", replay, err)
	}
	conflict := req
	conflict.NewConversation = true
	if _, err := h.e.ReceiveRemoteBot(ctx, "account:verified-peer", conflict); err == nil {
		t.Fatal("a changed request replayed under the same ID")
	}
	if _, err := h.e.RemoteBotStatus("account:another-peer", req.ID); err == nil {
		t.Fatal("a different authenticated machine could read this request")
	}
	h.exec.script(first.Conversation, streamThen(func(_ context.Context, _ *Step) {
		origin := h.e.CurrentOrigin(first.Conversation)
		if !origin.Unattended || !origin.RemoteBot || origin.Kind != "handoff" || origin.Actor == "owner" {
			t.Errorf("wrong source origin: %+v", origin)
		}
	}, "nine scanners"))
	h.pump()
	h.settle()
	got, err := h.e.RemoteBotStatus("account:verified-peer", req.ID)
	if err != nil || got.Reply != "nine scanners" || got.State != RowReplied || len(h.works()) != 0 {
		t.Fatalf("missing durable receipt: %+v %v works=%+v rows=%+v", got, err, h.works(), h.rows())
	}
	content := relays(h.events(first.Conversation), "request")
	if len(content) != 1 || !strings.Contains(content[0].text, "[Message from Ann (Other Mac)]") {
		t.Fatalf("wrong display or duplicate input: %+v", content)
	}
	h.restartWith(env)
	h.start()
	again, err := h.e.ReceiveRemoteBot(ctx, "account:verified-peer", req)
	if err != nil || again != got || len(h.rows()) != 1 {
		t.Fatalf("restart lost receipt: %#v %v", again, err)
	}
}

func TestRemoteBotConversationOwnershipAndUserAudience(t *testing.T) {
	h, _, env, _, b := inboxPair(t)
	req := remoteTestRequest()
	req.ReplyToUser = true
	call := func(peer string, body RemoteBotRequest) RemoteBotReceipt {
		t.Helper()
		row, err := h.e.ReceiveRemoteBot(t.Context(), peer, body)
		if err != nil {
			t.Fatal(err)
		}
		return row
	}
	one := call("peer-1", req)
	h.exec.script(one.Conversation, streamSay("shown only on the receiving workbench"))
	h.pump()
	h.settle()
	visible, err := h.e.RemoteBotStatus("peer-1", req.ID)
	if err != nil || visible.State != RowReplied || visible.Reply != "" || len(h.works()) != 0 {
		t.Fatalf("user reply leaked: %+v %v", visible, err)
	}
	req.ID = "follow-up"
	req.Conversation = one.Conversation
	if _, err := h.e.ReceiveRemoteBot(t.Context(), "peer-2", req); err == nil {
		t.Fatal("cross-peer conversation accepted")
	}
	req.FromBotID = "another-source-bot"
	if _, err := h.e.ReceiveRemoteBot(t.Context(), "peer-1", req); err == nil {
		t.Fatal("different source bot could select conversation")
	}
	req.FromBotID = "A"
	req.Conversation = b
	if _, err := h.e.ReceiveRemoteBot(t.Context(), "peer-1", req); err == nil {
		t.Fatal("could select local foreground conversation")
	}
	req.Conversation = one.Conversation
	if got := call("peer-1", req); got.Conversation != one.Conversation {
		t.Fatal("lost named remote conversation")
	}
	req.ID, req.Conversation = "same-thread", ""
	if got := call("peer-1", req); got.Conversation != one.Conversation {
		t.Fatal("lost source-thread affinity")
	}
	req.ID, req.NewConversation = "new-thread", true
	two := call("peer-1", req)
	if two.Conversation == one.Conversation || two.Conversation == b {
		t.Fatal("new conversation reused an old or foreground part")
	}
	req.ID, req.NewConversation = "after-new", false
	if got := call("peer-1", req); got.Conversation != two.Conversation {
		t.Fatal("did not use the latest conversation for the thread")
	}
	bot, _ := env.Bot("B")
	bot.Private = true
	env.setBot(bot)
	if _, err := h.e.ReceiveRemoteBot(t.Context(), "peer-1", req); err == nil {
		t.Fatal("replayed receipt for a private bot")
	}
	if _, err := h.e.RemoteBotStatus("peer-1", req.ID); err == nil {
		t.Fatal("private bot granted status access")
	}
}

func TestRemoteBotReplyCompletesWorkAndReturnsOnlyOnce(t *testing.T) {
	h, store, env, a, _ := inboxPair(t)
	ctx := t.Context()
	id, target := "cross-machine-out/one", "remote-machine/bot"
	if err := h.e.OpenRemoteBotWork(id, "A", a, target); err != nil {
		t.Fatal(err)
	}
	if err := h.e.OpenRemoteBotWork(id, "A", a, target); err != nil || len(h.works()) != 1 {
		t.Fatalf("outbound retry duplicated work: %v", err)
	}
	if err := h.e.RemoteBotReply(ctx, id, "A", "missing-thread", target, "Remote bot @ Mac", "nine"); err == nil {
		t.Fatal("misplaced reply accepted")
	}
	store.failing(FieldInbox)
	if err := h.e.RemoteBotReply(ctx, id, "A", a, target, "Remote bot @ Mac", "nine"); err == nil {
		t.Fatal("failed admission reported success")
	}
	if len(relays(h.events(a), "reply")) != 0 {
		t.Fatal("reply offered before durable receipt")
	}
	store.healthy()
	if err := h.e.RemoteBotReply(ctx, id, "A", a, target, "Remote bot @ Mac", "nine"); err != nil {
		t.Fatal(err)
	}
	if len(h.rows()) != 1 || len(h.works()) != 0 {
		t.Fatal("work completion and reply admission separated")
	}
	h.pump()
	h.settle()
	if got := relays(h.events(a), "reply"); len(got) != 1 || !strings.Contains(got[0].text, "nine") {
		t.Fatalf("reply did not reach original bot: %+v", got)
	}
	h.restartWith(env)
	h.start()
	if err := h.e.RemoteBotReply(ctx, id, "A", a, target, "Remote bot @ Mac", "nine"); err != nil {
		t.Fatal(err)
	}
	if err := h.e.RemoteBotReply(ctx, id, "A", a, target, "Remote bot @ Mac", "different"); err == nil {
		t.Fatal("changed terminal reply accepted")
	}
	h.pump()
	h.settle()
	if len(relays(h.events(a), "reply")) != 1 {
		t.Fatal("replayed terminal result")
	}
}

func TestRemoteBotNestedDelegation(t *testing.T) {
	h, _, _, _, _ := inboxPair(t)
	c := h.bot("C", "Cy")
	ctx := t.Context()
	req := remoteTestRequest()
	first, err := h.e.ReceiveRemoteBot(ctx, "peer", req)
	if err != nil {
		t.Fatal(err)
	}
	h.exec.script(first.Conversation, streamThen(func(ctx context.Context, _ *Step) {
		if _, err := h.e.MessageBot(ctx, first.Conversation, MessageBotArgs{To: "Cy", Message: "Count the scanners at the dock"}); err != nil {
			t.Error(err)
		}
	}, "Checking the count"), streamSay("All counted"))
	h.exec.script(c, streamThen(func(context.Context, *Step) {
		if origin := h.e.CurrentOrigin(c); !origin.RemoteBot {
			t.Error("local child could forward an inbound grant")
		}
	}, "nine"))
	for range 6 {
		h.pump()
		h.settle()
	}
	got, err := h.e.RemoteBotStatus("peer", req.ID)
	if err != nil || got.State != RowReplied || !strings.Contains(got.Reply, "All counted") || !strings.Contains(got.Reply, "Cy:\nnine") {
		t.Fatalf("lost nested result: %+v %v", got, err)
	}
	if len(h.works()) != 0 {
		t.Fatalf("unfinished work: %+v", h.works())
	}
	for _, pair := range [][]*Origin{{PersonOrigin(), remoteOrigin("test")}, {remoteOrigin("test"), PersonOrigin()}} {
		if !mergeOrigins(pair[0], pair[1]).RemoteBot {
			t.Fatal("merged input dropped remote origin")
		}
	}
}

func TestLocalHandoffWaitsForRemoteBotReply(t *testing.T) {
	h, _, _, a, b := inboxPair(t)
	const job, target = "cross-machine-out/pending", "machine:remote/bot:scanner"
	h.exec.script(b, streamThen(func(_ context.Context, _ *Step) {
		if err := h.e.OpenRemoteBotWork(job, "B", b, target); err != nil {
			t.Error(err)
		}
	}, "Waiting for the remote count"), streamSay("confirmed"))
	if _, err := h.messageBot(a, MessageBotArgs{To: "Bea", Message: "Count the scanners on the other computer"}); err != nil {
		t.Fatal(err)
	}
	h.pump()
	h.settle()
	child := h.works()[job]
	if child.Parent == "" || len(h.works()[child.Parent].Open) != 1 || len(relays(h.events(a), "reply")) != 0 {
		t.Fatalf("local handoff did not wait: %+v", h.works())
	}
	if err := h.e.RemoteBotReply(t.Context(), job, "B", b, target, "Remote scanner", "nine scanners"); err != nil {
		t.Fatal(err)
	}
	for range 4 {
		h.pump()
		h.settle()
	}
	got := relays(h.events(a), "reply")
	if len(got) != 1 || !strings.Contains(got[0].text, "nine scanners") || len(h.works()) != 0 {
		t.Fatalf("incomplete return to local parent: %+v, %+v", got, h.works())
	}
}
