package cli

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
)

const antigravityRoute = "local-antigravity"

// Antigravity sends native single-choice questions as interaction_ permission
// requests. Keep the wire IDs in the request callback. The displayed choices
// use local IDs so redaction cannot change the value sent back to the agent.
func (s *acpSession) askAntigravityQuestion(call map[string]json.RawMessage, options []Option, respond func(any, error)) {
	kind := decode[string](call["kind"])
	if len(options) == 0 || (kind != "" && kind != "other") || ownToolCall(call) {
		respond(acpCancelledPermission(), nil)
		return
	}
	question := Question{ID: "answer", Question: firstNonEmpty(clipText(decode[string](call["title"]), 8000), "Choose an option.")}
	nativeChoices := make(map[string]string, len(options))
	wireIDs := make(map[string]bool, len(options))
	choices := make([]Option, 0, len(options))
	for i, option := range options {
		if strings.TrimSpace(option.ID) == "" || wireIDs[option.ID] ||
			(option.Kind != "allow_once" && option.Kind != "reject_once") {
			respond(acpCancelledPermission(), nil)
			return
		}
		wireIDs[option.ID] = true
		choice := Option{ID: fmt.Sprint(i), Name: clipText(firstNonEmpty(strings.TrimSpace(option.Name), option.ID), 512)}
		nativeChoices[choice.ID] = option.ID
		choices = append(choices, choice)
	}
	ask(s.push, "", Request{Kind: RequestQuestion, Questions: []Question{question}, Options: choices}, func(answer *Answer) {
		if answer != nil {
			if values := answer.Answers[question.ID]; len(values) == 1 {
				if nativeID, ok := nativeChoices[values[0]]; ok {
					respond(acpSelectedPermission(nativeID), nil)
					return
				}
			}
		}
		respond(acpCancelledPermission(), nil)
	})
}

// ACP questions use both Questions and the local choice IDs in Options.
func isACPQuestion(request *Request) bool {
	return request != nil && request.Kind == RequestQuestion && len(request.Questions) == 1 && len(request.Options) > 0
}

func (x *Executor) bridgeACPQuestion(lt *liveTurn, request Request) {
	lt.mu.Lock()
	if x.cfg.NativeQuestion == nil || lt.stopping || lt.ended || lt.acpEnding || lt.question != nil {
		lt.mu.Unlock()
		_ = x.runner.Answer(context.Background(), lt.sessionID, request.ID, Answer{Cancel: true})
		return
	}
	ctx, cancel := context.WithCancel(context.Background())
	lt.question = cancel
	lt.mu.Unlock()
	go func() {
		defer cancel()
		choice := x.cfg.NativeQuestion(ctx, lt.sessionID, request)
		lt.mu.Lock()
		lt.question = nil
		lt.mu.Unlock()
		if ctx.Err() != nil {
			// Session shutdown withdraws pending requests after sending cancel.
			return
		}
		answer := Answer{Cancel: choice == ""}
		if !answer.Cancel {
			answer.Answers = map[string][]string{request.Questions[0].ID: {choice}}
		}
		_ = x.runner.Answer(context.Background(), lt.sessionID, request.ID, answer)
	}()
}

func acpCancelledPermission() map[string]any {
	return map[string]any{"outcome": map[string]any{"outcome": "cancelled"}}
}

func acpSelectedPermission(id string) map[string]any {
	return map[string]any{"outcome": map[string]any{"outcome": "selected", "optionId": id}}
}
