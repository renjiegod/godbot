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

const secretUsage = " Run the trusted program normally. It can read all authorized keys by name from its environment. Local CLIs refresh at the next turn. If a key is missing, report it. Never print, log, save, forward or put values in command arguments."

func (r *Runtime) secretTool(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	owner := teamView{r}.Owner(call.SessionID)
	if owner.Kind != turns.PrivateChat || owner.BotID == "" {
		return agent.TextResult("Secret tools only work in your own live chat."), nil
	}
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
	var args struct{ Name, Purpose string }
	if json.Unmarshal(call.Arguments, &args) != nil {
		return agent.TextResult("Provide the key name and purpose."), nil
	}
	name := secrets.NormalizeName(args.Name)
	if !secrets.NamePattern.MatchString(name) {
		return agent.TextResult("A key name uses capitals, digits, and underscores and starts with a letter."), nil
	}
	if secrets.EnvName(name) == "" {
		return agent.TextResult("This variable is reserved for the runtime. Choose a credential name."), nil
	}
	purpose := strings.TrimSpace(args.Purpose)
	if purpose == "" {
		return agent.TextResult("Provide a short purpose for this key."), nil
	}
	kind := "fill"
	for _, e := range c.entries {
		if e.Name == name {
			if c.values[name] == "" {
				return agent.TextResult("This saved key is unavailable. Check Settings → Secrets."), nil
			}
			if e.CanUse(owner.BotID) {
				return agent.TextResult(name + " is already saved. Environment variable " + name + "." + secretUsage), nil
			}
			kind = "allow"
		}
	}
	now := r.now()
	err := r.change(ctx, func(st *teamState) error {
		bot := st.bot(owner.BotID)
		if bot == nil || !liveThread(bot, call.SessionID) {
			return refused("This chat has closed")
		}
		requests := st.objectField("secretRequests")
		cards := objects(requests[owner.BotID])
		here := conversationID(bot, call.SessionID)
		for _, row := range cards {
			if row["status"] == "pending" && row["name"] == name && replacesCard(bot, str(row["sessionId"]), here) {
				row["status"], row["settledAt"] = "canceled", now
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
	result := agent.TextResult("The secure card for " + name + " is on screen. Stop here. A note arrives when the user answers.")
	result.ConcludesTurn = true
	return result, nil
}
