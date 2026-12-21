package gateway

import (
	"bufio"
	"context"
	"net"
	"net/http"
	"sync"
	"sync/atomic"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/frame"
	"github.com/renjiegod/godbot/relay/internal/limit"
)

// conn is one accepted WebSocket. Its reader runs on the HTTP handler's
// goroutine; a second goroutine writes the outgoing queue, so frames leave in
// the order they were queued and a slow receiver never blocks the gateway.
type conn struct {
	g             *Gateway
	ws            *websocket.Conn
	raw           net.Conn
	addr          string
	accountSecure bool

	// second is touched by the reader goroutine only.
	second limit.Second

	// Guarded by g.mu.
	peer       *peer
	closing    bool
	helloTimer clock.Timer

	// queued counts bytes waiting to be written (the link Server's bufferedAmount).
	queued atomic.Int64

	qmu   sync.Mutex
	queue []outItem
	wake  chan struct{}

	done     chan struct{}
	doneOnce sync.Once
}

type outItem struct {
	data   []byte
	close  bool
	code   websocket.StatusCode
	reason string
}

func newConn(g *Gateway, ws *websocket.Conn, raw net.Conn, addr string, accountSecure bool) *conn {
	return &conn{g: g, ws: ws, raw: raw, addr: addr, accountSecure: accountSecure, wake: make(chan struct{}, 1), done: make(chan struct{})}
}

// knows reports which frame types this connection may send.
func (c *conn) knows(typ string) bool {
	for _, t := range frame.LinkTypes {
		if t == typ {
			return true
		}
	}
	if c.peer != nil && c.peer.push {
		for _, t := range frame.PushTypes {
			if t == typ {
				return true
			}
		}
	}
	return false
}

func (c *conn) enqueueData(data []byte) {
	c.queued.Add(int64(len(data)))
	c.enqueue(outItem{data: data})
}

func (c *conn) enqueue(item outItem) {
	c.qmu.Lock()
	c.queue = append(c.queue, item)
	c.qmu.Unlock()
	select {
	case c.wake <- struct{}{}:
	default:
	}
}

func (c *conn) writeLoop() {
	for {
		c.qmu.Lock()
		if len(c.queue) == 0 {
			c.qmu.Unlock()
			select {
			case <-c.wake:
				continue
			case <-c.done:
				return
			}
		}
		item := c.queue[0]
		c.queue[0] = outItem{}
		c.queue = c.queue[1:]
		c.qmu.Unlock()
		if item.close {
			// Close performs the handshake; TerminateDelay later the raw socket is
			// closed whether or not the peer answered.
			go func() { _ = c.ws.Close(item.code, item.reason) }()
			return
		}
		ctx, cancel := context.WithTimeout(context.Background(), writeTimeout)
		err := c.ws.Write(ctx, websocket.MessageText, item.data)
		cancel()
		c.queued.Add(-int64(len(item.data)))
		if err != nil {
			c.terminate()
			return
		}
	}
}

func (c *conn) readLoop() {
	for {
		typ, data, err := c.ws.Read(context.Background())
		if err != nil {
			return
		}
		c.g.onMessage(c, typ, data)
	}
}

// terminate destroys the socket at once, without a close frame.
func (c *conn) terminate() {
	c.doneOnce.Do(func() { close(c.done) })
	if c.raw != nil {
		_ = c.raw.Close()
	} else {
		go func() { _ = c.ws.CloseNow() }()
	}
}

// hijackCapture keeps the raw connection websocket.Accept hijacks, so the
// gateway can destroy it after a close frame, as ws.terminate() does.
type hijackCapture struct {
	http.ResponseWriter
	conn net.Conn
}

func (h *hijackCapture) Hijack() (net.Conn, *bufio.ReadWriter, error) {
	c, rw, err := http.NewResponseController(h.ResponseWriter).Hijack()
	if err == nil {
		_ = c.SetDeadline(time.Time{})
		h.conn = c
	}
	return c, rw, err
}
