package link

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"strings"

	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

// MobileHomeKey binds both a paired device and its authenticated account,
// independently of display names, request bodies and rotating tunnel IDs.
func (peer Request) MobileHomeKey() string {
	if peer.DeviceID == "" || peer.TunnelID == "" ||
		(peer.AccountKind != "" && (peer.AccountKind != relayaccount.TeamClient || peer.AccountRealm == "" || peer.AccountDeviceID == "")) {
		return ""
	}
	return peer.mobileHomeKey()
}

func (peer Request) mobileHomeKey() string {
	sum := sha256.Sum256([]byte(peer.BotSenderID() + "\x00" + peer.DeviceID))
	return hex.EncodeToString(sum[:])
}

// AccountMobileHomes maps the account's verified phone links to the exact
// homes they could open. No live tunnel or guessed phone identity is needed.
func AccountMobileHomes(ctx context.Context, session relayaccount.Session) (map[string]bool, error) {
	devices, err := session.Devices(ctx)
	if err != nil {
		return nil, err
	}
	homes := map[string]bool{}
	for _, device := range devices {
		for _, l := range device.Links {
			if l.Kind == relayaccount.TeamClient && l.Role == "client" {
				peer := Request{DeviceID: l.DeviceID, AccountRealm: session.Realm(), AccountDeviceID: device.ID}
				homes[peer.mobileHomeKey()] = true
			}
		}
	}
	return homes, nil
}

type mobileHomeContext struct{}

// WithPhoneIdentity records the verified team phone for this tunnel. The
// device alone does not distinguish a pairing from an account enrollment.
func (peer Request) WithPhoneIdentity(ctx context.Context) context.Context {
	ctx = team.WithPhoneTunnel(team.WithPhoneDevice(ctx, peer.DeviceID), peer.TunnelID)
	return context.WithValue(ctx, mobileHomeContext{}, peer.MobileHomeKey())
}

// PhoneHome identifies the workspace of a verified team phone.
func PhoneHome(ctx context.Context) string {
	key, _ := ctx.Value(mobileHomeContext{}).(string)
	return key
}

const MobileCapability = "mobile-workbench-v1"

// MobileWorkbench resolves a team using the authenticated tunnel, never a
// device ID in the JSON payload. The callback's lifetime covers the whole call.
type MobileWorkbench func(context.Context, Request, func(Team, PhoneControl) (any, error)) (any, error)

func (p *Phone) SetMobileWorkbench(open MobileWorkbench) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.mobileWorkbench = open
}

func (p *Phone) mobileHandler() MobileWorkbench {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.mobileWorkbench
}

// These methods deliberately have distinct names. An old host must reject a
// write instead of ignoring an extra field and creating a desktop Bot.
func (p *Phone) callMobile(ctx context.Context, peer Request, method string, params json.RawMessage) (any, error) {
	open := p.mobileHandler()
	if open == nil || peer.DeviceID == "" || peer.TunnelID == "" ||
		(method != "mobile.bot" && !strings.HasPrefix(method, "mobile.control.")) {
		return nil, &CallError{"METHOD_NOT_FOUND", "Mobile workbench unavailable."}
	}
	ctx = peer.WithPhoneIdentity(ctx)
	return open(ctx, peer, func(host Team, control PhoneControl) (any, error) {
		if method == "mobile.bot" {
			return p.callTeam(ctx, params, host, true)
		}
		return control(ctx, peer, strings.TrimPrefix(method, "mobile."), params)
	})
}

// PublishMobile bypasses the shared desktop feed. A reconnect may have a new
// tunnel ID, but must still have the same verified identity and account realm.
func (p *Phone) PublishMobile(peer Request, event string, value any) error {
	p.mu.Lock()
	to := p.link
	if peer.AccountKind != "" {
		to = nil
		if peer.AccountKind == relayaccount.TeamClient && peer.AccountRealm == p.account.Realm() {
			to = p.accountLink
		}
	}
	p.mu.Unlock()
	if to == nil || peer.DeviceID == "" {
		return nil
	}
	data, err := json.Marshal(value)
	if err == nil {
		to.emit("mobile."+event, data, &peer)
	}
	return err
}
