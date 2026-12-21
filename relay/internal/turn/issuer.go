// Package turn issues expiring coturn REST credentials to operator-enrolled hosts.
package turn

import (
	"crypto/hmac"
	"crypto/sha1" // coturn TURN REST credential algorithm
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Config struct {
	URLs   []string `json:"urls"`
	Secret string   `json:"secret"`
	// Hosts maps a non-sensitive host identifier to the SHA-256 hex digest of its bearer token.
	Hosts map[string]string `json:"hosts"`
}
type budget struct {
	start time.Time
	count int
}
type Issuer struct {
	config  Config
	mu      sync.Mutex
	budgets map[string]budget
	now     func() time.Time
}

func Load(path string) (*Issuer, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	info, err := f.Stat()
	if err != nil {
		return nil, err
	}
	if !info.Mode().IsRegular() || info.Mode().Perm()&0077 != 0 || info.Size() > 65536 {
		return nil, errors.New("TURN configuration must be a private regular file under 64 KiB")
	}
	var c Config
	dec := json.NewDecoder(f)
	dec.DisallowUnknownFields()
	if err := dec.Decode(&c); err != nil || dec.Decode(&struct{}{}) != io.EOF {
		return nil, errors.New("invalid TURN configuration")
	}
	if len(c.URLs) == 0 || len(c.Secret) < 32 || len(c.Hosts) == 0 {
		return nil, errors.New("TURN requires URLs, a signing secret and enrolled hosts")
	}
	for _, s := range c.URLs {
		u, e := url.Parse(s)
		if e != nil || (u.Scheme != "turn" && u.Scheme != "turns") || u.Opaque == "" || u.Fragment != "" || strings.ContainsAny(u.Opaque, "/@# ") {
			return nil, errors.New("invalid TURN URL")
		}
		address, err := url.Parse("https://" + u.Opaque)
		if err != nil || address.Hostname() == "" {
			return nil, errors.New("invalid TURN address")
		}
		if port := address.Port(); port != "" {
			n, err := strconv.Atoi(port)
			if err != nil || n < 1 || n > 65535 {
				return nil, errors.New("invalid TURN port")
			}
		}
		if q := u.RawQuery; q != "" && q != "transport=tcp" && q != "transport=udp" {
			return nil, errors.New("invalid TURN transport")
		}
	}
	seen := map[string]bool{}
	for name, hash := range c.Hosts {
		b, e := hex.DecodeString(hash)
		key := hex.EncodeToString(b)
		if len(name) == 0 || len(name) > 128 || e != nil || len(b) != 32 || seen[key] {
			return nil, errors.New("invalid TURN host enrollment")
		}
		seen[key] = true
	}
	return &Issuer{config: c, budgets: map[string]budget{}, now: time.Now}, nil
}

type iceServer struct {
	URLs       []string `json:"urls"`
	Username   string   `json:"username"`
	Credential string   `json:"credential"`
}

func (i *Issuer) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", "POST")
		w.WriteHeader(405)
		return
	}
	input, ok := strings.CutPrefix(r.Header.Get("Authorization"), "Bearer ")
	if !ok || len(input) < 32 || len(input) > 512 {
		w.WriteHeader(401)
		return
	}
	digest := sha256.Sum256([]byte(input))
	host := ""
	for id, want := range i.config.Hosts {
		decoded, _ := hex.DecodeString(want)
		if hmac.Equal(digest[:], decoded) {
			host = id
			break
		}
	}
	if host == "" {
		w.WriteHeader(401)
		return
	}
	var body struct {
		SessionID string `json:"sessionId"`
	}
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 2048))
	dec.DisallowUnknownFields()
	if dec.Decode(&body) != nil || len(body.SessionID) == 0 || len(body.SessionID) > 128 || dec.Decode(&struct{}{}) != io.EOF {
		w.WriteHeader(400)
		return
	}
	now := i.now()
	i.mu.Lock()
	b := i.budgets[host]
	if now.Sub(b.start) >= time.Minute {
		b = budget{start: now}
	}
	allowed := b.count < 12
	if allowed {
		b.count++
		i.budgets[host] = b
	}
	i.mu.Unlock()
	if !allowed {
		w.Header().Set("Retry-After", "60")
		w.WriteHeader(429)
		return
	}
	expiry := now.Add(1 * time.Hour)
	id := sha256.Sum256([]byte(host + "\x00" + body.SessionID))
	server := func(side string) []iceServer {
		name := strconv.FormatInt(expiry.Unix(), 10) + ":" + hex.EncodeToString(id[:12]) + ":" + side
		mac := hmac.New(sha1.New, []byte(i.config.Secret))
		mac.Write([]byte(name))
		return []iceServer{{URLs: i.config.URLs, Username: name, Credential: base64.StdEncoding.EncodeToString(mac.Sum(nil))}}
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]any{"host": server("host"), "viewer": server("viewer"), "expiresAt": expiry.UnixMilli()})
}
