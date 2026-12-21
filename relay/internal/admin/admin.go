// Package admin serves the relay's admin page under /admin/: a login with the
// admin token, then an overview, the device table, the open links and the
// recent events, with a few actions (disconnect, block, unblock or delete a
// device; close a link). The page is off unless the token's hash is set.
//
// The relay never sees message content, so neither does this page: it shows
// device ids, roles, times, addresses of connected devices and counters.
package admin

import (
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io/fs"
	"log/slog"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/relay/internal/clock"
	"github.com/renjiegod/godbot/relay/internal/events"
	"github.com/renjiegod/godbot/relay/internal/gateway"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/limit"
	"github.com/renjiegod/godbot/relay/internal/store"
)

//go:embed ui
var uiFiles embed.FS

// Limits of the admin page.
const (
	CookieName            = "godbot_admin"
	SessionLifetime       = 24 * time.Hour
	MaxSessions           = 32
	FailureWindow         = 15 * time.Minute
	MaxFailuresPerAddress = 10
	MaxFailures           = 100
	MaxListedDevices      = 1000
	MaxEvents             = 1000

	// RequestHeader must be "1" on every POST: a cross-site form cannot send
	// it, and a cross-site script cannot without a CORS preflight, which this
	// handler never approves.
	RequestHeader = "X-Godbot-Admin"

	maxBody     = 4 << 10
	allFailures = "\x00all"
)

const contentSecurityPolicy = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
	"connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"

// Info is the relay configuration the overview shows.
type Info struct {
	Version              string  `json:"version"`
	Push                 bool    `json:"push"`
	Persistent           bool    `json:"persistent"`
	Metrics              bool    `json:"metrics"`
	TrustProxy           bool    `json:"trustProxy"`
	MaxSockets           int     `json:"maxSockets"`
	MaxLinks             int     `json:"maxLinks"`
	MaxSocketsPerAddress int     `json:"maxSocketsPerAddress"`
	MaxNewDevicesPerHour int     `json:"maxNewDevicesPerHour"`
	MaxBytesPerHour      int64   `json:"maxBytesPerHour"`
	DeviceTTLDays        float64 `json:"deviceTtlDays"`
}

// Options configures the admin page.
type Options struct {
	// TokenSHA256 is the hex SHA-256 of the admin token.
	TokenSHA256 string
	Gateway     *gateway.Gateway
	Store       *store.Store
	Events      *events.Ring
	Info        Info
	// AppDir holds latest.json and the APKs ("" when downloads are off).
	AppDir  string
	Started time.Time
	Clock   clock.Clock
	Logger  *slog.Logger
}

// Handler serves /admin and everything under /admin/.
type Handler struct {
	opts   Options
	clock  clock.Clock
	log    *slog.Logger
	hash   []byte
	page   []byte
	assets http.Handler
	mux    *http.ServeMux

	mu       sync.Mutex
	sessions map[string]time.Time // session id → expiry
	failures *limit.Windows
}

// New returns the admin handler.
func New(opts Options) (*Handler, error) {
	hash, err := hex.DecodeString(opts.TokenSHA256)
	if err != nil || len(hash) != sha256.Size {
		return nil, errors.New("admin: the token hash must be 64 hex digits")
	}
	if opts.Gateway == nil || opts.Store == nil {
		return nil, errors.New("admin: a gateway and a store are required")
	}
	if opts.Clock == nil {
		opts.Clock = clock.Real{}
	}
	if opts.Logger == nil {
		opts.Logger = slog.New(slog.DiscardHandler)
	}
	if opts.Events == nil {
		opts.Events = events.NewRing(1)
	}
	if opts.Started.IsZero() {
		opts.Started = opts.Clock.Now()
	}
	page, err := uiFiles.ReadFile("ui/index.html")
	if err != nil {
		return nil, err
	}
	assets, err := fs.Sub(uiFiles, "ui/assets")
	if err != nil {
		return nil, err
	}
	h := &Handler{
		opts:     opts,
		clock:    opts.Clock,
		log:      opts.Logger,
		hash:     hash,
		page:     page,
		assets:   http.StripPrefix("/admin/assets/", http.FileServerFS(assets)),
		sessions: map[string]time.Time{},
		failures: limit.NewWindows(FailureWindow),
	}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /admin", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/admin/", http.StatusMovedPermanently)
	})
	mux.HandleFunc("GET /admin/{$}", h.servePage)
	mux.HandleFunc("GET /admin/assets/", h.serveAsset)
	mux.HandleFunc("POST /admin/api/login", h.login)
	mux.HandleFunc("POST /admin/api/logout", h.authed(h.logout))
	mux.HandleFunc("GET /admin/api/session", h.authed(h.session))
	mux.HandleFunc("GET /admin/api/overview", h.authed(h.overview))
	mux.HandleFunc("GET /admin/api/devices", h.authed(h.devices))
	mux.HandleFunc("POST /admin/api/devices/{id}/{action}", h.authed(h.deviceAction))
	mux.HandleFunc("GET /admin/api/links", h.authed(h.links))
	mux.HandleFunc("POST /admin/api/links/{id}/close", h.authed(h.closeLink))
	mux.HandleFunc("GET /admin/api/events", h.authed(h.events))
	h.mux = mux
	return h, nil
}

// ServeHTTP adds the security headers every admin response carries.
func (h *Handler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	hd := w.Header()
	hd.Set("Content-Security-Policy", contentSecurityPolicy)
	hd.Set("X-Content-Type-Options", "nosniff")
	hd.Set("X-Frame-Options", "DENY")
	hd.Set("Referrer-Policy", "no-referrer")
	hd.Set("Cross-Origin-Opener-Policy", "same-origin")
	hd.Set("Cross-Origin-Resource-Policy", "same-origin")
	hd.Set("Cache-Control", "no-store")
	h.mux.ServeHTTP(w, r)
}

func (h *Handler) servePage(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if r.Method == http.MethodHead {
		return
	}
	_, _ = w.Write(h.page)
}

func (h *Handler) serveAsset(w http.ResponseWriter, r *http.Request) {
	if strings.HasSuffix(r.URL.Path, "/") {
		http.NotFound(w, r)
		return
	}
	h.assets.ServeHTTP(w, r)
}

// sameSite accepts the requests the page's own scripts make.
func sameSite(r *http.Request) bool {
	if r.Header.Get(RequestHeader) != "1" {
		return false
	}
	if site := r.Header.Get("Sec-Fetch-Site"); site != "" && site != "same-origin" {
		return false
	}
	return gateway.SameOrigin(r)
}

func (h *Handler) authed(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead && !sameSite(r) {
			writeError(w, http.StatusForbidden, "cross-site request refused")
			return
		}
		if _, ok := h.sessionOf(r); !ok {
			writeError(w, http.StatusUnauthorized, "login required")
			return
		}
		next(w, r)
	}
}

// sessionOf returns the expiry of the request's session.
func (h *Handler) sessionOf(r *http.Request) (time.Time, bool) {
	c, err := r.Cookie(CookieName)
	if err != nil || c.Value == "" {
		return time.Time{}, false
	}
	now := h.clock.Now()
	h.mu.Lock()
	defer h.mu.Unlock()
	expires, ok := h.sessions[c.Value]
	if !ok {
		return time.Time{}, false
	}
	if !now.Before(expires) {
		delete(h.sessions, c.Value)
		return time.Time{}, false
	}
	return expires, true
}

func (h *Handler) address(r *http.Request) string {
	return gateway.ClientAddress(r, h.opts.Info.TrustProxy)
}

func (h *Handler) login(w http.ResponseWriter, r *http.Request) {
	if !sameSite(r) {
		writeError(w, http.StatusForbidden, "cross-site request refused")
		return
	}
	addr := h.address(r)
	now := h.clock.Now()
	h.mu.Lock()
	h.failures.Prune(now)
	limited := h.failures.Peek(addr, now) >= MaxFailuresPerAddress || h.failures.Peek(allFailures, now) >= MaxFailures
	h.mu.Unlock()
	if limited {
		h.log.Warn("admin login refused", "addr", addr, "reason", "too many failures")
		writeError(w, http.StatusTooManyRequests, "too many failed logins, try again later")
		return
	}
	var body struct {
		Token string `json:"token"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBody)).Decode(&body); err != nil {
		writeError(w, http.StatusBadRequest, "invalid request")
		return
	}
	sum := sha256.Sum256([]byte(strings.TrimSpace(body.Token)))
	if subtle.ConstantTimeCompare(sum[:], h.hash) != 1 {
		h.mu.Lock()
		h.failures.Add(addr, now, 1)
		h.failures.Add(allFailures, now, 1)
		h.mu.Unlock()
		h.log.Warn("admin login failed", "addr", addr)
		writeError(w, http.StatusUnauthorized, "wrong token")
		return
	}
	var raw [32]byte
	_, _ = rand.Read(raw[:])
	id := base64.RawURLEncoding.EncodeToString(raw[:])
	expires := now.Add(SessionLifetime)
	h.mu.Lock()
	for sid, exp := range h.sessions {
		if !now.Before(exp) {
			delete(h.sessions, sid)
		}
	}
	for len(h.sessions) >= MaxSessions {
		oldest, first := "", time.Time{}
		for sid, exp := range h.sessions {
			if oldest == "" || exp.Before(first) {
				oldest, first = sid, exp
			}
		}
		delete(h.sessions, oldest)
	}
	h.sessions[id] = expires
	h.mu.Unlock()
	http.SetCookie(w, &http.Cookie{
		Name: CookieName, Value: id, Path: "/admin", MaxAge: int(SessionLifetime / time.Second),
		HttpOnly: true, Secure: true, SameSite: http.SameSiteStrictMode,
	})
	h.log.Info("admin login", "addr", addr)
	writeJSON(w, http.StatusOK, map[string]any{"expires": expires.UnixMilli()})
}

func (h *Handler) logout(w http.ResponseWriter, r *http.Request) {
	if c, err := r.Cookie(CookieName); err == nil {
		h.mu.Lock()
		delete(h.sessions, c.Value)
		h.mu.Unlock()
	}
	http.SetCookie(w, &http.Cookie{
		Name: CookieName, Value: "", Path: "/admin", MaxAge: -1,
		HttpOnly: true, Secure: true, SameSite: http.SameSiteStrictMode,
	})
	h.log.Info("admin logout", "addr", h.address(r))
	writeJSON(w, http.StatusOK, map[string]any{})
}

func (h *Handler) session(w http.ResponseWriter, r *http.Request) {
	expires, _ := h.sessionOf(r)
	writeJSON(w, http.StatusOK, map[string]any{"expires": expires.UnixMilli(), "version": h.opts.Info.Version, "now": h.clock.Now().UnixMilli()})
}

func (h *Handler) overview(w http.ResponseWriter, _ *http.Request) {
	s := h.opts.Gateway.Stats()
	var computers, phones, blocked int
	for _, rec := range h.opts.Store.Records() {
		if rec.BlockedAt != 0 {
			blocked++
		}
		if !rec.Known {
			continue
		}
		if rec.Device.Role == "host" {
			computers++
		} else {
			phones++
		}
	}
	upgrades := map[string]uint64{}
	for code, n := range s.Upgrades {
		upgrades[strconv.Itoa(code)] = n
	}
	var frames uint64
	for _, n := range s.Forwarded {
		frames += n
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"info":      h.opts.Info,
		"startedAt": h.opts.Started.UnixMilli(),
		"now":       h.clock.Now().UnixMilli(),
		"live": map[string]any{
			"sockets": s.Sockets, "computers": s.Hosts, "phones": s.Clients, "links": s.Links, "readyLinks": s.ReadyLinks,
		},
		"devices": map[string]any{
			"total": computers + phones, "computers": computers, "phones": phones, "blocked": blocked, "push": s.PushRegistrations,
		},
		"totals": map[string]any{
			"connections": s.Connections, "frames": frames, "bytes": s.ForwardedBytes,
			"forwarded": s.Forwarded, "upgrades": upgrades, "errors": s.Errors, "pushes": s.Pushes,
		},
		"app": h.app(),
	})
}

// appInfo describes latest.json and the file it names.
type appInfo struct {
	Enabled  bool           `json:"enabled"`
	Manifest map[string]any `json:"manifest,omitempty"`
	File     string         `json:"file,omitempty"`
	Present  bool           `json:"present"`
	Size     int64          `json:"size,omitempty"`
	Problem  string         `json:"problem,omitempty"`
}

func (h *Handler) app() appInfo {
	if h.opts.AppDir == "" {
		return appInfo{}
	}
	out := appInfo{Enabled: true}
	raw, err := os.ReadFile(filepath.Join(h.opts.AppDir, "latest.json"))
	if err != nil {
		out.Problem = "no-manifest"
		return out
	}
	if json.Unmarshal(raw, &out.Manifest) != nil || out.Manifest == nil {
		out.Manifest = nil
		out.Problem = "bad-manifest"
		return out
	}
	target, _ := out.Manifest["url"].(string)
	u, err := url.Parse(strings.TrimSpace(target))
	switch {
	case err != nil || u.Path == "" && !u.IsAbs():
		out.Problem = "no-url"
		return out
	case u.IsAbs():
		// Hosted elsewhere; nothing to check here.
		out.File = target
		return out
	}
	out.File = path.Base(u.Path)
	info, err := os.Stat(filepath.Join(h.opts.AppDir, out.File))
	if err != nil || !info.Mode().IsRegular() {
		out.Problem = "missing-file"
		return out
	}
	out.Present, out.Size = true, info.Size()
	if want, ok := out.Manifest["size"].(float64); ok && int64(want) != info.Size() {
		out.Problem = "size-mismatch"
	}
	return out
}

type deviceRow struct {
	ID            string   `json:"id"`
	Role          string   `json:"role,omitempty"`
	Known         bool     `json:"known"`
	FirstSeen     int64    `json:"firstSeen,omitempty"`
	LastSeen      int64    `json:"lastSeen,omitempty"`
	Online        bool     `json:"online"`
	Since         int64    `json:"since,omitempty"`
	Address       string   `json:"address,omitempty"`
	Push          bool     `json:"push"`
	PushHosts     []string `json:"pushHosts,omitempty"`
	PushUpdatedAt int64    `json:"pushUpdatedAt,omitempty"`
	BlockedAt     int64    `json:"blockedAt,omitempty"`
	Links         int      `json:"links"`
}

// devices lists the connected devices first, then the rest by last sight.
func (h *Handler) devices(w http.ResponseWriter, _ *http.Request) {
	rows := map[string]*deviceRow{}
	for _, rec := range h.opts.Store.Records() {
		rows[rec.ID] = &deviceRow{
			ID: rec.ID, Role: rec.Device.Role, Known: rec.Known, FirstSeen: rec.Device.FirstSeen, LastSeen: rec.Device.LastSeen,
			Push: rec.HasPush, PushHosts: rec.PushHosts, PushUpdatedAt: rec.PushUpdatedAt, BlockedAt: rec.BlockedAt,
		}
	}
	for _, p := range h.opts.Gateway.Peers() {
		row := rows[p.ID]
		if row == nil {
			row = &deviceRow{ID: p.ID, Role: p.Role}
			rows[p.ID] = row
		}
		row.Online, row.Since, row.Address = true, p.Since.UnixMilli(), p.Address
	}
	for _, l := range h.opts.Gateway.Links() {
		for _, member := range []string{l.Host, l.Client} {
			if row := rows[member]; row != nil {
				row.Links++
			}
		}
	}
	list := make([]*deviceRow, 0, len(rows))
	for _, row := range rows {
		list = append(list, row)
	}
	sort.Slice(list, func(i, j int) bool {
		a, b := list[i], list[j]
		if a.Online != b.Online {
			return a.Online
		}
		if a.LastSeen != b.LastSeen {
			return a.LastSeen > b.LastSeen
		}
		return a.ID < b.ID
	})
	total := len(list)
	if len(list) > MaxListedDevices {
		list = list[:MaxListedDevices]
	}
	writeJSON(w, http.StatusOK, map[string]any{"total": total, "devices": list, "now": h.clock.Now().UnixMilli()})
}

func (h *Handler) deviceAction(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if !identity.IsDeviceID(id) {
		writeError(w, http.StatusBadRequest, "invalid device id")
		return
	}
	var changed bool
	var event string
	switch r.PathValue("action") {
	case "kick":
		changed, event = h.opts.Gateway.Kick(id), "admin disconnected device"
	case "block":
		changed, event = !h.opts.Store.IsBlocked(id), "admin blocked device"
		h.opts.Gateway.Block(id)
	case "unblock":
		changed, event = h.opts.Gateway.Unblock(id), "admin unblocked device"
	case "forget":
		changed, event = h.opts.Gateway.Forget(id), "admin deleted device"
	default:
		writeError(w, http.StatusNotFound, "unknown action")
		return
	}
	h.log.Info(event, "device", id, "changed", changed, "addr", h.address(r))
	writeJSON(w, http.StatusOK, map[string]any{"changed": changed})
}

type linkRow struct {
	ID       string `json:"id"`
	Computer string `json:"computer"`
	Phone    string `json:"phone"`
	Stage    string `json:"stage"`
	Created  int64  `json:"created"`
	Frames   uint64 `json:"frames"`
	Bytes    uint64 `json:"bytes"`
}

func (h *Handler) links(w http.ResponseWriter, _ *http.Request) {
	links := h.opts.Gateway.Links()
	out := make([]linkRow, 0, len(links))
	for _, l := range links {
		out = append(out, linkRow{ID: l.ID, Computer: l.Host, Phone: l.Client, Stage: l.Stage, Created: l.Created.UnixMilli(), Frames: l.Frames, Bytes: l.Bytes})
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].Created != out[j].Created {
			return out[i].Created > out[j].Created
		}
		return out[i].ID < out[j].ID
	})
	writeJSON(w, http.StatusOK, map[string]any{"links": out, "now": h.clock.Now().UnixMilli()})
}

func (h *Handler) closeLink(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if len(id) == 0 || len(id) > 64 || strings.Trim(id, "0123456789abcdef-") != "" {
		writeError(w, http.StatusBadRequest, "invalid link id")
		return
	}
	changed := h.opts.Gateway.CloseLink(id)
	h.log.Info("admin closed link", "link", id, "changed", changed, "addr", h.address(r))
	writeJSON(w, http.StatusOK, map[string]any{"changed": changed})
}

func (h *Handler) events(w http.ResponseWriter, r *http.Request) {
	after, _ := strconv.ParseUint(r.URL.Query().Get("after"), 10, 64)
	n := 300
	if v, err := strconv.Atoi(r.URL.Query().Get("limit")); err == nil && v > 0 {
		n = min(v, MaxEvents)
	}
	list := h.opts.Events.Since(after, n)
	if list == nil {
		list = []events.Event{}
	}
	writeJSON(w, http.StatusOK, map[string]any{"events": list, "last": h.opts.Events.Last()})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}
