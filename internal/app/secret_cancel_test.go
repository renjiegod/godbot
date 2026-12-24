package app

import (
	"context"
	"encoding/json"
	"strings"
	"testing"

	"github.com/renjiegod/godbot/internal/secrets"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/testutil/fakemessages"
)

func TestRecoverSecretRequestSavedInSettingsByOlderHost(t *testing.T) {
	for _, mode := range []string{"startup", "unlock"} {
		t.Run(mode, func(t *testing.T) {
			h := newG2Host(t)
			ctx := t.Context()
			db, err := store.OpenHome(ctx, h.home)
			if err != nil {
				t.Fatal(err)
			}
			const phrase = "legacy-fixture-passphrase"
			doc := secrets.TeamPayload{Version: 1, Secrets: []secrets.Entry{{Name: "EXISTING_KEY", Value: "synthetic-legacy-fixture"}}}
			raw, err := json.Marshal(doc)
			if mode == "unlock" {
				raw, err = secrets.EncryptTeamFile(doc, phrase)
			}
			if err != nil {
				t.Fatal(err)
			}
			err = db.Write(ctx, func(tx *store.WriteTx) error {
				if err := tx.SetField("secretRequests", json.RawMessage(`{"bot-lead":[{"id":"old","sessionId":"bot-lead","name":"EXISTING_KEY","status":"pending","kind":"fill"}]}`)); err != nil {
					return err
				}
				return tx.PutSettings("secrets", raw)
			})
			db.Close()
			if err != nil {
				t.Fatal(err)
			}
			h.start()
			if mode == "unlock" {
				h.call("secret-unlock", map[string]string{"passphrase": phrase}, nil)
			}
			var state struct {
				SecretRequests map[string][]struct{ ID, Kind, Status string }
				Secrets        []struct{ Scope []string }
			}
			h.call("state", nil, &state)
			cards := state.SecretRequests[lead.id]
			if len(cards) != 1 || cards[0].Kind != "allow" || cards[0].Status != "pending" || cards[0].ID == "old" ||
				len(state.Secrets) != 1 || len(state.Secrets[0].Scope) != 0 {
				t.Fatal("a stale card should offer reuse without granting access")
			}
			if h.try("secret-set", map[string]string{"requestId": "old", "value": "synthetic-stale-value"}).OK {
				t.Fatal("a stale form could still overwrite the key")
			}
			h.call("secret-allow", map[string]string{"requestId": cards[0].ID}, nil)
			h.idle(lead.id)
			h.call("state", nil, &state)
			if scope := state.Secrets[0].Scope; len(scope) != 1 || scope[0] != lead.id {
				t.Fatal("approval did not grant exactly the requesting Bot")
			}
		})
	}
}

func TestCancelMigratedSecretRequestWhileVaultIsLocked(t *testing.T) {
	h := newG2Host(t)
	db, err := store.OpenHome(t.Context(), h.home)
	if err != nil {
		t.Fatal(err)
	}
	requests := json.RawMessage(`{
		"bot-lead":[
			{"id":"old-card","name":"FIXTURE_API_TOKEN","status":"pending","sessionId":"bot-lead"},
			{"id":"other-card","name":"SECOND_TOKEN","status":"pending","sessionId":"bot-lead"}
		],
		"very-old-card":{"name":"LEGACY_TOKEN","botId":"bot-lead","status":"pending"}
	}`)
	if err := db.Write(t.Context(), func(tx *store.WriteTx) error {
		if err := tx.SetField("secretRequests", requests); err != nil {
			return err
		}
		return tx.PutSettings("secrets", json.RawMessage(`{"encrypted":true,"version":2}`))
	}); err != nil {
		t.Fatal(err)
	}
	db.Close()
	h.model.Respond(func(_ context.Context, call fakemessages.Call) any {
		if strings.Contains(call.LastUserInput(), "canceled your request for FIXTURE_API_TOKEN") {
			return "I can continue without the key"
		}
		return "acknowledged"
	})
	h.start()
	var vault struct{ Locked bool }
	h.call("secret-store", nil, &vault)
	if !vault.Locked {
		t.Fatal("the migrated fixture did not start with a locked vault")
	}
	var canceled bool
	h.call("secret-cancel", map[string]any{"requestId": "old-card"}, &canceled)
	if !canceled {
		t.Fatal("cancel returned false")
	}
	h.answer(lead.id, "I can continue without the key")
	h.idle(lead.id)
	if r := h.try("secret-cancel", map[string]any{"requestId": "old-card"}); r.OK || r.Error.Code != "bot/refused" {
		t.Fatalf("card was answered twice: %+v", r)
	}
	h.call("secret-cancel", map[string]any{"requestId": "very-old-card"}, nil)
	h.idle(lead.id)
	h.restart()
	var state struct{ SecretRequests map[string]json.RawMessage }
	h.call("state", nil, &state)
	var cards []struct {
		ID, Status string
		SettledAt  int64
	}
	if err := json.Unmarshal(state.SecretRequests[lead.id], &cards); err != nil {
		t.Fatal(err)
	}
	if len(cards) != 2 || cards[0].ID != "old-card" || cards[0].Status != "canceled" ||
		cards[0].SettledAt == 0 || cards[1].Status != "pending" {
		t.Fatalf("persisted request state: %+v", cards)
	}
	var legacy struct{ Status string }
	if err := json.Unmarshal(state.SecretRequests["very-old-card"], &legacy); err != nil || legacy.Status != "canceled" {
		t.Fatalf("persisted legacy request: %+v (%v)", legacy, err)
	}
}
