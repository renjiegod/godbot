package cli

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/session"
	"github.com/renjiegod/godbot/internal/turns"
)

func TestACPExecutionOutcome(t *testing.T) {
	for _, tc := range []struct {
		route, stop string
		want        turns.EndKind
	}{
		{OpenCodeRoute, "max_tokens", turns.EndMaxTokens},
		{OpenCodeRoute, "max_turn_requests", turns.EndError},
		{antigravityRoute, "max_turn_requests", turns.EndError},
		{OpenCodeRoute, "rate_limit", turns.EndError},
		{OpenCodeRoute, "unknown_limit", turns.EndError},
		{OpenCodeRoute, "empty", turns.EndError},
		{antigravityRoute, "empty", turns.EndError},
		{OpenCodeRoute, "end_turn", turns.EndCompleted},
	} {
		t.Run(tc.route+"-"+tc.stop, func(t *testing.T) {
			h := newEngineHarness(t, tc.route, fakeLaunch(t, "fake-acp.mjs", "--agy-modes"))
			h.prompt("acp-stop:" + tc.stop)
			events := h.waitFor("persistent turn outcome", func(e []session.Event) bool { return len(endsOf(e)) > 0 })
			mustEqual(t, "end", endsOf(events)[0].Reason.Kind, tc.want)
			if tc.stop != "empty" && !strings.Contains(strings.Join(assistantTexts(events, 1), ""), "partial response") {
				t.Fatal("truncated text was lost")
			}
		})
	}
}

func TestACPFixedPermissionConfirmation(t *testing.T) {
	for _, tc := range []struct {
		name   string
		preset Preset
		flag   string
		ok     bool
	}{
		{"missing-mode", WorkspaceWrite, "", false}, {"refused-mode", ReadOnly, "--reject-mode", false},
		{"ignored-mode", ReadOnly, "--ignore-mode", false}, {"confirmed-mode", ReadOnly, "", true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			cwd := t.TempDir()
			path := filepath.Join(cwd, "prompts")
			r := newRecorder()
			flags := []string{"--build-plan", tc.flag, "--prompt-log=" + path}
			if tc.name != "missing-mode" {
				flags = append(flags, "--managed-mode")
			}
			s, err := Open(t.Context(), definition(t, OpenCodeRoute), fakeLaunch(t, "fake-acp.mjs", flags...), OpenOptions{Cwd: cwd, Preset: tc.preset}, r.add)
			if s != nil {
				defer s.ForceClose(context.Background())
			}
			if !tc.ok {
				if err == nil {
					t.Fatal("unconfirmed permission mode accepted")
				}
				if _, err = os.Stat(path); !os.IsNotExist(err) {
					t.Fatal("prompt reached ACP")
				}
				return
			}
			must(t, err)
			start(t, s, "a", "show-mode")
			r.wait(t, "confirmed", is(EventDone, "a"))
			if got := turnText(r, "a"); !strings.HasPrefix(got, "mode: godbot-") || !strings.HasSuffix(got, "-read-only; refused: 0") {
				t.Fatal(got)
			}
		})
	}
}
