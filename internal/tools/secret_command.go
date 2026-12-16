package tools

import (
	"context"
	"encoding/json"
	"errors"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/secrets"
)

// SecretCommand runs in the host's governed shell, never in the CLI process
// (which may serve multiple Bots). Resolve the grant after approval, for
// this command only. No background jobs or inherited credential variables.
func (s *Set) SecretCommand(base []string) agent.Tool {
	schema := llm.ToolSchema{Name: "run_with_secret",
		Description: "Run one foreground bash command with one authorized key. Read DSH_SECRET_<NAME> inside the program. Never expand it into arguments, log it, write it to a file or return it.",
		Parameters:  json.RawMessage(`{"type":"object","additionalProperties":false,"properties":{"name":{"type":"string","description":"Saved key name without the DSH_SECRET_ prefix"},"command":{"type":"string","description":"Command using the environment, never a literal key"}},"required":["name","command"]}`)}
	return agent.ToolFunc{Schema: schema, Run: func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
		var args struct{ Name, Command string }
		if json.Unmarshal(call.Arguments, &args) != nil || !secrets.NamePattern.MatchString(args.Name) || strings.TrimSpace(args.Command) == "" {
			return agent.ToolResult{}, errors.New("provide a key name and a command")
		}
		// Apply the same policy rules and approval target as a bash invocation.
		call.Name = "bash"
		call.Arguments = mustJSON(map[string]string{"command": args.Command, "description": "Use " + args.Name})
		return s.wrap(mustSchema("bash").LLM(), func(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
			return s.runSecretCommand(ctx, call, base, args.Name, args.Command)
		}, false).Execute(ctx, call)
	}}
}

func (s *Set) runSecretCommand(ctx context.Context, call agent.ToolCall, base []string, name, command string) (agent.ToolResult, error) {
	info, err := s.session(ctx, call.SessionID)
	if err != nil || !info.Private() || info.BotID == "" {
		return agent.ToolResult{}, errors.New("this command needs a private Bot chat")
	}
	mode, approval, err := s.presets.Effective(ctx, call.SessionID)
	if err != nil {
		return agent.ToolResult{}, err
	}
	if !mode.Valid() || (mode != DangerFullAccess && s.cfg.Sandbox.Enforcement() != "full") {
		return agent.ToolResult{}, errors.New("cannot enforce this command's sandbox")
	}
	if approval != PolicyNever {
		if _, ok := s.lookup(ctx, call.SessionID)(name); !ok {
			return agent.ToolResult{}, errors.New("this key is unavailable to this Bot")
		}
		answer, err := s.ask(ctx, call, "Run a local command with "+name)
		if err != nil {
			return agent.ToolResult{}, err
		}
		if denial := approvalDenial(ctx, call.Name, answer); denial != nil {
			return *denial, nil
		}
	}
	policy := SandboxPolicy{Mode: mode, WorkspaceRoot: info.Cwd, vaultKeyDirectory: s.cfg.VaultKeyDirectory}
	value, ok := s.lookup(ctx, call.SessionID)(name)
	if !ok || value == "" {
		return agent.ToolResult{}, errors.New("this key is unavailable to this Bot")
	}
	env := append(withoutSecretEnv(base), secrets.EnvName(name)+"="+value)
	proc := &process{redact: secrets.CommandRedactor([]secrets.Named{{Name: name, Value: value}})}
	spec := JobSpec{Owner: call.SessionID, Kind: "bash", Label: command, Start: func(h *JobHandle) (<-chan JobOutcome, func(string)) {
		return s.spawn(proc, h, command, info.Cwd, env, policy)
	}}
	return s.runUntracked(ctx, call, spec, func() *process { return proc }, info.Cwd, s.cfg.ShellTimeout, policy)
}

func withoutSecretEnv(base []string) []string {
	env := make([]string, 0, len(base))
	for _, item := range base {
		if !strings.HasPrefix(item, secrets.EnvPrefix) {
			env = append(env, item)
		}
	}
	return env
}
