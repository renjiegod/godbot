package cli

import (
	"context"
	"errors"
	"os"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/turns"
)

// Ask runs a text-only auxiliary request on the session's local CLI route. Its
// temporary directory, read-only preset and lack of a team server keep it
// separate from the user's turn and native session.
func (x *Executor) Ask(ctx context.Context, sessionID, system, prompt string) (string, error) {
	return x.ask(ctx, sessionID, system, prompt, "", false)
}

// Review isolates note classification from chat state and rejects a changed
// binding, a sandbox route, or any attempt to use a tool.
func (x *Executor) Review(ctx context.Context, sessionID, ref, system, prompt string) (string, error) {
	return x.ask(ctx, sessionID, system, prompt, ref, false)
}

// PhoneDecision runs one isolated text inference. It never joins the regular
// native thread or its MCP server. Only the host can execute a proposed action.
func (x *Executor) PhoneDecision(ctx context.Context, sessionID, system, prompt string) (string, error) {
	if ctx.Err() != nil {
		return "", context.Cause(ctx)
	}
	if x.cfg.Bind == nil || sessionID == "" || system == "" || prompt == "" {
		return "", errPhoneDecision
	}
	answer, err := x.ask(ctx, sessionID, system, prompt, "", true)
	if err != nil {
		if ctx.Err() != nil {
			return "", context.Cause(ctx)
		}
		// Native errors can echo input or the user's CLI configuration.
		return "", errPhoneDecision
	}
	return answer, nil
}

var errPhoneDecision = errors.New("an isolated phone decision requires a compatible local Codex or Claude Code session")

func (x *Executor) ask(ctx context.Context, sessionID, system, prompt, reviewRef string, phone bool) (string, error) {
	binding, ok := x.cfg.Bind(ctx, sessionID)
	if !ok {
		return "", coded(CodeMissing, "this conversation does not run on a local agent")
	}
	def, ok := Lookup(binding.Route, x.cfg.Runner.Custom)
	if !ok {
		return "", coded(CodeMissing, "the local agent route is unavailable")
	}
	if reviewRef != "" && (binding.Refuse != nil || binding.Sandbox != nil || binding.Route+"/"+binding.Model != reviewRef || (def.Kind != KindClaude && def.Kind != KindCodex)) {
		return "", errors.New("no isolated memory reviewer available")
	}
	if phone && (binding.Refuse != nil || binding.Sandbox != nil || binding.Record.SandboxBinding != nil ||
		binding.StrictACP || def.Custom || (def.Kind != KindClaude && def.Kind != KindCodex)) {
		return "", errPhoneDecision
	}
	cwd, err := os.MkdirTemp("", "godbot-aux-")
	if err != nil {
		return "", err
	}
	defer os.RemoveAll(cwd)
	launch := Launch{}
	if x.cfg.Runner.LaunchFor != nil {
		launch = x.cfg.Runner.LaunchFor(binding.Route, binding.Account)
	}
	if launch.Account == nil {
		launch.Account = binding.Account
	}
	if phone {
		if launch.guest != nil || len(launch.grants) != 0 || (launch.Account != nil && (binding.Account == nil || *binding.Account != *launch.Account)) {
			return "", errPhoneDecision
		}
		launch.phoneCwd = cwd
	}
	if def.Kind == KindACP && system != "" {
		prompt = system + "\n\n" + prompt
		system = ""
	}
	opts := OpenOptions{Review: reviewRef != "", DisableNativeMemory: true, Cwd: cwd, Preset: ReadOnly, Model: binding.Model, Instructions: system, Ephemeral: true}
	events := newQueue[Event]()
	side, err := Open(ctx, def, launch, opts, events.push)
	if err != nil {
		return "", err
	}
	defer func() {
		closing, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = side.Close(closing)
	}()
	if phone {
		if claude, ok := side.native.(*claudeSession); ok {
			if err := claude.verifyPhone(ctx); err != nil {
				return "", err
			}
		}
		if ctx.Err() != nil {
			return "", context.Cause(ctx)
		}
	}
	turn := x.cfg.NewID()
	if err := side.Start(ctx, turn, []Input{TextInput(prompt)}, ""); err != nil {
		return "", err
	}
	var answer strings.Builder
	const maxAnswerBytes = 64 * 1024
	for {
		event, ok := events.next(ctx)
		if !ok {
			return "", context.Cause(ctx)
		}
		if phone && (event.Type == EventTool || event.Type == EventRequest || event.Type == EventAsyncQuestion || event.Type == EventBackground || event.Type == EventTasks) {
			return "", errPhoneDecision
		}
		if reviewRef != "" && (event.Type == EventTool || event.Type == EventRequest) {
			return "", errors.New("discarded memory review with tool use")
		}
		switch event.Type {
		case EventText:
			if answer.Len()+len(event.Text) > maxAnswerBytes {
				return "", errors.New("the local agent's auxiliary answer exceeded the size limit")
			}
			answer.WriteString(event.Text)
		case EventRequest:
			if event.Request != nil {
				_ = side.Respond(ctx, event.Request.ID, Answer{Cancel: true})
			}
		case EventDone:
			if event.End != nil && event.End.Kind == turns.EndCompleted {
				return answer.String(), nil
			}
			if event.End != nil && event.End.Error != nil {
				return "", event.End.Error
			}
			return "", errors.New("the local agent did not complete the auxiliary request")
		case EventDisconnected:
			return "", errors.New("the local agent disconnected during the auxiliary request")
		}
	}
}
