package team

import (
	"slices"
	"testing"
)

func TestPairedPhoneCapabilities(t *testing.T) {
	home, root := storeFixture(t)
	repo := NewRepository(home, root)
	writable := NewService(repo, Config{Writer: nativeWriter{}})
	readOnly := NewService(repo, Config{})
	for _, tc := range []struct {
		name    string
		service *Service
		caller  Caller
		device  string
		want    bool
	}{
		{"paired", writable, PhoneOwner, "phone", true},
		{"unbound", writable, PhoneOwner, "", false},
		{"peer", writable, RemotePeer, "peer", false},
		{"read only", readOnly, PhoneOwner, "phone", false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			ctx := WithPhoneDevice(t.Context(), tc.device)
			hello := obj(value(t, tc.service.Call(ctx, tc.caller, Request{Endpoint: "hello"})))
			for _, name := range []string{"host-maintenance-v1", "local-agent-quota-refresh-v1"} {
				if slices.Contains(stringsOf(hello["capabilities"]), name) != tc.want {
					t.Fatalf("hello capabilities: %v", hello["capabilities"])
				}
			}
		})
	}
}
