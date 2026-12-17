package host

import (
	"context"
	"fmt"
	"maps"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/cli"
	"github.com/renjiegod/godbot/internal/turns"
)

// Only the live process holds the translation from displayed choices to
// native IDs. The card ID changes on every step, including reissued questions.
type nativeQuestionWaiter struct {
	id            string
	choices       map[string]string
	multi, custom bool
	reply         chan []string
}

func (r *Runtime) askNativeQuestion(ctx context.Context, sessionID string, request cli.Request) cli.Answer {
	answers := map[string][]string{}
	if len(request.Questions) == 0 || len(request.Questions) > 12 {
		return cli.Answer{Cancel: true}
	}
	for index, q := range request.Questions {
		if q.ID == "" || q.Question == "" || answers[q.ID] != nil {
			return cli.Answer{Cancel: true}
		}
		if len(request.Options) > 0 && len(request.Questions) == 1 {
			q.Choices = request.Options
		}
		header := q.Header
		if len(request.Questions) > 1 {
			header = strings.TrimSpace(fmt.Sprintf("%d/%d %s", index+1, len(request.Questions), header))
		}
		values := r.waitNativeQuestion(ctx, sessionID, q, header, request.Detail)
		if len(values) == 0 {
			return cli.Answer{Cancel: true}
		}
		answers[q.ID] = values
	}
	return cli.Answer{Answers: answers}
}

func (r *Runtime) waitNativeQuestion(ctx context.Context, sessionID string, q cli.Question, header, detail string) []string {
	if len(q.Choices) == 0 && !q.AllowCustom {
		return nil
	}
	waiter := &nativeQuestionWaiter{id: r.cfg.NewID(), choices: make(map[string]string, len(q.Choices)), reply: make(chan []string, 1), multi: q.MultiSelect, custom: q.AllowCustom}
	options := make([]object, 0, len(q.Choices))
	for _, option := range q.Choices {
		label := option.Name
		if label == "" || option.ID == "" {
			return nil
		}
		for suffix := 2; waiter.choices[label] != ""; suffix++ {
			label = fmt.Sprintf("%s (%d)", option.Name, suffix)
		}
		waiter.choices[label] = option.ID
		options = append(options, object{"label": label, "description": option.Description})
	}
	card := object{"id": waiter.id, "question": q.Question, "header": header, "detail": detail, "signInUrl": q.URL, "options": options, "askedAt": r.now(),
		"multiSelect": q.MultiSelect, "allowCustom": q.AllowCustom, "nativeACP": true}
	r.mu.Lock()
	if ctx.Err() != nil || r.closed || r.st.idx.owners[sessionID].Kind != turns.PrivateChat ||
		obj(r.st.fields["questions"])[sessionID] != nil || r.nativeQuestions[sessionID] != nil {
		r.mu.Unlock()
		return nil
	}
	questions := maps.Clone(obj(r.st.fields["questions"]))
	if questions == nil {
		questions = object{}
	}
	questions[sessionID] = card
	if err := r.replaceTeamFieldLocked(ctx, "questions", questions); err != nil {
		r.mu.Unlock()
		r.warn("godbot: could not open a native question for %s: %s", sessionID, err)
		return nil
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
		return nil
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

// Async Codex items have no outstanding JSON-RPC call. Reuse durable
// follow-up cards so a restart never tries to write to an old process.
func (r *Runtime) postAsyncQuestion(sessionID string, request cli.Request) {
	if len(request.Questions) == 0 {
		return
	}
	q := request.Questions[0]
	options := []object{}
	for _, option := range q.Choices {
		options = append(options, object{"label": option.Name})
	}
	if len(request.Questions) > 1 {
		var lines []string
		for i, item := range request.Questions {
			line := fmt.Sprintf("%d. %s", i+1, item.Question)
			var names []string
			for _, opt := range item.Choices {
				names = append(names, opt.Name)
			}
			if len(names) > 0 {
				line += " (" + strings.Join(names, " / ") + ")"
			}
			lines = append(lines, line)
		}
		q.Question = strings.Join(lines, "\n")
		options = nil
	}
	card := object{"id": r.cfg.NewID(), "question": q.Question, "options": options, "allowCustom": true, "nativeAsync": true, "askedAt": r.now()}
	var botID string
	if err := r.change(r.ctx, func(st *teamState) error {
		owner := st.idx.owners[sessionID]
		if owner.Kind != turns.PrivateChat || obj(st.fields["questions"])[sessionID] != nil {
			return nil
		}
		botID = owner.BotID
		st.objectField("questions")[sessionID] = card
		st.touch("questions")
		return nil
	}); err == nil && botID != "" {
		r.botNotice(botID, object{"kind": "question", "sessionId": sessionID, "text": q.Question})
	}
}
