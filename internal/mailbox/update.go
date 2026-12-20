package mailbox

import (
	"context"
	"errors"
	"slices"
	"strings"

	"github.com/emersion/go-imap/v2"
	"github.com/emersion/go-imap/v2/imapclient"
)

type Changes struct {
	Seen, Flagged *bool
	Move          string
}

var ErrMoveUnsupported = errors.New("the server must support safe UID MOVE and an existing target folder")

func Update(ctx context.Context, address, password string, server Server, folder string, uid imap.UID, changes Changes) error {
	if uid == 0 {
		return ErrMessageNotFound
	}
	ctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()
	client, stop, err := loginIMAP(ctx, server, address, password, searchWireLimit)
	if err != nil {
		return err
	}
	defer stop()
	defer client.Close()
	if _, err := client.Select(folder, nil).Wait(); err != nil {
		return err
	}
	if err := readUID(client, uid, &imap.FetchOptions{Flags: true}, func(imapclient.FetchItemData) error { return nil }); err != nil {
		return err
	}
	dest := changes.Move
	if dest != "" {
		// imapclient.Move otherwise falls back to COPY + STORE + EXPUNGE,
		// which can purge unrelated messages marked deleted by another client.
		if !client.Caps().Has(imap.CapMove) {
			return ErrMoveUnsupported
		}
		boxes, err := client.List("", "*", &imap.ListOptions{ReturnSpecialUse: client.Caps().Has(imap.CapSpecialUse)}).Collect()
		if err != nil {
			return err
		}
		trash := strings.EqualFold(dest, "trash")
		dest = ""
		for _, box := range boxes {
			if slices.Contains(box.Attrs, imap.MailboxAttrNoSelect) {
				continue
			}
			if trash && slices.Contains(box.Attrs, imap.MailboxAttrTrash) {
				dest = box.Mailbox
				break
			}
			if box.Mailbox == changes.Move || trash && strings.EqualFold(box.Mailbox, "Trash") {
				dest = box.Mailbox
			}
		}
		if dest == "" || dest == folder {
			return ErrMoveUnsupported
		}
	}
	set := imap.UIDSetNum(uid)
	for _, f := range []struct {
		value *bool
		flag  imap.Flag
	}{{changes.Seen, imap.FlagSeen}, {changes.Flagged, imap.FlagFlagged}} {
		if f.value == nil {
			continue
		}
		op := imap.StoreFlagsAdd
		if !*f.value {
			op = imap.StoreFlagsDel
		}
		if err := client.Store(set, &imap.StoreFlags{Op: op, Flags: []imap.Flag{f.flag}, Silent: true}, nil).Close(); err != nil {
			return err
		}
	}
	if dest != "" {
		_, err = client.Move(set, dest).Wait()
	}
	return err
}
