package apk

import (
	"bytes"
	"crypto/sha256"
	"encoding/binary"
	"errors"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/relay/internal/apk/apktest"
)

var (
	certA = []byte("fake DER certificate A")
	certB = []byte("fake DER certificate B")
)

func parse(b []byte) ([][32]byte, int, error) {
	return SignerCertSHA256(bytes.NewReader(b), int64(len(b)))
}

// blockStart returns the offset of the signing block in an apktest archive
// built without a comment.
func blockStart(t *testing.T, apk, block []byte) int {
	t.Helper()
	i := bytes.Index(apk, block)
	if i < 0 {
		t.Fatal("signing block not found")
	}
	return i
}

func TestSignerCertSHA256(t *testing.T) {
	v2 := func(signers ...[][]byte) apktest.Pair {
		return apktest.Pair{ID: apktest.IDV2, Value: apktest.SchemeBlock(false, signers...)}
	}
	v3 := func(signers ...[][]byte) apktest.Pair {
		return apktest.Pair{ID: apktest.IDV3, Value: apktest.SchemeBlock(true, signers...)}
	}
	withBlock := func(pairs ...apktest.Pair) []byte {
		return apktest.Build(apktest.Options{Content: "dex", Block: apktest.SigningBlock(pairs...)})
	}
	good := apktest.Signed(certA, "dex")
	goodBlock := apktest.SigningBlock(v2([][]byte{certA}), v3([][]byte{certA}))

	badMagic := bytes.Clone(good)
	copy(badMagic[blockStart(t, good, goodBlock)+len(goodBlock)-16:], "APK Sig Block 41")

	sizeMismatch := bytes.Clone(good)
	start := blockStart(t, good, goodBlock)
	binary.LittleEndian.PutUint64(sizeMismatch[start:], binary.LittleEndian.Uint64(good[start:])-8)

	footerTooBig := bytes.Clone(good)
	binary.LittleEndian.PutUint64(footerTooBig[start+len(goodBlock)-24:], 1<<40)

	// The comment holds a copy of an end of central directory record that
	// would point at offset 0; it must not be taken for the real one.
	fakeEOCD := binary.LittleEndian.AppendUint32(nil, eocdSignature)
	fakeEOCD = append(fakeEOCD, make([]byte, 18)...)
	tricky := apktest.Build(apktest.Options{Content: "dex", Comment: string(fakeEOCD) + "trailing words", Block: goodBlock})

	// A signer whose signed data claims more bytes than the signer has.
	overlong := apktest.SchemeBlock(false, [][]byte{certA})
	binary.LittleEndian.PutUint32(overlong[8:], 1<<20)

	noCerts := apktest.SchemeBlock(false, nil)

	tests := []struct {
		name     string
		apk      []byte
		want     [][]byte // certificates whose hashes come back
		scheme   int
		noSig    bool // error wraps ErrNoSignature
		errMatch string
	}{
		{name: "v2 and v3", apk: good, want: [][]byte{certA}, scheme: 3},
		{name: "v2 only", apk: withBlock(v2([][]byte{certA})), want: [][]byte{certA}, scheme: 2},
		{name: "v3 only", apk: withBlock(v3([][]byte{certB})), want: [][]byte{certB}, scheme: 3},
		{name: "v3 preferred over v2", apk: withBlock(v2([][]byte{certA}), v3([][]byte{certB})), want: [][]byte{certB}, scheme: 3},
		{name: "v3 first in the block", apk: withBlock(v3([][]byte{certB}), v2([][]byte{certA})), want: [][]byte{certB}, scheme: 3},
		{name: "first certificate of the chain", apk: withBlock(v2([][]byte{certA, certB})), want: [][]byte{certA}, scheme: 2},
		{name: "two signers", apk: withBlock(v2([][]byte{certA}, [][]byte{certB})), want: [][]byte{certA, certB}, scheme: 2},
		{name: "other entries ignored", apk: withBlock(apktest.Pair{ID: 0x42726577, Value: make([]byte, 100)}, v2([][]byte{certA})), want: [][]byte{certA}, scheme: 2},
		{name: "ZIP comment", apk: apktest.Build(apktest.Options{Content: "dex", Comment: "built by a test", Block: goodBlock}), want: [][]byte{certA}, scheme: 3},
		{name: "record signature inside the comment", apk: tricky, want: [][]byte{certA}, scheme: 3},

		{name: "no signing block", apk: apktest.Unsigned("dex"), noSig: true},
		{name: "bad magic", apk: badMagic, noSig: true},
		{name: "no v2 or v3 block", apk: withBlock(apktest.Pair{ID: 0x1b93ad61, Value: []byte("v3.1 only")}), noSig: true},
		{name: "empty signing block", apk: withBlock(), noSig: true},

		{name: "size mismatch", apk: sizeMismatch, errMatch: "sizes differ"},
		{name: "size out of range", apk: footerTooBig, errMatch: "out of range"},
		{name: "signed data overruns the signer", apk: withBlock(apktest.Pair{ID: apktest.IDV2, Value: overlong}), errMatch: "out of range"},
		{name: "signer without certificates", apk: withBlock(apktest.Pair{ID: apktest.IDV2, Value: noCerts}), errMatch: "no certificate"},
		{name: "no signers", apk: withBlock(apktest.Pair{ID: apktest.IDV3, Value: apktest.SchemeBlock(true)}), errMatch: "no signers"},
		{name: "truncated", apk: good[:len(good)-1], errMatch: "end of central directory"},
		{name: "empty", apk: nil, errMatch: "too short"},
		{name: "not a ZIP", apk: bytes.Repeat([]byte("not a zip "), 50), errMatch: "end of central directory"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, scheme, err := parse(tt.apk)
			if tt.want == nil {
				if err == nil {
					t.Fatalf("no error; got %x (v%d)", got, scheme)
				}
				if errors.Is(err, ErrNoSignature) != tt.noSig {
					t.Fatalf("errors.Is(err, ErrNoSignature) = %v: %v", !tt.noSig, err)
				}
				if !strings.Contains(err.Error(), tt.errMatch) {
					t.Fatalf("error %q lacks %q", err, tt.errMatch)
				}
				return
			}
			if err != nil {
				t.Fatal(err)
			}
			if scheme != tt.scheme || len(got) != len(tt.want) {
				t.Fatalf("got %d fingerprints from v%d, want %d from v%d", len(got), scheme, len(tt.want), tt.scheme)
			}
			for i, c := range tt.want {
				if got[i] != sha256.Sum256(c) {
					t.Errorf("fingerprint %d is not the hash of %q", i, c)
				}
			}
		})
	}
}

// TestDamagedPairLength corrupts the length of the one ID-value pair.
func TestDamagedPairLength(t *testing.T) {
	block := apktest.SigningBlock(apktest.Pair{ID: apktest.IDV2, Value: apktest.SchemeBlock(false, [][]byte{certA})})
	apk := apktest.Build(apktest.Options{Content: "dex", Block: block})
	at := blockStart(t, apk, block) + 8
	for _, n := range []uint64{0, 3, uint64(len(block)), 1 << 63} {
		bad := bytes.Clone(apk)
		binary.LittleEndian.PutUint64(bad[at:], n)
		if _, _, err := parse(bad); err == nil || errors.Is(err, ErrNoSignature) {
			t.Errorf("pair length %d: %v", n, err)
		}
	}
}

// TestNoPanicOnDamage cuts and flips every byte of a small APK.
func TestNoPanicOnDamage(t *testing.T) {
	apk := apktest.Signed(certA, "dex")
	for i := range apk {
		_, _, _ = parse(apk[:i])
		bad := bytes.Clone(apk)
		bad[i] ^= 0xff
		_, _, _ = parse(bad)
	}
}

func FuzzSignerCertSHA256(f *testing.F) {
	f.Add(apktest.Signed(certA, "dex"))
	f.Add(apktest.Build(apktest.Options{Content: "x", Comment: "c", Block: apktest.SigningBlock(
		apktest.Pair{ID: apktest.IDV2, Value: apktest.SchemeBlock(false, [][]byte{certA, certB}, [][]byte{certB})})}))
	f.Add(apktest.Unsigned("dex"))
	f.Add([]byte{})
	f.Add([]byte("PK\x05\x06" + strings.Repeat("\x00", 18)))
	f.Fuzz(func(t *testing.T, b []byte) {
		fps, scheme, err := parse(b)
		if err != nil {
			if fps != nil || scheme != 0 {
				t.Fatalf("error %v came with results", err)
			}
			return
		}
		if len(fps) == 0 || (scheme != 2 && scheme != 3) {
			t.Fatalf("success without results: %d fingerprints, v%d", len(fps), scheme)
		}
	})
}

func TestFingerprintFormat(t *testing.T) {
	var fp [32]byte
	for i := range fp {
		fp[i] = byte(0xa0 + i)
	}
	s := FormatFingerprint(fp)
	if want := "A0:A1:A2:A3:A4:A5:A6:A7:A8:A9:AA:AB:AC:AD:AE:AF:B0:B1:B2:B3:B4:B5:B6:B7:B8:B9:BA:BB:BC:BD:BE:BF"; s != want {
		t.Fatalf("format: %s", s)
	}
	for _, in := range []string{s, strings.ToLower(s), " " + s + " ", strings.ReplaceAll(s, ":", ""), strings.ToLower(strings.ReplaceAll(s, ":", ""))} {
		if got, err := ParseFingerprint(in); err != nil || got != fp {
			t.Errorf("parse %q: %x %v", in, got, err)
		}
	}
	for _, in := range []string{"", "AB:CD", s + ":00", strings.Replace(s, "A0", "G0", 1), strings.Replace(s, "A0:", "A0::", 1), strings.ReplaceAll(s, ":", "")[2:], "A:0A1" + s[5:]} {
		if _, err := ParseFingerprint(in); err == nil {
			t.Errorf("parse %q: no error", in)
		}
	}
}
