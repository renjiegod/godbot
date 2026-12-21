package frame

import (
	"encoding/json"
	"math"
	"slices"
	"strings"
	"testing"
)

func linkOnly(t string) bool { return slices.Contains(LinkTypes, t) }

func TestDecodeEnvelope(t *testing.T) {
	cases := []struct {
		name string
		text string
		ok   bool
	}{
		{"minimal", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":{}}`, true},
		{"v as 1.0", `{"v":1.0,"id":"a","type":"ping","timestamp":1,"payload":{}}`, true},
		{"v as 1e0", `{"v":1e0,"id":"a","type":"ping","timestamp":1,"payload":{}}`, true},
		{"extra fields", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":{},"x":[1,2]}`, true},
		{"array payload", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":[1]}`, true},
		{"negative fractional timestamp", `{"v":1,"id":"a","type":"ping","timestamp":-1.5,"payload":{}}`, true},
		{"huge timestamp", `{"v":1,"id":"a","type":"ping","timestamp":1e400,"payload":{}}`, true},
		{"duplicate key, last wins", `{"v":2,"v":1,"id":"a","type":"ping","timestamp":1,"payload":{}}`, true},
		{"v string", `{"v":"1","id":"a","type":"ping","timestamp":1,"payload":{}}`, false},
		{"v 2", `{"v":2,"id":"a","type":"ping","timestamp":1,"payload":{}}`, false},
		{"empty id", `{"v":1,"id":"","type":"ping","timestamp":1,"payload":{}}`, false},
		{"numeric id", `{"v":1,"id":7,"type":"ping","timestamp":1,"payload":{}}`, false},
		{"unknown type", `{"v":1,"id":"a","type":"push.send","timestamp":1,"payload":{}}`, false},
		{"string timestamp", `{"v":1,"id":"a","type":"ping","timestamp":"1","payload":{}}`, false},
		{"missing timestamp", `{"v":1,"id":"a","type":"ping","payload":{}}`, false},
		{"null payload", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":null}`, false},
		{"string payload", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":"x"}`, false},
		{"array top level", `[1]`, false},
		{"not JSON", `{`, false},
		{"trailing garbage", `{"v":1,"id":"a","type":"ping","timestamp":1,"payload":{}} x`, false},
	}
	for _, c := range cases {
		_, err := Decode([]byte(c.text), linkOnly)
		if (err == nil) != c.ok {
			t.Errorf("%s: err = %v, want ok=%v", c.name, err, c.ok)
		}
	}
}

func TestDecodeSizeLimits(t *testing.T) {
	pad := func(typ string, n int) []byte {
		head := `{"v":1,"id":"a","type":"` + typ + `","timestamp":1,"payload":{"x":"`
		tail := `"}}`
		return []byte(head + strings.Repeat("a", n-len(head)-len(tail)) + tail)
	}
	if _, err := Decode(pad("ping", MaxControlBytes), linkOnly); err != nil {
		t.Fatalf("control frame at the limit: %v", err)
	}
	if _, err := Decode(pad("ping", MaxControlBytes+1), linkOnly); err == nil {
		t.Fatal("control frame over 64 KiB accepted")
	}
	if _, err := Decode(pad("relay", MaxRelayBytes), linkOnly); err != nil {
		t.Fatalf("relay frame at the limit: %v", err)
	}
	if _, err := Decode(pad("relay", MaxRelayBytes+1), linkOnly); err == nil {
		t.Fatal("relay frame over 1 MiB accepted")
	}
}

func TestFieldAccessors(t *testing.T) {
	f, err := Decode([]byte(`{"v":1,"id":"a","type":"relay","timestamp":1,"payload":{"s":"xA","n":3,"big":1e400,"arr":[1,"1"],"nul":null,"obj":{}}}`), linkOnly)
	if err != nil {
		t.Fatal(err)
	}
	if s, ok := f.Str("s"); !ok || s != "xA" {
		t.Errorf("Str = %q %v", s, ok)
	}
	if _, ok := f.Str("n"); ok {
		t.Error("number read as string")
	}
	if n, ok := f.Num("n"); !ok || n != 3 {
		t.Errorf("Num = %v %v", n, ok)
	}
	if n, ok := f.Num("big"); !ok || !math.IsInf(n, 1) {
		t.Errorf("1e400 = %v %v", n, ok)
	}
	if _, ok := f.Num("s"); ok {
		t.Error("string read as number")
	}
	if items, ok := f.Array("arr"); !ok || len(items) != 2 || !NumberEquals(items[0], 1) || NumberEquals(items[1], 1) {
		t.Errorf("Array = %v %v", items, ok)
	}
	if !f.IsNull("nul") || f.IsNull("missing") || !f.Has("obj") || f.Has("missing") {
		t.Error("IsNull/Has")
	}
}

func TestIsSafeInteger(t *testing.T) {
	for v, want := range map[float64]bool{0: true, -1: true, 9007199254740991: true, 9007199254740992: false, 1.5: false, math.Inf(1): false} {
		if IsSafeInteger(v) != want {
			t.Errorf("IsSafeInteger(%v) != %v", v, want)
		}
	}
}

func TestEncode(t *testing.T) {
	b := Encode("pong", map[string]any{"nonce": json.RawMessage(`"<n>"`)}, "id-1", 42)
	want := `{"v":1,"id":"id-1","type":"pong","timestamp":42,"payload":{"nonce":"<n>"}}`
	if string(b) != want {
		t.Fatalf("got %s", b)
	}
	if _, err := Decode(b, linkOnly); err != nil {
		t.Fatalf("encoded frame does not decode: %v", err)
	}
}
