// Package frame parses and builds the control frames of the phone link
// protocol (docs/protocol.md §2). The checks mirror the link code's
// parseControlFrame: they compare JSON values the way JavaScript does after
// JSON.parse.
package frame

import (
	"bytes"
	"encoding/json"
	"errors"
	"math"
	"strconv"
)

const (
	// ProtocolVersion is the only link version.
	ProtocolVersion = 1
	// MaxControlBytes limits every frame type except relay.
	MaxControlBytes = 64 * 1024
	// MaxRelayBytes limits relay frames and any single WebSocket message.
	MaxRelayBytes = 1024 * 1024
)

// LinkTypes are the 11 control frame types of link v1.
var LinkTypes = []string{
	"hello", "hello.ack", "connect.request", "connect.incoming", "connect.accepted",
	"connect.rejected", "secure.handshake", "relay", "ping", "pong", "error",
}

// PushTypes are the frame types of the push.fcm.v1 extension.
var PushTypes = []string{"push.register", "push.send", "push.result"}

// ErrInvalid is returned for any frame that fails the envelope checks.
var ErrInvalid = errors.New("frame: invalid control frame")

// Frame is a decoded control frame. Raw keeps the exact text that arrived, so
// forwarded frames keep their id, timestamp and any extra fields.
type Frame struct {
	Raw     []byte
	ID      string
	Type    string
	payload map[string]json.RawMessage
}

// Decode checks the envelope and the size limit of its type. known reports
// which types the receiving connection accepts.
func Decode(data []byte, known func(string) bool) (*Frame, error) {
	if len(data) > MaxRelayBytes {
		return nil, ErrInvalid
	}
	var top map[string]json.RawMessage
	if err := json.Unmarshal(data, &top); err != nil || top == nil {
		return nil, ErrInvalid
	}
	if !NumberEquals(top["v"], ProtocolVersion) {
		return nil, ErrInvalid
	}
	id, ok := stringValue(top["id"])
	if !ok || id == "" {
		return nil, ErrInvalid
	}
	typ, ok := stringValue(top["type"])
	if !ok || !known(typ) {
		return nil, ErrInvalid
	}
	if !isNumber(top["timestamp"]) {
		return nil, ErrInvalid
	}
	raw := top["payload"]
	payload := map[string]json.RawMessage{}
	switch firstByte(raw) {
	case '{':
		if err := json.Unmarshal(raw, &payload); err != nil {
			return nil, ErrInvalid
		}
	case '[':
		// typeof [] === 'object': an array passes, and none of its fields exist.
	default:
		return nil, ErrInvalid
	}
	limit := MaxControlBytes
	if typ == "relay" {
		limit = MaxRelayBytes
	}
	if len(data) > limit {
		return nil, ErrInvalid
	}
	return &Frame{Raw: data, ID: id, Type: typ, payload: payload}, nil
}

// Has reports whether the payload has the field.
func (f *Frame) Has(name string) bool {
	_, ok := f.payload[name]
	return ok
}

// RawField returns the field's JSON text.
func (f *Frame) RawField(name string) (json.RawMessage, bool) {
	v, ok := f.payload[name]
	return v, ok
}

// Str returns the field when it is a JSON string.
func (f *Frame) Str(name string) (string, bool) { return stringValue(f.payload[name]) }

// Num returns the field when it is a JSON number. Numbers too large for a
// float64 become ±Inf, as in JavaScript.
func (f *Frame) Num(name string) (float64, bool) { return numberValue(f.payload[name]) }

// IsNull reports whether the field is present and null.
func (f *Frame) IsNull(name string) bool {
	v, ok := f.payload[name]
	return ok && bytes.Equal(bytes.TrimSpace(v), []byte("null"))
}

// Array returns the field's elements when it is a JSON array.
func (f *Frame) Array(name string) ([]json.RawMessage, bool) {
	v := f.payload[name]
	if firstByte(v) != '[' {
		return nil, false
	}
	var items []json.RawMessage
	if err := json.Unmarshal(v, &items); err != nil {
		return nil, false
	}
	return items, true
}

// StringValue decodes a JSON string.
func StringValue(raw json.RawMessage) (string, bool) { return stringValue(raw) }

// NumberEquals reports whether raw is a JSON number equal to x.
func NumberEquals(raw json.RawMessage, x float64) bool {
	v, ok := numberValue(raw)
	return ok && v == x
}

// IsSafeInteger mirrors Number.isSafeInteger.
func IsSafeInteger(v float64) bool {
	return !math.IsInf(v, 0) && !math.IsNaN(v) && math.Trunc(v) == v && math.Abs(v) <= 9007199254740991
}

// Encode builds a server frame with a fresh id and the given timestamp.
func Encode(typ string, payload any, id string, timestampMs int64) []byte {
	var buf bytes.Buffer
	enc := json.NewEncoder(&buf)
	enc.SetEscapeHTML(false)
	_ = enc.Encode(struct {
		V         int    `json:"v"`
		ID        string `json:"id"`
		Type      string `json:"type"`
		Timestamp int64  `json:"timestamp"`
		Payload   any    `json:"payload"`
	}{ProtocolVersion, id, typ, timestampMs, payload})
	return bytes.TrimRight(buf.Bytes(), "\n")
}

func firstByte(raw json.RawMessage) byte {
	raw = bytes.TrimSpace(raw)
	if len(raw) == 0 {
		return 0
	}
	return raw[0]
}

func stringValue(raw json.RawMessage) (string, bool) {
	if firstByte(raw) != '"' {
		return "", false
	}
	var s string
	if err := json.Unmarshal(raw, &s); err != nil {
		return "", false
	}
	return s, true
}

func isNumber(raw json.RawMessage) bool {
	_, ok := numberValue(raw)
	return ok
}

func numberValue(raw json.RawMessage) (float64, bool) {
	b := firstByte(raw)
	if b != '-' && (b < '0' || b > '9') {
		return 0, false
	}
	v, err := strconv.ParseFloat(string(bytes.TrimSpace(raw)), 64)
	if err != nil {
		var numErr *strconv.NumError
		if errors.As(err, &numErr) && errors.Is(numErr.Err, strconv.ErrRange) {
			return v, true
		}
		return 0, false
	}
	return v, true
}
