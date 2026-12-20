package mailbox

import (
	"context"
	"encoding/base64"
	"errors"
	"io"
	"mime/quotedprintable"
	"slices"
	"strings"

	"github.com/emersion/go-imap/v2"
	"github.com/emersion/go-imap/v2/imapclient"
)

const (
	MaxThreadMessages  = 20
	MaxAttachmentBytes = 8 << 20
	MaxFiles           = maxAttachments
)

var ErrLimit = errors.New("mail exceeds thread or attachment limits")

// ReadConversation keeps all UIDs in the same read-only mailbox selection.
// A normal single read never fetches attachment literals.
func ReadConversation(ctx context.Context, address, password string, server Server, folder string, uid imap.UID, thread, save bool) ([]ReadMessage, error) {
	if !thread && !save {
		m, err := Read(ctx, address, password, server, folder, uid)
		if err != nil {
			return nil, err
		}
		return []ReadMessage{m}, nil
	}
	if uid == 0 {
		return nil, ErrMessageNotFound
	}
	ctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()
	budget := searchWireLimit
	if save {
		budget += MaxAttachmentBytes * 2
	}
	client, stop, err := loginIMAP(ctx, server, address, password, int64(budget))
	if err != nil {
		return nil, err
	}
	defer stop()
	defer client.Close()
	if _, err := client.Select(folder, &imap.SelectOptions{ReadOnly: true}).Wait(); err != nil {
		return nil, err
	}
	anchor, err := readOne(client, uid)
	if err != nil {
		return nil, err
	}
	uids := []imap.UID{uid}
	if thread {
		uids, err = threadUIDs(client, uid, anchor)
		if err != nil {
			return nil, err
		}
	}
	remaining, files := MaxAttachmentBytes, 0
	messages := make([]ReadMessage, 0, len(uids))
	for _, id := range uids {
		m := anchor
		if id != uid {
			m, err = readOne(client, id)
			if err != nil {
				return nil, err
			}
		}
		if save {
			files += len(m.Attachments)
			if files > MaxFiles || m.MoreAttachments {
				return nil, ErrLimit
			}
			for i := range m.Attachments {
				a := &m.Attachments[i]
				a.Data, err = readAttachment(client, id, *a, remaining)
				if err != nil {
					return nil, err
				}
				remaining -= len(a.Data)
			}
		}
		messages = append(messages, m)
	}
	return messages, nil
}

// Prefer the server's REFERENCES index. Without it, follow Message-ID,
// In-Reply-To and References links, never just a matching subject.
func threadUIDs(c *imapclient.Client, uid imap.UID, anchor ReadMessage) ([]imap.UID, error) {
	if slices.Contains(c.Caps().ThreadAlgorithms(), imap.ThreadReferences) {
		roots, err := c.UIDThread(&imapclient.ThreadOptions{Algorithm: imap.ThreadReferences, SearchCriteria: &imap.SearchCriteria{}}).Wait()
		if err != nil {
			return nil, err
		}
		for _, root := range roots {
			stack := []imapclient.ThreadData{root}
			var ids []imap.UID
			for len(stack) > 0 {
				node := stack[len(stack)-1]
				stack = stack[:len(stack)-1]
				for _, n := range node.Chain {
					if n != 0 {
						ids = append(ids, imap.UID(n))
					}
				}
				stack = append(stack, node.SubThreads...)
			}
			if slices.Contains(ids, uid) {
				if len(ids) > MaxThreadMessages {
					return nil, ErrLimit
				}
				slices.Sort(ids)
				return slices.Compact(ids), nil
			}
		}
	}
	ids := []imap.UID{uid}
	queue := append([]string{anchor.MessageID}, anchor.InReplyTo...)
	visited := map[string]bool{}
	for len(queue) > 0 {
		id := queue[0]
		queue = queue[1:]
		if !ValidMessageID(id) || visited[id] {
			continue
		}
		if len(visited) >= MaxThreadMessages*2 {
			return nil, ErrLimit
		}
		visited[id] = true
		header := func(key string) imap.SearchCriteria {
			return imap.SearchCriteria{Header: []imap.SearchCriteriaHeaderField{{Key: key, Value: "<" + id + ">"}}}
		}
		either := imap.SearchCriteria{Or: [][2]imap.SearchCriteria{{header("References"), header("In-Reply-To")}}}
		result, err := c.UIDSearch(&imap.SearchCriteria{Or: [][2]imap.SearchCriteria{{header("Message-ID"), either}}}, nil).Wait()
		if err != nil {
			return nil, err
		}
		matches, _ := result.All.(imap.UIDSet)
		set := recentUIDSet(matches, MaxThreadMessages+1)
		if len(set) == 0 {
			continue
		}
		nums, _ := set.Nums()
		if len(nums) > MaxThreadMessages {
			return nil, ErrLimit
		}
		for _, n := range nums {
			if slices.Contains(ids, n) {
				continue
			}
			if len(ids) >= MaxThreadMessages {
				return nil, ErrLimit
			}
			ids = append(ids, n)
			if err := readUID(c, n, &imap.FetchOptions{Envelope: true}, func(item imapclient.FetchItemData) error {
				if data, ok := item.(imapclient.FetchItemDataEnvelope); ok && data.Envelope != nil {
					queue = append(queue, data.Envelope.MessageID)
					queue = append(queue, data.Envelope.InReplyTo...)
				}
				return nil
			}); err != nil {
				return nil, err
			}
		}
	}
	slices.Sort(ids)
	return ids, nil
}

func readAttachment(c *imapclient.Client, uid imap.UID, a Attachment, remaining int) ([]byte, error) {
	if len(a.part) == 0 || a.WireSize > MaxAttachmentBytes*2 {
		return nil, ErrLimit
	}
	section := &imap.FetchItemBodySection{Part: a.part, Peek: true}
	var result []byte
	err := readUID(c, uid, &imap.FetchOptions{BodySection: []*imap.FetchItemBodySection{section}}, func(item imapclient.FetchItemData) error {
		d, ok := item.(imapclient.FetchItemDataBodySection)
		if !ok || !d.MatchCommand(section) || d.Literal == nil {
			return nil
		}
		if result != nil || d.Literal.Size() > MaxAttachmentBytes*2 {
			return ErrLimit
		}
		var reader io.Reader = d.Literal
		switch strings.ToLower(a.encoding) {
		case "base64":
			reader = base64.NewDecoder(base64.StdEncoding, reader)
		case "quoted-printable":
			reader = quotedprintable.NewReader(reader)
		case "", "binary", "7bit", "8bit":
		default:
			return errors.New("unsupported attachment encoding")
		}
		var err error
		result, err = io.ReadAll(io.LimitReader(reader, int64(remaining)+1))
		if len(result) > remaining {
			return ErrLimit
		}
		return err
	})
	if err == nil && result == nil {
		return nil, ErrMessageNotFound
	}
	return result, err
}

// Message IDs are untrusted input from other mailboxes. Only allow one
// unquoted ASCII addr-spec before adding the angle brackets ourselves.
func ValidMessageID(id string) bool {
	if len(id) > 512 || strings.Count(id, "@") != 1 || id[0] == '@' || id[len(id)-1] == '@' {
		return false
	}
	for _, r := range id {
		if r < 33 || r > 126 || strings.ContainsRune("<>()[]:;,\\\"", r) {
			return false
		}
	}
	return true
}
