package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"net/netip"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"github.com/renjiegod/godbot/relay/internal/frame"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
	"github.com/renjiegod/godbot/relay/internal/identity"
	"github.com/renjiegod/godbot/relay/internal/limit"
)

const accountPath = "/v1/account/"

type accountLimits struct {
	requests *limit.Windows
	logins   *limit.Windows
	register *limit.Windows
}

func newAccountLimits() accountLimits {
	return accountLimits{limit.NewWindows(time.Minute), limit.NewWindows(10 * time.Minute), limit.NewWindows(time.Hour)}
}

func (l accountLimits) prune(now time.Time) {
	l.requests.Prune(now)
	l.logins.Prune(now)
	l.register.Prune(now)
}

func (g *Gateway) accountTransport(r *http.Request) bool {
	if r.TLS != nil {
		return true
	}
	if proto := r.Header.Values("X-Forwarded-Proto"); len(proto) != 0 {
		values := strings.Split(strings.Join(proto, ","), ",")
		return g.opts.TrustProxy && strings.EqualFold(strings.TrimSpace(values[len(values)-1]), "https")
	}
	if r.Header.Get("X-Forwarded-For") != "" || r.Header.Get("Forwarded") != "" {
		return false
	}
	addr, err := netip.ParseAddr(g.addressOf(r))
	return err == nil && addr.Unmap().IsLoopback()
}

// ServeAccounts handles enrollment and directory requests. No response contains
// a transport credential, or anything about another account's devices.
func (g *Gateway) ServeAccounts(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	if g.opts.Accounts == nil {
		accountError(w, http.StatusNotFound, "NOT_FOUND")
		return
	}
	escapedPath := r.URL.EscapedPath()
	callback := r.Method == http.MethodGet && (escapedPath == githublogin.CallbackPath ||
		(g.opts.AuthProviders != nil && g.opts.AuthProviders.ByCallbackPath(escapedPath) != nil) ||
		isAuthCallbackPath(escapedPath))
	if !g.accountTransport(r) || !callback && !SameOrigin(r) {
		accountError(w, http.StatusForbidden, "FORBIDDEN")
		return
	}
	addr := g.addressOf(r)
	token := accountBearer(r)
	limitKey := "ip:" + addr
	limitMax := int64(DefaultAccountRequestsPerMinute)
	if token != "" {
		if accountID, ok := g.opts.Accounts.AccountIDForToken(r.Context(), token); ok {
			limitKey = "acct:" + accountID
			limitMax = int64(g.opts.AccountRequestsPerMinute)
		}
	}
	g.mu.Lock()
	now := g.clock.Now()
	withinLimit := g.accountLimits.requests.Add(limitKey, now, 1) <= limitMax
	g.mu.Unlock()
	if !withinLimit {
		accountError(w, http.StatusTooManyRequests, CodeRateLimited)
		return
	}
	path := strings.TrimPrefix(escapedPath, accountPath)
	switch {
	case path == "providers" && r.Method == http.MethodGet:
		g.serveProviders(w)
	case strings.HasPrefix(path, "github/"):
		g.serveGitHub(w, r, path, addr)
	case strings.HasPrefix(path, "auth/"):
		g.serveExternalAuth(w, r, strings.TrimPrefix(path, "auth/"), addr)
	case (path == "register" || path == "login") && r.Method == http.MethodPost:
		g.signInAccount(w, r, addr, path == "register", now)
	case path == "identities" && r.Method == http.MethodGet:
		g.listAccountIdentities(w, r, token)
	case path == "devices/links" && r.Method == http.MethodPost:
		g.bindAccountLinks(w, r, token)
	case path == "devices" && r.Method == http.MethodGet:
		g.listAccountDevices(w, r, token)
	case strings.HasPrefix(path, "devices/") && r.Method == http.MethodPatch:
		g.renameAccountDevice(w, r, token, strings.TrimPrefix(path, "devices/"))
	case strings.HasPrefix(path, "devices/") && r.Method == http.MethodDelete:
		g.revokeAccountDevice(w, r, token, strings.TrimPrefix(path, "devices/"))
	default:
		accountError(w, http.StatusNotFound, "NOT_FOUND")
	}
}

func (g *Gateway) serveProviders(w http.ResponseWriter) {
	providers := g.opts.AuthProviders.Descriptors()
	hasGitHub := g.opts.AuthProviders != nil && g.opts.AuthProviders.Get(authlogin.TypeGitHub) != nil
	_ = json.NewEncoder(w).Encode(struct {
		GitHub           bool                   `json:"github"`
		PasswordLogin    bool                   `json:"passwordLogin"`
		PasswordRegister bool                   `json:"passwordRegister"`
		RequireAccount   bool                   `json:"requireAccount"`
		Providers        []authlogin.Descriptor `json:"providers"`
	}{
		GitHub:           hasGitHub,
		PasswordLogin:    !g.opts.DisablePasswordLogin,
		PasswordRegister: !g.opts.DisablePasswordLogin && !g.opts.DisablePasswordRegister,
		RequireAccount:   g.opts.RequireAccount,
		Providers:        providers,
	})
}

func (g *Gateway) listAccountIdentities(w http.ResponseWriter, r *http.Request, token string) {
	identities, err := g.opts.Accounts.Identities(r.Context(), token)
	if err != nil {
		g.accountFailure(w, err)
		return
	}
	_ = json.NewEncoder(w).Encode(struct {
		Identities []account.IdentityRecord `json:"identities"`
	}{identities})
}

func accountBearer(r *http.Request) string {
	scheme, token, ok := strings.Cut(r.Header.Get("Authorization"), " ")
	if !ok || !strings.EqualFold(scheme, "Bearer") {
		return ""
	}
	return token
}

func accountError(w http.ResponseWriter, status int, code string) {
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(struct {
		Code string `json:"code"`
	}{code})
}

func (g *Gateway) accountFailure(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, account.ErrInvalid):
		accountError(w, http.StatusBadRequest, "INVALID_REQUEST")
	case errors.Is(err, account.ErrUnauthorized):
		accountError(w, http.StatusUnauthorized, CodeAuthInvalid)
	case errors.Is(err, account.ErrEnrollmentRequired):
		accountError(w, http.StatusForbidden, "ENROLLMENT_REQUIRED")
	case errors.Is(err, account.ErrExists):
		accountError(w, http.StatusConflict, "ACCOUNT_EXISTS")
	case errors.Is(err, account.ErrLinkConflict):
		accountError(w, http.StatusConflict, "LINK_CONFLICT")
	case errors.Is(err, account.ErrLimit):
		accountError(w, http.StatusConflict, "DEVICE_LIMIT")
	case errors.Is(err, account.ErrDeviceNotFound):
		accountError(w, http.StatusNotFound, "DEVICE_NOT_FOUND")
	default:
		g.log.Error("account request failed", "error", err)
		accountError(w, http.StatusInternalServerError, "INTERNAL_ERROR")
	}
}

func decodeAccount(w http.ResponseWriter, r *http.Request, out any) bool {
	contentType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err == nil && contentType == "application/json" {
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 64<<10))
		if err := dec.Decode(out); err == nil && errors.Is(dec.Decode(new(any)), io.EOF) {
			return true
		}
	}
	accountError(w, http.StatusBadRequest, "INVALID_REQUEST")
	return false
}

func (g *Gateway) signInAccount(w http.ResponseWriter, r *http.Request, addr string, register bool, now time.Time) {
	if register && (g.opts.DisablePasswordLogin || g.opts.DisablePasswordRegister) {
		accountError(w, http.StatusForbidden, "PASSWORD_REGISTER_DISABLED")
		return
	}
	if !register && g.opts.DisablePasswordLogin {
		accountError(w, http.StatusForbidden, "PASSWORD_LOGIN_DISABLED")
		return
	}
	var in account.Login
	if !decodeAccount(w, r, &in) {
		return
	}
	g.mu.Lock()
	withinLimit := g.accountLimits.logins.Add(addr, now, 1) <= 60
	if register {
		withinLimit = g.accountLimits.register.Add(addr, now, 1) <= 12 && withinLimit
	}
	g.mu.Unlock()
	if !withinLimit {
		accountError(w, http.StatusTooManyRequests, CodeRateLimited)
		return
	}
	session, err := g.opts.Accounts.SignIn(r.Context(), in, register, now)
	if err != nil {
		g.accountFailure(w, err)
		return
	}
	_ = json.NewEncoder(w).Encode(session)
}

func (g *Gateway) bindAccountLinks(w http.ResponseWriter, r *http.Request, token string) {
	var in struct {
		Links []account.LinkInput `json:"links"`
	}
	if !decodeAccount(w, r, &in) {
		return
	}
	g.mu.Lock()
	moved, err := g.opts.Accounts.Bind(r.Context(), token, in.Links, g.canBindAccountLink, g.clock.Now())
	g.disconnectMovedAccountLinks(moved)
	g.mu.Unlock()
	if err != nil {
		g.accountFailure(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// disconnectMovedAccountLinks invalidates the previous session when a device
// re-enrolls an existing link with its original credentials. Caller holds g.mu.
func (g *Gateway) disconnectMovedAccountLinks(moved []string) {
	for _, id := range moved {
		if p := g.peers[id]; p != nil && p.account.AccountID != "" {
			g.disconnect(p.id, CodeAuthInvalid)
		}
	}
}

func (g *Gateway) canBindAccountLink(link account.LinkInput) bool {
	if g.opts.Store.IsBlocked(link.DeviceID) {
		return false
	}
	legacy, known := g.opts.Store.Get(link.DeviceID)
	return !known || legacy.Role == link.Role && legacy.IdentityKey == link.IdentityKey &&
		identity.SameHash(legacy.TokenHash, identity.TokenHash(link.AccessToken))
}

func (g *Gateway) listAccountDevices(w http.ResponseWriter, r *http.Request, token string) {
	g.mu.Lock()
	devices, err := g.opts.Accounts.Devices(r.Context(), token)
	for _, device := range devices {
		for idx, link := range device.Links {
			p := g.peers[link.DeviceID]
			device.Links[idx].Online = p != nil && p.account.DeviceID == device.DeviceID
		}
	}
	g.mu.Unlock()
	if err != nil {
		g.accountFailure(w, err)
		return
	}
	_ = json.NewEncoder(w).Encode(struct {
		Devices []account.Device `json:"devices"`
	}{devices})
}

func (g *Gateway) renameAccountDevice(w http.ResponseWriter, r *http.Request, token, deviceID string) {
	var in struct {
		Name string `json:"name"`
	}
	if !decodeAccount(w, r, &in) {
		return
	}
	if err := g.opts.Accounts.Rename(r.Context(), token, deviceID, in.Name); err != nil {
		g.accountFailure(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (g *Gateway) revokeAccountDevice(w http.ResponseWriter, r *http.Request, token, deviceID string) {
	g.mu.Lock()
	err := g.revokeAccountSession(r.Context(), token, deviceID)
	g.mu.Unlock()
	if err != nil {
		g.accountFailure(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// revokeAccountSession removes the session and drops its account links while
// the caller holds the gateway lock.
func (g *Gateway) revokeAccountSession(ctx context.Context, token, deviceID string) error {
	if err := g.opts.Accounts.Revoke(ctx, token, deviceID); err != nil {
		return err
	}
	for _, p := range g.peers {
		if p.account.DeviceID == deviceID {
			g.disconnect(p.id, CodeAuthInvalid)
		}
	}
	return nil
}

func (g *Gateway) accountHello(c *conn, f *frame.Frame, caps []string, id, role, key, linkToken string, known bool, now time.Time) (account.Membership, error) {
	if _, present := f.RawField("accountToken"); !present {
		if g.opts.RequireAccount {
			return account.Membership{}, failBecause(CodeAuthRequired, "account authentication required by relay policy")
		}
		// Do not let a legacy hello claim a pending account link with a different
		// token before its genuine owner has opened the link.
		if g.opts.Accounts != nil && !known {
			ctx, cancel := context.WithTimeout(context.Background(), HelloTimeout)
			defer cancel()
			if err := g.opts.Accounts.CheckLegacyBinding(ctx, id, role, key, linkToken); err != nil {
				return account.Membership{}, fail(CodeAuthInvalid)
			}
		}
		return account.Membership{}, nil
	}
	token, good := f.Str("accountToken")
	if g.opts.Accounts == nil || !good || !c.accountSecure || !contains(caps, account.Capability) {
		return account.Membership{}, fail(CodeAuthInvalid)
	}
	ctx, cancel := context.WithTimeout(context.Background(), HelloTimeout)
	defer cancel()
	member, err := g.opts.Accounts.AuthorizeLink(ctx, token, id, role, key, linkToken)
	if err != nil {
		return account.Membership{}, fail(CodeAuthInvalid)
	}
	if err := g.opts.Accounts.Touch(ctx, member.DeviceID, now); err != nil {
		return account.Membership{}, fail(CodeAuthInvalid)
	}
	return member, nil
}

type incomingAccount struct {
	DeviceID  string `json:"deviceId"`
	Kind      string `json:"kind"`
	Signature string `json:"signature"`
}

func accountConnect(client, host *peer) *incomingAccount {
	if client.account.AccountID == "" || client.account.AccountID != host.account.AccountID ||
		!account.CompatibleKinds(client.account.Kind, host.account.Kind) {
		return nil
	}
	return &incomingAccount{
		DeviceID:  client.account.DeviceID,
		Kind:      client.account.Kind,
		Signature: client.account.Signature,
	}
}
