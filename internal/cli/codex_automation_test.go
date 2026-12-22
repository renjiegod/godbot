package cli

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestCodexAutomationReceipt(t *testing.T) {
	const saved = `{"success":true,"automation":{"id":"Automation_test","title":"Review","display_schedule":"Fri 04:45","prompt":"private","environments":[{"cwd":"secret"}]}}`
	const want = `{"id":"Automation_test","schedule":"Fri 04:45","title":"Review"}`
	for _, tc := range []struct{ tool, data, want string }{
		{"automations.create", saved, want},
		{"automations.update", `{"structuredContent":` + saved + `}`, want},
		{"automations.create", `{"automation":{"id":"Automation_test","title":"Review","display_schedule":null,"next_run_time":"2026-12-22T20:45:00Z","default_timezone":"Asia/Shanghai"}}`,
			`{"id":"Automation_test","schedule":"2026-12-23 04:45 UTC+08:00","title":"Review"}`},
		{"automations.update", `{"automation":{"id":"Automation_test","next_run_time":"2026-05-01T09:10:00-04:00","default_timezone":"Invalid/Zone"}}`,
			`{"id":"Automation_test","schedule":"2026-05-01 09:10 UTC-04:00","title":""}`},
		{"automations.peek", saved, ""},
		{"other", saved, ""},
		{"automations.create", `{"isError":true,"structuredContent":` + saved + `}`, ""},
		{"automations.create", strings.Replace(saved, "true", "false", 1), ""},
		{"automations.create", strings.Replace(saved, "Automation_test", "../other", 1), ""},
		{"automations.create", strings.Replace(saved, `"success":true`, `"display_to_user":false`, 1), ""},
	} {
		item := map[string]json.RawMessage{
			"server": json.RawMessage(`"codex_apps"`), "tool": json.RawMessage(`"` + tc.tool + `"`),
			"result": json.RawMessage(`{"structuredContent":` + tc.data + `}`),
		}
		mustEqual(t, tc.tool, string(codexAutomationReceipt(item)), tc.want)
		item["server"] = json.RawMessage(`"other"`)
		mustEqual(t, "other MCP server", string(codexAutomationReceipt(item)), "")
	}
}
