package gateway

import (
	"crypto/rand"
	"encoding/json"
	"errors"
	"fmt"
	"time"
	"unicode/utf8"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/frame"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/store"
)

// linkError carries a protocol error code and, for the event log, a reason
// the code does not tell.
type linkError struct{ code, reason string }

func (e *linkError) Error() string { return e.code }

func fail(code string) error { return &linkError{code: code} }

func failBecause(code, reason string) error { return &linkError{code: code, reason: reason} }

func codeOf(err error) string {
	var le *linkError
	if errors.As(err, &le) {
		return le.code
	}
	return CodeInvalidMessage
}

func reasonOf(err error) string {
	var le *linkError
	if errors.As(err, &le) {
		return le.reason
	}
	return err.Error()
}

func closeCodeFor(code string) websocket.StatusCode {
	if code == CodeConnectionReplaced {
		return 4003
	}
	return 4001
}

type errorPayload struct {
	Code         string  `json:"code"`
	Message      string  `json:"message"`
	ConnectionID *string `json:"connectionId,omitempty"`
	Retryable    bool    `json:"retryable"`
}

type helloAck struct {
	Protocol             int      `json:"protocol"`
	ServerVersion        string   `json:"serverVersion"`
	ConnectionSessionID  string   `json:"connectionSessionId"`
	HeartbeatIntervalMs  int64    `json:"heartbeatIntervalMs"`
	MaxControlFrameBytes int      `json:"maxControlFrameBytes"`
	MaxRelayFrameBytes   int      `json:"maxRelayFrameBytes"`
	Capabilities         []string `json:"capabilities"`
}

type connectIncoming struct {
	ConnectionID      string           `json:"connectionId"`
	ClientDeviceID    string           `json:"clientDeviceId"`
	ClientIdentityKey string           `json:"clientIdentityKey"`
	Account           *incomingAccount `json:"account,omitempty"`
}

func newUUID() string {
	var b [16]byte
	_, _ = rand.Read(b[:])
	b[6] = b[6]&0x0f | 0x40
	b[8] = b[8]&0x3f | 0x80
	return fmt.Sprintf("%x-%x-%x-%x-%x", b[0:4], b[4:6], b[6:8], b[8:10], b[10:16])
}

func (g *Gateway) frame(typ string, payload any) []byte {
	return frame.Encode(typ, payload, newUUID(), g.clock.Now().UnixMilli())
}

func (g *Gateway) errorFrame(code, message string, connectionID *string, retryable bool) []byte {
	return g.frame("error", errorPayload{Code: code, Message: message, ConnectionID: connectionID, Retryable: retryable})
}

// onMessage runs on the connection's reader goroutine for every message.
func (g *Gateway) onMessage(c *conn, typ websocket.MessageType, data []byte) {
	if typ == websocket.MessageText && !utf8.Valid(data) {
		// The link Server's WebSocket library closes with 1007 before the
		// message reaches it; the peer is dropped when the socket closes.
		g.mu.Lock()
		g.closeConn(c, websocket.StatusInvalidFramePayloadData, "invalid UTF-8")
		g.mu.Unlock()
		return
	}
	// Decoding needs no shared state, so it happens outside the lock. Its
	// error only counts after the rate checks, which come first.
	var decoded *frame.Frame
	var decodeErr error
	if typ == websocket.MessageText {
		decoded, decodeErr = frame.Decode(data, c.knows)
	}
	now := g.clock.Now()
	rateOK := typ != websocket.MessageText || c.second.Allow(now, len(data), MaxFramesPerSecond, MaxBytesPerSecond)

	g.mu.Lock()
	defer g.mu.Unlock()
	if c.closing || g.closed {
		return
	}
	var f *frame.Frame
	err := func() error {
		if typ != websocket.MessageText {
			return fail(CodeInvalidMessage)
		}
		if !rateOK {
			return fail(CodeRateLimited)
		}
		trafficKey := c.addr
		trafficLimit := g.opts.MaxBytesPerHour
		if c.peer != nil && c.peer.account.AccountID != "" {
			trafficKey = "acct:" + c.peer.account.AccountID
			trafficLimit = g.opts.MaxBytesPerHourPerAccount
		}
		if g.traffic.Add(trafficKey, now, int64(len(data))) > trafficLimit {
			return fail(CodeRateLimited)
		}
		if decodeErr != nil {
			return fail(CodeInvalidMessage)
		}
		f = decoded
		if c.peer == nil {
			return g.hello(c, f, now)
		}
		if g.peers[c.peer.id] != c.peer {
			return fail(CodeAuthInvalid)
		}
		return g.handle(c.peer, f, now)
	}()
	if err != nil {
		g.fail(c, f, err)
	}
}

// fail reports an error the way the link Server does (docs/protocol.md §5).
func (g *Gateway) fail(c *conn, f *frame.Frame, err error) {
	code := codeOf(err)
	g.stats.errors[code]++
	if c.peer == nil {
		attrs := []any{"code", code, "addr", c.addr}
		if f != nil {
			if id, ok := f.Str("deviceId"); ok {
				attrs = append(attrs, "device", id)
			}
		}
		if reason := reasonOf(err); reason != "" {
			attrs = append(attrs, "reason", reason)
		}
		g.log.Debug("hello refused", attrs...)
	}
	if c.peer != nil && f != nil && code != CodeRateLimited {
		if connectionID, ok := f.Str("connectionId"); ok {
			// A fault in one link must not close the computer's other phones.
			if l := g.links[connectionID]; l != nil && (l.host == c.peer.id || l.client == c.peer.id) {
				g.drop(l, code)
			} else {
				g.send(c.peer, g.errorFrame(code, code, &connectionID, false))
			}
			return
		}
	}
	c.enqueueData(g.errorFrame(code, code, nil, false))
	if c.peer != nil && g.peers[c.peer.id] == c.peer {
		g.disconnect(c.peer.id, code)
	} else {
		g.closeConn(c, 4001, code)
	}
}

// send queues a frame for a peer, dropping a receiver that has fallen more
// than SlowConsumerBytes behind.
func (g *Gateway) send(p *peer, data []byte) {
	c := p.conn
	if c.closing {
		return
	}
	if c.queued.Load() > SlowConsumerBytes {
		g.disconnect(p.id, CodeSlowConsumer)
		return
	}
	c.enqueueData(data)
}

func (g *Gateway) forward(to *peer, f *frame.Frame) {
	g.stats.forwarded[f.Type]++
	g.stats.forwardBytes += uint64(len(f.Raw))
	g.send(to, f.Raw)
}

// forwardOn forwards a frame of link l and counts it for the link.
func (g *Gateway) forwardOn(l *link, to *peer, f *frame.Frame) {
	l.frames++
	l.bytes += uint64(len(f.Raw))
	g.forward(to, f)
}

// closeConn sends a close frame after the queued frames and destroys the
// socket TerminateDelay later.
func (g *Gateway) closeConn(c *conn, code websocket.StatusCode, reason string) {
	if c.closing {
		return
	}
	c.closing = true
	c.enqueue(outItem{close: true, code: code, reason: reason})
	g.clock.AfterFunc(TerminateDelay, c.terminate)
}

// drop ends a link and tells its members that are still online (E3).
func (g *Gateway) drop(l *link, code string) {
	if _, ok := g.links[l.id]; !ok {
		return
	}
	delete(g.links, l.id)
	g.log.Debug("link closed", "link", l.id, "phone", l.client, "computer", l.host, "code", code)
	id := l.id
	for _, member := range []string{l.host, l.client} {
		if p := g.peers[member]; p != nil {
			g.send(p, g.errorFrame(code, code, &id, true))
		}
	}
}

// disconnect removes the device's current peer, ends its links and closes it.
func (g *Gateway) disconnect(id, code string) {
	p := g.peers[id]
	delete(g.peers, id)
	for _, l := range g.links {
		if l.host == id || l.client == id {
			g.drop(l, code)
		}
	}
	if p != nil {
		g.log.Debug("device offline", "device", id, "role", p.role, "code", code)
		g.closeConn(p.conn, closeCodeFor(code), code)
	}
}

func (g *Gateway) hello(c *conn, f *frame.Frame, now time.Time) error {
	if f.Type != "hello" {
		return fail(CodeAuthRequired)
	}
	role, _ := f.Str("role")
	deviceID, okID := f.Str("deviceId")
	key, okKey := f.Str("identityKey")
	token, okToken := f.Str("accessToken")
	protocols, okProtocols := f.Array("protocols")
	rawCaps, okCaps := f.Array("capabilities")
	if (role != "host" && role != "client") || !okID || !okKey || !okToken ||
		identity.UTF16Len(token) < 32 || identity.UTF16Len(token) > 256 || !okProtocols || !okCaps {
		return fail(CodeAuthInvalid)
	}
	caps := make([]string, 0, len(rawCaps))
	for _, raw := range rawCaps {
		s, ok := frame.StringValue(raw)
		if !ok {
			return fail(CodeAuthInvalid)
		}
		caps = append(caps, s)
	}
	if derived, err := identity.DeviceIDFor(key); err != nil || derived != deviceID {
		return fail(CodeAuthInvalid)
	}
	supported := false
	for _, raw := range protocols {
		if frame.NumberEquals(raw, frame.ProtocolVersion) {
			supported = true
		}
	}
	if !supported {
		return fail(CodeUnsupportedVersion)
	}
	_, known := g.opts.Store.Get(deviceID)
	member, err := g.accountHello(c, f, caps, deviceID, role, key, token, known, now)
	if err != nil {
		return err
	}
	if !known {
		regKey := c.addr
		if member.AccountID != "" {
			regKey = "acct:" + member.AccountID
		}
		if g.registrations.Peek(regKey, now) >= int64(g.opts.MaxNewDevicesPerHour) {
			return failBecause(CodeRateLimited, "too many new devices from this address")
		}
		g.registrations.Add(regKey, now, 1)
	}
	if err := g.opts.Store.Admit(deviceID, role, key, token, now); err != nil {
		switch {
		case errors.Is(err, store.ErrServerFull):
			return fail(CodeServerFull)
		case errors.Is(err, store.ErrBlocked):
			return failBecause(CodeAuthInvalid, "blocked")
		}
		return failBecause(CodeAuthInvalid, "role, key or token does not match the record")
	}
	// Authenticate first, then replace: a failed hello never disturbs the live peer.
	g.disconnect(deviceID, CodeConnectionReplaced)
	p := &peer{
		conn:         c,
		id:           deviceID,
		role:         role,
		capabilities: caps,
		identityKey:  key,
		since:        now,
		lastPong:     now,
		push:         g.opts.Push != nil && contains(caps, PushCapability),
		account:      member,
	}
	g.peers[deviceID] = p
	c.peer = p
	if !known {
		g.log.Debug("device registered", "device", deviceID, "role", role, "addr", c.addr)
	}
	g.log.Debug("device online", "device", deviceID, "role", role, "addr", c.addr, "push", p.push)
	if c.helloTimer != nil {
		c.helloTimer.Stop()
	}
	acked := []string{}
	if contains(caps, RelayCapability) {
		acked = append(acked, RelayCapability)
	}
	if p.push {
		acked = append(acked, PushCapability)
	}
	if p.account.AccountID != "" {
		acked = append(acked, account.Capability)
	}
	g.send(p, g.frame("hello.ack", helloAck{
		Protocol:             frame.ProtocolVersion,
		ServerVersion:        g.opts.ServerVersion,
		ConnectionSessionID:  newUUID(),
		HeartbeatIntervalMs:  HeartbeatInterval.Milliseconds(),
		MaxControlFrameBytes: frame.MaxControlBytes,
		MaxRelayFrameBytes:   frame.MaxRelayBytes,
		Capabilities:         acked,
	}))
	return nil
}

func (g *Gateway) handle(p *peer, f *frame.Frame, now time.Time) error {
	switch f.Type {
	case "ping":
		payload := map[string]json.RawMessage{}
		if nonce, ok := f.RawField("nonce"); ok {
			payload["nonce"] = nonce
		}
		g.send(p, g.frame("pong", payload))
		return nil
	case "pong":
		if p.nonce != "" {
			if nonce, ok := f.Str("nonce"); ok && nonce == p.nonce {
				p.lastPong = now
				p.nonce = ""
			}
		}
		return nil
	case "connect.request":
		return g.connectRequest(p, f, now)
	case "push.register", "push.send", "push.result":
		g.handlePush(p, f, now)
		return nil
	}
	var l *link
	if connectionID, ok := f.Str("connectionId"); ok {
		l = g.links[connectionID]
	}
	if l == nil || (p.id != l.host && p.id != l.client) {
		return fail(CodeConnectionNotFound)
	}
	otherID := l.host
	if p.id == l.host {
		otherID = l.client
	}
	other := g.peers[otherID]
	if other == nil {
		return fail(CodeConnectionFailed)
	}
	switch f.Type {
	case "connect.accepted":
		if p.id != l.host || l.stage != stagePending {
			return fail(CodeInvalidMessage)
		}
		l.stage = stageAccepted
		g.forwardOn(l, other, f)
		return nil
	case "connect.rejected":
		// The computer may end a link at any stage, for example when pairing fails.
		if p.id != l.host {
			return fail(CodeInvalidMessage)
		}
		delete(g.links, l.id)
		g.log.Debug("link rejected", "link", l.id, "phone", l.client, "computer", l.host)
		g.forwardOn(l, other, f)
		return nil
	}
	if target, ok := f.Str("targetDeviceId"); !ok || target != otherID {
		return fail(CodeConnectionNotFound)
	}
	switch f.Type {
	case "secure.handshake":
		if _, ok := f.Str("data"); !ok {
			return fail(CodeInvalidMessage)
		}
		step, isNumber := f.Num("step")
		switch {
		case isNumber && step == 1 && p.id == l.client && l.stage == stageAccepted:
			l.stage = stageHandshake
		case isNumber && step == 2 && p.id == l.host && l.stage == stageHandshake:
			l.stage = stageReady
			g.log.Debug("link ready", "link", l.id, "phone", l.client, "computer", l.host)
		default:
			return fail(CodeInvalidMessage)
		}
	case "relay":
		counter, isNumber := f.Num("counter")
		_, isString := f.Str("ciphertext")
		last, seen := l.counters[p.id]
		if !seen {
			last = -1
		}
		if l.stage != stageReady || !isNumber || !frame.IsSafeInteger(counter) || !isString || counter <= last {
			return fail(CodeInvalidMessage)
		}
		l.counters[p.id] = counter
	default:
		return fail(CodeInvalidMessage)
	}
	g.forwardOn(l, other, f)
	return nil
}

func (g *Gateway) connectRequest(p *peer, f *frame.Frame, now time.Time) error {
	if p.role != "client" {
		return fail(CodeInvalidMessage)
	}
	hostID, _ := f.Str("hostDeviceId")
	host := g.peers[hostID]
	var wantsAccount bool
	if raw, present := f.RawField("account"); present && (string(raw) == "null" || json.Unmarshal(raw, &wantsAccount) != nil) {
		return fail(CodeInvalidMessage)
	}
	var incoming *incomingAccount
	if wantsAccount && host != nil {
		incoming = accountConnect(p, host)
	}
	if host == nil || host.role != "host" || (wantsAccount || host.account.AccountID != "") && incoming == nil {
		g.log.Debug("computer unavailable", "phone", p.id, "computer", hostID)
		g.send(p, g.frame("error", errorPayload{Code: CodeHostOffline, Message: "The computer is offline.", Retryable: true}))
		return nil
	}
	if !contains(p.capabilities, RelayCapability) || !contains(host.capabilities, RelayCapability) {
		return fail(CodeCapability)
	}
	for _, old := range g.links {
		if old.client == p.id {
			g.drop(old, CodeConnectionReplaced)
		}
	}
	if len(g.links) >= g.opts.MaxLinks {
		return fail(CodeRateLimited)
	}
	l := &link{id: newUUID(), host: host.id, client: p.id, stage: stagePending, created: now, counters: map[string]float64{}}
	g.links[l.id] = l
	g.log.Debug("link opened", "link", l.id, "phone", p.id, "computer", host.id)
	record, ok := g.opts.Store.Get(p.id)
	if !ok {
		// The phone's own record was pruned while it was online. The link Server
		// fails here too (after creating the link), with INVALID_MESSAGE.
		return errors.New("device record missing")
	}
	g.send(host, g.frame("connect.incoming", connectIncoming{
		ConnectionID:      l.id,
		ClientDeviceID:    p.id,
		ClientIdentityKey: record.IdentityKey,
		Account:           incoming,
	}))
	return nil
}

// beat is the heartbeat: it pings every peer, drops silent ones and links
// that never got ready, and forgets expired windows and devices.
func (g *Gateway) beat() {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.closed {
		return
	}
	now := g.clock.Now()
	g.prune(now)
	for id, p := range g.peers {
		if now.Sub(p.lastPong) > 3*HeartbeatInterval {
			g.disconnect(id, CodeConnectionFailed)
			continue
		}
		p.nonce = newUUID()
		g.send(p, g.frame("ping", map[string]string{"nonce": p.nonce}))
	}
	for _, l := range g.links {
		if l.stage != stageReady && now.Sub(l.created) > LinkSetupTimeout {
			g.drop(l, CodeConnectionFailed)
		}
	}
	g.heartbeat = g.clock.AfterFunc(HeartbeatInterval, g.beat)
}

func (g *Gateway) prune(now time.Time) {
	g.registrations.Prune(now)
	g.traffic.Prune(now)
	g.pushPair.Prune(now)
	g.pushHost.Prune(now)
	g.accountLimits.prune(now)
	g.authFlows.prune(now)
	if g.opts.DeviceTTL <= 0 || (g.pruned && now.Sub(g.lastPrune) < time.Hour) {
		return
	}
	g.pruned = true
	g.lastPrune = now
	if n := g.opts.Store.Prune(g.opts.DeviceTTL, now); n > 0 {
		g.log.Info("forgot devices not seen within the TTL", "count", n)
	}
}

func contains(list []string, s string) bool {
	for _, v := range list {
		if v == s {
			return true
		}
	}
	return false
}
