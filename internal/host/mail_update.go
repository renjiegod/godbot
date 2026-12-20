package host

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/emersion/go-imap/v2"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/mailbox"
)

const mailUpdateName = "mail_update"
const gmailReadOnly = "This Gmail account is read-only. Reconnect it with permission to modify mail."

func (h *connectorHub) mailUpdateTool() agent.Tool {
	return agent.ToolFunc{Schema: llm.ToolSchema{
		Name: mailUpdateName, Description: "Mark a message read/unread, star/unstar it or move it to an existing folder or trash. Never permanently delete mail. Use only when asked.",
		Parameters: json.RawMessage(`{"type":"object","required":["uid"],"properties":{"account":{"type":"string"},"uid":{"type":"string"},"folder":{"type":"string","description":"Source folder (default INBOX)"},"seen":{"type":"boolean"},"flagged":{"type":"boolean"},"move":{"type":"string","description":"Existing destination folder or trash"}}}`),
	}, Run: h.mailUpdate}
}

func (h *connectorHub) mailUpdate(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	saved, err := h.mailForSession(call.SessionID)
	if err != nil {
		return agent.ToolResult{}, err
	}
	if !h.mailWritable(ctx, call.SessionID) {
		return agent.TextResult("This conversation is read-only."), nil
	}
	var args struct {
		Account, UID, Folder string
		mailbox.Changes
	}
	dec := json.NewDecoder(bytes.NewReader(call.Arguments))
	dec.DisallowUnknownFields()
	if !json.Valid(call.Arguments) || dec.Decode(&args) != nil || args.UID == "" || (args.Seen == nil && args.Flagged == nil && args.Move == "") ||
		len(args.Folder) > 512 || len(args.Move) > 512 || strings.ContainsAny(args.Move+args.Folder, "\r\n\x00") {
		return agent.TextResult("Specify a valid UID, folder and mail change."), nil
	}
	accounts := configuredMail(saved)
	account, ok := selectMail(accounts, args.Account)
	if !ok {
		return agent.TextResult("Name a connected mailbox account."), nil
	}
	if args.Folder == "" {
		args.Folder = "INBOX"
	}
	if account.Auth == "google" {
		if !account.GoogleWrite {
			return agent.TextResult(gmailReadOnly), nil
		}
		err = h.updateGmail(ctx, account, args.UID, args.Folder, args.Changes)
	} else {
		uid, parseErr := strconv.ParseUint(args.UID, 10, 32)
		if parseErr != nil || uid == 0 {
			return agent.TextResult("Provide a valid mailbox UID."), nil
		}
		password, ok := h.mailPassword(account, accounts)
		if !ok {
			return agent.TextResult("Reconnect this mailbox in Settings before updating."), nil
		}
		err = mailbox.Update(ctx, account.Address, password, account.IMAP, args.Folder, imap.UID(uid), args.Changes)
	}
	if errors.Is(err, mailbox.ErrMoveUnsupported) {
		return agent.TextResult("Moving mail requires an existing destination and a server that supports MOVE."), nil
	}
	if errors.Is(err, mailbox.ErrMessageNotFound) {
		return agent.TextResult("No mail with this UID in the selected folder."), nil
	}
	if err != nil {
		return agent.TextResult("Could not confirm every mail change. Check the message before retrying."), nil
	}
	return agent.TextResult("Mail updated."), nil
}

func gmailLabel(get func(string, any) error, name string) (string, error) {
	switch strings.ToUpper(name) {
	case "INBOX", "TRASH", "SPAM", "SENT", "DRAFT", "IMPORTANT", "STARRED", "UNREAD":
		return strings.ToUpper(name), nil
	}
	var result struct {
		Labels []struct{ ID, Name, Type string }
	}
	if err := get("/labels", &result); err != nil {
		return "", err
	}
	for _, l := range result.Labels {
		if l.Type == "user" && l.Name == name && gmailMessageID.MatchString(l.ID) {
			return l.ID, nil
		}
	}
	return "", mailbox.ErrMoveUnsupported
}

func (h *connectorHub) updateGmail(ctx context.Context, account mailAccount, uid, folder string, changes mailbox.Changes) error {
	if !gmailMessageID.MatchString(uid) {
		return mailbox.ErrMessageNotFound
	}
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	get, err := h.mailGmailGetter(ctx, account)
	if err != nil {
		return err
	}
	var target gmailMessage
	path := "/messages/" + uid
	if err = get(path+"?format=minimal", &target); err != nil {
		return err
	}
	if target.ID != uid {
		return mailbox.ErrMessageNotFound
	}
	var source string
	if folder != "gmail" {
		source, err = gmailLabel(get, folder)
		if err != nil || !slices.Contains(target.Labels, source) {
			return mailbox.ErrMessageNotFound
		}
	}
	var add, remove []string
	set := func(label string, value bool) {
		if value {
			add = append(add, label)
		} else {
			remove = append(remove, label)
		}
	}
	if changes.Seen != nil {
		set("UNREAD", !*changes.Seen)
	}
	if changes.Flagged != nil {
		set("STARRED", *changes.Flagged)
	}
	trash := strings.EqualFold(changes.Move, "trash")
	if dest := changes.Move; dest != "" && !trash {
		to, err := gmailLabel(get, dest)
		if err != nil || to == source || to != "INBOX" && !strings.HasPrefix(to, "Label_") {
			return mailbox.ErrMoveUnsupported
		}
		set(to, true)
		if source == "INBOX" || strings.HasPrefix(source, "Label_") {
			set(source, false)
		} else if source == "" && slices.Contains(target.Labels, "INBOX") && to != "INBOX" {
			set("INBOX", false)
		} else if source != "" {
			return mailbox.ErrMoveUnsupported
		}
	}
	if len(add)+len(remove) > 0 {
		body := object{}
		if len(add) > 0 {
			body["addLabelIds"] = add
		}
		if len(remove) > 0 {
			body["removeLabelIds"] = remove
		}
		if err := h.gmailPost(ctx, account, path+"/modify", body); err != nil {
			return err
		}
	}
	if trash {
		return h.gmailPost(ctx, account, path+"/trash", object{})
	}
	return nil
}

// Never infer write permission from a token alone. The owner must have
// selected write access for this exact account generation.
func (h *connectorHub) gmailPost(ctx context.Context, account mailAccount, path string, body any) error {
	ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
	defer cancel()
	current, ok := selectMail(configuredMail(h.saved()), account.ID)
	if !ok || current != account || !account.GoogleWrite || account.GoogleRevision == "" {
		return googleMailHTTPError(403)
	}
	access, _, ok := h.mailGoogleCredentials(current)
	if !ok {
		return googleMailHTTPError(401)
	}
	g := h.mailGoogle
	var response struct{ ID string }
	submit := func() error {
		if err := g.request(ctx, g.gmail+path, access, body, &response); err != nil {
			return err
		}
		if response.ID == "" {
			return errors.New("no provider confirmation")
		}
		return nil
	}
	err := submit()
	if err == googleMailHTTPError(401) {
		access, err = h.refreshMailGoogle(ctx, current, access)
		if err != nil {
			return googleMailHTTPError(401)
		}
		return submit()
	}
	return err
}
