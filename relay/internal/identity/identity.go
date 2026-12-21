// Package identity derives device ids from X25519 identity keys and hashes
// access tokens exactly as the DS Bot link code does, so ids and token hashes
// match what phones and computers compute.
package identity

import (
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"errors"
	"strings"
)

// ErrInvalidKey reports an identity key that is not 32 bytes of base64.
var ErrInvalidKey = errors.New("identity: X25519 public keys must be 32 bytes")

var urlReplacer = strings.NewReplacer("-", "+", "_", "/")

// DeviceIDFor returns "d-" + base64url(SHA-256(key)[0:16]), the id a device
// with this identity key must use. Decoding follows the link code's
// fromBase64Url: "-" and "_" become "+" and "/", "=" pads the value to a
// multiple of four UTF-16 units, and the result goes through the WHATWG
// forgiving-base64 decoder (atob), which ignores ASCII whitespace and
// leftover bits.
func DeviceIDFor(identityKey string) (string, error) {
	key, err := DecodeKey(identityKey)
	if err != nil {
		return "", err
	}
	if len(key) != 32 {
		return "", ErrInvalidKey
	}
	sum := sha256.Sum256(key)
	return "d-" + ToBase64URL(sum[:16]), nil
}

// DecodeKey decodes a base64url key the way the link code's fromBase64Url
// does.
func DecodeKey(value string) ([]byte, error) {
	normalized := urlReplacer.Replace(value)
	length := UTF16Len(normalized)
	padded := normalized + strings.Repeat("=", (length+3)/4*4-length)
	return forgivingBase64(padded)
}

// TokenHash is base64url(SHA-256(UTF-8 token)) without padding.
func TokenHash(token string) string {
	sum := sha256.Sum256([]byte(token))
	return ToBase64URL(sum[:])
}

// SameHash compares two token hashes in constant time.
func SameHash(a, b string) bool {
	return len(a) == len(b) && subtle.ConstantTimeCompare([]byte(a), []byte(b)) == 1
}

// ToBase64URL encodes bytes as unpadded base64url.
func ToBase64URL(b []byte) string { return base64.RawURLEncoding.EncodeToString(b) }

// UTF16Len is the length of s in UTF-16 code units, which is what JavaScript's
// String.prototype.length reports.
func UTF16Len(s string) int {
	n := 0
	for _, r := range s {
		if r >= 0x10000 {
			n += 2
		} else {
			n++
		}
	}
	return n
}

// IsDeviceID reports whether s has the shape of a device id: "d-" followed by
// 22 base64url characters.
func IsDeviceID(s string) bool {
	if len(s) != 24 || !strings.HasPrefix(s, "d-") {
		return false
	}
	return IsBase64URL(s[2:])
}

// IsBase64URL reports whether s is non-empty and uses only the base64url
// alphabet (no padding).
func IsBase64URL(s string) bool {
	if s == "" {
		return false
	}
	for i := 0; i < len(s); i++ {
		if alphabetIndex(rune(s[i]), true) < 0 {
			return false
		}
	}
	return true
}

var errBadBase64 = errors.New("identity: invalid base64")

// forgivingBase64 implements https://infra.spec.whatwg.org/#forgiving-base64-decode.
func forgivingBase64(data string) ([]byte, error) {
	runes := make([]rune, 0, len(data))
	for _, r := range data {
		switch r {
		case '\t', '\n', '\f', '\r', ' ':
			continue
		}
		runes = append(runes, r)
	}
	if len(runes)%4 == 0 && len(runes) > 0 && runes[len(runes)-1] == '=' {
		runes = runes[:len(runes)-1]
		if len(runes) > 0 && runes[len(runes)-1] == '=' {
			runes = runes[:len(runes)-1]
		}
	}
	if len(runes)%4 == 1 {
		return nil, errBadBase64
	}
	out := make([]byte, 0, len(runes)*3/4)
	var buffer uint32
	bits := 0
	for _, r := range runes {
		v := alphabetIndex(r, false)
		if v < 0 {
			return nil, errBadBase64
		}
		buffer = buffer<<6 | uint32(v)
		bits += 6
		if bits == 24 {
			out = append(out, byte(buffer>>16), byte(buffer>>8), byte(buffer))
			buffer, bits = 0, 0
		}
	}
	switch bits {
	case 12:
		out = append(out, byte(buffer>>4))
	case 18:
		out = append(out, byte(buffer>>10), byte(buffer>>2))
	}
	return out, nil
}

func alphabetIndex(r rune, url bool) int {
	switch {
	case r >= 'A' && r <= 'Z':
		return int(r - 'A')
	case r >= 'a' && r <= 'z':
		return int(r-'a') + 26
	case r >= '0' && r <= '9':
		return int(r-'0') + 52
	case url && r == '-', !url && r == '+':
		return 62
	case url && r == '_', !url && r == '/':
		return 63
	}
	return -1
}
