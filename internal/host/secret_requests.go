package host

import (
	"context"
	"encoding/json"
	"slices"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/turns"
)

type secretCard struct {
	id, botID string
	row       object
}

func (r *Runtime) setSecretCardKind(card secretCard, kind string) bool {
	if card.row["kind"] == kind {
		return false
	}
	// A stale fill must not replace a value saved by another client.
	// Migrated requests without a typed action keep their original ID.
	if str(card.row["kind"]) != "" {
		card.row["id"] = r.cfg.NewID()
	}
	card.row["kind"] = kind
	return true
}

// Older hosts could save a key in Settings without updating the open card.
// On startup and unlock, repair its action without granting access or
// starting a conversation from a historical request.
func (r *Runtime) recoverSecretCards(ctx context.Context) {
	c := &r.secretStore
	c.mu.Lock()
	defer c.mu.Unlock()
	r.recoverSecretCardsLocked(ctx)
}

func (r *Runtime) recoverSecretCardsLocked(ctx context.Context) {
	var pending bool
	r.read(func(st *teamState) {
		pending = slices.ContainsFunc(secretCards(st.fields["secretRequests"]), func(card secretCard) bool {
			return card.row["status"] == "pending"
		})
	})
	if !pending {
		return
	}
	c := &r.secretStore
	if err := c.load(ctx, r); err != nil || c.locked {
		return
	}
	if err := r.change(ctx, func(st *teamState) error {
		for _, card := range secretCards(st.fields["secretRequests"]) {
			if card.row["status"] != "pending" {
				continue
			}
			name := str(card.row["name"])
			kind := "fill"
			if slices.ContainsFunc(c.entries, func(entry secrets.Entry) bool { return entry.Name == name }) {
				kind = "allow"
			}
			if r.setSecretCardKind(card, kind) {
				st.touch("secretRequests")
			}
		}
		return nil
	}); err != nil {
		r.warn("godbot: could not refresh pending secret requests")
	}
}

func secretCards(value any) []secretCard {
	var cards []secretCard
	for owner, stored := range obj(value) {
		for _, row := range objects(stored) {
			cards = append(cards, secretCard{str(row["id"]), owner, row})
		}
		if legacy := obj(stored); legacy != nil {
			cards = append(cards, secretCard{firstString(legacy["id"], owner), str(legacy["botId"]), legacy})
		}
	}
	return cards
}

func pendingSecretCard(cards []secretCard, id string) (secretCard, error) {
	var target secretCard
	for _, card := range cards {
		if id == "" || card.id != id {
			continue
		}
		if target.row != nil {
			return secretCard{}, refused("This request is ambiguous")
		}
		target = card
	}
	if target.row == nil {
		return secretCard{}, refused("This request is gone")
	}
	if str(target.row["status"]) != "pending" {
		return secretCard{}, refused("This request was already answered")
	}
	return target, nil
}

type secretCardNote struct{ botID, part, text string }

func (card secretCard) note(st *teamState, text string) secretCardNote {
	if bot := st.bot(card.botID); bot != nil {
		part := currentPart(bot)
		if origin := str(card.row["sessionId"]); origin != "" {
			part = liveConversationHead(bot, origin)
		}
		return secretCardNote{card.botID, part, text}
	}
	return secretCardNote{}
}

func (r *Runtime) deliverSecretNote(note secretCardNote) {
	r.queueSecretNote(note, nil)
}

func (r *Runtime) queueSecretNote(note secretCardNote, origin *turns.Origin) bool {
	if note.part == "" {
		return false
	}
	if err := r.ensureSession(r.ctx, note.part); err != nil {
		r.warn("godbot: a secret request reply could not reopen its Bot session")
		return false
	}
	if _, err := r.engine.Deliver(r.ctx, turns.Delivery{To: note.botID, Text: note.text, Role: "secret", SessionID: note.part, Initiator: origin}); err != nil {
		r.warn("godbot: a secret request reply could not be delivered back to its Bot")
		return false
	}
	return true
}

// cancelSecretRequest lets an owner dismiss an outstanding request after an
// upgrade, even while the vault is locked. It leaves credential scope alone.
func (r *Runtime) cancelSecretRequest(ctx context.Context, id string) error {
	var note secretCardNote
	err := r.change(ctx, func(st *teamState) error {
		card, err := pendingSecretCard(secretCards(st.fields["secretRequests"]), id)
		if err != nil {
			return err
		}
		name := str(card.row["name"])
		if !secrets.NamePattern.MatchString(name) {
			name = "a key"
		}
		card.row["status"], card.row["settledAt"] = "canceled", r.now()
		st.touch("secretRequests")
		note = card.note(st, "The user canceled your request for "+name+
			". Continue without it. Use existing authorized access if available and finish independent work. Report any remaining blocker. Do not request it again unless the user asks.")
		return nil
	})
	if err != nil {
		return err
	}
	r.deliverSecretNote(note)
	return nil
}

func (r *Runtime) allowSecretRequest(ctx context.Context, id string) (object, error) {
	return r.answerSecretRequest(ctx, id, "", false)
}

func (r *Runtime) answerSecretRequest(ctx context.Context, id, value string, all bool) (object, error) {
	entry, notes, err := r.commitSecretRequest(ctx, id, value, all)
	if err != nil {
		return nil, err
	}
	for _, note := range notes {
		r.deliverSecretNote(note)
	}
	return entry.Metadata(), nil
}

// Apply the same decision to every matching conversation, regardless of
// whether the owner answered a card or changed the key in Settings.
func (r *Runtime) reconcileSecretCards(st *teamState, cards []secretCard, entry secrets.Entry, status string) []secretCardNote {
	var notes []secretCardNote
	now := r.now()
	for _, card := range cards {
		if card.row["status"] != "pending" || card.row["name"] != entry.Name {
			continue
		}
		if status == "deleted" || !entry.CanUse(card.botID) {
			kind := "allow"
			if status == "deleted" {
				kind = "fill"
			}
			r.setSecretCardKind(card, kind)
			continue
		}
		card.row["status"], card.row["settledAt"], card.row["scope"] = status, now, entry.Scope
		lead := "The user saved " + entry.Name + ", and you may use it now."
		if entry.BotCreated {
			lead = entry.Name + " is now saved for this Bot."
		}
		if status == "allowed" {
			lead = "The user let you use " + entry.Name + "."
		}
		notes = append(notes, card.note(st, lead+" Use it through the environment variable "+secrets.EnvName(entry.Name)+"."+secretUsage))
	}
	return notes
}

// Stage replacements under a fresh vault reference. A failed transaction
// must never expose the replacement to the previous scope. Empty value
// means allow an existing key without reading it back to the caller.
func (r *Runtime) commitSecretRequest(ctx context.Context, id, value string, all bool) (secrets.Entry, []secretCardNote, error) {
	var staged, obsolete string
	vault := &r.secretStore
	vault.mu.Lock()
	defer vault.mu.Unlock()
	vault.loaded = false
	if err := vault.load(ctx, r); err != nil {
		return secrets.Entry{}, nil, err
	}
	if vault.locked {
		return secrets.Entry{}, nil, refused(errSecretsLocked.Error())
	}
	var entry secrets.Entry
	var notes []secretCardNote
	var next []secrets.Entry
	var raw json.RawMessage
	err := r.change(ctx, func(st *teamState) error {
		cards := secretCards(st.fields["secretRequests"])
		card, err := pendingSecretCard(cards, id)
		if err != nil {
			return err
		}
		if st.bot(card.botID) == nil {
			return refused("The Bot that requested this key no longer exists")
		}
		name := str(card.row["name"])
		at := slices.IndexFunc(vault.entries, func(entry secrets.Entry) bool { return entry.Name == name })
		if !secrets.NamePattern.MatchString(name) {
			return refused("Invalid key name")
		}
		now := r.now()
		if at >= 0 {
			entry = vault.entries[at]
		}
		if value == "" {
			if at < 0 || vault.values[name] == "" {
				return refused("The requested key is not saved yet")
			}
		} else {
			if at < 0 {
				if card.row["kind"] != "fill" {
					return refused("This key was removed. Request it again.")
				}
				entry = secrets.Entry{Name: name, CreatedAt: now, Scope: secrets.Scope{All: all}, RequestedBy: &card.botID}
			} else if card.row["kind"] != "allow" {
				return refused("This key has already been saved. Request access again.")
			}
			if entry.Purpose == "" {
				entry.Purpose = clip(str(card.row["purpose"]), 300)
			}
			if vault.legacyPassphrase != "" {
				entry.Value, entry.VaultItem = value, ""
			} else {
				if r.cfg.Vault == nil {
					return refused("The secret vault is unavailable")
				}
				staged = secretVaultItem(name) + ":" + uuid.NewString()
				if err := r.cfg.Vault.Put(staged, value); err != nil {
					return vaultSaveError(err)
				}
				obsolete = entry.VaultItem
				entry.Value, entry.VaultItem = "", staged
			}
		}
		if !entry.CanUse(card.botID) {
			entry.Scope.Bots = append(slices.Clone(entry.Scope.Bots), card.botID)
		}
		entry.UpdatedAt = now
		next = slices.Clone(vault.entries)
		if at < 0 {
			next = append(next, entry)
		} else {
			next[at] = entry
		}
		raw, err = vault.encode(next)
		if err != nil {
			return err
		}
		status := "saved"
		if value == "" {
			status = "allowed"
		}
		notes = r.reconcileSecretCards(st, cards, entry, status)
		st.touch("secretRequests")
		return nil
	}, func(tx *store.WriteTx) error { return tx.PutSettings("secrets", raw) })
	if err != nil {
		if staged != "" {
			_ = r.cfg.Vault.Delete(staged)
		}
		return secrets.Entry{}, nil, err
	}
	if value != "" {
		vault.values[entry.Name] = value
	}
	if teamVaultRef(entry.Name, obsolete) {
		_ = r.cfg.Vault.Delete(obsolete)
	}
	vault.entries = next
	vault.publishSecrets(raw)
	return entry, notes, nil
}
