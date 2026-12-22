// Package httpapi routes the relay's HTTP requests: the /v1/link WebSocket,
// health and metrics, Android App Links, the app downloads and the admin page
// (docs/protocol.md §1 and §10).
package httpapi

import (
	"crypto/sha256"
	"encoding/binary"
	"encoding/json"
	"fmt"
	"io"
	"mime"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"

	"github.com/renjiegod/godbot/relay/internal/gateway"
)

// LinkPath is the WebSocket path.
const LinkPath = "/v1/link"

// Options configures the router.
type Options struct {
	TURN    http.Handler
	Gateway *gateway.Gateway
	Metrics bool
	// AppDir holds the APKs and latest.json. Empty turns the app routes off.
	AppDir string
	// HostDir holds the signed Go host manifest (latest.json). Empty turns /host/latest.json off.
	HostDir string
	// AppPackage and AppCertSHA256 produce /.well-known/assetlinks.json.
	AppPackage    string
	AppCertSHA256 []string
	// Admin serves /admin and /admin/…; nil turns the admin page off.
	Admin http.Handler
}

// New returns the relay's HTTP handler.
func New(opts Options) http.Handler {
	return &router{opts: opts}
}

type router struct{ opts Options }

func isUpgrade(r *http.Request) bool {
	return r.Header.Get("Upgrade") != "" && headerHasToken(r.Header, "Connection", "upgrade")
}

func headerHasToken(h http.Header, name, token string) bool {
	for _, v := range h.Values(name) {
		for _, part := range strings.Split(v, ",") {
			if strings.EqualFold(strings.TrimSpace(part), token) {
				return true
			}
		}
	}
	return false
}

func (rt *router) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	path := r.URL.EscapedPath()
	if isUpgrade(r) {
		if path == LinkPath {
			rt.opts.Gateway.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Connection", "close")
		w.WriteHeader(http.StatusNotFound)
		return
	}
	switch {
	case strings.HasPrefix(path, "/v1/account/") && rt.opts.Gateway != nil:
		rt.opts.Gateway.ServeAccounts(w, r)
	case strings.HasPrefix(path, "/v1/transfers/") && rt.opts.Gateway != nil:
		rt.opts.Gateway.ServeTransfers(w, r)
	case path == "/v1/turn/credentials" && rt.opts.TURN != nil:
		rt.opts.TURN.ServeHTTP(w, r)
	case r.Method == http.MethodGet && r.RequestURI == "/healthz":
		w.Header().Set("Content-Type", "text/plain")
		_, _ = io.WriteString(w, "ok\n")
	case r.Method == http.MethodGet && path == "/metrics" && rt.opts.Metrics:
		rt.metrics(w)
	case r.Method == http.MethodGet && path == "/.well-known/assetlinks.json" && rt.opts.AppPackage != "":
		rt.assetLinks(w)
	case (r.Method == http.MethodGet || r.Method == http.MethodHead) && path == "/app/latest.json" && rt.opts.AppDir != "":
		rt.latest(w, r)
	case (r.Method == http.MethodGet || r.Method == http.MethodHead) && path == "/host/latest.json" && rt.opts.HostDir != "":
		rt.hostLatest(w, r)
	case (r.Method == http.MethodGet || r.Method == http.MethodHead) && path == "/download/latest" && rt.opts.AppDir != "":
		rt.downloadLatest(w, r)
	case (r.Method == http.MethodGet || r.Method == http.MethodHead) && strings.HasPrefix(path, "/download/") && rt.opts.AppDir != "":
		rt.download(w, r, strings.TrimPrefix(path, "/download/"))
	case rt.opts.Admin != nil && (path == "/admin" || strings.HasPrefix(path, "/admin/")):
		rt.opts.Admin.ServeHTTP(w, r)
	default:
		w.WriteHeader(http.StatusNotFound)
	}
}

func (rt *router) assetLinks(w http.ResponseWriter) {
	body, _ := json.Marshal([]map[string]any{{
		"relation": []string{"delegate_permission/common.handle_all_urls"},
		"target": map[string]any{
			"namespace":                "android_app",
			"package_name":             rt.opts.AppPackage,
			"sha256_cert_fingerprints": rt.opts.AppCertSHA256,
		},
	}})
	w.Header().Set("Content-Type", "application/json")
	_, _ = w.Write(body)
}

// manifest reads latest.json; ok is false when it is missing or not a JSON
// object.
func (rt *router) manifest() ([]byte, map[string]any, bool) {
	raw, err := os.ReadFile(filepath.Join(rt.opts.AppDir, "latest.json"))
	if err != nil {
		return nil, nil, false
	}
	var m map[string]any
	if json.Unmarshal(raw, &m) != nil || m == nil {
		return nil, nil, false
	}
	return raw, m, true
}

func (rt *router) latest(w http.ResponseWriter, r *http.Request) {
	raw, _, ok := rt.manifest()
	if !ok {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-cache")
	if r.Method == http.MethodHead {
		return
	}
	_, _ = w.Write(raw)
}

func (rt *router) hostLatest(w http.ResponseWriter, r *http.Request) {
	raw, err := os.ReadFile(filepath.Join(rt.opts.HostDir, "latest.json"))
	if err != nil || len(raw) > 1<<20 {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	var m map[string]any
	if json.Unmarshal(raw, &m) != nil || m == nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	sum := sha256.Sum256(raw)
	etag := fmt.Sprintf(`"%x"`, sum)
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("ETag", etag)
	if etagMatches(r.Header.Values("If-None-Match"), etag) {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	w.Header().Set("Content-Length", strconv.Itoa(len(raw)))
	if r.Method == http.MethodHead {
		return
	}
	_, _ = w.Write(raw)
}

func etagMatches(values []string, etag string) bool {
	for _, value := range values {
		for _, part := range strings.Split(value, ",") {
			token := strings.TrimSpace(part)
			if token == "*" || token == etag || strings.TrimPrefix(token, "W/") == etag {
				return true
			}
		}
	}
	return false
}

// downloadLatest redirects to the current APK named in latest.json. A
// relative url is resolved against /download/.
func (rt *router) downloadLatest(w http.ResponseWriter, r *http.Request) {
	_, m, ok := rt.manifest()
	target, _ := m["url"].(string)
	if !ok || strings.TrimSpace(target) == "" {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	u, err := url.Parse(target)
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	if !u.IsAbs() && !strings.HasPrefix(target, "/") {
		target = "/download/" + strings.TrimPrefix(target, "./")
	}
	w.Header().Set("Cache-Control", "no-cache")
	http.Redirect(w, r, target, http.StatusFound)
}

func (rt *router) download(w http.ResponseWriter, r *http.Request, name string) {
	if unescaped, err := url.PathUnescape(name); err == nil {
		name = unescaped
	}
	if name == "" || strings.ContainsAny(name, `/\`) || strings.HasPrefix(name, ".") || name == "latest.json" {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	f, err := os.Open(filepath.Join(rt.opts.AppDir, name))
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	defer f.Close()
	info, err := f.Stat()
	if err != nil || !info.Mode().IsRegular() {
		w.WriteHeader(http.StatusNotFound)
		return
	}
	if !strings.EqualFold(filepath.Ext(name), ".apk") {
		http.ServeContent(w, r, name, info.ModTime(), f)
		return
	}
	h := w.Header()
	h.Set("Content-Type", "application/vnd.android.package-archive")
	h.Set("Content-Disposition", mime.FormatMediaType("attachment", map[string]string{"filename": name}))
	h.Add("Vary", "Accept-Encoding")
	// Give each representation its own validator, including when the same APK is recompressed.
	if acceptsGzip(r.Header) {
		if gz, gzInfo := openGzipCopy(filepath.Join(rt.opts.AppDir, name+".gz"), info.Size()); gz != nil {
			defer gz.Close()
			h.Set("Content-Encoding", "gzip")
			h.Set("ETag", fmt.Sprintf(`"%x-%x-gzip"`, gzInfo.Size(), gzInfo.ModTime().UnixNano()))
			http.ServeContent(w, r, name, gzInfo.ModTime(), gz)
			return
		}
	}
	h.Set("ETag", fmt.Sprintf(`"%x-%x"`, info.Size(), info.ModTime().UnixNano()))
	http.ServeContent(w, r, name, info.ModTime(), f)
}

// openGzipCopy opens the precompressed copy of an APK. It is used only when
// its gzip trailer records the APK's length (mod 2^32), so a copy left over
// from an earlier APK of the same name is not served.
func openGzipCopy(path string, apkSize int64) (*os.File, os.FileInfo) {
	gz, err := os.Open(path)
	if err != nil {
		return nil, nil
	}
	if info, ok := gzipCopyMatches(gz, apkSize); ok {
		return gz, info
	}
	gz.Close()
	return nil, nil
}

func gzipCopyMatches(gz *os.File, apkSize int64) (os.FileInfo, bool) {
	info, err := gz.Stat()
	if err != nil || !info.Mode().IsRegular() || info.Size() < 18 { // smallest gzip member
		return nil, false
	}
	var head [2]byte
	if _, err := gz.ReadAt(head[:], 0); err != nil || head != [2]byte{0x1f, 0x8b} {
		return nil, false
	}
	var isize [4]byte
	if _, err := gz.ReadAt(isize[:], info.Size()-4); err != nil || binary.LittleEndian.Uint32(isize[:]) != uint32(apkSize) {
		return nil, false
	}
	return info, true
}

// acceptsGzip reports whether Accept-Encoding allows gzip (RFC 9110 §12.5.3).
func acceptsGzip(h http.Header) bool {
	gzip, star := -1.0, -1.0
	for _, v := range h.Values("Accept-Encoding") {
		for _, part := range strings.Split(v, ",") {
			coding, params, _ := strings.Cut(part, ";")
			q := 1.0
			for _, p := range strings.Split(params, ";") {
				if k, val, ok := strings.Cut(strings.TrimSpace(p), "="); ok && strings.EqualFold(strings.TrimSpace(k), "q") {
					if f, err := strconv.ParseFloat(strings.TrimSpace(val), 64); err == nil {
						q = f
					} else {
						q = 0
					}
				}
			}
			switch coding = strings.ToLower(strings.TrimSpace(coding)); coding {
			case "gzip", "x-gzip":
				gzip = q
			case "*":
				star = q
			}
		}
	}
	if gzip >= 0 {
		return gzip > 0
	}
	return star > 0
}

func (rt *router) metrics(w http.ResponseWriter) {
	s := rt.opts.Gateway.Stats()
	w.Header().Set("Content-Type", "text/plain; version=0.0.4")
	gauge := func(name, help string, v float64) {
		fmt.Fprintf(w, "# HELP %s %s\n# TYPE %s gauge\n%s %g\n", name, help, name, name, v)
	}
	gauge("godbot_relay_sockets", "Open WebSockets.", float64(s.Sockets))
	fmt.Fprintf(w, "# HELP godbot_relay_peers Authenticated peers by role.\n# TYPE godbot_relay_peers gauge\n")
	fmt.Fprintf(w, "godbot_relay_peers{role=\"host\"} %d\ngodbot_relay_peers{role=\"client\"} %d\n", s.Hosts, s.Clients)
	gauge("godbot_relay_links", "Links between a phone and a computer.", float64(s.Links))
	gauge("godbot_relay_links_ready", "Links that finished the Noise handshake.", float64(s.ReadyLinks))
	gauge("godbot_relay_devices", "Devices in the device table.", float64(s.Devices))
	gauge("godbot_relay_push_registrations", "Phones with an FCM token.", float64(s.PushRegistrations))
	enabled := 0.0
	if s.PushEnabled {
		enabled = 1
	}
	gauge("godbot_relay_push_enabled", "1 when push.fcm.v1 is offered.", enabled)
	fmt.Fprintf(w, "# HELP godbot_relay_connections_total Accepted WebSockets.\n# TYPE godbot_relay_connections_total counter\ngodbot_relay_connections_total %d\n", s.Connections)
	counter := func(name, help, label string, m map[string]uint64) {
		fmt.Fprintf(w, "# HELP %s %s\n# TYPE %s counter\n", name, help, name)
		keys := make([]string, 0, len(m))
		for k := range m {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		for _, k := range keys {
			fmt.Fprintf(w, "%s{%s=%q} %d\n", name, label, k, m[k])
		}
	}
	upgrades := map[string]uint64{}
	for code, n := range s.Upgrades {
		upgrades[fmt.Sprint(code)] = n
	}
	counter("godbot_relay_upgrades_total", "WebSocket upgrade answers by HTTP status.", "status", upgrades)
	counter("godbot_relay_errors_total", "Error frames and closes by code.", "code", s.Errors)
	counter("godbot_relay_forwarded_frames_total", "Frames forwarded between members of a link.", "type", s.Forwarded)
	fmt.Fprintf(w, "# HELP godbot_relay_forwarded_bytes_total Bytes forwarded between members of a link.\n# TYPE godbot_relay_forwarded_bytes_total counter\ngodbot_relay_forwarded_bytes_total %d\n", s.ForwardedBytes)
	counter("godbot_relay_push_results_total", "push.result answers by code.", "result", s.Pushes)
}
