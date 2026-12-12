package transfers

import (
	"bytes"
	"crypto/ed25519"
	"testing"
)

// The same fixture is exercised by Android against its noble implementation.
// The ciphertext and signature were generated independently with Node crypto.
func TestAndroidWireVector(t *testing.T) {
	const account = "10000000-0000-4000-8000-000000000000"
	const sender = "20000000-0000-4000-8000-000000000000"
	const target = "30000000-0000-4000-8000-000000000000"
	const id = "40000000-0000-4000-8000-000000000000"
	const sealedMeta = "dJhVr1M756-6u2kKuOMoPnMdQmAMvqwZf6ljY6CSn7X0nLh6NUV70h4ZJ6c4IvkpD1wlm7NpYbcpiPkDA-qRNHnOio5V6ms03tmaQRXS9o4EGdWh_vibNnRnLEsbwzTjW-HgTWglWPzeWfTvrfJrt6Vnq-6gBpN11_NKLpX1goDubbO1vBo6QyP84Wk6RZBfMIpj"
	const envelope = "rAGyIJ6GNU-4UyN7XeD0-rE8f8v0M6YcAZNpYX_s8QsFBQUFBQUFBQUFBQWsFs1U1MzP8kwKHADmBsF_CUMp0NwjEt2Brnfwv_Qk6EVVdhVrLE8UOJ4ptjtJFpA"
	const signature = "Qpjeh9pw_umt-NAjIDXeqSM2n6HCGvRvXOLhNvROTdD_JM_pV7uxLHIxjKyuGqCtiRmwCRV-KaoYDZvES4xnCQ"
	plaintext := []byte("Godbot 互传\n")
	key, err := unwrapKey(identity{Encryption: bytes.Repeat([]byte{3}, 32)}, envelope, id, target)
	if err != nil || !bytes.Equal(key, bytes.Repeat([]byte{6}, 32)) {
		t.Fatalf("unwrap fixture key: %v", err)
	}
	if _, err := unwrapKey(identity{Encryption: bytes.Repeat([]byte{3}, 32)}, envelope, id, sender); err == nil {
		t.Fatal("envelope opened for another device")
	}
	meta, err := openMetadata(key, id, sealedMeta)
	if err != nil || meta != (metadata{"file", "原图.txt", "text/plain", "97db7f8637035eb84e299635b40d262458956591cb5f4ef5b34762f9ab70c3a6"}) {
		t.Fatalf("open fixture metadata: %#v, %v", meta, err)
	}
	if reencoded, err := sealMetadata(key, id, meta); err != nil || reencoded != sealedMeta {
		t.Fatalf("encode fixture metadata: %v", err)
	}
	signingKey := ed25519.NewKeyFromSeed(bytes.Repeat([]byte{2}, 32))
	message := signingMessage(account, sender, id, int64(len(plaintext)), sealedMeta, []string{target})
	if got := wire.EncodeToString(ed25519.Sign(signingKey, message)); got != signature {
		t.Fatal("Go signature differs from the Android wire fixture")
	}
	box, err := aead(key)
	if err != nil {
		t.Fatal(err)
	}
	nonce := chunkNonce(0)
	sealed := box.Seal(nil, nonce[:], plaintext, chunkAAD(id, 0))
	if got := wire.EncodeToString(sealed); got != "mXnauEbOLHI63JfsQAzzIeUmhuaadWwebrrYbg2-" {
		t.Fatal("Go chunk differs from the Android wire fixture")
	}
	wrongNonce := chunkNonce(1)
	if _, err := box.Open(nil, wrongNonce[:], sealed, chunkAAD(id, 1)); err == nil {
		t.Fatal("moved encrypted chunk authenticated at another index")
	}
}
