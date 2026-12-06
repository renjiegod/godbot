// Package transfers serves an owner-only local inbox and outbox. Cleartext and
// cryptographic identities stay in the owner's local profile.
package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"context"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

var (
	errNotSignedIn = errors.New("Sign in to your Godbot account to use File Transfer.")
	errUnverified  = errors.New("Verify the transfer code on the other device first.")
	errCorrupt     = errors.New("Transfer integrity verification failed.")
)

type Service struct {
	ctx     context.Context
	cancel  context.CancelFunc
	done    chan struct{}
	dir     string
	account func() relayaccount.Session
	mux     *http.ServeMux
	mu      sync.Mutex
	current *profile
}

type profile struct {
	ctx      context.Context
	cancel   context.CancelFunc
	session  relayaccount.Session
	dir      string
	public   publicKeys
	mu       sync.Mutex
	identity identity
	outgoing map[string]bool
	incoming map[string]bool
	workers  sync.WaitGroup
}

func New(ctx context.Context, home string, account func() relayaccount.Session) *Service {
	ctx, cancel := context.WithCancel(ctx)
	s := &Service{ctx: ctx, cancel: cancel, done: make(chan struct{}), dir: filepath.Join(home, "transfers"), account: account}
	s.routes()
	go s.run()
	return s
}

func (s *Service) Close() {
	s.cancel()
	<-s.done
	s.mu.Lock()
	defer s.mu.Unlock()
	s.stopProfile()
}

func (s *Service) stopProfile() {
	if p := s.current; p != nil {
		p.mu.Lock()
		p.cancel()
		p.mu.Unlock()
		p.workers.Wait()
		s.current = nil
	}
}

// AccountChanged stops local jobs under the previous login before a new account
// can obtain a handle to the inbox.
func (s *Service) AccountChanged() {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.current != nil && !sameSession(s.current.session, s.account()) {
		s.stopProfile()
	}
}

func (s *Service) profile(enable bool) (*profile, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	session := s.account()
	if s.current != nil && sameSession(s.current.session, session) {
		return s.current, nil
	}
	s.stopProfile()
	if s.ctx.Err() != nil {
		return nil, s.ctx.Err()
	}
	if session.Token == "" || !validID(session.AccountID) || !validID(session.DeviceID) {
		return nil, errNotSignedIn
	}
	relay := sha256.Sum256([]byte(session.Server))
	dir := filepath.Join(s.dir, hex.EncodeToString(relay[:]), session.AccountID, session.DeviceID)
	path := filepath.Join(dir, "identity.json")
	var id identity
	if err := readJSON(path, &id); err != nil {
		if !errors.Is(err, os.ErrNotExist) || !enable {
			return nil, err
		}
		var keyErr error
		id, keyErr = newIdentity()
		if keyErr != nil {
			return nil, keyErr
		}
		if err := saveJSON(path, id); err != nil {
			return nil, err
		}
	}
	public, err := id.public()
	if err != nil {
		return nil, err
	}
	if id.Pins == nil {
		id.Pins = make(map[string]publicKeys)
	}
	ctx, cancel := context.WithCancel(s.ctx)
	s.current = &profile{ctx: ctx, cancel: cancel, session: session, dir: dir,
		identity: id, public: public, outgoing: make(map[string]bool), incoming: make(map[string]bool)}
	return s.current, nil
}

func sameSession(a, b relayaccount.Session) bool {
	return a.Token == b.Token && a.Server == b.Server && a.AccountID == b.AccountID && a.DeviceID == b.DeviceID
}

func (s *Service) run() {
	defer close(s.done)
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for {
		if p, err := s.profile(false); err == nil {
			p.recover()
		}
		select {
		case <-s.ctx.Done():
			return
		case <-ticker.C:
		}
	}
}

func (p *profile) relayState(ctx context.Context) (relayState, error) {
	var state relayState
	if err := relayJSON(ctx, p.session, http.MethodGet, "state", "", nil, &state); err != nil {
		return state, err
	}
	if p.session.AccountID != state.AccountID || p.session.DeviceID != state.DeviceID || state.RetentionDays < 1 {
		return state, errors.New("The relay returned a different file transfer account.")
	}
	return state, nil
}

func (p *profile) register(ctx context.Context) (relayState, error) {
	state, err := p.relayState(ctx)
	if err != nil {
		return state, err
	}
	for _, dev := range state.Devices {
		if dev.ID == p.session.DeviceID {
			if dev.publicKeys != p.public {
				return relayState{}, errors.New("The relay has different keys for this device.")
			}
			return state, nil
		}
	}
	if err := relayJSON(ctx, p.session, http.MethodPut, "device", "", p.public, nil); err != nil {
		return state, err
	}
	return p.relayState(ctx)
}

type deviceView struct {
	ID      string `json:"deviceId"`
	Name    string `json:"name"`
	Trusted bool   `json:"trusted"`
}

type stateView struct {
	AccountID     string       `json:"accountId"`
	DeviceID      string       `json:"deviceId"`
	RetentionDays int64        `json:"retentionDays"`
	Code          string       `json:"code"`
	Devices       []deviceView `json:"devices"`
}

func (p *profile) view(state relayState) stateView {
	view := stateView{AccountID: state.AccountID, DeviceID: state.DeviceID, RetentionDays: state.RetentionDays,
		Code: p.public.fingerprint(), Devices: make([]deviceView, 0, len(state.Devices))}
	p.mu.Lock()
	defer p.mu.Unlock()
	for _, dev := range state.Devices {
		if !validID(dev.ID) || dev.publicKeys.fingerprint() == "" {
			continue
		}
		view.Devices = append(view.Devices, deviceView{dev.ID, dev.Name, dev.ID == view.DeviceID || p.identity.Pins[dev.ID] == dev.publicKeys})
	}
	return view
}

func (p *profile) trust(ctx context.Context, deviceID, code string) (stateView, error) {
	state, err := p.relayState(ctx)
	if err != nil {
		return stateView{}, err
	}
	for _, dev := range state.Devices {
		if dev.ID == deviceID && validID(dev.ID) && dev.ID != p.session.DeviceID {
			if err := p.pin(dev, code); err != nil {
				return stateView{}, err
			}
			return p.view(state), nil
		}
	}
	return stateView{}, errors.New("The other device must open File Transfer to register its code.")
}

func (p *profile) pin(dev device, code string) error {
	fingerprint := dev.publicKeys.fingerprint()
	code = strings.Join(strings.Fields(strings.ToLower(code)), "")
	if fingerprint == "" || subtle.ConstantTimeCompare([]byte(fingerprint), []byte(code)) != 1 {
		return errors.New("The transfer code does not match this device.")
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	old, exists := p.identity.Pins[dev.ID]
	if exists && old != dev.publicKeys {
		return errors.New("The device key changed. Remove that device from your account and sign it in again.")
	}
	p.identity.Pins[dev.ID] = dev.publicKeys
	if err := saveJSON(filepath.Join(p.dir, "identity.json"), p.identity); err != nil {
		if !exists {
			delete(p.identity.Pins, dev.ID)
		}
		return err
	}
	return nil
}

func validID(value string) bool {
	id, err := uuid.Parse(value)
	return err == nil && id != uuid.Nil && id.String() == value
}

func readJSON(path string, dst any) error {
	f, err := os.Open(path)
	if err != nil {
		return err
	}
	defer f.Close()
	return json.NewDecoder(f).Decode(dst)
}

func saveJSON(path string, src any) error {
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	f, err := os.CreateTemp(dir, ".writing-")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	writeErr := json.NewEncoder(f).Encode(src)
	if err := errors.Join(writeErr, f.Sync(), f.Close()); err != nil {
		return err
	}
	if err := os.Rename(f.Name(), path); err != nil {
		return err
	}
	return syncDir(dir)
}

func syncDir(dir string) error {
	f, err := os.Open(dir)
	if err != nil {
		return err
	}
	defer f.Close()
	return f.Sync()
}
