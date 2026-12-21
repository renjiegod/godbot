package gateway

import (
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
)

const transferPath = "/v1/transfers/"

// ServeTransfers handles end-to-end encrypted account-device deliveries.
func (g *Gateway) ServeTransfers(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	if g.opts.Accounts == nil {
		accountError(w, http.StatusNotFound, "NOT_FOUND")
		return
	}
	if !g.accountTransport(r) || !SameOrigin(r) {
		accountError(w, http.StatusForbidden, "FORBIDDEN")
		return
	}
	path := strings.TrimPrefix(r.URL.EscapedPath(), transferPath)
	token := accountBearer(r)
	now := g.clock.Now()
	ctx := r.Context()
	method := r.Method
	switch {
	case path == "state" && method == http.MethodGet:
		state, err := g.opts.Accounts.TransferState(ctx, token)
		g.transferResult(w, state, err)
	case path == "device" && method == http.MethodPut:
		var keys account.TransferDeviceKeys
		if decodeAccount(w, r, &keys) {
			g.transferResult(w, nil, g.opts.Accounts.RegisterTransferDevice(ctx, token, keys))
		}
	case path == "settings" && method == http.MethodPatch:
		var settings struct {
			RetentionDays int64 `json:"retentionDays"`
		}
		if decodeAccount(w, r, &settings) {
			g.transferResult(w, nil, g.opts.Accounts.SetTransferRetention(ctx, token, settings.RetentionDays, now))
		}
	case path == "init" && method == http.MethodPost:
		var in account.TransferInit
		if decodeAccount(w, r, &in) {
			item, err := g.opts.Accounts.InitTransfer(ctx, token, in, now)
			g.transferResult(w, item, err)
		}
	case path == "items" && method == http.MethodGet:
		page, err := g.opts.Accounts.TransferItems(ctx, token, r.URL.Query().Get("before"), now)
		g.transferResult(w, page, err)
	default:
		g.serveTransferItem(w, r, token, path, now)
	}
}

func (g *Gateway) serveTransferItem(w http.ResponseWriter, r *http.Request, token, path string, now time.Time) {
	ctx := r.Context()
	id, action, _ := strings.Cut(path, "/")
	switch {
	case action == "" && r.Method == http.MethodGet:
		item, err := g.opts.Accounts.GetTransfer(ctx, token, id, now)
		g.transferResult(w, item, err)
	case action == "" && r.Method == http.MethodDelete:
		g.transferResult(w, nil, g.opts.Accounts.CancelTransfer(ctx, token, id, now))
	case action == "commit" && r.Method == http.MethodPost:
		item, err := g.opts.Accounts.CommitTransfer(ctx, token, id, now)
		g.transferResult(w, item, err)
	case action == "received" && r.Method == http.MethodPost:
		g.transferResult(w, nil, g.opts.Accounts.ReceiveTransfer(ctx, token, id, now))
	case strings.HasPrefix(action, "chunks/") && (r.Method == http.MethodGet || r.Method == http.MethodPut):
		indexText := strings.TrimPrefix(action, "chunks/")
		index, err := strconv.ParseInt(indexText, 10, 64)
		if err != nil || index < 0 || strconv.FormatInt(index, 10) != indexText {
			accountError(w, http.StatusBadRequest, "INVALID_REQUEST")
			return
		}
		g.serveTransferChunk(w, r, token, id, index, now)
	default:
		accountError(w, http.StatusNotFound, "NOT_FOUND")
	}
}

func (g *Gateway) serveTransferChunk(w http.ResponseWriter, r *http.Request, token, id string, index int64, now time.Time) {
	ctx := r.Context()
	if r.Method == http.MethodGet {
		data, err := g.opts.Accounts.ReadTransferChunk(ctx, token, id, index, now)
		if err != nil {
			g.transferResult(w, nil, err)
			return
		}
		w.Header().Set("Content-Type", "application/octet-stream")
		w.Header().Set("Content-Length", strconv.Itoa(len(data)))
		_, _ = w.Write(data)
		return
	}
	length, err := g.opts.Accounts.TransferUploadLength(ctx, token, id, index, now)
	if err != nil {
		g.transferResult(w, nil, err)
		return
	}
	contentType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil || contentType != "application/octet-stream" {
		accountError(w, http.StatusBadRequest, "INVALID_REQUEST")
		return
	}
	data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, int64(length)))
	if err != nil || len(data) != length {
		accountError(w, http.StatusBadRequest, "INVALID_REQUEST")
		return
	}
	g.transferResult(w, nil, g.opts.Accounts.WriteTransferChunk(ctx, token, id, index, data, g.clock.Now()))
}

func (g *Gateway) transferResult(w http.ResponseWriter, value any, err error) {
	switch {
	case err == nil && value == nil:
		w.WriteHeader(http.StatusNoContent)
	case err == nil:
		_ = json.NewEncoder(w).Encode(value)
	case errors.Is(err, account.ErrTransferConflict):
		accountError(w, http.StatusConflict, "TRANSFER_CONFLICT")
	case errors.Is(err, account.ErrTransferNotFound):
		accountError(w, http.StatusNotFound, "TRANSFER_NOT_FOUND")
	case errors.Is(err, account.ErrTransferDeviceRequired):
		accountError(w, http.StatusForbidden, "TRANSFER_DEVICE_REQUIRED")
	case errors.Is(err, account.ErrTransferIncomplete):
		accountError(w, http.StatusConflict, "TRANSFER_INCOMPLETE")
	case errors.Is(err, account.ErrTransferTargetUnavailable):
		accountError(w, http.StatusConflict, "TRANSFER_TARGET_UNAVAILABLE")
	default:
		g.accountFailure(w, err)
	}
}
