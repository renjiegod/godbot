package identity

import (
	"strings"
	"testing"
)

// Alice’s public key from RFC 7748, section 6.1, in unpadded base64url.
const alice = "hSDwCYkwp1R0i33ctD73Wg2_Og0mOBr066SpjqqbTmo"

// Expected values were computed with the link code's own functions on Node 24.
func TestDeviceIDForVectors(t *testing.T) {
	cases := []struct {
		name, key, want string
		fail            bool
	}{
		{name: "RFC 7748 Alice", key: alice, want: "d-MAyclgO5Kks57TlYv5JAEQ"},
		{name: "zero key", key: strings.Repeat("A", 43), want: "d-Zmh6rfhivXdsj8GLjp-OIA"},
		{name: "standard alphabet", key: strings.NewReplacer("-", "+", "_", "/").Replace(alice), want: "d-MAyclgO5Kks57TlYv5JAEQ"},
		{name: "with padding", key: alice + "=", want: "d-MAyclgO5Kks57TlYv5JAEQ"},
		{name: "non-zero trailing bits", key: alice[:42] + "p", want: "d-MAyclgO5Kks57TlYv5JAEQ"},
		{name: "one trailing space", key: alice + " ", want: "d-MAyclgO5Kks57TlYv5JAEQ"},
		{name: "two trailing spaces", key: alice + "  ", fail: true},
		{name: "whitespace inside", key: alice[:10] + " \n\t" + alice[10:], fail: true},
		{name: "too short", key: alice[:41], fail: true},
		{name: "non-ASCII", key: alice[:42] + "é", fail: true},
		{name: "16 bytes", key: strings.Repeat("A", 22), fail: true},
		{name: "empty", key: "", fail: true},
	}
	for _, c := range cases {
		got, err := DeviceIDFor(c.key)
		if c.fail {
			if err == nil {
				t.Errorf("%s: want error, got %q", c.name, got)
			}
			continue
		}
		if err != nil || got != c.want {
			t.Errorf("%s: got %q, %v; want %q", c.name, got, err, c.want)
		}
	}
}

func TestTokenHash(t *testing.T) {
	if got := TokenHash(strings.Repeat("A", 43)); got != "DwBzhbb51LfusnSGBa_hqYSgo7-j8BTQnip4TOnlzRo" {
		t.Fatalf("got %q", got)
	}
	if got := TokenHash(strings.Repeat("ü", 40)); got != "vfm_5QZwmHnxnBCENsBOhqW1YYUtXArzowBxT1LtK08" {
		t.Fatalf("UTF-8 token: got %q", got)
	}
	if !SameHash("abc", "abc") || SameHash("abc", "abd") || SameHash("abc", "abcd") {
		t.Fatal("SameHash")
	}
}

func TestUTF16Len(t *testing.T) {
	for s, want := range map[string]int{"": 0, "abc": 3, strings.Repeat("ü", 40): 40, strings.Repeat("😀", 16): 32, "�": 1} {
		if got := UTF16Len(s); got != want {
			t.Errorf("UTF16Len(%q) = %d, want %d", s, got, want)
		}
	}
}

func TestIsDeviceID(t *testing.T) {
	for s, want := range map[string]bool{
		"d-MAyclgO5Kks57TlYv5JAEQ":  true,
		"d-Zmh6rfhivXdsj8GLjp-OIA":  true,
		"d-MAyclgO5Kks57TlYv5JAE":   false,
		"x-MAyclgO5Kks57TlYv5JAEQ":  false,
		"d-MAyclgO5Kks57TlYv5JA=Q":  false,
		"d-MAyclgO5Kks57TlYv5JAEQQ": false,
	} {
		if got := IsDeviceID(s); got != want {
			t.Errorf("IsDeviceID(%q) = %v", s, got)
		}
	}
}
