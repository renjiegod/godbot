package doctor

import (
	"encoding/json"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/team"
)

func TestReportExcludesFreeTextAndRejectsUnsupportedFields(t *testing.T) {
	r := Report{V: 1, Kind: "host", At: time.Now().UnixMilli(), Platform: "linux/amd64", Version: "2.1.2"}
	r.Add("database", "error", "missing")
	r.Metric("history", "ok", 4)
	r.Timeline([]team.DiagnosticEntry{{"level": "warn", "time": r.At - 20, "source": "unsafe", "text": "unsafe", "code": "unsafe"},
		{"level": "error", "time": r.At - 10, "status": 429, "source": "turn", "text": "unsafe", "stack": "unsafe", "sessionId": "unsafe", "code": "RATE_LIMIT"}}, nil, 1)
	data, _ := json.Marshal(r)
	if strings.Contains(string(data), "unsafe") || len(r.Events) != 1 || r.Events[0].Code != "RATE_LIMIT" || r.Events[0].Status != 429 {
		t.Fatal("invalid diagnostic projection")
	}
	if _, err := Decode(data, "host", 1); err != nil {
		t.Fatal(err)
	}
	if _, err := Decode(data, "host", 0); err == nil {
		t.Fatal("too many events accepted")
	}
	for _, bad := range []string{
		strings.Replace(string(data), "RATE_LIMIT", "arbitrary", 1), strings.Replace(string(data), "linux/amd64", "arbitrary", 1),
		strings.Replace(string(data), `"v":1`, `"v":1,"text":"unsafe"`, 1), strings.Replace(string(data), "database", "history", 1),
		strings.Replace(string(data), "missing", "unsafe", 1), string(data) + "{}", strings.Repeat(" ", MaxBytes) + string(data),
	} {
		if _, err := Decode([]byte(bad), "host", 1); err == nil {
			t.Fatal("bad report accepted")
		}
	}
}
