package host

import (
	"bytes"
	"context"
	"encoding/json"
	"slices"
	"strings"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/mailbox"
	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/tools"
	"github.com/renjiegod/godbot/internal/turns"
)

const (
	mailSendName      = "mail_send"
	mailApprovalCalls = "mailApprovalCalls"
	maxMailRequests   = 20
)

func (h *connectorHub) mailSendTool() agent.Tool {
	return agent.ToolFunc{Schema: llm.ToolSchema{
		Name:        mailSendName,
		Description: "Show a mail approval in private chat and end your turn. For replies use the original UID. The owner reviews the message and any workspace attachments before pressing Send.",
		Parameters:  json.RawMessage(`{"type":"object","required":["to","subject","body"],"properties":{"account":{"type":"string","description":"Address or ID of the connected mailbox"},"to":{"type":"string"},"cc":{"type":"string"},"bcc":{"type":"string"},"subject":{"type":"string"},"body":{"type":"string"},"attachments":{"type":"array","maxItems":20,"items":{"type":"string"},"description":"Workspace-relative files, 8 MiB total, reviewed by the owner"},"reply_to":{"type":"string","description":"UID of original message from mail_search"},"folder":{"type":"string","description":"Source folder for the reply UID (default INBOX)"}}}`),
	}, Run: h.requestMailSend}
}

func (h *connectorHub) requestMailSend(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	owner := (teamView{h.r}).Owner(call.SessionID)
	if owner.Kind != turns.PrivateChat || owner.BotID == "" || owner.RoomID != "" {
		return agent.TextResult("Mail approval cards require your current private chat."), nil
	}
	if call.CallID == "" || len(call.CallID) > 512 {
		return agent.TextResult("This mail call cannot be linked to an approval."), nil
	}
	var args struct {
		Account     string
		Body        *string
		Attachments []string
		ReplyTo     string `json:"reply_to"`
		Folder      string
		mailbox.Draft
	}
	dec := json.NewDecoder(bytes.NewReader(call.Arguments))
	dec.DisallowUnknownFields()
	if !json.Valid(call.Arguments) || dec.Decode(&args) != nil || args.Body == nil {
		return agent.TextResult("Enter valid mail fields, optional attachment names and a reply UID."), nil
	}
	args.Draft.Body = *args.Body
	redact := h.mailRedactor()
	if mailDraftHasSecret(args.Draft, redact) {
		return agent.TextResult("Remove stored credentials from the message before requesting approval."), nil
	}

	saved := h.saved()
	if slices.Contains(offFor(saved, "mail"), owner.BotID) {
		return agent.ToolResult{}, &agent.ToolError{Name: "PolicyError", Code: tools.CodePolicyDenied, Message: "The mailbox is turned off for this Bot."}
	}
	accounts := configuredMail(saved)
	account, ok := selectMail(accounts, args.Account)
	if !ok {
		return agent.TextResult("Name a connected mailbox account."), nil
	}
	if account.Auth == "google" && !account.GoogleWrite {
		return agent.TextResult(gmailReadOnly), nil
	}
	if !h.mailAccountReady(account, accounts) {
		return agent.TextResult("Reconnect this mailbox in Settings before requesting approval."), nil
	}
	proof := mailApproval{AccountHash: mailHash(account)}
	var extras mailbox.Extras
	if len(args.Attachments) > 0 {
		dir, err := h.mailWorkspace(ctx, call.SessionID)
		if err != nil {
			return agent.TextResult("Attachments require a writable conversation workspace."), nil
		}
		extras.Files, proof.Files, err = readMailFiles(dir, args.Attachments, redact)
		if err != nil {
			return agent.TextResult("Check the attachment names, permissions, sizes and stored credentials."), nil
		}
		proof.DirectoryHash = mailHash(dir)
	}
	if args.ReplyTo != "" {
		if err := h.mailParent(ctx, account, accounts, args.ReplyTo, args.Folder, &proof); err != nil || redact(proof.MessageID) != proof.MessageID || redact(proof.ReplyUID) != proof.ReplyUID {
			return agent.TextResult("Could not verify the original message and Message-ID. Check the mailbox, UID and source folder."), nil
		}
		proof.Subject = redact(proof.Subject)
		extras.ParentID = proof.MessageID
	}
	if _, err := mailbox.PrepareWithExtras(account.Address, args.Draft, uuid.New(), extras, account.Auth == "google"); err != nil {
		return agent.TextResult("Enter complete and valid recipients, subject, and message fields."), nil
	}
	h.mailMu.Lock()
	defer h.mailMu.Unlock()
	if current, ok := selectMail(configuredMail(h.saved()), account.ID); !ok || current != account {
		return agent.TextResult("The mailbox changed. Request a new approval."), nil
	}
	replayed, err := h.createMailSendCard(ctx, call, owner, account.ID, args.Draft, proof)
	if err != nil {
		return agent.ToolResult{}, err
	}
	message := "The send card is ready in your private chat. Only the owner can approve and send it."
	if replayed {
		message = "This call already has a mail approval record. The tool does not send email."
	}
	result := agent.TextResult(message)
	result.ConcludesTurn = true
	return result, nil
}

func mailDraftHasSecret(draft mailbox.Draft, redact func(string) string) bool {
	for _, field := range []string{draft.To, draft.CC, draft.BCC, draft.Subject, draft.Body} {
		if redact(field) != field {
			return true
		}
	}
	return false
}

func (h *connectorHub) createMailSendCard(ctx context.Context, call agent.ToolCall, owner turns.Owner, accountID string, draft mailbox.Draft, proof mailApproval) (bool, error) {
	replayed := false
	// Tool call IDs identify requests within the calling session. Keep a small
	// receipt after the corresponding answered card ages out of the view.
	key := mailHash([]string{owner.BotID, call.SessionID, call.CallID})
	err := h.changeMailSendCards(ctx, func(tx *store.WriteTx, state mailSendState) (string, error) {
		current := h.r.st.idx.owners[call.SessionID]
		if current.Kind != turns.PrivateChat || current.BotID != owner.BotID || current.RoomID != "" ||
			slices.Contains(offFor(obj(h.r.st.fields["connectors"]), "mail"), owner.BotID) {
			return "", refused("The private conversation or mailbox for this approval has changed.")
		}
		if _, found, err := tx.Record(mailApprovalCalls, key); err != nil || found {
			replayed = found
			return "", err
		}
		for _, cards := range []object{state.cards, state.shadow} {
			for _, card := range objects(cards[owner.BotID]) {
				if existingID := str(card["id"]); existingID != "" && card["sessionId"] == call.SessionID && card["callId"] == call.CallID {
					replayed = true
					return "", tx.PutRecord(mailApprovalCalls, key, mustJSON(object{"id": existingID}))
				}
			}
		}
		now, id := h.r.now(), h.r.cfg.NewID()
		rows := listOf(state.cards[owner.BotID])
		for _, row := range objects(rows) {
			if row["status"] == "pending" {
				row["status"], row["settledAt"] = "canceled", now
			}
		}
		card := object{"id": id, "callId": call.CallID, "sessionId": call.SessionID, "account": accountID,
			"to": strings.TrimSpace(draft.To), "cc": strings.TrimSpace(draft.CC), "bcc": strings.TrimSpace(draft.BCC),
			"subject": strings.TrimSpace(draft.Subject), "body": draft.Body,
			"status": "pending", "askedAt": now, "attachments": []any{}, "attachmentDetails": []any{}}
		proof.ID = id
		card["attachments"], card["attachmentDetails"] = proof.displayFiles()
		if proof.ReplyUID != "" {
			card["replyTo"], card["replySubject"] = proof.ReplyUID, proof.Subject
		}
		rows = append(rows, card)
		for len(rows) > maxMailRequests {
			index := slices.IndexFunc(rows, func(raw any) bool {
				status := str(obj(raw)["status"])
				return status != "pending" && status != string(mailbox.DeliveryUnknown)
			})
			if index < 0 {
				break
			}
			rows = slices.Delete(rows, index, index+1)
		}
		state.cards[owner.BotID] = rows
		return owner.BotID, tx.PutRecord(mailApprovalCalls, key, mustJSON(proof))
	})
	return replayed, err
}
