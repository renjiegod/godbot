package host

import (
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/link"
	"github.com/renjiegod/godbot/internal/team"
)

func TestDoctorOfflinePhoneWorkspaceAndRevocation(t *testing.T) {
	t.Setenv("HOME", t.TempDir())
	home := t.TempDir()
	ctx := t.Context()
	viewer := link.Request{DeviceID: "d-abcdefghijklmnopqrstuv", TunnelID: "t1"}
	start := func() *Runtime {
		settings := mustJSON(object{"devices": []object{{"deviceId": viewer.DeviceID, "pairedAt": 42, "scope": "workbench"}}})
		p := link.NewPhone(link.PhoneOptions{Store: &phoneAccessStore{settings}})
		p.Serve(ctx, nil, nil)
		t.Cleanup(p.Close)
		r := phoneBotHostWithLink(t, home, p)
		r.SetTeam(team.NewService(team.NewRepository(r.home, nil), team.Config{Writer: r}))
		return r
	}
	r := start()
	first := link.Request{DeviceID: "phone-one", TunnelID: "t2"}
	second := link.Request{DeviceID: "phone-two", TunnelID: "t3"}
	sid, other := createPhoneMember(t, r, first), createPhoneMember(t, r, second)
	r.Close()
	r = start()
	check := func(s string, allowed bool) {
		t.Helper()
		page, err := r.remoteSessionDebug(ctx, viewer, team.DebugQuery{Digest: team.DebugDigest(s)})
		if err != nil || (len(page.Matches) == 1) != allowed || page.Partial {
			t.Fatal(err, page)
		}
		if len(r.mobile.teams) != 0 {
			t.Fatal("lookup started an offline workspace")
		}
	}
	grant := func(allow bool) {
		t.Helper()
		key := phoneInvitationID(r.cfg.AccountPhone.WorkbenchInvitations()[0])
		result := r.phoneBotAccess(ctx, first.MobileHomeKey(), object{"target": key, "allow": allow})
		if !result.OK {
			t.Fatal(result.Error)
		}
	}
	check(sid, false)
	grant(true)
	check(sid, true)
	check(other, false)
	q := team.DebugQuery{Digest: team.DebugDigest(sid), Workspace: phoneGroupMachine(first.MobileHomeKey()).ID, Limit: 20}
	page, err := r.remoteSessionDebug(ctx, viewer, q)
	if err != nil || len(page.Matches) != 1 || strings.Contains(string(mustJSON(page)), "private notes") {
		t.Fatal(err, page)
	}
	if got := r.localSessionDebug(ctx, second.MobileHomeKey(), q); len(got.Matches) != 0 {
		t.Fatal("phone saw a different workspace")
	}
	if got := r.localSessionDebug(ctx, "desktop", q); len(got.Matches) != 1 {
		t.Fatal("desktop could not see its own phone history")
	}
	grant(false)
	check(sid, false)
	if page, err = r.remoteSessionDebug(ctx, viewer, q); err == nil || len(page.Matches) > 0 {
		t.Fatal("detail still available with stale handle")
	}
	for _, caller := range []team.Caller{team.PhoneOwner, team.RemotePeer} {
		if reply := r.doctorEndpoint(ctx, caller, object{"action": "access"}); reply.OK {
			t.Fatal("unverified owner could grant access")
		}
	}
}
