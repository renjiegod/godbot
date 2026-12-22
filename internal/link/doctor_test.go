package link

import (
	"context"
	"encoding/json"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/doctor"
	"github.com/renjiegod/godbot/internal/relayaccount"
	"github.com/renjiegod/godbot/internal/team"
)

func TestDoctorSharesBindToOnePhoneAndTunnel(t *testing.T) {
	ctx, cancel := context.WithCancel(t.Context())
	defer cancel()
	p := NewPhone(PhoneOptions{})
	p.registry = NewRegistry([]PairedDevice{{DeviceID: "a"}, {DeviceID: "b"}, {DeviceID: "desk", Scope: team.WorkbenchScope}}, nil, nil)
	p.SetDoctor(func(context.Context, Request, int) (doctor.Report, error) { return doctor.Report{}, nil }, nil)
	defer p.SetDoctor(nil, nil)
	a := Request{DeviceID: "a", TunnelID: "at"}
	call := func(peer Request, method string, v any) (any, error) {
		raw, _ := json.Marshal(v)
		return p.handle(ctx, method, raw, peer)
	}
	for _, peer := range []Request{{DeviceID: "desk", TunnelID: "dt"}, {DeviceID: "unknown", TunnelID: "at"}, {DeviceID: "a"}, {DeviceID: "a", TunnelID: "at", AccountKind: relayaccount.TeamClient}} {
		if _, err := call(peer, "doctor.share", struct{}{}); err == nil {
			t.Fatal("unauthorized share", peer)
		}
	}
	if _, err := call(a, WorkbenchDoctor, map[string]int{"limit": 0}); err == nil {
		t.Fatal("phone impersonated workbench")
	}
	if _, err := call(a, "doctor.share", map[string]string{"deviceId": "b"}); err == nil {
		t.Fatal("accepted forged identity")
	}
	if _, err := call(a, "doctor.share", struct{}{}); err != nil {
		t.Fatal(err)
	}
	targets := p.DoctorPhones(a.MobileHomeKey())
	if len(targets) != 1 || len(p.DoctorPhones("another")) != 0 {
		t.Fatal("wrong phone scope")
	}
	target := targets[0].ID
	s := p.diagnosis.shares[target]
	q := &probe{Target: target, ID: "question", Limit: 0, answer: make(chan doctor.Report, 1)}
	s.pending = q
	payload := map[string]any{"target": target, "id": "question", "report": json.RawMessage(`{"v":1,"kind":"android","at":1,"version":"2.0.20","platform":"android","checks":[{"name":"connection","state":"ok","code":"online"},{"name":"androidApi","state":"info","value":36}]}`)}
	for _, peer := range []Request{{DeviceID: "b", TunnelID: "at"}, {DeviceID: "a", TunnelID: "new"}, {DeviceID: "a", TunnelID: "at", AccountKind: relayaccount.TeamClient, AccountRealm: "new", AccountDeviceID: "a"}} {
		for _, method := range []string{"doctor.stop", "doctor.result"} {
			if _, err := call(peer, method, payload); err == nil {
				t.Fatal("cross-tunnel access")
			}
		}
	}
	if _, err := call(a, "doctor.result", payload); err != nil {
		t.Fatal(err)
	}
	if _, err := call(a, "doctor.result", payload); err == nil {
		t.Fatal("accepted replay")
	}
	if _, err := call(a, "doctor.stop", map[string]string{"target": target}); err != nil || len(p.DoctorPhones("")) != 0 {
		t.Fatal("stop did not revoke")
	}
	if _, err := call(a, "doctor.share", struct{}{}); err != nil {
		t.Fatal(err)
	}
	done := p.diagnosis.shares[p.DoctorPhones("")[0].ID].done
	cancel()
	select {
	case <-done:
	case <-time.After(time.Second):
		t.Fatal("disconnect kept the grant")
	}
}
