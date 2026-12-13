// Package transfers serves an owner-only local inbox and outbox. Cleartext and
// cryptographic identities stay in the owner's local profile.
package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"maps"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"sync"
	"sync/atomic"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/relayaccount"
)

var (
	errNotSignedIn       = errors.New("Sign in to your Godbot account to use File Transfer.")
	errDeviceUnavailable = errors.New("This device is unavailable for file transfer.")
	errCorrupt           = errors.New("Transfer integrity verification failed.")
)

type Service struct {
	ctx     context.Context
	cancel  context.CancelFunc
	done    chan struct{}
	wake    chan struct{}
	dir     string
	account func() relayaccount.Session
	mux     *http.ServeMux
	mu      sync.Mutex
	current *profile
}

type profile struct {
	ctx            context.Context
	cancel         context.CancelFunc
	session        relayaccount.Session
	dir            string
	public         publicKeys
	registered     atomic.Bool
	mu             sync.Mutex
	identity       identity
	outgoing       map[string]bool
	incoming       map[string]bool
	imageDownloads chan struct{}
	workers        sync.WaitGroup
}

func New(ctx context.Context, home string, account func() relayaccount.Session) *Service {
	ctx, cancel := context.WithCancel(ctx)
	s := &Service{ctx: ctx, cancel: cancel, done: make(chan struct{}), wake: make(chan struct{}, 1), dir: filepath.Join(home, "transfers"), account: account}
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
	select {
	case s.wake <- struct{}{}:
	default:
	}
}

func (s *Service) profile() (*profile, error) {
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
		if !errors.Is(err, os.ErrNotExist) {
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
		identity: id, public: public, outgoing: make(map[string]bool), incoming: make(map[string]bool),
		imageDownloads: make(chan struct{}, 3)}
	return s.current, nil
}

func sameSession(a, b relayaccount.Session) bool {
	return a.Token == b.Token && a.Server == b.Server && a.AccountID == b.AccountID && a.DeviceID == b.DeviceID && a.AccountKey == b.AccountKey
}

func (s *Service) run() {
	defer close(s.done)
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for {
		if p, err := s.profile(); err == nil {
			if !p.registered.Load() {
				ctx, cancel := context.WithTimeout(p.ctx, 10*time.Second)
				_ = p.register(ctx)
				cancel()
			}
			p.recover()
		}
		select {
		case <-s.ctx.Done():
			return
		case <-ticker.C:
		case <-s.wake:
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

func (p *profile) register(ctx context.Context) error {
	if err := relayJSON(ctx, p.session, http.MethodPut, "device", "", p.public, nil); err != nil {
		return err
	}
	p.registered.Store(true)
	return nil
}

func (p *profile) directory(ctx context.Context) (relayState, error) {
	isLocal := func(dev device) bool { return dev.ID == p.session.DeviceID }
	state, err := p.relayState(ctx)
	if err != nil {
		return state, err
	}
	local := slices.IndexFunc(state.Devices, isLocal)
	if local == -1 {
		if err := p.register(ctx); err != nil {
			return relayState{}, err
		}
		state, err = p.relayState(ctx)
		if err != nil {
			return relayState{}, err
		}
		local = slices.IndexFunc(state.Devices, isLocal)
	}
	if local == -1 {
		return relayState{}, errDeviceUnavailable
	}
	if state.Devices[local].publicKeys != p.public {
		return relayState{}, errors.New("The relay has different keys for this device.")
	}
	p.registered.Store(true)
	return state, p.rememberDevices(state.Devices)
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
	Devices       []deviceView `json:"devices"`
}

func (p *profile) view(state relayState) stateView {
	view := stateView{AccountID: state.AccountID, DeviceID: state.DeviceID, RetentionDays: state.RetentionDays,
		Devices: make([]deviceView, 0, len(state.Devices))}
	p.mu.Lock()
	defer p.mu.Unlock()
	for _, dev := range state.Devices {
		if !validID(dev.ID) || !dev.publicKeys.valid() {
			continue
		}
		view.Devices = append(view.Devices, deviceView{dev.ID, dev.Name, dev.ID == view.DeviceID || p.identity.Pins[dev.ID] == dev.publicKeys})
	}
	return view
}

// The authenticated account directory supplies the first key for each device.
// Keep earlier pins so that a changed key cannot silently replace one and old
// messages still verify when their sender leaves the account.
func (p *profile) rememberDevices(devices []device) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if err := p.ctx.Err(); err != nil {
		return err
	}
	next := p.identity
	changed := false
	for _, dev := range devices {
		if _, seen := next.Pins[dev.ID]; seen || dev.ID == p.session.DeviceID || !validID(dev.ID) || !dev.publicKeys.valid() {
			continue
		}
		if !changed {
			next.Pins = maps.Clone(next.Pins)
			changed = true
		}
		next.Pins[dev.ID] = dev.publicKeys
	}
	if changed {
		if err := saveJSON(filepath.Join(p.dir, "identity.json"), next); err != nil {
			return err
		}
		p.identity = next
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
