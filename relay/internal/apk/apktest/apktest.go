// Package apktest builds small synthetic APKs for tests: a ZIP archive with
// an APK Signing Block whose v2 and v3 blocks name fake certificates. The
// layout follows the APK Signature Scheme; the digests, signatures and keys
// are filler, so the result only suits code that reads the certificates.
package apktest

import (
	"archive/zip"
	"bytes"
	"encoding/binary"
)

// IDs of the signature scheme blocks.
const (
	IDV2 = 0x7109871a
	IDV3 = 0xf05368c0
)

// Pair is one ID-value entry of an APK Signing Block.
type Pair struct {
	ID    uint32
	Value []byte
}

// Options describes an archive for Build.
type Options struct {
	// Content is the body of the archive's one entry; vary it to get
	// APKs with different hashes.
	Content string
	// Comment is the ZIP comment.
	Comment string
	// Block is placed between the entries and the central directory;
	// nil leaves the archive without an APK Signing Block.
	Block []byte
}

// Signed returns an APK signed with cert under both v2 and v3, as Android
// Gradle builds are. content varies the archive.
func Signed(cert []byte, content string) []byte {
	return Build(Options{Content: content, Block: SigningBlock(
		Pair{ID: IDV2, Value: SchemeBlock(false, [][]byte{cert})},
		Pair{ID: IDV3, Value: SchemeBlock(true, [][]byte{cert})},
	)})
}

// Unsigned returns an APK without an APK Signing Block.
func Unsigned(content string) []byte {
	return Build(Options{Content: content})
}

// Build returns a ZIP archive with one stored entry, and an APK Signing
// Block in front of the central directory when o.Block is set. The end of
// central directory record is fixed up to point past the block.
func Build(o Options) []byte {
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	w, err := zw.CreateHeader(&zip.FileHeader{Name: "classes.dex", Method: zip.Store})
	if err != nil {
		panic(err)
	}
	if _, err := w.Write([]byte(o.Content)); err != nil {
		panic(err)
	}
	if err := zw.SetComment(o.Comment); err != nil {
		panic(err)
	}
	if err := zw.Close(); err != nil {
		panic(err)
	}
	archive := buf.Bytes()
	if o.Block == nil {
		return archive
	}
	eocd := len(archive) - 22 - len(o.Comment)
	cdOffset := binary.LittleEndian.Uint32(archive[eocd+16:])
	out := make([]byte, 0, len(archive)+len(o.Block))
	out = append(out, archive[:cdOffset]...)
	out = append(out, o.Block...)
	out = append(out, archive[cdOffset:]...)
	binary.LittleEndian.PutUint32(out[eocd+len(o.Block)+16:], cdOffset+uint32(len(o.Block)))
	return out
}

// SigningBlock encodes an APK Signing Block holding pairs.
func SigningBlock(pairs ...Pair) []byte {
	var body []byte
	for _, p := range pairs {
		body = binary.LittleEndian.AppendUint64(body, uint64(4+len(p.Value)))
		body = binary.LittleEndian.AppendUint32(body, p.ID)
		body = append(body, p.Value...)
	}
	size := uint64(len(body) + 8 + 16)
	block := binary.LittleEndian.AppendUint64(nil, size)
	block = append(block, body...)
	block = binary.LittleEndian.AppendUint64(block, size)
	return append(block, "APK Sig Block 42"...)
}

// SchemeBlock encodes the value of a v2 block, or of a v3 block when v3 is
// set. Each element of signers is one signer's certificate chain, its own
// certificate first.
func SchemeBlock(v3 bool, signers ...[][]byte) []byte {
	var seq []byte
	for _, chain := range signers {
		seq = prefixed(seq, signer(v3, chain))
	}
	return prefixed(nil, seq)
}

func signer(v3 bool, chain [][]byte) []byte {
	// One digest: algorithm 0x0103 (RSASSA-PKCS1-v1_5 with SHA2-256).
	digest := binary.LittleEndian.AppendUint32(nil, 0x0103)
	digest = prefixed(digest, bytes.Repeat([]byte{0xd1}, 32))
	var certs []byte
	for _, c := range chain {
		certs = prefixed(certs, c)
	}
	signedData := prefixed(nil, prefixed(nil, digest))
	signedData = prefixed(signedData, certs)
	if v3 {
		signedData = binary.LittleEndian.AppendUint32(signedData, 24)         // min SDK
		signedData = binary.LittleEndian.AppendUint32(signedData, 0x7fffffff) // max SDK
	}
	signedData = prefixed(signedData, nil) // no additional attributes

	signature := binary.LittleEndian.AppendUint32(nil, 0x0103)
	signature = prefixed(signature, bytes.Repeat([]byte{0x5a}, 64))
	out := prefixed(nil, signedData)
	if v3 {
		out = binary.LittleEndian.AppendUint32(out, 24)
		out = binary.LittleEndian.AppendUint32(out, 0x7fffffff)
	}
	out = prefixed(out, prefixed(nil, signature))
	return prefixed(out, []byte("fake SubjectPublicKeyInfo"))
}

// prefixed appends b to dst behind its uint32 length.
func prefixed(dst, b []byte) []byte {
	dst = binary.LittleEndian.AppendUint32(dst, uint32(len(b)))
	return append(dst, b...)
}
