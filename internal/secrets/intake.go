package secrets

// A trusted issuer pipes a new credential to "godbot secret stage". Only
// ciphertext travels over loopback. The issuing program must also succeed
// before the Bot submits the receipt to save_secret in the same turn.

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"io"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"
	"unicode/utf8"

	"golang.org/x/crypto/nacl/box"
)

const (
	stageLifetime = 2 * time.Minute
	stageTimeout  = 10 * time.Second
	maxInputBytes = 4 * MaxValue
)

var errStage = errors.New("could not stage a single key for this request")

// IntakeScope is set by the host, never by the helper sending stdin.
type IntakeScope struct {
	Bot, Session, Name, Purpose string
	Turn                        int64
}

type intake struct {
	scope   IntakeScope
	public  *[32]byte
	private *[32]byte
	socket  *net.TCPListener
	timer   *time.Timer
	expires time.Time
	sealed  []byte
}

// Intakes holds at most one short-lived submission per conversation.
type Intakes struct {
	mu      sync.Mutex
	pending map[string]*intake
	closed  bool
}

func (s *Intakes) removeLocked(p *intake) {
	if p == nil || s.pending[p.scope.Session] != p {
		return
	}
	delete(s.pending, p.scope.Session)
	p.timer.Stop()
	p.socket.Close()
	clear(p.private[:])
	clear(p.sealed)
}

func (s *Intakes) End(session string, turn int64) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if p := s.pending[session]; p != nil && p.scope.Turn == turn {
		s.removeLocked(p)
	}
}

func (s *Intakes) Close() {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.closed = true
	for _, p := range s.pending {
		s.removeLocked(p)
	}
}

// Begin returns only a loopback port and an ephemeral public key. Neither
// can authorize a write. A replacement invalidates the old receipt.
func (s *Intakes) Begin(scope IntakeScope) (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.closed || scope.Session == "" || scope.Bot == "" || scope.Turn <= 0 {
		return "", errStage
	}
	if s.pending == nil {
		s.pending = make(map[string]*intake)
	}
	if len(s.pending) >= 32 && s.pending[scope.Session] == nil {
		return "", errStage
	}
	pub, priv, err := box.GenerateKey(rand.Reader)
	if err != nil {
		return "", errStage
	}
	socket, err := net.ListenTCP("tcp4", &net.TCPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		return "", errStage
	}
	s.removeLocked(s.pending[scope.Session])
	p := &intake{scope: scope, socket: socket, public: pub, private: priv, expires: time.Now().Add(stageLifetime)}
	s.pending[scope.Session] = p
	p.timer = time.AfterFunc(stageLifetime, func() {
		s.mu.Lock()
		defer s.mu.Unlock()
		s.removeLocked(p)
	})
	go s.receive(p)
	return strconv.Itoa(socket.Addr().(*net.TCPAddr).Port) + "." + base64.RawURLEncoding.EncodeToString(pub[:]), nil
}

func (s *Intakes) receive(p *intake) {
	conn, err := p.socket.AcceptTCP()
	p.socket.Close()
	if err != nil {
		return
	}
	defer conn.Close()
	if conn.SetDeadline(time.Now().Add(stageTimeout)) != nil {
		return
	}
	const limit = maxInputBytes + box.AnonymousOverhead
	data, err := io.ReadAll(io.LimitReader(conn, limit+1))
	if err != nil || len(data) > limit || len(data) < box.AnonymousOverhead+MinValue {
		return
	}
	s.mu.Lock()
	if s.pending[p.scope.Session] != p || time.Now().After(p.expires) {
		s.mu.Unlock()
		return
	}
	p.sealed = data
	s.mu.Unlock()
	_, _ = conn.Write([]byte{1})
}

func stageReceipt(sealed []byte) string {
	digest := sha256.Sum256(sealed)
	return hex.EncodeToString(digest[:])
}

func validInput(value string) bool {
	n := jsLength(value)
	return n >= MinValue && n <= MaxValue && utf8.ValidString(value) && !strings.ContainsRune(value, 0)
}

// Take can only open the exact ciphertext acknowledged by the helper.
func (s *Intakes) Take(scope IntakeScope, receipt string) (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	p := s.pending[scope.Session]
	if p == nil || scope != p.scope || time.Now().After(p.expires) || len(p.sealed) == 0 || stageReceipt(p.sealed) != receipt {
		return "", errStage
	}
	defer s.removeLocked(p)
	data, ok := box.OpenAnonymous(nil, p.sealed, p.public, p.private)
	defer clear(data)
	if !ok || !validInput(string(data)) {
		return "", errStage
	}
	return string(data), nil
}

// StageInput never accepts the credential via argv, nor a caller-selected
// host or file. Its receipt is a digest of randomized ciphertext.
func StageInput(ticket string, input io.Reader) (string, error) {
	port, encoded, ok := strings.Cut(ticket, ".")
	n, err := strconv.ParseUint(port, 10, 16)
	if !ok || err != nil || n == 0 {
		return "", errStage
	}
	pub, err := base64.RawURLEncoding.DecodeString(encoded)
	if err != nil || len(pub) != 32 {
		return "", errStage
	}
	data, err := io.ReadAll(io.LimitReader(input, maxInputBytes+1))
	defer clear(data)
	if err != nil || len(data) > maxInputBytes {
		return "", errStage
	}
	value := strings.TrimSpace(string(data))
	if !validInput(value) {
		return "", errStage
	}
	sealed, err := box.SealAnonymous(nil, []byte(value), (*[32]byte)(pub), rand.Reader)
	if err != nil {
		return "", errStage
	}
	conn, err := net.DialTimeout("tcp4", "127.0.0.1:"+strconv.Itoa(int(n)), stageTimeout)
	if err != nil {
		return "", errStage
	}
	defer conn.Close()
	if conn.SetDeadline(time.Now().Add(stageTimeout)) != nil {
		return "", errStage
	}
	if _, err = conn.Write(sealed); err != nil || conn.(*net.TCPConn).CloseWrite() != nil {
		return "", errStage
	}
	var ack [1]byte
	if _, err := io.ReadFull(conn, ack[:]); err != nil || ack[0] != 1 {
		return "", errStage
	}
	return stageReceipt(sealed), nil
}
