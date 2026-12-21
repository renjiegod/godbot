package gateway

import (
	"context"
	"errors"
	"time"

	"github.com/renjiegod/godbot/relay/internal/frame"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/push"
)

// Limits of the push.fcm.v1 extension (docs/protocol.md §9).
const (
	PushPairPerMinute  = 20
	PushHostPerMinute  = 120
	MaxPushTokenLength = 4096
	MaxPushHosts       = 32
	MaxCiphertextChars = 3072
	MaxCollapseKeyLen  = 64
	MaxPushTTLSeconds  = 2_419_200
	DefaultPushTTL     = 3600
	pushTimeout        = 15 * time.Second
)

type pushResult struct {
	Ref  string `json:"ref"`
	OK   bool   `json:"ok"`
	Code string `json:"code,omitempty"`
}

// handlePush answers every push frame with push.result and never closes the
// connection. Only peers that negotiated push.fcm.v1 can reach it.
func (g *Gateway) handlePush(p *peer, f *frame.Frame, now time.Time) {
	switch f.Type {
	case "push.register":
		g.pushReply(p, f.ID, g.pushRegister(p, f, now))
	case "push.send":
		if code := g.pushSend(p, f, now); code != "" {
			g.pushReply(p, f.ID, code)
		}
	default:
		g.pushReply(p, f.ID, CodeInvalidMessage)
	}
}

// pushReply sends push.result; code "" means success.
func (g *Gateway) pushReply(p *peer, ref, code string) {
	key := code
	if key == "" {
		key = "ok"
	}
	g.stats.pushes[key]++
	g.send(p, g.frame("push.result", pushResult{Ref: ref, OK: code == "", Code: code}))
}

func (g *Gateway) pushRegister(p *peer, f *frame.Frame, now time.Time) string {
	if p.role != "client" {
		return CodePushNotAllowed
	}
	if !f.Has("token") {
		return CodeInvalidMessage
	}
	unregister := f.IsNull("token")
	token := ""
	if !unregister {
		var ok bool
		token, ok = f.Str("token")
		if n := identity.UTF16Len(token); !ok || n < 1 || n > MaxPushTokenLength {
			return CodeInvalidMessage
		}
	}
	var hosts []string
	rawHosts, ok := f.Array("hosts")
	switch {
	case ok:
		if len(rawHosts) > MaxPushHosts {
			return CodeInvalidMessage
		}
		for _, raw := range rawHosts {
			id, isString := frame.StringValue(raw)
			if !isString || !identity.IsDeviceID(id) {
				return CodeInvalidMessage
			}
			if !contains(hosts, id) {
				hosts = append(hosts, id)
			}
		}
	case unregister && !f.Has("hosts"):
		// Unregistering needs no host list.
	default:
		return CodeInvalidMessage
	}
	if unregister {
		g.opts.Store.DeletePush(p.id)
	} else {
		g.opts.Store.SetPush(p.id, token, hosts, now)
	}
	return ""
}

// pushSend validates and authorizes a push and starts the FCM request. It
// returns "" when the result will be sent once FCM answers.
func (g *Gateway) pushSend(p *peer, f *frame.Frame, now time.Time) string {
	if p.role != "host" {
		return CodePushNotAllowed
	}
	target, ok := f.Str("targetDeviceId")
	if !ok || !identity.IsDeviceID(target) {
		return CodeInvalidMessage
	}
	ciphertext, ok := f.Str("ciphertext")
	if !ok || len(ciphertext) > MaxCiphertextChars || !identity.IsBase64URL(ciphertext) {
		return CodeInvalidMessage
	}
	collapseKey := ""
	if f.Has("collapseKey") && !f.IsNull("collapseKey") {
		collapseKey, ok = f.Str("collapseKey")
		if n := identity.UTF16Len(collapseKey); !ok || n < 1 || n > MaxCollapseKeyLen {
			return CodeInvalidMessage
		}
	}
	ttl := DefaultPushTTL
	if f.Has("ttlSeconds") && !f.IsNull("ttlSeconds") {
		v, isNumber := f.Num("ttlSeconds")
		if !isNumber || !frame.IsSafeInteger(v) || v < 0 || v > MaxPushTTLSeconds {
			return CodeInvalidMessage
		}
		ttl = int(v)
	}
	reg, ok := g.opts.Store.GetPush(target)
	if !ok {
		return CodePushTokenUnknown
	}
	if !contains(reg.Hosts, p.id) {
		return CodePushNotAllowed
	}
	pair := p.id + "\x00" + target
	if g.pushPair.Peek(pair, now) >= PushPairPerMinute || g.pushHost.Peek(p.id, now) >= PushHostPerMinute {
		return CodeRateLimited
	}
	g.pushPair.Add(pair, now, 1)
	g.pushHost.Add(p.id, now, 1)
	msg := push.Message{Token: reg.Token, HostID: p.id, Ciphertext: ciphertext, CollapseKey: collapseKey, TTLSeconds: ttl}
	g.pushWG.Add(1)
	go g.deliver(p, f.ID, target, msg)
	return ""
}

func (g *Gateway) deliver(p *peer, ref, target string, msg push.Message) {
	defer g.pushWG.Done()
	ctx, cancel := context.WithTimeout(g.pushCtx, pushTimeout)
	err := g.opts.Push.Send(ctx, msg)
	cancel()
	code := ""
	switch {
	case err == nil:
	case errors.Is(err, push.ErrTokenInvalid):
		g.opts.Store.DeletePushIfToken(target, msg.Token)
		code = CodePushTokenUnknown
	default:
		g.log.Warn("FCM push failed", "err", err)
		code = CodePushUnavailable
	}
	result := code
	if result == "" {
		result = "ok"
	}
	g.log.Debug("push sent", "computer", p.id, "phone", target, "result", result)
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.peers[p.id] == p && !p.conn.closing {
		g.pushReply(p, ref, code)
	}
}
