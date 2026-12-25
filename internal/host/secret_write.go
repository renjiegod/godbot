package host

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"os"
	"regexp"
	"runtime"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

// Bot-created entries reach future processes. Unlike an owner setting, they
// cannot be general process configuration or a host-managed account.
var botKeySuffix = regexp.MustCompile(`(^|_)(TOKEN|KEY|SECRET|PASSWORD|PASSPHRASE|ACCESS_KEY_ID|CLIENT_ID|CREDENTIAL)$`)

func botKeyName(name string) bool {
	return name != "GITHUB_TOKEN" && secrets.EnvName(name) != "" && botKeySuffix.MatchString(name) &&
		!strings.HasPrefix(name, "CONNECTOR_") && !strings.HasPrefix(name, "MAIL_") && !strings.HasPrefix(name, "IM_")
}

func stageInstructions(exe, ticket string, windows bool) string {
	helper := "'" + strings.ReplaceAll(exe, "'", "'\\''") + "'"
	shell := "Use Bash with pipefail enabled"
	if windows {
		helper = "& '" + strings.ReplaceAll(exe, "'", "''") + "'"
		shell = "Use PowerShell and check the issuer's exit status separately"
	}
	return "Ready for two minutes in this turn. Nothing saved yet. " + shell +
		". Disable tracing and suppress sensitive stderr. Pipe only the authorized issuer's single-key stdout to this command.\n" +
		helper + " secret stage " + ticket +
		"\nOnly after the whole pipeline succeeds, repeat save_secret with the same arguments and receipt set to the helper's output. Finish this key before starting another."
}

// TurnWork also remembers the last finished turn. Require an active exclusive
// save_secret call too. Both snapshots can be checked without reentering the
// engine under the vault and roster locks.
func (r *Runtime) secretWriterLiveLocked(scope secrets.IntakeScope) bool {
	work, known := r.engine.TurnWork(scope.Session)
	bot := r.st.bot(scope.Bot)
	return !r.closed && known && work.Turn == scope.Turn && r.running[scope.Session] == "save_secret" &&
		bot != nil && liveThread(bot, scope.Session) &&
		bot["permission"] != "read-only" && str(bot["accountProfileId"]) == "" && !sandboxBound(bot)
}

func secretWriteError(text string) agent.ToolResult {
	result := agent.TextResult(text)
	result.IsError = true
	return result
}

func (r *Runtime) saveSecretTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	args, ok := secrets.ParseWrite(string(call.Arguments))
	if !ok {
		return secretWriteError("Use a credential name, a short non-sensitive purpose, source (generate or stdin) and only the helper’s receipt for stdin. Never send a credential value."), nil
	}
	name, purpose := args.Name, args.Purpose
	if !botKeyName(name) {
		return secretWriteError("Choose a private credential name such as APP_KEY, GH_TOKEN or DB_PASSWORD. GITHUB_TOKEN and host-managed names are reserved."), nil
	}
	owner := teamView{r}.Owner(call.SessionID)
	origin := r.engine.CurrentOrigin(call.SessionID)
	if owner.Kind != turns.PrivateChat || owner.BotID == "" || origin.ReadOnly || origin.RemoteBot ||
		origin.IsReview() || r.set == nil || r.sandboxConversation(call.SessionID) {
		return secretWriteError("Only a writable private Bot conversation on this host can create a key."), nil
	}
	mode, _, err := r.set.Presets().Effective(ctx, call.SessionID)
	if err != nil || mode == tools.ReadOnly {
		return secretWriteError("This conversation cannot save keys."), nil
	}
	scope := secrets.IntakeScope{Session: call.SessionID, Turn: call.Turn, Bot: owner.BotID, Name: name, Purpose: purpose}
	var live bool
	r.read(func(*teamState) { live = r.secretWriterLiveLocked(scope) })
	if !live {
		return secretWriteError("This conversation is no longer writable."), nil
	}
	result, notes, created := r.createPrivateSecret(ctx, scope, args.Source, args.Receipt)
	if !created {
		return result, nil
	}
	for _, note := range notes {
		if note.part != scope.Session {
			r.deliverSecretNote(note)
		}
	}
	if r.localSession(scope.Session) || r.automaticAgentRoute(scope.Session) {
		// Local CLI environments only change at a turn boundary. Supply the
		// next input here so no owner message is needed to use the new key.
		note := secretCardNote{scope.Bot, scope.Session, "Saved " + name + " for this Bot. Resume the task using the refreshed environment." + secretUsage}
		if !r.queueSecretNote(note, &origin) {
			return agent.TextResult("Saved " + name + " for this Bot only. Automatic resume failed. The next turn will load the key. Do not save it again."), nil
		}
		result = agent.TextResult("Saved " + name + " for this Bot only. End this turn now. Godbot will resume the task with the refreshed environment.")
		result.ConcludesTurn = true
	}
	return result, nil
}

func (r *Runtime) createPrivateSecret(ctx context.Context, scope secrets.IntakeScope, source, receipt string) (agent.ToolResult, []secretCardNote, bool) {
	c := &r.secretStore
	c.mu.Lock()
	defer c.mu.Unlock()
	fail := func(text string) (agent.ToolResult, []secretCardNote, bool) {
		return secretWriteError(text), nil, false
	}
	c.loaded = false
	if err := c.load(ctx, r); err != nil || c.locked {
		return fail(errSecretsLocked.Error())
	}
	for _, entry := range c.entries {
		if entry.Name != scope.Name {
			continue
		}
		if c.values[scope.Name] == "" {
			return fail("The saved key is unavailable. Check Settings → Secrets.")
		}
		if !entry.CanUse(scope.Bot) {
			return fail("That name is already saved outside your scope. Use request_secret for permission if required.")
		}
		return agent.TextResult(scope.Name + " is already saved. Nothing was overwritten." + secretUsage), nil, false
	}
	if c.legacyPassphrase == "" && !r.managedSecretVault() {
		return fail("The secret vault is unavailable.")
	}
	if mask := c.mask.Load(); mask != nil && mask.Redact(scope.Purpose) != scope.Purpose {
		return fail("Use a non-sensitive purpose.")
	}
	var value string
	switch source {
	case "generate":
		var key [32]byte
		rand.Read(key[:])
		value = hex.EncodeToString(key[:])
		clear(key[:])
	case "stdin":
		if receipt == "" {
			exe, err := os.Executable()
			if err != nil || strings.ContainsAny(exe, "\r\n") {
				return fail("The local secret helper is unavailable.")
			}
			ticket, err := r.secretIntakes.Begin(scope)
			if err != nil {
				return fail("Could not prepare a local key intake.")
			}
			return agent.TextResult(stageInstructions(exe, ticket, runtime.GOOS == "windows")), nil, false
		}
		var err error
		value, err = r.secretIntakes.Take(scope, receipt)
		if err != nil {
			return fail("No matching staged key for this turn and receipt. Nothing saved.")
		}
	default:
		return fail("Unknown key source.")
	}
	now := r.now()
	entry := secrets.Entry{Name: scope.Name, Purpose: scope.Purpose, BotCreated: true, RequestedBy: &scope.Bot,
		Scope: secrets.Scope{Bots: []string{scope.Bot}}, CreatedAt: now, UpdatedAt: now}
	notes, err := r.storeEntryLocked(ctx, entry, -1, value, false, true, &scope)
	if err != nil {
		return fail("Could not commit this private key. No access was granted. Check Settings → Secrets.")
	}
	return agent.TextResult("Saved " + scope.Name + " for this Bot only. The next trusted command can use it." + secretUsage), notes, true
}
