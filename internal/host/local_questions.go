package host

import (
	"context"
	"fmt"
	"maps"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/turns"
)

// The card lives in the existing team question view. Only the live process
// waiter knows its ACP choice IDs.
type nativeQuestionWaiter struct {
	id      string
	choices map[string]string
	reply   chan string
}

func (r *Runtime) askNativeQuestion(ctx context.Context, sessionID string, request cli.Request) string {
	waiter := &nativeQuestionWaiter{id: request.ID, choices: make(map[string]string, len(request.Options)), reply: make(chan string, 1)}
	options := make([]object, 0, len(request.Options))
	for _, option := range request.Options {
		label := option.Name
		for suffix := 2; waiter.choices[label] != ""; suffix++ {
			label = fmt.Sprintf("%s (%d)", option.Name, suffix)
		}
		waiter.choices[label] = option.ID
		options = append(options, object{"label": label})
	}
	card := object{"id": waiter.id, "question": request.Questions[0].Question, "options": options, "askedAt": r.now(),
		"multiSelect": false, "nativeACP": true}
	r.mu.Lock()
	if ctx.Err() != nil || r.closed || r.st.idx.owners[sessionID].Kind != turns.PrivateChat ||
		obj(r.st.fields["questions"])[sessionID] != nil || r.nativeQuestions[sessionID] != nil {
		r.mu.Unlock()
		return ""
	}
	questions := maps.Clone(obj(r.st.fields["questions"]))
	if questions == nil {
		questions = object{}
	}
	questions[sessionID] = card
	if err := r.replaceTeamFieldLocked(ctx, "questions", questions); err != nil {
		r.mu.Unlock()
		r.warn("godbot: could not open a native question for %s: %s", sessionID, err)
		return ""
	}
	if r.nativeQuestions == nil {
		r.nativeQuestions = map[string]*nativeQuestionWaiter{}
	}
	r.nativeQuestions[sessionID] = waiter
	owner := r.st.idx.owners[sessionID]
	r.mu.Unlock()
	defer r.closeNativeQuestion(sessionID, waiter)
	r.botNotice(owner.BotID, object{"kind": "question", "sessionId": sessionID, "text": card["question"]})
	select {
	case <-ctx.Done():
		return ""
	case choice := <-waiter.reply:
		return choice
	}
}

func (r *Runtime) closeNativeQuestion(sessionID string, waiter *nativeQuestionWaiter) {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.nativeQuestions[sessionID] != waiter {
		return
	}
	delete(r.nativeQuestions, sessionID)
	questions := maps.Clone(obj(r.st.fields["questions"]))
	if str(obj(questions[sessionID])["id"]) != waiter.id {
		return
	}
	delete(questions, sessionID)
	if err := r.replaceTeamFieldLocked(ctx, "questions", questions); err != nil {
		r.warn("godbot: could not clear a native question for %s: %s", sessionID, err)
	}
}

func (r *Runtime) recoverNativeQuestions(ctx context.Context) error {
	return r.change(ctx, func(st *teamState) error {
		questions := obj(st.fields["questions"])
		for sessionID, question := range questions {
			if yes(obj(question)["nativeACP"]) {
				delete(questions, sessionID)
				st.touch("questions")
			}
		}
		return nil
	})
}
