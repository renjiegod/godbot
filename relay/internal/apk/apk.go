// Package apk reads the signer certificates of an Android APK from its APK
// Signing Block (APK Signature Scheme v2 and v3). It only locates and hashes
// the certificates; it does not verify the signatures, which Android's
// package installer does on the phone.
package apk

import (
	"crypto/sha256"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"strings"
)

// IDs of the signature scheme blocks in the APK Signing Block.
const (
	IDV2 = 0x7109871a
	IDV3 = 0xf05368c0
)

// ErrNoSignature is wrapped by the errors for an APK that has no APK Signing
// Block, or whose signing block has neither a v2 nor a v3 block.
var ErrNoSignature = errors.New("apk: no APK Signature Scheme v2 or v3 signature")

const (
	eocdSignature = 0x06054b50
	eocdSize      = 22
	// maxEOCDSearch covers the record and the longest possible ZIP comment.
	maxEOCDSearch = eocdSize + 0xffff
	blockMagic    = "APK Sig Block 42"
	// footerSize is the trailing size field and the magic.
	footerSize = 8 + len(blockMagic)
	// maxBlockSize bounds the memory spent on a signing block; real ones
	// are a few KiB.
	maxBlockSize = 64 << 20
)

// SignerCertSHA256 returns the SHA-256 of each signer's first certificate
// (its DER encoding) and the scheme they came from: 3 when the APK has a v3
// block, else 2. size is the APK's length. Malformed input is an error,
// never a panic; errors.Is(err, ErrNoSignature) tells an unsigned (or
// v1-only) APK from a damaged one.
func SignerCertSHA256(r io.ReaderAt, size int64) (fingerprints [][32]byte, scheme int, err error) {
	certs, scheme, err := signerCerts(r, size)
	if err != nil {
		return nil, 0, err
	}
	for _, c := range certs {
		fingerprints = append(fingerprints, sha256.Sum256(c))
	}
	return fingerprints, scheme, nil
}

func signerCerts(r io.ReaderAt, size int64) ([][]byte, int, error) {
	cdOffset, err := centralDirectoryOffset(r, size)
	if err != nil {
		return nil, 0, err
	}
	pairs, err := signingBlockPairs(r, cdOffset)
	if err != nil {
		return nil, 0, err
	}
	var v2, v3 []byte
	for i := 0; len(pairs) > 0; i++ {
		if len(pairs) < 8 {
			return nil, 0, fmt.Errorf("apk: signing block entry %d: truncated length", i)
		}
		n := binary.LittleEndian.Uint64(pairs)
		pairs = pairs[8:]
		if n < 4 || n > uint64(len(pairs)) {
			return nil, 0, fmt.Errorf("apk: signing block entry %d: length %d out of range (%d bytes left)", i, n, len(pairs))
		}
		id, value := binary.LittleEndian.Uint32(pairs), pairs[4:n]
		pairs = pairs[n:]
		switch {
		case id == IDV2 && v2 == nil:
			v2 = value
		case id == IDV3 && v3 == nil:
			v3 = value
		}
	}
	switch {
	case v3 != nil:
		certs, err := schemeCerts(v3)
		if err != nil {
			return nil, 0, fmt.Errorf("apk: v3 block: %w", err)
		}
		return certs, 3, nil
	case v2 != nil:
		certs, err := schemeCerts(v2)
		if err != nil {
			return nil, 0, fmt.Errorf("apk: v2 block: %w", err)
		}
		return certs, 2, nil
	}
	return nil, 0, fmt.Errorf("%w: the APK Signing Block has no v2 or v3 block", ErrNoSignature)
}

// centralDirectoryOffset finds the ZIP end of central directory record and
// returns the central directory's offset. The record is the last one whose
// comment length reaches exactly to the end of the file, so a comment that
// happens to contain the record's signature is not mistaken for it.
func centralDirectoryOffset(r io.ReaderAt, size int64) (int64, error) {
	if size < eocdSize {
		return 0, errors.New("apk: too short for a ZIP archive")
	}
	n := min(size, int64(maxEOCDSearch))
	tail := make([]byte, n)
	if err := readFull(r, tail, size-n); err != nil {
		return 0, fmt.Errorf("apk: read the end of the archive: %w", err)
	}
	for comment := 0; comment <= len(tail)-eocdSize; comment++ {
		at := len(tail) - eocdSize - comment
		rec := tail[at:]
		if binary.LittleEndian.Uint32(rec) != eocdSignature || int(binary.LittleEndian.Uint16(rec[20:])) != comment {
			continue
		}
		eocdOffset := size - n + int64(at)
		cdSize := int64(binary.LittleEndian.Uint32(rec[12:]))
		cdOffset := int64(binary.LittleEndian.Uint32(rec[16:]))
		if cdOffset+cdSize != eocdOffset {
			return 0, fmt.Errorf("apk: the central directory (offset %d, size %d) does not end at the end of central directory record (offset %d)", cdOffset, cdSize, eocdOffset)
		}
		return cdOffset, nil
	}
	return 0, errors.New("apk: no ZIP end of central directory record")
}

// signingBlockPairs reads the APK Signing Block that ends where the central
// directory starts and returns its ID-value pairs section:
//
//	uint64 size (of what follows), pairs, uint64 size (again), magic
func signingBlockPairs(r io.ReaderAt, cdOffset int64) ([]byte, error) {
	if cdOffset < int64(8+footerSize) {
		return nil, fmt.Errorf("%w: no APK Signing Block before the central directory", ErrNoSignature)
	}
	footer := make([]byte, footerSize)
	if err := readFull(r, footer, cdOffset-int64(footerSize)); err != nil {
		return nil, fmt.Errorf("apk: read the signing block footer: %w", err)
	}
	if string(footer[8:]) != blockMagic {
		return nil, fmt.Errorf("%w: no APK Signing Block before the central directory", ErrNoSignature)
	}
	size := binary.LittleEndian.Uint64(footer)
	if size < uint64(footerSize) || size > uint64(cdOffset-8) {
		return nil, fmt.Errorf("apk: signing block size %d out of range", size)
	}
	if size > maxBlockSize {
		return nil, fmt.Errorf("apk: signing block of %d bytes is too large", size)
	}
	block := make([]byte, size+8)
	if err := readFull(r, block, cdOffset-int64(len(block))); err != nil {
		return nil, fmt.Errorf("apk: read the signing block: %w", err)
	}
	if head := binary.LittleEndian.Uint64(block); head != size {
		return nil, fmt.Errorf("apk: signing block sizes differ: %d at the start, %d at the end", head, size)
	}
	return block[8 : len(block)-footerSize], nil
}

// schemeCerts returns the first certificate of each signer in a v2 or v3
// block. Both schemes start a signer with its signed data, and the signed
// data with the digests and then the certificates:
//
//	signers: uint32-length-prefixed sequence of
//	  signer (length-prefixed):
//	    signed data (length-prefixed):
//	      digests (length-prefixed sequence)
//	      certificates (length-prefixed sequence of length-prefixed DER)
//	      … (v3: SDK range; attributes)
//	    … (v3: SDK range; signatures, public key)
func schemeCerts(block []byte) ([][]byte, error) {
	signers, _, err := lengthPrefixed(block)
	if err != nil {
		return nil, fmt.Errorf("signers: %w", err)
	}
	var certs [][]byte
	for i := 0; len(signers) > 0; i++ {
		var signer, signedData, certificates, cert []byte
		if signer, signers, err = lengthPrefixed(signers); err != nil {
			return nil, fmt.Errorf("signer %d: %w", i, err)
		}
		if signedData, _, err = lengthPrefixed(signer); err != nil {
			return nil, fmt.Errorf("signer %d: signed data: %w", i, err)
		}
		if _, signedData, err = lengthPrefixed(signedData); err != nil {
			return nil, fmt.Errorf("signer %d: digests: %w", i, err)
		}
		if certificates, _, err = lengthPrefixed(signedData); err != nil {
			return nil, fmt.Errorf("signer %d: certificates: %w", i, err)
		}
		if len(certificates) == 0 {
			return nil, fmt.Errorf("signer %d has no certificate", i)
		}
		if cert, _, err = lengthPrefixed(certificates); err != nil {
			return nil, fmt.Errorf("signer %d: certificate: %w", i, err)
		}
		if len(cert) == 0 {
			return nil, fmt.Errorf("signer %d: empty certificate", i)
		}
		certs = append(certs, cert)
	}
	if len(certs) == 0 {
		return nil, errors.New("no signers")
	}
	return certs, nil
}

// lengthPrefixed splits a uint32-length-prefixed field off the front of b.
func lengthPrefixed(b []byte) (field, rest []byte, err error) {
	if len(b) < 4 {
		return nil, nil, fmt.Errorf("truncated length (%d bytes left)", len(b))
	}
	n := binary.LittleEndian.Uint32(b)
	if uint64(n) > uint64(len(b)-4) {
		return nil, nil, fmt.Errorf("length %d out of range (%d bytes left)", n, len(b)-4)
	}
	return b[4 : 4+n], b[4+n:], nil
}

func readFull(r io.ReaderAt, p []byte, off int64) error {
	n, err := r.ReadAt(p, off)
	if n == len(p) {
		return nil
	}
	if err == nil || err == io.EOF {
		err = io.ErrUnexpectedEOF
	}
	return err
}

// FormatFingerprint writes a SHA-256 fingerprint the way keytool and
// GODBOT_RELAY_APP_CERT_SHA256 do: uppercase hex bytes joined by colons.
func FormatFingerprint(fp [32]byte) string {
	var b strings.Builder
	for i, c := range fp {
		if i > 0 {
			b.WriteByte(':')
		}
		fmt.Fprintf(&b, "%02X", c)
	}
	return b.String()
}

// ParseFingerprint reads a SHA-256 fingerprint written as AB:CD:… or as 64
// hex digits, in either case.
func ParseFingerprint(s string) ([32]byte, error) {
	var fp [32]byte
	s = strings.TrimSpace(s)
	digits := s
	if strings.Contains(s, ":") {
		parts := strings.Split(s, ":")
		ok := len(parts) == len(fp)
		for _, p := range parts {
			ok = ok && len(p) == 2
		}
		if !ok {
			return fp, fmt.Errorf("apk: certificate fingerprint %q is not 32 colon-separated hex bytes", s)
		}
		digits = strings.Join(parts, "")
	}
	b, err := hex.DecodeString(digits)
	if err != nil || len(b) != len(fp) {
		return fp, fmt.Errorf("apk: certificate fingerprint %q is neither AB:CD:… nor 64 hex digits", s)
	}
	copy(fp[:], b)
	return fp, nil
}
