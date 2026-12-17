package cli

import (
	"context"
	"encoding/json"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/session"
)

func TestNativeQuestionsThroughTurnEngine(t *testing.T) {
	for _, tc := range []struct{ route, fixture, text, want string }{
		{codexRoute, "fake-codex.mjs", "answer-question", `"choice":{"answers":["Pear"]}`},
		{claudeRoute, "fake-claude.mjs", "native-claude-question", `"Which fruit?":"Pear, Apple"`},
	} {
		t.Run(tc.route, func(t *testing.T) {
			h := newEngineHarness(t, tc.route, fakeLaunch(t, tc.fixture))
			requests := make(chan Request, 2)
			h.x.cfg.NativeQuestion = func(_ context.Context, _ string, r Request) Answer {
				requests <- r
				q := r.Questions[0]
				values := []string{"Pear"}
				if q.MultiSelect {
					values = append(values, "Apple")
				}
				return Answer{Answers: map[string][]string{q.ID: values}}
			}
			h.prompt(tc.text)
			events := h.waitFor("answered", func(e []session.Event) bool { return len(endsOf(e)) >= 1 })
			mustEqual(t, "cards", len(requests), 1)
			if got := strings.Join(assistantTexts(events, 1), ""); !strings.Contains(got, tc.want) {
				t.Fatalf("answer on wire = %s", got)
			}
		})
	}
}

func TestCodexScopedPermissions(t *testing.T) {
	s, r := open(t, codexRoute, fakeLaunch(t, "fake-codex.mjs"), OpenOptions{})
	for _, v := range []string{"allow", "deny"} {
		start(t, s, v, "native-new-grant")
		req := r.wait(t, "explicit approval", is(EventRequest, v)).Request
		if _, auto := presetAnswer(DangerFullAccess, *req); auto {
			t.Fatal("auto granted explicit request")
		}
		if _, auto := presetAnswer(ReadOnly, *req); !auto {
			t.Fatal("did not deny read-only request")
		}
		must(t, s.Respond(t.Context(), req.ID, Answer{Decision: v}))
		r.wait(t, "done", is(EventDone, v))
		got := turnText(r, v)
		if strings.Contains(got, "unsupported") || !strings.Contains(got, `"scope":"turn"`) || strings.Contains(got, "network") != (v == "allow") {
			t.Fatalf("unexpected response %s", got)
		}
	}
}

func TestElicitationFormChoiceValuesAndCancellation(t *testing.T) {
	f := decode[formPrompt](json.RawMessage(`{"mode":"form","requestedSchema":{"type":"object","required":["q1"],"properties":{"q1":{"type":"string","oneOf":[{"const":"1","title":"Pick"}]},"q1_other":{"type":"string"}}}}`))
	for _, c := range []struct{ value, want string }{{"pick-choice", `"q1":"1"`}, {"option-0", `"q1_other":"option-0"`}, {"something else", `"q1_other":"something else"`}, {"", `"action":"cancel"`}} {
		var got string
		handleForm(func(e rawEvent) {
			q := e.request.Questions[0]
			if !q.AllowCustom || len(e.request.Questions) != 1 {
				t.Fatal("missing folded Other field")
			}
			if c.value == "" {
				must(t, e.request.reply(nil))
				return
			}
			value := c.value
			if value == "pick-choice" {
				value = q.Choices[0].ID
			}
			must(t, e.request.reply(&Answer{Answers: map[string][]string{q.ID: {value}}}))
		}, "", f, func(v any) { got = jsonOf(v) })
		if !strings.Contains(got, c.want) {
			t.Fatalf("got %q, want %q", got, c.want)
		}
	}
	for _, bad := range []string{`{"mode":"url","url":"javascript:bad"}`, `{"mode":"form","requestedSchema":{"type":"object","properties":{"api_key":{"type":"string"}}}}`} {
		var got string
		handleForm(func(rawEvent) { t.Fatal("unsafe card") }, "", decode[formPrompt](json.RawMessage(bad)), func(v any) { got = jsonOf(v) })
		if !strings.Contains(got, "cancel") {
			t.Fatal("request not settled")
		}
	}
}
