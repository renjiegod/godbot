// Package gateway is the relay core: it admits devices, pairs a phone's control
// socket with its computer's and forwards their encrypted frames, following
// docs/protocol.md. All state changes happen under one lock, which keeps the
// link Server's single-threaded semantics (frame order, error shapes, timers).
package gateway

import (
	"context"
	"log/slog"
	"net/http"
	"sync"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/frame"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
	"github.com/renjiegod/godbot/relay/internal/limit"
	"github.com/renjiegod/godbot/relay/internal/push"
	"github.com/renjiegod/godbot/relay/internal/store"
)

// Protocol constants (docs/protocol.md §4–§6).
const (
	RelayCapability = "transport.relay"
	PushCapability  = "push.fcm.v1"

	HeartbeatInterval = 25 * time.Second
	HelloTimeout      = 5 * time.Second
	LinkSetupTimeout  = 30 * time.Second
	TerminateDelay    = time.Second

	MaxFramesPerSecond = 512
	MaxBytesPerSecond  = 8 * frame.MaxRelayBytes
	SlowConsumerBytes  = 4 * frame.MaxRelayBytes

	writeTimeout = 30 * time.Second
)

// Defaults of the configurable limits.
const (
	DefaultMaxSockets               = 1024
	DefaultMaxLinks                 = 1024
	DefaultMaxSocketsPerAddress     = 256
	DefaultMaxNewDevicesPerHour     = 20
	DefaultMaxBytesPerHour          = 512 << 20
	DefaultAccountRequestsPerMinute = 600
)

// Error codes the gateway sends.
const (
	CodeAuthRequired       = "AUTH_REQUIRED"
	CodeAuthInvalid        = "AUTH_INVALID"
	CodeUnsupportedVersion = "UNSUPPORTED_VERSION"
	CodeRateLimited        = "RATE_LIMITED"
	CodeServerFull         = "SERVER_FULL"
	CodeInvalidMessage     = "INVALID_MESSAGE"
	CodeConnectionNotFound = "CONNECTION_NOT_FOUND"
	CodeConnectionFailed   = "CONNECTION_FAILED"
	CodeConnectionReplaced = "CONNECTION_REPLACED"
	CodeCapability         = "CAPABILITY_NOT_SUPPORTED"
	CodeHostOffline        = "HOST_OFFLINE"
	CodeSlowConsumer       = "SLOW_CONSUMER"
	CodePushNotAllowed     = "PUSH_NOT_ALLOWED"
	CodePushTokenUnknown   = "PUSH_TOKEN_UNKNOWN"
	CodePushUnavailable    = "PUSH_UNAVAILABLE"
)

// Options configures a Gateway. Zero limits take the defaults above.
type Options struct {
	Store                    *store.Store
	Accounts                 *account.Store
	GitHub                   *githublogin.Provider
	AuthProviders            *authlogin.Registry
	DisablePasswordLogin     bool
	DisablePasswordRegister  bool
	RequireAccount           bool
	AccountRequestsPerMinute int
	MaxBytesPerHourPerAccount int64
	ServerVersion            string
	MaxSockets               int
	MaxLinks                 int
	MaxSocketsPerAddress     int
	MaxNewDevicesPerHour     int
	MaxBytesPerHour          int64
	// TrustProxy takes the client address from the last X-Forwarded-For entry.
	TrustProxy bool
	// DeviceTTL forgets devices not seen for this long (0 keeps them).
	DeviceTTL time.Duration
	Clock     clock.Clock
	// Push delivers push.fcm.v1 messages. Nil turns the capability off.
	Push   push.Sender
	Logger *slog.Logger
}

type stage int

const (
	stagePending stage = iota
	stageAccepted
	stageHandshake
	stageReady
)

type peer struct {
	conn         *conn
	id           string
	role         string
	capabilities []string
	identityKey  string
	since        time.Time
	lastPong     time.Time
	nonce        string
	push         bool
	account      account.Membership
}

type link struct {
	id       string
	host     string
	client   string
	stage    stage
	created  time.Time
	counters map[string]float64
	frames   uint64
	bytes    uint64
}

type counters struct {
	connections  uint64
	upgrades     map[int]uint64
	errors       map[string]uint64
	forwarded    map[string]uint64
	forwardBytes uint64
	pushes       map[string]uint64
}

// Gateway is safe for concurrent use.
type Gateway struct {
	opts  Options
	clock clock.Clock
	log   *slog.Logger

	mu            sync.Mutex
	peers         map[string]*peer
	links         map[string]*link
	conns         map[*conn]struct{}
	open          int
	sockets       map[string]int
	registrations *limit.Windows
	traffic       *limit.Windows
	pushPair      *limit.Windows
	pushHost      *limit.Windows
	accountLimits accountLimits
	authFlows     authFlows
	lastPrune     time.Time
	pruned        bool
	heartbeat     clock.Timer
	closed        bool
	stats         counters

	finished   sync.WaitGroup
	pushWG     sync.WaitGroup
	pushCtx    context.Context
	pushCancel context.CancelFunc
}

// New starts a gateway: it prunes expired devices and schedules the heartbeat.
func New(opts Options) *Gateway {
	if opts.Clock == nil {
		opts.Clock = clock.Real{}
	}
	if opts.Logger == nil {
		opts.Logger = slog.New(slog.DiscardHandler)
	}
	if opts.ServerVersion == "" {
		opts.ServerVersion = "godbot-relay/dev"
	}
	if opts.MaxSockets <= 0 {
		opts.MaxSockets = DefaultMaxSockets
	}
	if opts.MaxLinks <= 0 {
		opts.MaxLinks = DefaultMaxLinks
	}
	if opts.MaxSocketsPerAddress <= 0 {
		opts.MaxSocketsPerAddress = DefaultMaxSocketsPerAddress
	}
	if opts.MaxNewDevicesPerHour <= 0 {
		opts.MaxNewDevicesPerHour = DefaultMaxNewDevicesPerHour
	}
	if opts.MaxBytesPerHour <= 0 {
		opts.MaxBytesPerHour = DefaultMaxBytesPerHour
	}
	if opts.MaxBytesPerHourPerAccount <= 0 {
		opts.MaxBytesPerHourPerAccount = opts.MaxBytesPerHour
	}
	if opts.AccountRequestsPerMinute <= 0 {
		opts.AccountRequestsPerMinute = DefaultAccountRequestsPerMinute
	}
	if opts.AuthProviders == nil && opts.GitHub != nil {
		if reg, err := authlogin.NewRegistry(nil, opts.GitHub, nil); err == nil {
			opts.AuthProviders = reg
		}
	}
	ctx, cancel := context.WithCancel(context.Background())
	g := &Gateway{
		opts:          opts,
		clock:         opts.Clock,
		log:           opts.Logger,
		peers:         map[string]*peer{},
		links:         map[string]*link{},
		conns:         map[*conn]struct{}{},
		sockets:       map[string]int{},
		registrations: limit.NewWindows(time.Hour),
		traffic:       limit.NewWindows(time.Hour),
		pushPair:      limit.NewWindows(time.Minute),
		pushHost:      limit.NewWindows(time.Minute),
		accountLimits: newAccountLimits(),
		stats: counters{
			upgrades:  map[int]uint64{},
			errors:    map[string]uint64{},
			forwarded: map[string]uint64{},
			pushes:    map[string]uint64{},
		},
		pushCtx:    ctx,
		pushCancel: cancel,
	}
	g.mu.Lock()
	g.prune(g.clock.Now())
	g.heartbeat = g.clock.AfterFunc(HeartbeatInterval, g.beat)
	g.mu.Unlock()
	return g
}

// PushEnabled reports whether the gateway offers push.fcm.v1.
func (g *Gateway) PushEnabled() bool { return g.opts.Push != nil }

// Close terminates every connection without a close frame, as the link
// Server does on shutdown, and waits for them and for pushes in flight.
func (g *Gateway) Close() {
	g.mu.Lock()
	if g.closed {
		g.mu.Unlock()
		return
	}
	g.closed = true
	if g.heartbeat != nil {
		g.heartbeat.Stop()
	}
	for c := range g.conns {
		c.closing = true
		c.terminate()
	}
	g.mu.Unlock()
	g.pushCancel()
	waitTimeout(&g.finished, 5*time.Second)
	waitTimeout(&g.pushWG, 5*time.Second)
}

func waitTimeout(wg *sync.WaitGroup, d time.Duration) {
	done := make(chan struct{})
	go func() { wg.Wait(); close(done) }()
	select {
	case <-done:
	case <-time.After(d):
	}
}

// Stats is a snapshot for /metrics.
type Stats struct {
	Sockets           int
	Hosts             int
	Clients           int
	Links             int
	ReadyLinks        int
	Devices           int
	PushRegistrations int
	PushEnabled       bool
	Connections       uint64
	Upgrades          map[int]uint64
	Errors            map[string]uint64
	Forwarded         map[string]uint64
	ForwardedBytes    uint64
	Pushes            map[string]uint64
}

// Stats returns current gauges and counters.
func (g *Gateway) Stats() Stats {
	g.mu.Lock()
	defer g.mu.Unlock()
	s := Stats{
		Sockets:        g.open,
		Links:          len(g.links),
		PushEnabled:    g.opts.Push != nil,
		Connections:    g.stats.connections,
		Upgrades:       copyMap(g.stats.upgrades),
		Errors:         copyMap(g.stats.errors),
		Forwarded:      copyMap(g.stats.forwarded),
		ForwardedBytes: g.stats.forwardBytes,
		Pushes:         copyMap(g.stats.pushes),
	}
	for _, p := range g.peers {
		if p.role == "host" {
			s.Hosts++
		} else {
			s.Clients++
		}
	}
	for _, l := range g.links {
		if l.stage == stageReady {
			s.ReadyLinks++
		}
	}
	s.Devices = g.opts.Store.Len()
	s.PushRegistrations = g.opts.Store.PushLen()
	return s
}

func copyMap[K comparable](m map[K]uint64) map[K]uint64 {
	out := make(map[K]uint64, len(m))
	for k, v := range m {
		out[k] = v
	}
	return out
}

// ServeHTTP handles a WebSocket upgrade on /v1/link. The router sends only
// upgrade requests for that path here.
func (g *Gateway) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	addr := g.addressOf(r)
	g.mu.Lock()
	switch {
	case g.closed:
		g.stats.upgrades[http.StatusServiceUnavailable]++
		g.mu.Unlock()
		refuse(w, http.StatusServiceUnavailable)
		return
	case g.open >= g.opts.MaxSockets || !SameOrigin(r):
		g.stats.upgrades[http.StatusForbidden]++
		g.mu.Unlock()
		g.log.Debug("connection refused", "status", http.StatusForbidden, "addr", addr)
		refuse(w, http.StatusForbidden)
		return
	case g.sockets[addr] >= g.opts.MaxSocketsPerAddress:
		g.stats.upgrades[http.StatusTooManyRequests]++
		g.mu.Unlock()
		g.log.Debug("connection refused", "status", http.StatusTooManyRequests, "addr", addr)
		refuse(w, http.StatusTooManyRequests)
		return
	}
	// Count the TCP socket, not the WebSocket: a failed upgrade also holds a slot
	// until it is gone.
	g.sockets[addr]++
	g.mu.Unlock()
	defer g.release(addr)

	capture := &hijackCapture{ResponseWriter: w}
	ws, err := websocket.Accept(capture, r, &websocket.AcceptOptions{
		InsecureSkipVerify: true, // sameOrigin above is the origin check
		CompressionMode:    websocket.CompressionDisabled,
	})
	if err != nil {
		return
	}
	ws.SetReadLimit(frame.MaxRelayBytes)
	c := newConn(g, ws, capture.conn, addr, g.accountTransport(r))

	g.mu.Lock()
	if g.closed {
		g.mu.Unlock()
		c.terminate()
		go func() { _ = ws.CloseNow() }()
		return
	}
	g.open++
	g.conns[c] = struct{}{}
	g.stats.connections++
	g.stats.upgrades[http.StatusSwitchingProtocols]++
	g.finished.Add(1)
	c.second = limit.NewSecond(g.clock.Now())
	c.helloTimer = g.clock.AfterFunc(HelloTimeout, func() {
		g.mu.Lock()
		defer g.mu.Unlock()
		if c.peer == nil {
			c.closing = true
			c.terminate()
		}
	})
	g.mu.Unlock()
	defer g.finished.Done()

	go c.writeLoop()
	c.readLoop()

	g.mu.Lock()
	g.open--
	delete(g.conns, c)
	if c.helloTimer != nil {
		c.helloTimer.Stop()
	}
	if c.peer != nil && g.peers[c.peer.id] == c.peer {
		g.disconnect(c.peer.id, CodeConnectionFailed)
	}
	c.closing = true
	g.mu.Unlock()
	c.terminate()
	go func() { _ = ws.CloseNow() }()
}

func (g *Gateway) release(addr string) {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.sockets[addr] <= 1 {
		delete(g.sockets, addr)
	} else {
		g.sockets[addr]--
	}
}

func refuse(w http.ResponseWriter, status int) {
	w.Header().Set("Connection", "close")
	w.WriteHeader(status)
}
