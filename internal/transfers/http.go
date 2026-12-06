package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"strconv"
)

var (
	errMissing  = errors.New("This file transfer is unavailable or has expired.")
	errSequence = errors.New("This upload cannot continue from that chunk. Refresh and try again.")
)

const webPath = "/api/godbot/transfers/"

type handler func(*profile, http.ResponseWriter, *http.Request) error

func (s *Service) routes() {
	s.mux = http.NewServeMux()
	s.handle("GET", "state", s.state)
	s.handle("POST", "trust", s.trust)
	s.handle("PATCH", "settings", s.settings)
	s.handle("GET", "items", s.list)
	s.handle("POST", "uploads", s.newUpload)
	s.handle("PUT", "uploads/{id}/chunks/{index}", s.stage)
	s.handle("POST", "uploads/{id}/commit", s.commit)
	s.handle("POST", "uploads/{id}/retry", s.retry)
	s.handle("DELETE", "uploads/{id}", s.remove)
	s.handle("POST", "items/{id}/receive", s.receive)
	s.handle("GET", "items/{id}/download", s.download)
}

func (s *Service) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	s.mux.ServeHTTP(w, r)
}

func (s *Service) handle(method, path string, f handler) {
	s.mux.HandleFunc(method+" "+webPath+path, func(w http.ResponseWriter, r *http.Request) {
		p, err := s.profile(true)
		if err == nil {
			ctx, cancel := context.WithCancel(r.Context())
			stop := context.AfterFunc(p.ctx, cancel)
			defer stop()
			defer cancel()
			err = f(p, w, r.WithContext(ctx))
		}
		if err != nil {
			writeJSON(w, errorStatus(err), map[string]string{"error": userError(err)})
		}
	})
}

func (s *Service) state(p *profile, w http.ResponseWriter, r *http.Request) error {
	state, err := p.register(r.Context())
	if err == nil {
		writeJSON(w, http.StatusOK, p.view(state))
	}
	return err
}

func (s *Service) trust(p *profile, w http.ResponseWriter, r *http.Request) error {
	var req struct {
		DeviceID string `json:"deviceId"`
		Code     string `json:"code"`
	}
	if err := readRequest(w, r, &req); err != nil {
		return err
	}
	view, err := p.trust(r.Context(), req.DeviceID, req.Code)
	if err == nil {
		writeJSON(w, http.StatusOK, view)
	}
	return err
}

func (s *Service) settings(p *profile, w http.ResponseWriter, r *http.Request) error {
	var body struct {
		RetentionDays int64 `json:"retentionDays"`
	}
	if err := readRequest(w, r, &body); err != nil {
		return err
	}
	if body.RetentionDays < 1 {
		return errors.New("Retention must be a positive number of days.")
	}
	if err := relayJSON(r.Context(), p.session, http.MethodPatch, "settings", "", body, nil); err != nil {
		return err
	}
	return s.state(p, w, r)
}

func (s *Service) list(p *profile, w http.ResponseWriter, r *http.Request) error {
	inbox, err := p.list(r.Context(), r.URL.Query().Get("before"))
	if err == nil {
		writeJSON(w, http.StatusOK, inbox)
	}
	return err
}

func (s *Service) newUpload(p *profile, w http.ResponseWriter, r *http.Request) error {
	var req uploadRequest
	if err := readRequest(w, r, &req); err != nil {
		return err
	}
	view, err := p.newUpload(r.Context(), req)
	if err == nil {
		writeJSON(w, http.StatusCreated, view)
	}
	return err
}

func (s *Service) stage(p *profile, w http.ResponseWriter, r *http.Request) error {
	index, err := strconv.ParseInt(r.PathValue("index"), 10, 64)
	if err != nil {
		return errSequence
	}
	body := http.MaxBytesReader(w, r.Body, chunkSize)
	view, err := p.stage(r.PathValue("id"), index, body)
	if err == nil {
		writeJSON(w, http.StatusOK, view)
	}
	return err
}

func (s *Service) commit(p *profile, w http.ResponseWriter, r *http.Request) error {
	return writeUpload(p, w, r, false)
}

func (s *Service) retry(p *profile, w http.ResponseWriter, r *http.Request) error {
	return writeUpload(p, w, r, true)
}

func writeUpload(p *profile, w http.ResponseWriter, r *http.Request, retry bool) error {
	view, err := p.startUpload(r.PathValue("id"), retry)
	if err == nil {
		writeJSON(w, http.StatusAccepted, view)
	}
	return err
}

func (s *Service) remove(p *profile, w http.ResponseWriter, r *http.Request) error {
	if err := p.cancelUpload(r.Context(), r.PathValue("id")); err != nil {
		return err
	}
	writeJSON(w, http.StatusOK, map[string]bool{"cancelled": true})
	return nil
}

func (s *Service) receive(p *profile, w http.ResponseWriter, r *http.Request) error {
	if err := p.receive(r.Context(), r.PathValue("id")); err != nil {
		return err
	}
	writeJSON(w, http.StatusAccepted, map[string]bool{"receiving": true})
	return nil
}

func (s *Service) download(p *profile, w http.ResponseWriter, r *http.Request) error {
	return p.serveDownload(w, r, r.PathValue("id"))
}

func readRequest(w http.ResponseWriter, r *http.Request, dst any) error {
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 64<<10))
	if err := dec.Decode(dst); err != nil {
		return errors.New("Invalid file transfer request.")
	}
	if dec.Decode(new(any)) != io.EOF {
		return errors.New("Invalid file transfer request.")
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}

func errorStatus(err error) int {
	var remote relayError
	if errors.As(err, &remote) {
		return int(remote)
	}
	switch {
	case errors.Is(err, errNotSignedIn), errors.Is(err, errUnverified):
		return http.StatusForbidden
	case errors.Is(err, errMissing):
		return http.StatusNotFound
	case errors.Is(err, errSequence):
		return http.StatusConflict
	default:
		return http.StatusBadRequest
	}
}

func userError(err error) string {
	// Filesystem errors include private absolute paths. Browser callers only
	// need an actionable failure message.
	var fs *os.PathError
	if errors.As(err, &fs) {
		return "Could not read or write local transfer data. Check available storage and try again."
	}
	return err.Error()
}
