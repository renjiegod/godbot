package cli

import (
	"encoding/json"
	"regexp"
	"time"
)

var codexAutomationID = regexp.MustCompile(`^Automation_[A-Za-z0-9_-]{1,128}$`)

// Keep only the display fields from the completed write. In particular a
// private lookup can contain unrelated tasks, prompts and run history.
func codexAutomationReceipt(item map[string]json.RawMessage) json.RawMessage {
	if decode[string](item["server"]) != "codex_apps" || len(item["error"]) > 0 && string(item["error"]) != "null" {
		return nil
	}
	switch decode[string](item["tool"]) {
	case "automations.create", "automations.update":
	default:
		return nil
	}
	type result struct {
		IsError    bool            `json:"isError"`
		Success    *bool           `json:"success"`
		Status     string          `json:"status"`
		Display    *bool           `json:"display_to_user"`
		Structured json.RawMessage `json:"structuredContent"`
		Automation struct {
			ID       string `json:"id"`
			Title    string `json:"title"`
			Schedule string `json:"display_schedule"`
			Next     string `json:"next_run_time"`
			Zone     string `json:"default_timezone"`
		} `json:"automation"`
	}
	// The app-server can wrap a second MCP result inside structuredContent.
	raw := item["result"]
	for range 3 {
		var r result
		if json.Unmarshal(raw, &r) != nil || r.IsError || r.Status == "ERROR" ||
			(r.Success != nil && !*r.Success) || (r.Display != nil && !*r.Display) {
			return nil
		}
		if len(r.Structured) > 0 {
			raw = r.Structured
			continue
		}
		a := r.Automation
		if !codexAutomationID.MatchString(a.ID) {
			return nil
		}
		a.Schedule = display(a.Schedule, 240)
		if a.Schedule == "" {
			a.Schedule = codexScheduleTime(a.Next, a.Zone)
		}
		a.Title = display(a.Title, 160)
		if a.Title == "" && a.Schedule == "" {
			return nil
		}
		data, _ := json.Marshal(map[string]string{"id": a.ID, "title": a.Title, "schedule": a.Schedule})
		return data
	}
	return nil
}

// One-time tasks can have an instant but no display_schedule. Preserve the
// recorded offset when the original time zone is absent or unrecognised.
func codexScheduleTime(instant, zone string) string {
	next, err := time.Parse(time.RFC3339Nano, instant)
	if err != nil {
		return ""
	}
	if zone != "" && zone != "Local" && len(zone) <= 128 {
		if loc, err := time.LoadLocation(zone); err == nil {
			next = next.In(loc)
		}
	}
	return next.Format("2006-01-02 15:04 UTC-07:00")
}
