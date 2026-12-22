// Package doctor defines the small, content-free reports that can cross a
// workbench or Android link. Logs, errors and user-defined labels never go on
// the wire. Validate even reports from an authenticated peer.
package doctor

import (
	"bytes"
	"encoding/json"
	"errors"
	"regexp"
	"slices"
	"strings"
)

const (
	Capability   = "godbot-doctor-v1"
	MaxEvents    = 30
	MaxBytes     = 16 << 10
	ShareMinutes = 10
)

type Report struct {
	V        int     `json:"v"`
	Kind     string  `json:"kind"`
	At       int64   `json:"at"`
	Version  string  `json:"version"`
	BuildID  string  `json:"buildId,omitempty"`
	Platform string  `json:"platform"`
	Checks   []Check `json:"checks"`
	Events   []Event `json:"events,omitempty"`
}

type Check struct {
	Name  string `json:"name"`
	State string `json:"state"`
	Code  string `json:"code,omitempty"`
	Value *int64 `json:"value,omitempty"`
}

type Event struct {
	At         int64  `json:"at"`
	Source     string `json:"source"`
	Level      string `json:"level"`
	Code       string `json:"code"`
	Status     int    `json:"status,omitempty"`
	DurationMS int64  `json:"durationMs,omitempty"`
}

func (r *Report) Add(name, state, code string) {
	r.Checks = append(r.Checks, Check{Name: name, State: state, Code: code})
}

func (r *Report) Metric(name, state string, n int64) {
	r.Checks = append(r.Checks, Check{Name: name, State: state, Value: &n})
}

func (r *Report) State() string {
	state := "ok"
	for _, c := range r.Checks {
		if c.State == "error" {
			return "error"
		}
		if c.State == "warn" {
			state = "warn"
		}
	}
	return state
}

var (
	versionPattern  = regexp.MustCompile(`^(dev|unknown|1\.0\.0-g2\.[a-f0-9]{7}|v?[0-9]{1,6}\.[0-9]{1,6}\.[0-9]{1,6}(-(?:dev|beta|alpha|rc|test)[.-]?[0-9]{0,8})?)$`)
	revisionPattern = regexp.MustCompile(`^([a-fA-F0-9]{7,64}|go-[a-f0-9]{12}(-[a-f0-9]{8})?)$`)
	platformPattern = regexp.MustCompile(`^(darwin|linux)/(amd64|arm64)$`)
	hostChecks      = strings.Fields("service database history diskFreeMiB uptimeSec heapMiB goroutines localAgents signedOutAgents activeTurns pairedRelay accountRelay connections recentErrors recentWarnings")
	phoneChecks     = strings.Fields("androidApi connection workspace foreground keepAlive battery notifications push phoneControl hostApi connectMs retries framesReceived bytesSent bytesReceived recentErrors")
	checkCodes      = strings.Fields("running unmanaged stopped unavailable missing unreadable schemaMismatch lowSpace disabled online offline connecting blocked noAgents signedOut recentErrors recentWarnings desktop mobile active background allowed denied restricted pending off on no-fcm old-computer no-server failed unsupported unknown")
	eventSources    = strings.Fields("host turn api prompt agent link app state chat send update control")
	eventCodes      = strings.Fields("OTHER AUTH QUOTA RATE_LIMIT TIMEOUT TRANSPORT SERVER INVALID_REQUEST CONTENT_POLICY CONTEXT_WINDOW_EXCEEDED SESSION SESSION_RESET STREAM_CLOSED ABORTED MISSING_CREDENTIAL INVALID_CREDENTIAL ACCOUNT_QUOTA ACCOUNT_SIGN_IN_REQUIRED ACCOUNT_SIGNED_OUT ACCOUNT_TOKEN_INVALID MODEL_SWITCH_COMPACTION_FAILED STORE CLUSTER UPDATE COMPUTER-HOST RESTART TOOL_FAILED CONNECTION_FAILED CONNECTING ONLINE OFFLINE CLOSED STALLED CONNECTED DISCONNECTED NOT_PAIRED PAIRING_REJECTED DEVICE_REVOKED HOST_OFFLINE SERVER_UNREACHABLE RPC_TIMEOUT CLIENT_CLOSED TRANSPORT_CLOSED ACCOUNT_SESSION_ENDED MOBILE_UNSUPPORTED METHOD_NOT_FOUND INCOMPATIBLE FOREGROUND BACKGROUND PUSH_FAILED JS_ERROR")
)

func Version(s string) string {
	if !versionPattern.MatchString(s) {
		return "unknown"
	}
	return s
}

// Code reduces provider- or peer-controlled strings to known categories.
func Code(s string) string {
	s = strings.ToUpper(s)
	if slices.Contains(eventCodes, s) {
		return s
	}
	return "OTHER"
}

var ErrInvalid = errors.New("invalid diagnostics report")

func Decode(data []byte, kind string, limit int) (Report, error) {
	var r Report
	if len(data) > MaxBytes || limit < 0 || limit > MaxEvents || !json.Valid(data) {
		return Report{}, ErrInvalid
	}
	d := json.NewDecoder(bytes.NewReader(data))
	d.DisallowUnknownFields()
	if d.Decode(&r) != nil || r.V != 1 || r.Kind != kind || r.At <= 0 || r.At > 8640000000000000 ||
		!versionPattern.MatchString(r.Version) || len(r.Events) > limit {
		return Report{}, ErrInvalid
	}
	names := hostChecks
	required := []string{"database", "history"}
	switch kind {
	case "host":
		if !platformPattern.MatchString(r.Platform) || r.BuildID != "" && !revisionPattern.MatchString(r.BuildID) {
			return Report{}, ErrInvalid
		}
	case "android":
		if r.Platform != "android" || r.BuildID != "" {
			return Report{}, ErrInvalid
		}
		names = phoneChecks
		required = []string{"androidApi", "connection"}
	default:
		return Report{}, ErrInvalid
	}
	seen := map[string]bool{}
	for _, c := range r.Checks {
		if !slices.Contains(names, c.Name) || seen[c.Name] || !validState(c.State) ||
			c.Code != "" && !slices.Contains(checkCodes, c.Code) ||
			c.Value != nil && (*c.Value < 0 || *c.Value > 1<<52) ||
			(c.Code == "") == (c.Value == nil) {
			return Report{}, ErrInvalid
		}
		seen[c.Name] = true
	}
	for _, key := range required {
		if !seen[key] {
			return Report{}, ErrInvalid
		}
	}
	for _, e := range r.Events {
		if !slices.Contains(eventSources, e.Source) || !validState(e.Level) || Code(e.Code) != e.Code ||
			e.At <= 0 || e.At > 8640000000000000 || e.Status < 0 || e.Status > 599 || e.DurationMS < 0 || e.DurationMS > 86400000 {
			return Report{}, ErrInvalid
		}
	}
	return r, nil
}

func validState(s string) bool { return s == "ok" || s == "warn" || s == "error" || s == "info" }

// Give the CLI and model a concrete next step even without a localized UI.
func (r *Report) Advice() []string {
	var hints []string
	for _, c := range r.Checks {
		if c.State != "error" && c.State != "warn" {
			continue
		}
		switch c.Name {
		case "database", "history":
			hints = append(hints, "Back up the Godbot home and check database permissions and host version before any repair.")
		case "diskFreeMiB":
			hints = append(hints, "Free space on the Godbot volume, then retry.")
		case "pairedRelay", "accountRelay", "connection":
			hints = append(hints, "Check connectivity, relay settings and the selected host's sign-in or pairing.")
		case "service":
			hints = append(hints, "Check godbot status and the local service log on the affected computer.")
		case "localAgents", "signedOutAgents":
			hints = append(hints, "Check Local agents on the execution computer and sign in if required.")
		case "notifications", "battery", "keepAlive":
			hints = append(hints, "Check Android notification permission, background connection and battery restrictions.")
		case "recentErrors", "recentWarnings":
			hints = append(hints, "Inspect the debug timeline around the failure time. Earlier events may have recovered.")
		}
	}
	return slices.Compact(hints)
}
