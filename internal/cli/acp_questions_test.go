package cli

import "testing"

func TestACPQuestionRouting(t *testing.T) {
	for _, route := range []string{antigravityRoute, acpRoute} {
		t.Run(route, func(t *testing.T) {
			s, r := open(t, route, fakeLaunch(t, "fake-acp.mjs", "--agy-modes"), OpenOptions{})
			start(t, s, "question", "ask-agy-question")
			request := r.wait(t, "the native ACP request", is(EventRequest, "question")).Request
			if route == antigravityRoute {
				mustEqual(t, "capability", s.Capabilities().Question, true)
				mustEqual(t, "request kind", request.Kind, RequestQuestion)
				for _, invalid := range [][]string{{"missing"}, {request.Options[0].ID, request.Options[1].ID}} {
					if err := s.Respond(t.Context(), request.ID, Answer{Answers: map[string][]string{"answer": invalid}}); err == nil {
						t.Fatalf("invalid native question answer %v was accepted", invalid)
					}
				}
				must(t, s.Respond(t.Context(), request.ID, Answer{Answers: map[string][]string{"answer": {request.Options[1].ID}}}))
			} else {
				mustEqual(t, "capability", s.Capabilities().Question, false)
				mustEqual(t, "request kind", request.Kind, RequestPermission)
				must(t, s.Respond(t.Context(), request.ID, Answer{Decision: request.Options[1].ID}))
			}
			r.wait(t, "the ACP response", is(EventDone, "question"))
			mustEqual(t, "choice reached the right native request", turnText(r, "question"), `selected " choice: opaque "`)
			if route == antigravityRoute {
				start(t, s, "persistent", "ask-agy-question with persistence")
				r.wait(t, "the unsafe question was dismissed", is(EventDone, "persistent"))
				mustEqual(t, "no card for permanent approval", len(r.all(is(EventRequest, "persistent"))), 0)
				mustEqual(t, "wire cancellation", turnText(r, "persistent"), "question dismissed")
			}
		})
	}
}
