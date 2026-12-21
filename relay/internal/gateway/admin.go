package gateway

import "time"

// PeerInfo describes a connected device for the admin page.
type PeerInfo struct {
	ID           string
	Role         string
	Address      string
	Since        time.Time
	Capabilities []string
	Push         bool
}

// LinkInfo describes a link between a phone and a computer for the admin
// page. Frames and Bytes count what the relay forwarded on it.
type LinkInfo struct {
	ID      string
	Host    string
	Client  string
	Stage   string
	Created time.Time
	Frames  uint64
	Bytes   uint64
}

func (s stage) String() string {
	switch s {
	case stagePending:
		return "pending"
	case stageAccepted:
		return "accepted"
	case stageHandshake:
		return "handshake"
	default:
		return "ready"
	}
}

// Peers lists the connected devices.
func (g *Gateway) Peers() []PeerInfo {
	g.mu.Lock()
	defer g.mu.Unlock()
	out := make([]PeerInfo, 0, len(g.peers))
	for _, p := range g.peers {
		out = append(out, PeerInfo{
			ID:           p.id,
			Role:         p.role,
			Address:      p.conn.addr,
			Since:        p.since,
			Capabilities: append([]string(nil), p.capabilities...),
			Push:         p.push,
		})
	}
	return out
}

// Links lists the open links.
func (g *Gateway) Links() []LinkInfo {
	g.mu.Lock()
	defer g.mu.Unlock()
	out := make([]LinkInfo, 0, len(g.links))
	for _, l := range g.links {
		out = append(out, LinkInfo{
			ID:      l.id,
			Host:    l.host,
			Client:  l.client,
			Stage:   l.stage.String(),
			Created: l.created,
			Frames:  l.frames,
			Bytes:   l.bytes,
		})
	}
	return out
}

// Kick closes a device's connection and ends its links. The device may
// connect again at once. It reports whether the device was connected.
func (g *Gateway) Kick(id string) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.peers[id] == nil {
		return false
	}
	g.disconnect(id, CodeConnectionFailed)
	return true
}

// CloseLink ends one link; both devices stay connected and may link again.
// It reports whether the link existed.
func (g *Gateway) CloseLink(id string) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	l := g.links[id]
	if l == nil {
		return false
	}
	g.drop(l, CodeConnectionFailed)
	return true
}

// Block refuses the device from now on (its hello gets AUTH_INVALID) and
// closes its connection.
func (g *Gateway) Block(id string) {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.opts.Store.Block(id, g.clock.Now())
	if g.peers[id] != nil {
		g.disconnect(id, CodeAuthInvalid)
	}
}

// Unblock lets a blocked device in again and reports whether it was blocked.
func (g *Gateway) Unblock(id string) bool {
	return g.opts.Store.Unblock(id)
}

// Forget deletes a device's record and push registration and closes its
// connection. A device that comes back registers as new. It reports whether
// there was anything to forget.
func (g *Gateway) Forget(id string) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	online := g.peers[id] != nil
	if online {
		g.disconnect(id, CodeConnectionFailed)
	}
	return g.opts.Store.Delete(id) || online
}
