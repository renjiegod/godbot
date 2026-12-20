package host

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"

	"github.com/emersion/go-imap/v2"
	"github.com/renjiegod/godbot/internal/agent"
	"github.com/renjiegod/godbot/internal/llm"
	"github.com/renjiegod/godbot/internal/mailbox"
)

const mailReadName = "mail_read"

func (h *connectorHub) mailReadTool() agent.Tool {
	return agent.ToolFunc{Schema: llm.ToolSchema{
		Name: mailReadName, Description: "Read mail without marking it read. Set thread for related messages (up to 20) or save_attachments to save up to 20 files, 8 MiB total, in a fresh workspace folder.",
		Parameters: json.RawMessage(`{"type":"object","properties":{"account":{"type":"string","description":"Address or ID of the connected mailbox"},"uid":{"type":"string","description":"UID reported by mail_search"},"folder":{"type":"string","description":"Mailbox folder, defaults to INBOX"},"thread":{"type":"boolean"},"save_attachments":{"type":"boolean"}},"required":["uid"]}`),
	}, Run: h.mailRead}
}

func (h *connectorHub) mailRead(ctx context.Context, call agent.ToolCall) (agent.ToolResult, error) {
	saved, err := h.mailForSession(call.SessionID)
	if err != nil {
		return agent.ToolResult{}, err
	}
	var args struct {
		Account, UID, Folder string
		Thread               bool
		SaveAttachments      bool `json:"save_attachments"`
	}
	if err := json.Unmarshal(call.Arguments, &args); err != nil {
		return agent.TextResult("Invalid mailbox read arguments."), nil
	}
	if args.UID == "" || len(args.Folder) > 512 || strings.ContainsAny(args.Folder, "\x00\r\n") {
		return agent.TextResult("Provide a valid UID and mailbox folder."), nil
	}
	var dir string
	if args.SaveAttachments {
		dir, err = h.mailWorkspace(ctx, call.SessionID)
		if err != nil {
			return agent.TextResult("Attachments require a writable conversation workspace."), nil
		}
	}
	accounts := configuredMail(saved)
	account, ok := selectMail(accounts, args.Account)
	if !ok {
		return agent.TextResult("Name a connected mailbox account."), nil
	}
	if account.Auth == "google" {
		return h.readGmail(ctx, account, args.UID, args.Folder, args.Thread, dir, call.SessionID)
	}
	if args.Folder == "" {
		args.Folder = "INBOX"
	}
	uid, err := strconv.ParseUint(args.UID, 10, 32)
	if err != nil || uid == 0 {
		return agent.TextResult("Provide a valid UID and mailbox folder."), nil
	}
	password, ok := h.mailPassword(account, accounts)
	if !ok {
		return agent.TextResult("Reconnect this mailbox in Settings before reading."), nil
	}
	messages, err := mailbox.ReadConversation(ctx, account.Address, password, account.IMAP, args.Folder, imap.UID(uid), args.Thread, args.SaveAttachments)
	if errors.Is(err, mailbox.ErrLimit) {
		return agent.TextResult("The thread or attachments exceed the mailbox limits."), nil
	}
	if errors.Is(err, mailbox.ErrMessageNotFound) {
		return agent.TextResult("No mail with this UID in the selected folder."), nil
	}
	if err != nil {
		return agent.TextResult("Could not read the message. Check the account settings and folder."), nil
	}
	return h.formatMailConversation(ctx, call.SessionID, messages, dir)
}

func (h *connectorHub) formatMailConversation(ctx context.Context, sid string, messages []mailbox.ReadMessage, dir string) (agent.ToolResult, error) {
	var lines []string
	for _, message := range messages {
		prefix := ""
		if len(messages) > 1 {
			prefix = "UID: " + message.UID + "\n"
		}
		lines = append(lines, prefix+formatReadMail(message))
	}
	if dir != "" {
		if _, err := h.mailForSession(sid); err != nil {
			return agent.ToolResult{}, err
		}
		if current, err := h.mailWorkspace(ctx, sid); err != nil || current != dir {
			return agent.TextResult("The workspace changed. Attachments were not saved."), nil
		}
		paths, err := saveMailFiles(dir, messages, h.mailRedactor())
		if err != nil {
			return agent.TextResult("Could not save all attachments. Check workspace permissions, file sizes and credentials."), nil
		}
		if len(paths) > 0 {
			lines = append(lines, "Saved attachments: "+strings.Join(paths, ", "))
		}
	}
	return agent.TextResult(strings.Join(lines, "\n\n---\n\n")), nil
}

func formatReadMail(message mailbox.ReadMessage) string {
	var out strings.Builder
	fmt.Fprintf(&out, "From: %s\nTo: %s\n", message.From, message.To)
	if message.Cc != "" {
		fmt.Fprintf(&out, "Cc: %s\n", message.Cc)
	}
	fmt.Fprintf(&out, "Date: %s\nSubject: %s\n", message.Date, message.Subject)
	if len(message.Attachments) > 0 {
		out.WriteString("Attachments:\n")
		for _, attachment := range message.Attachments {
			name := attachment.Filename
			if name == "" {
				name = "(unnamed)"
			}
			fmt.Fprintf(&out, "- %s", name)
			if attachment.WireSize > 0 {
				fmt.Fprintf(&out, " (%d MIME bytes)", attachment.WireSize)
			}
			out.WriteByte('\n')
		}
	}
	if message.MoreAttachments {
		out.WriteString("[Additional attachment metadata omitted]\n")
	}
	if !message.TextAvailable {
		out.WriteString("\n[No supported plain-text body]")
	} else {
		out.WriteByte('\n')
		out.WriteString(message.Text)
		if message.Truncated {
			out.WriteString("\n[Message body truncated]")
		}
	}
	return out.String()
}
