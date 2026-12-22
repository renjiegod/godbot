package app

import (
	"context"
	"encoding/json"
	"io"
	"log/slog"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/team"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

type debugAnswer struct {
	Status  string
	Partial bool
	Matches []struct {
		Target string
		team.DebugSession
	}
	Unavailable []struct{ Target, Error string }
}

func TestDoctorSessionLookup(t *testing.T) {
	h := newG2Host(t)
	h.model.Respond(func(context.Context, fakemessages.Call) any { return "a visible response" })
	h.start()
	sid := h.part(lead.id)
	for _, input := range []string{"a visible request", "password=pretendcredential", "godbot://pair?private=sample"} {
		h.call("send", map[string]any{"sessionId": sid, "text": input}, nil)
		h.idle(sid)
	}
	lookup := func(limit int, before string) debugAnswer {
		t.Helper()
		var result debugAnswer
		h.call("godbot-doctor", map[string]any{"sessionId": sid, "limit": limit, "before": before}, &result)
		if result.Status != "found" || len(result.Matches) != 1 || result.Matches[0].SessionID != sid {
			t.Fatalf("lookup: %+v", result)
		}
		return result
	}
	summary := lookup(0, "").Matches[0]
	if len(summary.Items) != 0 || summary.Turn != 3 || summary.Status != "completed" {
		t.Fatalf("summary: %+v", summary)
	}
	var text []string
	before := ""
	for i := 0; i < 12; i++ {
		page := lookup(2, before).Matches[0]
		if len(page.Items) > 2 {
			t.Fatal("unbounded page")
		}
		for _, item := range page.Items {
			text = append(text, item.Text)
		}
		if page.Before == "" {
			break
		}
		if page.Before == before {
			t.Fatal("stuck cursor")
		}
		before = page.Before
	}
	got := strings.Join(text, " ")
	if !strings.Contains(got, "a visible request") || strings.Count(got, "a visible response") != 3 || strings.Contains(got, "pretendcredential") || strings.Contains(got, "private=sample") {
		t.Fatalf("bad window %q", got)
	}
	if h.try("godbot-doctor", map[string]any{"sessionId": "../bad"}).OK {
		t.Fatal("accepted path")
	}
	var missing debugAnswer
	h.call("godbot-doctor", map[string]any{"sessionId": sid + "-missing"}, &missing)
	if missing.Status != "not_found" {
		t.Fatal(missing)
	}
}

func TestDoctorRelaySessionByID(t *testing.T) {
	relay := testRelayEndpoint(t)
	a := newG2Host(t)
	const sid = "session-05fa311f-b028-49f9-a10c-25a3faaf998b"
	b := newG2Host(t, lead, seedBot{id: sid, name: "Linux fixture", model: lead.model})
	b.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), "tool_result") {
			return "remote proof"
		}
		return []map[string]any{fakemessages.ToolUse("", "list_bots", map[string]any{})}
	})
	cfg := serveConfig{listen: "127.0.0.1:0", writable: true, noOpen: true, phoneRelay: relay}
	a.startWithConfig(cfg)
	b.startWithConfig(cfg)
	b.call("send", map[string]any{"sessionId": sid, "text": "unique remote incident"}, nil)
	b.answer(sid, "remote proof")
	b.call("phone-set", map[string]any{"on": true}, nil)
	var invite struct{ Pairing struct{ URI string } }
	b.call("phone-pair", map[string]string{"scope": "workbench"}, &invite)
	const route = "/api/godbot/rpc/workbench"
	peer := a.post(route, map[string]string{"action": "pair", "offer": invite.Pairing.URI})
	var m struct{ ID string }
	if !peer.OK || json.Unmarshal(peer.Value, &m) != nil || m.ID == "" {
		t.Fatal("pair failed", peer.Error)
	}
	var result debugAnswer
	a.call("godbot-doctor", map[string]any{"sessionId": sid, "limit": 30}, &result)
	if len(result.Matches) != 1 || result.Matches[0].Target != m.ID || result.Status != "found" ||
		!strings.Contains(string(mustMarshal(result)), "remote proof") || !strings.Contains(string(mustMarshal(result)), "list_bots") {
		t.Fatalf("lookup across relay: %+v", result)
	}
	// A common Bot ID occurs on both machines. Never select the first one.
	var dup debugAnswer
	a.call("godbot-doctor", map[string]any{"sessionId": lead.id, "limit": 30}, &dup)
	if dup.Status != "ambiguous" || len(dup.Matches) != 2 || len(dup.Matches[0].Items)+len(dup.Matches[1].Items) != 0 {
		t.Fatalf("mixed matches: %+v", dup)
	}
	var access struct{ Invitations []struct{ ID string } }
	b.call("godbot-doctor", map[string]any{"action": "access"}, &access)
	if len(access.Invitations) != 1 {
		t.Fatal("invitation not listed")
	}
	health := func() string {
		var view struct {
			Report doctor.Report
			Error  string
		}
		a.call("godbot-doctor", map[string]any{"target": m.ID, "limit": 10}, &view)
		if view.Report.Kind != "host" && view.Error == "" {
			t.Fatal("absent report")
		}
		return view.Error
	}
	if health() != "FORBIDDEN" {
		t.Fatal("chat invitation granted machine inspection")
	}
	for _, allow := range []bool{true, false} {
		b.call("godbot-doctor", map[string]any{"action": "access", "allow": allow, "id": access.Invitations[0].ID}, nil)
		if (health() == "") != allow {
			t.Fatal("sharing not enforced", allow)
		}
	}
	// The model receives the result from the real registered team tool.
	a.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		input := call.LastUserInput()
		if strings.Contains(input, "tool_result") {
			if strings.Contains(input, "remote proof") {
				return "identified remote incident"
			}
			if strings.Contains(input, "direct owner chat") {
				return "id refused"
			}
			t.Errorf("unexpected tool result: %.600s", input)
			return "unknown"
		}
		return []map[string]any{fakemessages.ToolUse("", "godbot_debug", map[string]any{"session_id": sid})}
	})
	a.call("send", map[string]any{"sessionId": lead.id, "text": "查一下 " + sid}, nil)
	a.answer(lead.id, "identified remote incident")
	a.call("send", map[string]any{"sessionId": lead.id, "text": "do not read another session"}, nil)
	a.answer(lead.id, "id refused")
	b.stop()
	var offline debugAnswer
	a.call("godbot-doctor", map[string]any{"sessionId": sid}, &offline)
	if offline.Status != "incomplete" || len(offline.Unavailable) != 1 {
		t.Fatalf("offline reported as missing: %+v", offline)
	}
}

func TestDoctorCLIAndStoppedHost(t *testing.T) {
	h := newG2Host(t)
	t.Setenv("GODBOT_HOME", h.home)
	ctx, cancel := context.WithCancel(t.Context())
	defer cancel()
	done := make(chan error, 1)
	ready := make(chan bool, 1)
	go func() {
		done <- serve(ctx, serveConfig{home: h.home, listen: "127.0.0.1:0", configure: h.configure, writable: true, noOpen: true,
			managedReady: func(context.Context, string, string) error { ready <- true; return nil }}, "dev", io.Discard, slog.New(slog.DiscardHandler))
	}()
	select {
	case <-ready:
	case err := <-done:
		t.Fatal(err)
	case <-time.After(5 * time.Second):
		t.Fatal("no worker")
	}
	var out, stderr strings.Builder
	run := func(want int, args ...string) string {
		out.Reset()
		stderr.Reset()
		if code := Run(args, "dev", &out, &stderr); code != want {
			t.Fatalf("code %d: %s %s", code, out.String(), stderr.String())
		}
		return out.String()
	}
	if got := run(0, "doctor", "--json"); !strings.Contains(got, `"running"`) || strings.Contains(got, "login") {
		t.Fatal(got)
	}
	if got := run(0, "doctor", "--list", "--json"); !strings.Contains(got, `"id":"local"`) || strings.Contains(got, "login") {
		t.Fatal(got)
	}
	if got := run(0, "debug", "--json", "--session-id", lead.id); !strings.Contains(got, `"status":"found"`) {
		t.Fatal(got)
	}
	run(2, "debug", "--limit", "400")
	run(2, "debug", "--list", "--session-id", lead.id)
	run(2, "debug", "--before", "1.1.1")
	cancel()
	if err := <-done; err != nil {
		t.Fatal(err)
	}
	if got := run(1, "debug", "--json"); !strings.Contains(got, `"source":"offline"`) || !strings.Contains(got, `"stopped"`) {
		t.Fatal(got)
	}
}
