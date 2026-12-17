package team

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestGroupDiscussionLimitsAndExplicitRestart(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B")
	h.r.Relay("g", []Post{{Text: "discuss"}})
	for i := 1; i <= 7; i++ {
		d := h.delivered(i)[i-1]
		other := "@BotB"
		if d.To == "B" {
			other = "@BotA"
		}
		h.answer(d.ExchangeID, other+" comment")
	}
	h.idle()
	if len(h.engine.deliveries()) != 7 {
		t.Fatal("unbounded loop")
	}
	h.r.Relay("g", []Post{{Text: "@BotB continue"}})
	d := h.delivered(8)[7]
	h.answer(d.ExchangeID, "ok")
	h.idle()
}

func TestGroupReportReturnsToOriginalPart(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B")
	h.store.owners["part"] = [2]string{"A", ""}
	h.r.Relay("g", []Post{{Text: "@BotB review", BotID: "A", ReportTo: "part", ReportID: "report-1"}})
	d := h.delivered(1)[0]
	h.answer(d.ExchangeID, "answer")
	h.idle()
	report := h.delivered(2)[1]
	if report.Role != "report" || report.SessionID != "part" || report.ExchangeID != "report-1" || !strings.Contains(report.Text, "answer") {
		t.Fatalf("report %+v", report)
	}
}

func TestGroupStopDropsPendingMedia(t *testing.T) {
	h := newRoundsHarness(t, "admin", "A", "B")
	h.r.Relay("g", []Post{{Text: "discuss"}})
	h.delivered(1)
	h.r.Relay("g", []Post{{Text: "@BotB later", Images: []json.RawMessage{json.RawMessage(`{}`)}}})
	h.r.StopRound("g")
	h.idle()
	h.r.Relay("g", []Post{{Text: "another"}})
	d := h.delivered(2)[1]
	if d.To != "A" || len(d.Images) != 0 {
		t.Fatal("image carried over")
	}
	h.answer(d.ExchangeID, "ok")
	h.idle()
}

func TestGroupUnknownAddress(t *testing.T) {
	for _, text := range []string{"aa@corp.com", "@doc/file.md", "\u0060@Ghost\u0060", "[a](https://x/@Missing)", "@all", "@BotA看看"} {
		if bad := UnknownAddress(text, []RoundMember{{ID: "A", Name: "BotA"}}); bad != "" {
			t.Fatal(bad)
		}
	}
}
