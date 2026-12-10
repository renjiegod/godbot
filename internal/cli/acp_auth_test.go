package cli

import (
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strings"
	"testing"
)

func TestACPSignInDoesNotRetrySessionSetup(t *testing.T) {
	for _, tc := range []struct {
		name   string
		resume string
		strict bool
		method string
		code   int
		text   string
	}{
		{"new", "", false, "session/new", -32000, "需要登录"},
		{"load", "saved", false, "session/load", -32000, "需要登录"},
		{"strict-resume", "saved", true, "session/resume", -32000, "需要登录"},
		{"legacy-text", "saved", false, "session/load", -32601, "Login required"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			var calls []string
			var p *peer
			p = newPeer(func(wire []byte) error {
				var req wireMessage
				must(t, json.Unmarshal(wire, &req))
				calls = append(calls, req.Method)
				raw, err := json.Marshal(wireMessage{
					ID: req.ID, Error: &RPCError{Code: tc.code, Message: tc.text},
				})
				must(t, err)
				p.handleLine(raw)
				return nil
			})
			a := newACPProto(&Engine{Def: definition(t, acpRoute)}, "")
			a.caps = acpCaps{load: tc.method != "session/resume", resume: true}
			o := OpenOptions{Cwd: t.TempDir(), StrictACP: tc.strict, ResumeID: tc.resume,
				MCP: &MCP{URL: "http://127.0.0.1/mcp", Token: "test-token", StdioCommand: []string{"test-bridge"}}}
			var err error
			if tc.resume == "" {
				_, err = a.newSession(context.Background(), p, o)
			} else {
				_, err = a.load(context.Background(), p, o)
			}
			if !slices.Equal(calls, []string{tc.method}) {
				t.Fatalf("requests = %v, want one %s", calls, tc.method)
			}
			var rpcErr *RPCError
			if !errors.As(err, &rpcErr) || rpcErr.Code != tc.code {
				t.Fatalf("lost original ACP reply: %v", err)
			}
			if f := Classify(err, "devin auth login"); f == nil || f.Code != CodeSignIn ||
				!strings.Contains(f.Message, tc.text) || !strings.Contains(f.Message, "devin auth login") {
				t.Fatalf("sign-in guidance = %+v, error %v", f, err)
			}
		})
	}
}

func TestACPPromptReportsLocalizedSignInError(t *testing.T) {
	s, r := open(t, acpRoute, fakeLaunch(t, "fake-acp.mjs", "--prompt-auth-required"), OpenOptions{})
	start(t, s, "auth", "hello")
	done := r.wait(t, "sign-in failure", is(EventDone, "auth"))
	if done.Failure == nil || done.Failure.Code != CodeSignIn || !strings.Contains(done.Failure.Message, "需要登录") {
		t.Fatalf("sign-in failure = %+v", done.Failure)
	}
}
