package gateway

import (
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

// addressOf is the client address the per-address limits use.
func (g *Gateway) addressOf(r *http.Request) string { return ClientAddress(r, g.opts.TrustProxy) }

// ClientAddress is the request's client address: the last X-Forwarded-For
// entry when trustProxy is set (the one the proxy added), else the peer's IP.
func ClientAddress(r *http.Request, trustProxy bool) string {
	if trustProxy {
		if values := r.Header.Values("X-Forwarded-For"); len(values) > 0 {
			parts := strings.Split(strings.Join(values, ", "), ",")
			if last := strings.TrimSpace(parts[len(parts)-1]); last != "" {
				return last
			}
		}
	}
	if host, _, err := net.SplitHostPort(r.RemoteAddr); err == nil && host != "" {
		return host
	}
	if r.RemoteAddr == "" {
		return "unknown"
	}
	return r.RemoteAddr
}

// SameOrigin allows requests without Origin (phone apps and computers send
// none); a browser page may only connect from the Server's own origin.
func SameOrigin(r *http.Request) bool {
	values := r.Header.Values("Origin")
	if len(values) == 0 {
		return true
	}
	host, ok := originHost(strings.Join(values, ", "))
	return ok && host == r.Host
}

var defaultPorts = map[string]string{"http": "80", "https": "443", "ws": "80", "wss": "443", "ftp": "21"}

// originHost approximates `new URL(origin).host`: special schemes get a
// lower-case host and lose their default port.
func originHost(origin string) (string, bool) {
	u, err := url.Parse(origin)
	if err != nil || u.Scheme == "" || u.Opaque != "" {
		return "", false
	}
	scheme := strings.ToLower(u.Scheme)
	def, special := defaultPorts[scheme]
	if !special {
		return u.Host, true
	}
	hostname := strings.ToLower(u.Hostname())
	if hostname == "" {
		return "", false
	}
	if strings.Contains(hostname, ":") {
		hostname = "[" + hostname + "]"
	}
	port := u.Port()
	if port == "" {
		return hostname, true
	}
	n, err := strconv.Atoi(port)
	if err != nil || n < 0 || n > 65535 {
		return "", false
	}
	if strconv.Itoa(n) == def {
		return hostname, true
	}
	return hostname + ":" + strconv.Itoa(n), true
}
