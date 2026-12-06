package transfers

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/ecdh"
	"crypto/ed25519"
	"crypto/hkdf"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"slices"
	"strconv"
	"strings"
)

const chunkSize int64 = 1 << 20

var wire = base64.RawURLEncoding.Strict()

type publicKeys struct {
	Encryption string `json:"encryptionKey"`
	Signing    string `json:"signingKey"`
}

type identity struct {
	Encryption []byte                `json:"encryption"`
	Signing    []byte                `json:"signing"`
	Pins       map[string]publicKeys `json:"pins"`
}

type metadata struct {
	Kind   string `json:"kind"`
	Name   string `json:"name"`
	MIME   string `json:"mime"`
	SHA256 string `json:"sha256"`
}

func newIdentity() (identity, error) {
	key, err := ecdh.X25519().GenerateKey(rand.Reader)
	if err != nil {
		return identity{}, err
	}
	_, signing, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		return identity{}, err
	}
	return identity{Encryption: key.Bytes(), Signing: signing.Seed(), Pins: make(map[string]publicKeys)}, nil
}

func (i identity) public() (publicKeys, error) {
	key, err := ecdh.X25519().NewPrivateKey(i.Encryption)
	if err != nil || len(i.Signing) != ed25519.SeedSize {
		return publicKeys{}, errors.New("invalid saved transfer identity")
	}
	signing := ed25519.NewKeyFromSeed(i.Signing).Public().(ed25519.PublicKey)
	return publicKeys{wire.EncodeToString(key.PublicKey().Bytes()), wire.EncodeToString(signing)}, nil
}

func (p publicKeys) fingerprint() string {
	enc, err1 := wire.DecodeString(p.Encryption)
	sig, err2 := wire.DecodeString(p.Signing)
	if err1 != nil || err2 != nil || len(enc) != 32 || len(sig) != ed25519.PublicKeySize {
		return ""
	}
	digest := sha256.Sum256(append(enc, sig...))
	return hex.EncodeToString(digest[:8])
}

func aead(key []byte) (cipher.AEAD, error) {
	if len(key) != 32 {
		return nil, errors.New("invalid transfer key")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	return cipher.NewGCM(block)
}

func keyInfo(id, target string) string { return "godbot-transfer/key/v1:" + id + ":" + target }

func wrapKey(key []byte, public publicKeys, id, target string) (string, error) {
	bytes, err := wire.DecodeString(public.Encryption)
	if err != nil {
		return "", err
	}
	pub, err := ecdh.X25519().NewPublicKey(bytes)
	if err != nil {
		return "", err
	}
	secret, err := ecdh.X25519().GenerateKey(rand.Reader)
	if err != nil {
		return "", err
	}
	info := keyInfo(id, target)
	box, err := keyBox(secret, pub, info)
	if err != nil {
		return "", err
	}
	nonce := make([]byte, box.NonceSize())
	rand.Read(nonce)
	sealed := append(secret.PublicKey().Bytes(), nonce...)
	return wire.EncodeToString(box.Seal(sealed, nonce, key, []byte(info))), nil
}

func unwrapKey(i identity, envelope, id, target string) ([]byte, error) {
	sealed, err := wire.DecodeString(envelope)
	if err != nil || len(sealed) != 32+12+32+16 {
		return nil, errors.New("invalid transfer key envelope")
	}
	secret, err := ecdh.X25519().NewPrivateKey(i.Encryption)
	if err != nil {
		return nil, err
	}
	public, err := ecdh.X25519().NewPublicKey(sealed[:32])
	if err != nil {
		return nil, err
	}
	info := keyInfo(id, target)
	box, err := keyBox(secret, public, info)
	if err != nil {
		return nil, err
	}
	return box.Open(nil, sealed[32:44], sealed[44:], []byte(info))
}

func keyBox(secret *ecdh.PrivateKey, public *ecdh.PublicKey, info string) (cipher.AEAD, error) {
	shared, err := secret.ECDH(public)
	if err != nil {
		return nil, err
	}
	key, err := hkdf.Key(sha256.New, shared, nil, info, 32)
	if err != nil {
		return nil, err
	}
	return aead(key)
}

func sealMetadata(key []byte, id string, meta metadata) (string, error) {
	gcm, err := aead(key)
	if err != nil {
		return "", err
	}
	data, err := json.Marshal(meta)
	if err != nil {
		return "", err
	}
	return wire.EncodeToString(gcm.Seal(nil, []byte{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0}, data, []byte("godbot-transfer/meta/v1:"+id))), nil
}

func openMetadata(key []byte, id, ciphertext string) (metadata, error) {
	gcm, err := aead(key)
	if err != nil {
		return metadata{}, err
	}
	sealed, err := wire.DecodeString(ciphertext)
	if err != nil {
		return metadata{}, err
	}
	plain, err := gcm.Open(nil, []byte{1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0}, sealed, []byte("godbot-transfer/meta/v1:"+id))
	if err != nil {
		return metadata{}, err
	}
	var meta metadata
	if err := json.Unmarshal(plain, &meta); err != nil {
		return metadata{}, err
	}
	digest, digestErr := hex.DecodeString(meta.SHA256)
	if (meta.Kind != "text" && meta.Kind != "file") || len(digest) != sha256.Size || digestErr != nil {
		return metadata{}, errors.New("invalid transfer metadata")
	}
	return meta, nil
}

func chunkNonce(index int64) [12]byte {
	var nonce [12]byte
	binary.BigEndian.PutUint64(nonce[4:], uint64(index))
	return nonce
}

func chunkAAD(id string, index int64) []byte {
	return []byte("godbot-transfer/chunk/v1:" + id + ":" + strconv.FormatInt(index, 10))
}

func signingMessage(account, sender, id string, size int64, meta string, targets []string) []byte {
	ordered := slices.Clone(targets)
	slices.Sort(ordered)
	fields := []string{"godbot-transfer/sign/v1", account, sender, id, strconv.FormatInt(size, 10), meta, strings.Join(ordered, ",")}
	return []byte(strings.Join(fields, "\n"))
}

func chunks(size int64) int64 {
	if size <= 0 {
		return 0
	}
	return 1 + (size-1)/chunkSize
}

func chunkLength(size, index int64) int64 {
	return min(chunkSize, size-index*chunkSize)
}
