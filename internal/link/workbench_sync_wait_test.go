package link

import (
	"bytes"
	"context"
	"encoding/json"
	"testing"
	"testing/synctest"
	"time"

	"github.com/renjiegod/godbot/internal/httpapi"
	"github.com/renjiegod/godbot/internal/team"
)

func TestWorkbenchWatchEligibleReads(t *testing.T) {
	for _, tc := range []struct {
		name, endpoint, body string
		want                 bool
	}{
		{"state", "state", `{"sync":{"token":"previous","wait":true}}`, true},
		{"chat", "chat", `{"timeline":true,"threadHead":"part","sync":{"token":"previous","wait":true}}`, true},
		{"room", "room-chat", `{"timeline":true,"roomId":"room","cursor":null,"sync":{"token":"previous","wait":true}}`, true},
		{"old peer", "state", `{}`, false},
		{"first read", "state", `{"sync":{"wait":true}}`, false},
		{"once", "state", `{"sync":{"token":"previous"}}`, false},
		{"legacy chat", "chat", `{"partId":"part","sync":{"token":"previous","wait":true}}`, false},
		{"older page", "chat", `{"timeline":true,"partId":"part","cursor":{"seq":1},"sync":{"token":"previous","wait":true}}`, false},
		{"send", "send", `{"sync":{"token":"previous","wait":true}}`, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if _, got := workbenchWatchFor(team.Request{Endpoint: tc.endpoint, Payload: json.RawMessage(tc.body)}); got != tc.want {
				t.Fatalf("watch eligible = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestWorkbenchWatchCoalescesMatchingChanges(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		feed := &controlledFeed{}
		checked := 0
		changed := false
		result := make(chan team.Reply, 1)
		go func() {
			result <- waitForWorkbenchRead(t.Context(), feed, workbenchReadWatch{endpoint: "chat", sessionID: "target"}, func() team.Reply {
				checked++
				if checked == 1 {
					// An unrelated event can already be buffered when the read finishes.
					sub, _ := feed.latest()
					sub.events <- httpapi.Event{Name: "stream", Data: json.RawMessage(`{"sessionId":"elsewhere"}`)}
				}
				return workbenchSyncTestReply(!changed)
			})
		}()
		synctest.Wait()
		if checked != 1 {
			t.Fatalf("read %d times for an unrelated stream", checked)
		}
		sub, _ := feed.latest()
		changed = true
		start := time.Now()
		sub.events <- httpapi.Event{Name: "stream", Data: json.RawMessage(`{"sessionId":"target","text":"a"}`)}
		sub.events <- httpapi.Event{Name: "stream", Data: json.RawMessage(`{"sessionId":"target","text":"b"}`)}
		if got := <-result; !got.OK || team.WorkbenchReadUnchanged(got) || checked != 2 || time.Since(start) != workbenchWaitBatch {
			t.Fatalf("reply = %+v, read %d times, elapsed = %v", got, checked, time.Since(start))
		}
		assertWorkbenchWatchClosed(t, sub)
	})
}

func TestWorkbenchWatchCatchupAndCancel(t *testing.T) {
	for _, reason := range []string{"idle", "timeout", "overflow", "canceled"} {
		t.Run(reason, func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) {
				feed := &controlledFeed{}
				ctx, cancel := context.WithCancel(t.Context())
				defer cancel()
				checked := 0
				start := time.Now()
				result := make(chan team.Reply, 1)
				go func() {
					result <- waitForWorkbenchRead(ctx, feed, workbenchReadWatch{endpoint: "state"}, func() team.Reply {
						checked++
						return workbenchSyncTestReply(checked == 1 || reason == "idle")
					})
				}()
				synctest.Wait()
				sub, _ := feed.latest()
				switch reason {
				case "overflow":
					sub.drop()
				case "canceled":
					cancel()
				}
				reply := <-result
				if !reply.OK || team.WorkbenchReadUnchanged(reply) != (reason == "canceled" || reason == "idle") {
					t.Fatalf("unexpected reply %+v for %s", reply, reason)
				}
				body, err := json.Marshal(reply)
				if err != nil || bytes.Contains(body, []byte(`"waited":true`)) != (reason == "idle") {
					t.Fatalf("unexpected wait marker for %s: %s (%v)", reason, body, err)
				}
				if (reason == "timeout" || reason == "idle") && time.Since(start) != workbenchWaitLimit {
					t.Fatalf("waited %v", time.Since(start))
				}
				assertWorkbenchWatchClosed(t, sub)
			})
		})
	}
}

func TestWorkbenchWatchNoticesDelegatedLiveChanges(t *testing.T) {
	watch := workbenchReadWatch{endpoint: "chat", sessionID: "target"}
	if !watch.interested(httpapi.Event{Name: "live"}) {
		t.Fatal("delegated progress must wake the chat even when it has no timeline event")
	}
}

func TestWorkbenchWatchReservesTunnelCapacity(t *testing.T) {
	p := &Phone{feed: &controlledFeed{}}
	releases := make([]func(), 0, maxWorkbenchWaitsPerTunnel)
	for range maxWorkbenchWaitsPerTunnel {
		feed, done := p.acquireWorkbenchFeed("first")
		if feed == nil {
			t.Fatal("wait below limit not admitted")
		}
		releases = append(releases, done)
	}
	if feed, _ := p.acquireWorkbenchFeed("first"); feed != nil {
		t.Fatal("tunnel exceeded the wait limit")
	}
	if feed, done := p.acquireWorkbenchFeed("second"); feed == nil {
		t.Fatal("the first tunnel's limit blocked another tunnel")
	} else {
		done()
	}
	for _, done := range releases {
		done()
	}
	if len(p.workbenchWaits) != 0 {
		t.Fatal("released tunnel wait counts retained")
	}
}

func workbenchSyncTestReply(unchanged bool) team.Reply {
	return team.Success(map[string]any{"sync": map[string]any{"token": "current", "unchanged": unchanged}})
}

func assertWorkbenchWatchClosed(t *testing.T, sub *controlledSub) {
	t.Helper()
	select {
	case <-sub.done:
	default:
		t.Fatal("the wait did not unsubscribe")
	}
}
