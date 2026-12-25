package host

import (
	"context"
	"encoding/json"
	"slices"
	"strings"

	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/turns"
)

const secretUsage = " Run the trusted program normally. It can read authorized keys by name from its environment. Local CLIs refresh at the next turn. Do not request the key again. Never print, log, save, forward or put values in command arguments."

type secretRequestArgs struct {
	Name         string
	Alternatives []string
	Purpose      string
	Prompt       bool
}

// Only consider the native names supplied for this program. A grant stays
// attached to its original name, even if a different name was listed first.
func (c *secretCache) matchSecret(botID string, names []string) (name, kind string) {
	name, kind = names[0], "fill"
	for _, candidate := range names {
		for _, e := range c.entries {
			if e.Name != candidate {
				continue
			}
			if c.values[candidate] == "" {
				if kind == "fill" {
					name, kind = candidate, "unavailable"
				}
				continue
			}
			if e.CanUse(botID) {
				return candidate, "usable"
			}
			if kind != "allow" {
				name, kind = candidate, "allow"
			}
		}
	}
	return name, kind
}

func (r *Runtime) secretTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	owner := teamView{r}.Owner(call.SessionID)
	if owner.Kind != turns.PrivateChat || owner.BotID == "" {
		return agent.TextResult("Secret tools only work in your own live chat."), nil
	}
	// The engine can itself need the vault. Read the origin before locking it.
	unattended := r.engine.CurrentOrigin(call.SessionID).Unattended
	// Serialize the lookup and card creation with answers from the owner.
	c := &r.secretStore
	c.mu.Lock()
	defer c.mu.Unlock()
	if err := c.load(ctx, r); err != nil || c.locked {
		return agent.TextResult(errSecretsLocked.Error()), nil
	}
	if call.Name == "list_secrets" {
		rows := make([]object, 0, len(c.entries))
		for _, e := range c.entries {
			row := e.Metadata()
			allowed := e.CanUse(owner.BotID) && c.values[e.Name] != ""
			row["canUse"] = allowed
			if env := secrets.EnvName(e.Name); allowed && env != "" {
				row["env"] = env
			}
			rows = append(rows, row)
		}
		return agent.TextResult(string(mustJSON(rows))), nil
	}
	var args secretRequestArgs
	if json.Unmarshal(call.Arguments, &args) != nil || len(args.Alternatives) > 8 {
		return agent.TextResult("Provide a key name and up to eight alternative names. Use a boolean for prompt."), nil
	}
	names := append([]string{args.Name}, args.Alternatives...)
	for i, raw := range names {
		names[i] = secrets.NormalizeName(raw)
		if !secrets.NamePattern.MatchString(names[i]) {
			return agent.TextResult("A key name uses capitals, digits, and underscores and starts with a letter."), nil
		}
		if secrets.EnvName(names[i]) == "" {
			return agent.TextResult("This variable is reserved for the runtime. Choose a credential name."), nil
		}
	}
	name, kind := c.matchSecret(owner.BotID, names)
	switch kind {
	case "usable":
		return agent.TextResult(name + " is already saved. Environment variable " + name + "." + secretUsage), nil
	case "unavailable":
		return agent.TextResult("This saved key is unavailable. Check Settings → Secrets."), nil
	}
	if !args.Prompt {
		status := name + " is not saved."
		if kind == "allow" {
			status = name + " is saved but needs permission for this Bot."
		}
		if kind == "fill" {
			status += " If authorized to create it, use save_secret for a new local secret or a trusted issuer's output."
		}
		return agent.TextResult(status + " No card shown. Try an authorized connector or signed-in tool without reading credentials. Continue independent work. Only if blocked, call request_secret with prompt=true and a short purpose. Never ask in chat."), nil
	}
	purpose := strings.TrimSpace(args.Purpose)
	if purpose == "" {
		return agent.TextResult("Provide a short purpose for this key."), nil
	}
	if mask := c.mask.Load(); mask != nil {
		purpose = mask.Redact(purpose)
	}
	now := r.now()
	var existing string
	err := r.change(ctx, func(st *teamState) error {
		bot := st.bot(owner.BotID)
		if bot == nil || !liveThread(bot, call.SessionID) {
			return refused("This chat has closed")
		}
		requests := st.objectField("secretRequests")
		cards := objects(requests[owner.BotID])
		// A retry must not discard a partially filled card or move the reply
		// to a different conversation. Closed conversations have no recipient.
		for _, row := range slices.Backward(cards) {
			if row["name"] != name {
				continue
			}
			switch liveConversationHead(bot, str(row["sessionId"])) {
			case call.SessionID:
				if existing == "" {
					existing = str(row["status"])
					// The cancellation note itself must not start a loop.
					if existing == "pending" || existing == "canceled" && unattended {
						return nil
					}
				}
			case "":
				if row["status"] == "pending" {
					row["status"], row["settledAt"] = "canceled", now
					st.touch("secretRequests")
				}
			}
		}
		for len(cards) >= 20 {
			at := slices.IndexFunc(cards, func(row object) bool { return row["status"] != "pending" })
			if at < 0 {
				return refused("Answer an existing key request first")
			}
			cards = slices.Delete(cards, at, at+1)
		}
		card := object{"id": r.cfg.NewID(), "sessionId": call.SessionID, "name": name, "purpose": clip(purpose, 300), "kind": kind, "status": "pending", "askedAt": now}
		if call.CallID != "" {
			card["callId"] = call.CallID
		}
		requests[owner.BotID] = append(cards, card)
		st.touch("secretRequests")
		return nil
	})
	if err != nil {
		return agent.ToolResult{}, err
	}
	if existing == "pending" {
		return agent.TextResult("A secure card for " + name + " is already pending in this conversation. Continue other work. Do not wait, poll or resend. A note arrives when the user answers."), nil
	}
	if existing == "canceled" && unattended {
		return agent.TextResult("The user skipped " + name + ". No card shown. Continue without it and report any remaining blocker. Do not request it again unless the user asks."), nil
	}
	result := agent.TextResult("The secure card for " + name + " is on screen. Stop here. A note arrives when the user answers.")
	result.ConcludesTurn = true
	return result, nil
}
