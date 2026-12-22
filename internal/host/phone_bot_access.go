package host

import (
	"context"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/team"
)

const phoneAccessSetting = "phone-workbench-access-v1"

// Workspace → enrollment → explicit owner decision. An absent decision
// inherits only a verified same-account phone, never a workbench invitation.
type phoneAccessRules map[string]map[string]bool

type phoneAccessTarget struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Peer        string `json:"peer,omitempty"`
	Account     bool   `json:"account,omitempty"`
	Allowed     bool   `json:"allowed"`
	Unavailable bool   `json:"unavailable,omitempty"`
}

type phoneAccountDirectory struct {
	mu      sync.Mutex
	realm   string
	login   string
	expires time.Time
	homes   map[string]bool
}

// The sidebar and chat poll independently. Reuse the signed directory for
// those reads, but recheck on discovery and never cache a local access rule.
func (d *phoneAccountDirectory) lookup(ctx context.Context, s relayaccount.Session, refresh bool) (map[string]bool, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	if !refresh && s.Realm() == d.realm && s.DeviceID == d.login && time.Now().Before(d.expires) {
		return d.homes, nil
	}
	homes, err := link.AccountMobileHomes(ctx, s)
	if err != nil {
		d.expires = time.Time{}
		return nil, err
	}
	d.homes, d.realm, d.login, d.expires = homes, s.Realm(), s.DeviceID, time.Now().Add(30*time.Second)
	return homes, nil
}

func (d *phoneAccountDirectory) invalidate() {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.expires = time.Time{}
}

func phoneAccessDenied() team.Reply {
	return team.Failure("bot/forbidden", "Phone Bot access is not granted on this computer.")
}

func phoneAccessUnavailable() team.Reply {
	return team.Failure("bot/unavailable", "Could not verify phone workbench access.")
}

func phoneInvitationID(p link.WorkbenchInvitation) string {
	return digestHex(mustJSON([]any{"workbench", p.ID, p.PairedAt}))
}

func (r *Runtime) phoneAccessRules(ctx context.Context) (phoneAccessRules, error) {
	var rules phoneAccessRules
	err := r.home.Read(ctx, func(tx *store.ReadTx) error { return readSetting(tx, phoneAccessSetting, &rules) })
	return rules, err
}

func (r *Runtime) phoneAccount() relayaccount.Session {
	if r.relayAccount != nil {
		return r.relayAccount.Session()
	}
	return relayaccount.Session{}
}

// phoneBotAccess is only reachable from the execution computer's signed-in
// local browser. A target is selected from live enrollments, never by name.
func (r *Runtime) phoneBotAccess(ctx context.Context, key string, body object) team.Reply {
	if bots, err := readPhoneBots(ctx, filepath.Join(r.home.Dir, mobileHomes, key)); err != nil || len(bots) == 0 {
		return phoneAccessDenied()
	}
	targets := []phoneAccessTarget{}
	if s := r.phoneAccount(); s.Token != "" {
		homes, err := r.mobile.directory.lookup(ctx, s, true)
		targets = append(targets, phoneAccessTarget{ID: s.Realm(), Account: true, Name: s.Username,
			Allowed: homes[key], Unavailable: err != nil})
	}
	for _, peer := range r.cfg.AccountPhone.WorkbenchInvitations() {
		targets = append(targets, phoneAccessTarget{ID: phoneInvitationID(peer), Name: peer.Name, Peer: peer.ID})
	}
	if body["target"] != nil || body["allow"] != nil {
		id := str(body["target"])
		var selected phoneAccessTarget
		for _, target := range targets {
			if id == target.ID {
				selected = target
				break
			}
		}
		enabled, ok := body["allow"].(bool)
		if selected.ID == "" || !ok {
			return reply(nil, invalid("Choose a current workbench and its access level."))
		}
		if enabled && selected.Unavailable {
			return phoneAccessUnavailable()
		}
		err := r.home.Write(ctx, func(tx *store.WriteTx) error {
			rules := phoneAccessRules{}
			if err := readSetting(tx, phoneAccessSetting, &rules); err != nil {
				return err
			}
			if rules == nil {
				rules = phoneAccessRules{}
			}
			if rules[key] == nil {
				rules[key] = map[string]bool{}
			}
			// Re-enabling an account's own phone must not leave a grant
			// that outlives the verified device. Invitations default to off.
			if enabled && selected.Allowed || !enabled && !selected.Account {
				delete(rules[key], id)
			} else {
				rules[key][id] = enabled
			}
			return tx.PutSettings(phoneAccessSetting, mustJSON(rules))
		})
		if err != nil {
			return phoneAccessUnavailable()
		}
	}
	rules, err := r.phoneAccessRules(ctx)
	if err != nil {
		return phoneAccessUnavailable()
	}
	for i, target := range targets {
		if allowed, ok := rules[key][target.ID]; ok {
			targets[i].Allowed = allowed
			targets[i].Unavailable = false
		}
	}
	return team.Success(object{"workspace": key, "targets": targets})
}

// Only the workbench link calls this handler, with its authenticated peer.
// A request must pass the access check again even with a known deep link.
func (r *Runtime) remotePhoneBots(ctx context.Context, peer link.Request, req team.Request) team.Reply {
	if !link.WorkbenchPhoneEndpoint(req.Endpoint) || r.cfg.AccountPhone == nil || team.PhoneDevice(ctx) != "" ||
		team.WorkbenchSession(ctx) || peer.TunnelID == "" || peer.DeviceID == "" {
		return phoneAccessDenied()
	}
	var body object
	if len(req.Payload) > 0 && decode(req.Payload, &body) != nil {
		return reply(nil, invalid("Invalid phone Bot parameters."))
	}
	return r.withPhoneAccess(ctx, peer, req.Endpoint == "phone-bots", func(allowed map[string]bool) team.Reply {
		return r.phoneBotAction(ctx, req.Endpoint, body, allowed)
	})
}

// Share the existing admission check with read-only session diagnosis.
// Never inspect the presence of a phone home before applying these rules.
func (r *Runtime) withPhoneAccess(ctx context.Context, peer link.Request, refresh bool, read func(map[string]bool) team.Reply) team.Reply {
	var target string
	allowed := map[string]bool{}
	switch peer.AccountKind {
	case "":
		for _, invitation := range r.cfg.AccountPhone.WorkbenchInvitations() {
			if invitation.ID == peer.DeviceID {
				target = phoneInvitationID(invitation)
				break
			}
		}
	case relayaccount.WorkbenchClient:
		s := r.phoneAccount()
		if s.Token == "" || peer.AccountDeviceID == "" || peer.AccountRealm != s.Realm() {
			return phoneAccessDenied()
		}
		homes, err := r.mobile.directory.lookup(ctx, s, refresh)
		if err != nil {
			return phoneAccessUnavailable()
		}
		if r.phoneAccount().DeviceID != s.DeviceID {
			return phoneAccessDenied()
		}
		target = peer.AccountRealm
		for key := range homes {
			allowed[key] = true
		}
	}
	if target == "" || ctx.Err() != nil {
		return phoneAccessDenied()
	}
	r.updateDrain.RLock()
	defer r.updateDrain.RUnlock()
	if r.updateDraining {
		return team.Failure("bot/refused", "Godbot is restarting after an update.")
	}
	rules, err := r.phoneAccessRules(ctx)
	if err != nil {
		return phoneAccessUnavailable()
	}
	for key, grants := range rules {
		if permit, ok := grants[target]; ok {
			if permit {
				allowed[key] = true
			} else {
				delete(allowed, key)
			}
		}
	}
	if len(allowed) == 0 && peer.AccountKind == "" {
		return phoneAccessDenied()
	}
	return read(allowed)
}

// A remote editor needs the execution machine's mobile-safe choices, not
// the controller's catalog or the desktop's command lines and account paths.
func (r *Runtime) phoneEditorCatalog(ctx context.Context, endpoint string, body object) team.Reply {
	key := str(body["workspace"])
	if bots, err := readPhoneBots(ctx, filepath.Join(r.home.Dir, mobileHomes, key)); err != nil || len(bots) == 0 {
		return phoneAccessDenied()
	}
	if endpoint == "local-agents" {
		r.local.scan()
		r.local.probe(ctx)
		return team.Success(r.local.mobileCatalog())
	}
	route := str(body["route"])
	if strings.Contains(route, "/") {
		return phoneAccessDenied()
	}
	if err := r.local.mobileModel(ctx, route+"/default", false, ""); err != nil {
		return reply(nil, err)
	}
	models, err := r.local.endpoint(ctx, endpoint, object{"route": route})
	return reply(models, err)
}
