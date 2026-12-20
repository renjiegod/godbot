package host

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/emersion/go-imap/v2"
	"github.com/renjiegod/godbot/internal/mailbox"
	"github.com/renjiegod/godbot/internal/store"
)

// Private approval receipts bind the displayed file names and reply to the
// exact mailbox and workspace snapshots, even after a restart.
type mailApproval struct {
	ID            string      `json:"id"`
	AccountHash   string      `json:"accountHash,omitempty"`
	DirectoryHash string      `json:"directoryHash,omitempty"`
	Files         []mailStamp `json:"files,omitempty"`
	ReplyUID      string      `json:"replyUID,omitempty"`
	Subject       string      `json:"subject,omitempty"`
	MessageID     string      `json:"messageID,omitempty"`
	ThreadID      string      `json:"threadID,omitempty"`
}

func mailHash(v any) string {
	sum := sha256.Sum256(mustJSON(v))
	return hex.EncodeToString(sum[:])
}

func (a mailApproval) displayFiles() ([]any, []any) {
	paths, details := []any{}, []any{}
	for _, stamp := range a.Files {
		paths = append(paths, stamp.Name)
		details = append(details, object{"name": stamp.Name, "size": stamp.Size})
	}
	return paths, details
}

func (h *connectorHub) mailParent(ctx context.Context, account mailAccount, accounts []mailAccount, uid, folder string, proof *mailApproval) error {
	if len(folder) > 512 || strings.ContainsAny(folder, "\r\n\x00") {
		return mailbox.ErrMessageNotFound
	}
	proof.ReplyUID = uid
	if account.Auth == "google" {
		if !gmailMessageID.MatchString(uid) {
			return mailbox.ErrMessageNotFound
		}
		ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
		defer cancel()
		get, err := h.mailGmailGetter(ctx, account)
		if err != nil {
			return err
		}
		query := url.Values{"format": {"metadata"}, "metadataHeaders": {"Message-ID", "Subject"}}
		var msg gmailMessage
		if get("/messages/"+uid+"?"+query.Encode(), &msg) != nil || msg.ID != uid || !gmailMessageID.MatchString(msg.ThreadID) {
			return mailbox.ErrMessageNotFound
		}
		proof.ThreadID, proof.Subject, proof.MessageID = msg.ThreadID, msg.header("Subject"), strings.TrimSuffix(strings.TrimPrefix(msg.header("Message-ID"), "<"), ">")
	} else {
		n, err := strconv.ParseUint(uid, 10, 32)
		if err != nil || n == 0 {
			return mailbox.ErrMessageNotFound
		}
		if folder == "" {
			folder = "INBOX"
		}
		password, ok := h.mailPassword(account, accounts)
		if !ok {
			return mailbox.ErrMessageNotFound
		}
		msg, err := mailbox.Read(ctx, account.Address, password, account.IMAP, folder, imap.UID(n))
		if err != nil {
			return err
		}
		proof.Subject, proof.MessageID = msg.Subject, msg.MessageID
	}
	if !mailbox.ValidMessageID(proof.MessageID) {
		return mailbox.ErrMessageNotFound
	}
	return nil
}

type preparedMail struct {
	mailbox.ApprovedMessage
	threadID string
}

// Read files outside the team/SQLite locks. Only the same receipt, projection
// and already buffered bytes may be used by the durable claim.
type approvalFiles struct {
	session, dir string
	files        []mailbox.File
	stamps       []mailStamp
}

func (h *connectorHub) approvedFiles(ctx context.Context, id string, redact func(string) string) (approvalFiles, error) {
	var out approvalFiles
	var paths []string
	h.r.read(func(st *teamState) {
		_, card, _ := mailSendCardIn(obj(st.fields[mailRequestsField]), id)
		if card["status"] == "pending" {
			out.session = str(card["sessionId"])
			paths = strs(card["attachments"])
		}
	})
	if len(paths) == 0 {
		return out, nil
	}
	dir, err := h.mailWorkspace(ctx, out.session)
	if err != nil {
		return out, refused("This attachment workspace is unavailable. Request a new approval.")
	}
	out.dir = dir
	out.files, out.stamps, err = readMailFiles(dir, paths, redact)
	if err != nil {
		return out, refused("Attachments are missing, changed or unavailable. Request a new approval.")
	}
	return out, nil
}

func (f approvalFiles) verify(tx *store.WriteTx, botID string, card object, account mailAccount, redact func(string) string) (mailApproval, error) {
	var proof mailApproval
	mismatch := refused("The approved mailbox, attachments or reply target changed. Request a new mail card.")
	raw, exists, err := tx.Record(mailApprovalCalls, mailHash([]string{botID, str(card["sessionId"]), str(card["callId"])}))
	if err != nil {
		return proof, err
	}
	if exists {
		if json.Unmarshal(raw, &proof) != nil || proof.ID != str(card["id"]) {
			return proof, mismatch
		}
	}
	if proof.AccountHash == "" {
		if account.Auth == "google" || (card["replyTo"] != nil && card["replyTo"] != "") || len(f.files) != 0 {
			return proof, mismatch
		}
		for _, key := range []string{"attachments", "attachmentDetails"} {
			if val := card[key]; val != nil {
				if list, ok := val.([]any); !ok || len(list) > 0 {
					return proof, mismatch
				}
			}
		}
		return mailApproval{}, nil
	}
	paths, details := proof.displayFiles()
	if proof.AccountHash != mailHash(account) || mailHash(paths) != mailHash(card["attachments"]) || mailHash(details) != mailHash(card["attachmentDetails"]) ||
		proof.ReplyUID != str(card["replyTo"]) || proof.Subject != str(card["replySubject"]) || redact(proof.MessageID) != proof.MessageID ||
		mailHash(proof.Files) != mailHash(f.stamps) || len(f.files) != len(proof.Files) ||
		len(f.files) > 0 && (proof.DirectoryHash != mailHash(f.dir) || f.session != str(card["sessionId"])) {
		return proof, mismatch
	}
	return proof, nil
}

func (h *connectorHub) submitGmail(account mailAccount, mail preparedMail) mailbox.Delivery {
	body := object{"raw": mail.GmailRaw()}
	if mail.threadID != "" {
		body["threadId"] = mail.threadID
	}
	err := h.gmailPost(h.r.ctx, account, "/messages/send", body)
	if err == nil {
		return mailbox.DeliverySent
	}
	var code googleMailHTTPError
	if errors.As(err, &code) && code >= 400 && code < 500 {
		return mailbox.DeliveryFailed
	}
	return mailbox.DeliveryUnknown
}
